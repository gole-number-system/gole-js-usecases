"""
gole.py — a small, dependency-free Gole Number System helper for the Python
examples in this repository. Same rules as the official gole-core packages,
checked against the official test vectors (tests/test_gole_py.py).

    >>> from gole import to_gole, gole_pairs, gole_count, to_gole_pua, from_gole
    >>> to_gole(123)
    '0123'
    >>> gole_pairs("1863486135148634156")
    ['01', '86', '34', '86', '13', '51', '48', '63', '41', '56']
    >>> gole_count("20/11/2026 9:05")
    6

Code: MIT. The GoleStandard font and the Gole Number System are licensed by
eSetu Solutions Pvt Ltd under the Gole Number System Community Licence v1.0:
https://www.esetu.in/gole-number-system/licence
"""
from __future__ import annotations

import math
import re
from dataclasses import dataclass, field
from decimal import Decimal

PUA_BASE = 0xE441  # pair "00"; pair n is PUA_BASE + n
PUA_END = PUA_BASE + 99

_NUMERIC = re.compile(r"^([+\-−]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$")
_GROUPED = re.compile(r"^[+\-−]?\d{1,3}(?:[,_'’\s]\d{2,3})+(?:\.\d*)?$", re.ASCII)
_GROUPING = re.compile(r"[,_'’\s]")
_ASCII_DIGITS = "[0-9]"


@dataclass
class Segment:
    type: str  # "number" or "text"
    text: str
    value: str = ""
    integer: str = ""
    separator: str = ""
    fraction: str = ""
    pairs: list = field(default_factory=list)


def _value_text(value) -> str:
    if isinstance(value, str):
        return value
    if isinstance(value, bool):
        raise TypeError("Gole: value must be an int, float, Decimal or str")
    if isinstance(value, int):
        return str(value)
    if isinstance(value, float):
        if value == 0:
            return "0"
        if not math.isfinite(value):
            return "NaN" if value != value else ("Infinity" if value > 0 else "-Infinity")
        text = repr(value)
        return text[:-2] if text.endswith(".0") else text
    if isinstance(value, Decimal):
        return format(value, "f")
    raise TypeError("Gole: value must be an int, float, Decimal or str")


def _shift(integer: str, fraction: str, exponent: int):
    if exponent > 0:
        moved = fraction.ljust(exponent, "0")
        return integer + moved[:exponent], moved[exponent:]
    moved = integer.rjust(-exponent, "0")
    cut = len(moved) + exponent
    return moved[:cut], moved[cut:] + fraction


def parse_decimal(value):
    """Return (sign, integer, fraction|None) or None when value is not a single number."""
    if isinstance(value, float) and not math.isfinite(value):
        return None
    text = _value_text(value).strip()
    if _GROUPED.match(text):
        text = _GROUPING.sub("", text)
    m = re.fullmatch(_NUMERIC.pattern[1:-1], text, flags=re.ASCII)
    if not m:
        return None
    sign, integer, fraction, exp = m.group(1) or "", m.group(2) or "", m.group(3), m.group(4)
    if integer == "" and not fraction:
        return None
    exponent = int(exp) if exp else 0
    if abs(exponent) > 10000:
        return None
    if exponent:
        integer, fraction = _shift(integer, fraction or "", exponent)
        integer = re.sub(r"^0+(?=\d)", "", integer)
        fraction = fraction or None
    return sign, integer, fraction


def _increment(digits: str) -> str:
    out = list(digits)
    for i in range(len(out) - 1, -1, -1):
        if out[i] != "9":
            out[i] = str(int(out[i]) + 1)
            return "".join(out)
        out[i] = "0"
    return "1" + "".join(out)


def round_decimal(parts, decimals: int):
    """Round on the digits (no float). Ties away from zero: 1.005 -> 1.01."""
    if decimals < 0:
        raise ValueError("decimals must be a non-negative integer")
    sign, integer, fraction = parts
    fraction = fraction or ""
    integer = integer or "0"
    kept = fraction[:decimals].ljust(decimals, "0")
    if len(fraction) > decimals and fraction[decimals] >= "5":
        width = len(integer)
        bumped = _increment(integer + kept)
        integer = bumped[: len(bumped) - decimals].rjust(width, "0")
        kept = bumped[len(bumped) - decimals:]
    return sign, integer, (None if decimals == 0 else kept)


def pad_integer(digits: str, min_pairs: int = 1) -> str:
    """Whole part: odd number of digits -> one 0 on the LEFT."""
    even = "0" + digits if len(digits) % 2 else digits
    return even.rjust(max(1, min_pairs) * 2, "0")


def pad_fraction(digits: str) -> str:
    """Fraction: odd number of digits -> one 0 on the RIGHT."""
    return digits + "0" if len(digits) % 2 else digits


def _to_pua(padded: str) -> str:
    return re.sub(r"\d\d", lambda m: chr(PUA_BASE + int(m.group())), padded, flags=re.ASCII)


def _pairs(padded: str) -> list:
    return re.findall(r"\d\d", padded, flags=re.ASCII)


