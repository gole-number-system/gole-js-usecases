#!/usr/bin/env python3
"""Bar chart with Gole tick labels and data labels in matplotlib.

matplotlib does not apply OpenType ligatures, so this uses the PUA build:
every digit pair becomes one private-use character drawn by GoleStandard_PUA.ttf.

    pip install matplotlib
    python3 matplotlib_gole.py            # writes parcels_gole.png
"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "shared"))
import matplotlib  # noqa: E402

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402
from matplotlib import font_manager  # noqa: E402
from matplotlib.ticker import FuncFormatter  # noqa: E402

from fonts import font_path  # noqa: E402
from gole import to_gole_pua  # noqa: E402

font_manager.fontManager.addfont(font_path("pua"))
gole_font = font_manager.FontProperties(fname=font_path("pua"))

months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
parcels = [18240, 19985, 23410, 22875, 26120, 27940, 25310, 29880, 31455, 34120, 36905, 41230]

fig, ax = plt.subplots(figsize=(10, 4.5), dpi=150)
bars = ax.bar(months, parcels, color="#e8590c")
ax.set_title("Monthly parcels shipped (Gole labels)")

# Y ticks: format each value as PUA Gole text and draw it with the Gole font.
ax.yaxis.set_major_formatter(FuncFormatter(lambda v, _: to_gole_pua(int(v))))
for label in ax.get_yticklabels():
    label.set_fontproperties(gole_font)
fig.canvas.draw()  # tick labels exist after a draw
for label in ax.get_yticklabels():
    label.set_fontproperties(gole_font)
    label.set_fontsize(12)
    label.set_rotation(0)

for bar, value in zip(bars, parcels):
    ax.text(bar.get_x() + bar.get_width() / 2, bar.get_height() + 400, to_gole_pua(value),
            ha="center", va="bottom", fontproperties=gole_font, fontsize=12)

ax.spines[["top", "right"]].set_visible(False)
fig.text(0.99, 0.01, "Gole Number System™ by eSetu Solutions Pvt. Ltd. – https://www.esetu.in", ha="right", fontsize=7, color="#888")
out = pathlib.Path(__file__).with_name("parcels_gole.png")
fig.tight_layout()
fig.savefig(out)
print("wrote", out)
