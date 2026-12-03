#!/usr/bin/env python3
"""Create gole_table.xlsx: real numbers + a Gole column (PUA build).

Column C uses a live Excel 365 / Google Sheets formula, so edits to column B update it.
Column D is an equivalent formula for Excel 2019 / LibreOffice, and column E holds the same Gole text precomputed in Python, for spreadsheet apps without
LET/SEQUENCE. Install GoleStandard_PUA.ttf on the machine that opens the file.

    pip install openpyxl
    python3 build_xlsx.py
"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "shared"))
from openpyxl import Workbook  # noqa: E402
from openpyxl.styles import Alignment, Font  # noqa: E402
from openpyxl.worksheet.formula import ArrayFormula  # noqa: E402

from gole import to_gole_pua  # noqa: E402

# Newer functions need their _xlfn./_xlpm. prefixes in the file format; Excel shows the plain
# formula:  =LET(d, IF(ISTEXT(B2), B2, TEXT(B2,"0")), p, IF(ISODD(LEN(d)), "0"&d, d),
#                CONCAT(UNICHAR(58433 + MID(p, SEQUENCE(LEN(p)/2,,1,2), 2))))
# ISTEXT keeps long IDs stored as text exact (Excel numbers only hold 15 digits).
FORMULA = ('=_xlfn.LET(_xlpm.d,IF(ISTEXT(B{r}),B{r},TEXT(B{r},"0")),'
           '_xlpm.p,IF(ISODD(LEN(_xlpm.d)),"0"&_xlpm.d,_xlpm.d),'
           '_xlfn.CONCAT(_xlfn.UNICHAR(58433+MID(_xlpm.p,_xlfn.SEQUENCE(LEN(_xlpm.p)/2,,1,2),2))))')

# Without LET/SEQUENCE, for Excel 2019 and LibreOffice (array formula):
# =CONCAT(UNICHAR(58433 + MID(IF(ISODD(LEN(B2&"")), "0"&B2, B2&""),
#                             ROW(INDIRECT("1:" & ROUNDUP(LEN(B2&"")/2, 0)))*2-1, 2)))
COMPAT = ('=_xlfn.CONCAT(_xlfn.UNICHAR(58433+MID(IF(ISODD(LEN(B{r}&"")),"0"&B{r},B{r}&""),'
          'ROW(INDIRECT("1:"&ROUNDUP(LEN(B{r}&"")/2,0)))*2-1,2)))')

rows = [
    ("Tracking number", 1863486135148634156),
    ("Account number", 50100234567891),
    ("PIN code", 500081),
    ("Population of India (2011)", 1210854977),
    ("Earth–Moon distance (m)", 384400000),
    ("Year", 2026),
    ("Seven", 7),
]

wb = Workbook()
ws = wb.active
ws.title = "Gole"
ws.append(["Item", "Decimal value", "Gole (Excel 365 / Sheets formula)", "Gole (Excel 2019 / LibreOffice formula)",
           "Gole (precomputed)", "Digits", "Symbols"])
for i, (name, value) in enumerate(rows, start=2):
    ws.append([name, value, None, None, to_gole_pua(str(value)), len(str(value)), (len(str(value)) + 1) // 2])
    # Entered as an array formula so older Excel builds evaluate MID over the whole SEQUENCE.
    ws.cell(row=i, column=3).value = ArrayFormula(f"C{i}", FORMULA.format(r=i))
    ws.cell(row=i, column=4).value = ArrayFormula(f"D{i}", COMPAT.format(r=i))
    # Excel stores numbers as doubles: values above 15 digits must be kept as text.
    if len(str(value)) > 15:
        ws.cell(row=i, column=2).value = str(value)
        ws.cell(row=i, column=2).alignment = Alignment(horizontal="right")
    for col in (3, 4, 5):
        ws.cell(row=i, column=col).font = Font(name="GoleStandard", size=16)
for col, width in zip("ABCDEFG", (30, 24, 34, 38, 24, 8, 9)):
    ws.column_dimensions[col].width = width
ws.append([])
ws.append(["Gole Number System™ by eSetu Solutions Pvt. Ltd. – https://www.esetu.in"])

out = pathlib.Path(__file__).with_name("gole_table.xlsx")
wb.save(out)
print("wrote", out)