def _number(value, int_digits, sep, frac_digits, o) -> Segment:
    pi = pad_integer(int_digits, o.get("min_pairs", 1))
    pf = "" if frac_digits is None else pad_fraction(frac_digits)
    pua = o.get("build") == "pua"
    integer = _to_pua(pi) if pua else pi
    fraction = _to_pua(pf) if pua else pf
    s = "" if frac_digits is None else sep
    return Segment("number", integer + s + fraction, value, integer, s, fraction, _pairs(pi) + _pairs(pf))


def _is_grouped(groups) -> bool:
    return len(groups[0]) <= 3 and all(len(g) in (2, 3) for g in groups[1:])


def _text_segments(text: str, o) -> list:
    decimal = o.get("decimal_separator", ".")
    decimal = "" if decimal is False or decimal is None else decimal
    grouping = o.get("grouping") or ""
    joiners = "".join(re.escape(c) for c in dict.fromkeys(decimal + grouping))
    chain = re.compile(rf"[0-9]+(?:[{joiners}][0-9]+)*" if joiners else r"[0-9]+")
    segs: list = []

    def push_text(piece):
        if not piece:
            return
        if segs and segs[-1].type == "text":
            segs[-1].text += piece
        else:
            segs.append(Segment("text", piece))

    cursor = 0
    for m in chain.finditer(text):
        source = m.group()
        push_text(text[cursor:m.start()])
        cursor = m.end()
        groups = re.split(r"[^0-9]", source)
        seps = re.findall(r"[^0-9]", source)
        has_fraction = bool(decimal) and bool(seps) and seps[-1] == decimal and seps.index(decimal) == len(seps) - 1
        int_groups = groups[:-1] if has_fraction else groups
        int_seps = seps[:-1] if has_fraction else seps
        one = len(int_groups) == 1 or (bool(grouping) and all(s in grouping for s in int_seps) and _is_grouped(int_groups))
        if one:
            segs.append(_number(source, "".join(int_groups), decimal, groups[-1] if has_fraction else None, o))
        else:
            for i, g in enumerate(groups):
                segs.append(_number(g, g, "", None, o))
                if i < len(seps):
                    push_text(seps[i])
    push_text(text[cursor:])
    return segs


def gole_segments(value, **o) -> list:
    """Options: decimals, min_pairs, build ("ligature"|"pua"), grouping, decimal_separator."""
    parsed = parse_decimal(value)
    if parsed is None:
        return _text_segments(_value_text(value), o)
    parts = parsed if o.get("decimals") is None else round_decimal(parsed, o["decimals"])
    sign, integer, fraction = parts
    unsigned = (integer or "0") + ("" if fraction is None else "." + fraction)
    segs = []
    if sign:
        segs.append(Segment("text", sign))
    segs.append(_number(unsigned, integer, ".", fraction or None, o))
    if not isinstance(value, str):
        return segs
    before = re.match(r"^\s*", value).group()
    after = re.search(r"\s*$", value).group()
    return ([Segment("text", before)] if before else []) + segs + ([Segment("text", after)] if after else [])


def to_gole(value, **o) -> str:
    """Ligature-build text: to_gole(123) -> '0123'."""
    return "".join(s.text for s in gole_segments(value, **o))


def to_gole_pua(value, **o) -> str:
    """PUA-build text: one private-use character per pair."""
    return to_gole(value, **{**o, "build": "pua"})


def gole_pairs(value, **o) -> list:
    return [p for s in gole_segments(value, **o) if s.type == "number" for p in s.pairs]


def gole_count(value, **o) -> int:
    return len(gole_pairs(value, **o))


def gole_label(value, **o) -> str:
    return "".join(s.value if s.type == "number" else s.text for s in gole_segments(value, **o))


def from_gole_pua(text: str) -> str:
    return "".join(f"{ord(c) - PUA_BASE:02d}" if PUA_BASE <= ord(c) <= PUA_END else c for c in text)


def from_gole(text: str) -> Decimal | None:
    """Read one Gole number (either build) back as an exact Decimal. None if not a single number."""
    p = parse_decimal(from_gole_pua(text))
    if p is None:
        return None
    sign, integer, fraction = p
    return Decimal(f"{'-' if sign in ('-', '−') else ''}{integer or '0'}.{fraction or '0'}")


def gole_symbol(n: int, build: str = "ligature") -> str:
    if not isinstance(n, int) or not 0 <= n <= 99:
        raise ValueError("A Gole symbol stands for an integer from 0 to 99")
    return chr(PUA_BASE + n) if build == "pua" else f"{n:02d}"


def savings(value, **o) -> dict:
    digits = sum(ch.isdigit() and ch.isascii() for ch in gole_label(value, **o))
    symbols = gole_count(value, **o)
    return {"digits": digits, "symbols": symbols, "saved": digits - symbols,
            "percent": round((1 - symbols / digits) * 100) if digits else 0}


if __name__ == "__main__":
    import sys
    for arg in sys.argv[1:] or ["123", "12.5", "1863486135148634156", "20/11/2026 9:05"]:
        print(f"{arg!r:28} -> {to_gole(arg)!r:28} pairs={gole_pairs(arg)} symbols={gole_count(arg)}")
