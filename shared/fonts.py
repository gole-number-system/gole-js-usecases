"""Locate (or download once) the official GoleStandard font files for the Python examples.

Order: $GOLE_FONT_DIR, ./fonts next to this file, the npm package in ../node_modules
(after `npm install`), then a download from jsDelivr
(npm package @esetu-solutions/gole-number-system-fonts) into ~/.cache/gole-fonts.
The font is licensed by eSetu under the Gole Number System Community Licence v1.0.
"""
import os
import pathlib
import urllib.request

VERSION = "1.0.2"
CDN = f"https://cdn.jsdelivr.net/npm/@esetu-solutions/gole-number-system-fonts@{VERSION}/fonts/"
FILES = {"ligature": "Ligature/GoleStandard.ttf", "pua": "PUA/GoleStandard_PUA.ttf"}


def font_path(build: str = "pua") -> str:
    rel = FILES[build]
    candidates = []
    if os.environ.get("GOLE_FONT_DIR"):
        candidates.append(pathlib.Path(os.environ["GOLE_FONT_DIR"]) / rel)
    candidates.append(pathlib.Path(__file__).parent / "fonts" / rel)
    candidates.append(pathlib.Path(__file__).parent.parent / "node_modules" / "@esetu-solutions" / "gole-number-system-fonts" / "fonts" / rel)
    cache = pathlib.Path.home() / ".cache" / "gole-fonts" / VERSION / rel
    candidates.append(cache)
    for c in candidates:
        if c.exists():
            return str(c)
    cache.parent.mkdir(parents=True, exist_ok=True)
    urllib.request.urlretrieve(CDN + rel, cache)
    return str(cache)
