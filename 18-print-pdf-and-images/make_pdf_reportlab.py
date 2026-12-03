#!/usr/bin/env python3
"""Generate a printable PDF (delivery note) with Gole numbers using ReportLab.

ReportLab places characters one at a time and does not apply OpenType ligatures,
so this uses the PUA build: to_gole_pua() + GoleStandard_PUA.ttf.

    pip install reportlab
    python3 make_pdf_reportlab.py       # writes delivery_note_gole.pdf
"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "shared"))
from reportlab.lib.pagesizes import A5  # noqa: E402
from reportlab.pdfbase import pdfmetrics  # noqa: E402
from reportlab.pdfbase.ttfonts import TTFont  # noqa: E402
from reportlab.pdfgen import canvas  # noqa: E402

from fonts import font_path  # noqa: E402
from gole import gole_segments  # noqa: E402

pdfmetrics.registerFont(TTFont("GolePUA", font_path("pua")))
TEXT_FONT = "Helvetica"


def draw_mixed(c: canvas.Canvas, x: float, y: float, value, size: float, **opts) -> float:
    """Draw text with digits in the Gole font and everything else in Helvetica. Returns the new x."""
    for seg in gole_segments(value, build="pua", **opts):
        if seg.type == "number":
            parts = [(seg.integer, "GolePUA"), (seg.separator, TEXT_FONT), (seg.fraction, "GolePUA")]
        else:
            parts = [(seg.text, TEXT_FONT)]
        for text, font in parts:
            if not text:
                continue
            c.setFont(font, size)
            c.drawString(x, y, text)
            x += pdfmetrics.stringWidth(text, font, size)
    return x


def main():
    out = pathlib.Path(__file__).with_name("delivery_note_gole.pdf")
    c = canvas.Canvas(str(out), pagesize=A5)
    w, h = A5
    y = h - 50
    c.setFont("Helvetica-Bold", 18)
    c.drawString(40, y, "Delivery note")
    draw_mixed(c, w - 170, y, "No. DN-2026-004521", 12)
    y -= 22
    draw_mixed(c, 40, y, "Date 30/11/2026  Time 14:07", 12)
    y -= 34
    c.setFont("Helvetica", 9)
    c.drawString(40, y, "TRACKING NUMBER")
    y -= 30
    draw_mixed(c, 40, y, "1863486135148634156", 30)
    y -= 36
    rows = [("Thermal label roll 100x150", "12", "349.50"), ("USB barcode scanner", "1", "2875.00"), ("Packing tape 48 mm", "24", "62.25")]
    c.setFont("Helvetica-Bold", 10)
    for x, label in ((40, "Item"), (250, "Qty"), (310, "Rate (Rs)")):
        c.drawString(x, y, label)
    y -= 6
    c.line(40, y, w - 40, y)
    total = 0.0
    for name, qty, rate in rows:
        y -= 22
        draw_mixed(c, 40, y, name, 12)
        draw_mixed(c, 250, y, qty, 16)
        draw_mixed(c, 310, y, rate, 16)
        total += int(qty) * float(rate)
    y -= 12
    c.line(40, y, w - 40, y)
    y -= 26
    c.setFont("Helvetica-Bold", 12)
    c.drawString(250, y, "Total")
    draw_mixed(c, 310, y, f"Rs {total:.2f}", 20)
    c.setFont("Helvetica", 7)
    c.drawString(40, 30, "Gole Number System(TM) by eSetu Solutions Pvt. Ltd. - https://www.esetu.in")
    c.save()
    print("wrote", out)


if __name__ == "__main__":
    main()
