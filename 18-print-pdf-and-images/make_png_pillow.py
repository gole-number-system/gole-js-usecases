#!/usr/bin/env python3
"""Render a Gole number badge / label as a PNG with Pillow (PUA build).

    pip install pillow
    python3 make_png_pillow.py "1863486135148634156" tracking.png
    python3 make_png_pillow.py "₹12020.66" total.png
"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "shared"))
from PIL import Image, ImageDraw, ImageFont  # noqa: E402

from fonts import font_path  # noqa: E402
from gole import gole_label, gole_segments  # noqa: E402


def text_font(size):
    for name in ("DejaVuSans.ttf", "Arial.ttf", "arial.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def render(value: str, out: str, size: int = 72, pad: int = 28):
    gole = ImageFont.truetype(font_path("pua"), size)
    plain = text_font(int(size * 0.8))
    runs = []
    for seg in gole_segments(value, build="pua"):
        if seg.type == "number":
            runs += [(seg.integer, gole), (seg.separator, plain), (seg.fraction, gole)]
        else:
            runs.append((seg.text, plain))
    runs = [(t, f) for t, f in runs if t]
    probe = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    width = sum(probe.textlength(t, font=f) for t, f in runs)
    caption = text_font(18)
    img = Image.new("RGB", (int(width + 2 * pad), size + 2 * pad + 30), "white")
    d = ImageDraw.Draw(img)
    x = pad
    for t, f in runs:
        d.text((x, pad + size * 0.85), t, font=f, fill="black", anchor="ls")
        x += d.textlength(t, font=f)
    d.text((pad, size + pad + 8), gole_label(value), font=caption, fill="#777")
    img.save(out)
    print("wrote", out)


if __name__ == "__main__":
    value = sys.argv[1] if len(sys.argv) > 1 else "1863486135148634156"
    out = sys.argv[2] if len(sys.argv) > 2 else str(pathlib.Path(__file__).with_name("gole_badge.png"))
    render(value, out)
