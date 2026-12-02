#!/usr/bin/env python3
"""Command-line Decimal -> Gole converter.

    python3 convert.py 123 12.5 "20/11/2026 9:05" 1863486135148634156
    python3 convert.py --table        # print the 00-99 table with PUA code points
"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "shared"))
from gole import PUA_BASE, gole_pairs, savings, to_gole, to_gole_pua  # noqa: E402


def main(args):
    if args == ["--table"]:
        for tens in range(10):
            print("  ".join(f"{n:02d}=U+{PUA_BASE + n:04X}" for n in range(tens * 10, tens * 10 + 10)))
        return
    for value in args or ["7", "123", "2026", "12.5", "-4.5 kg", "1863486135148634156"]:
        s = savings(value)
        pua = " ".join(f"U+{ord(c):04X}" for c in to_gole_pua(value) if PUA_BASE <= ord(c) <= PUA_BASE + 99)
        print(f"decimal : {value}")
        print(f"padded  : {to_gole(value)}")
        print(f"pairs   : {' '.join('[' + p + ']' for p in gole_pairs(value))}")
        print(f"pua     : {pua}")
        print(f"saving  : {s['digits']} digits -> {s['symbols']} symbols ({s['percent']}% fewer)\n")


if __name__ == "__main__":
    main(sys.argv[1:])
