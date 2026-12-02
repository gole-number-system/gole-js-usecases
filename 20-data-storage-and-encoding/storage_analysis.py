#!/usr/bin/env python3
"""Measure how Gole-style representations compare for storing numbers.

Encodings compared for a dataset of numeric IDs:
  ascii      decimal digits as text, 1 byte per digit
  pua-utf8   Gole PUA characters in UTF-8 (3 bytes each!)
  pua-utf16  Gole PUA characters in UTF-16 (2 bytes each)
  base100    1 byte per Gole symbol (value 0..99)  == packed BCD density
  binary     minimal unsigned big-endian integer bytes
Plus each column zlib-compressed.

    python3 storage_analysis.py            # 10 000 random 19-digit tracking numbers
    python3 storage_analysis.py --digits 6 --count 50000
"""
import argparse
import pathlib
import random
import sys
import zlib

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "shared"))
from gole import gole_pairs, to_gole_pua  # noqa: E402


def base100_bytes(s: str) -> bytes:
    """Pack a decimal string into one byte per Gole symbol."""
    return bytes(int(p) for p in gole_pairs(s))


def unpack_base100(b: bytes, digits: int) -> str:
    return "".join(f"{x:02d}" for x in b)[-digits:]


def binary_bytes(s: str) -> bytes:
    n = int(s)
    return n.to_bytes(max(1, (n.bit_length() + 7) // 8), "big")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--digits", type=int, default=19)
    ap.add_argument("--count", type=int, default=10000)
    ap.add_argument("--seed", type=int, default=42)
    a = ap.parse_args()
    rnd = random.Random(a.seed)
    data = [str(rnd.randrange(10 ** (a.digits - 1), 10 ** a.digits)) for _ in range(a.count)]

    # Round-trip check for the base-100 packing
    for s in data[:1000]:
        assert unpack_base100(base100_bytes(s), a.digits) == s

    enc = {
        "ascii (decimal text)": b"".join(s.encode() for s in data),
        "Gole PUA, UTF-8": b"".join(to_gole_pua(s).encode("utf-8") for s in data),
        "Gole PUA, UTF-16": b"".join(to_gole_pua(s).encode("utf-16-le") for s in data),
        "base-100 bytes (1 per symbol)": b"".join(base100_bytes(s) for s in data),
        "binary integer": b"".join(binary_bytes(s) for s in data),
    }
    base = len(enc["ascii (decimal text)"])
    print(f"{a.count} values x {a.digits} digits  (symbols per value: {len(gole_pairs(data[0]))})\n")
    print(f"{'encoding':32} {'raw bytes':>11} {'vs ascii':>9} {'zlib bytes':>11} {'vs ascii':>9}")
    zbase = len(zlib.compress(enc["ascii (decimal text)"], 9))
    for k, v in enc.items():
        z = len(zlib.compress(v, 9))
        print(f"{k:32} {len(v):>11,} {len(v) / base:>8.0%} {z:>11,} {z / zbase:>8.0%}")
    print("\nCharacters/glyphs to display per value: decimal", a.digits, "| Gole", len(gole_pairs(data[0])))


if __name__ == "__main__":
    main()
