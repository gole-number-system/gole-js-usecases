# 13 · IoT and embedded displays

eSetu lists **IoT and embedded systems** and **semiconductor design** among the main Gole applications: lower memory and power needs on constrained devices and less data movement. This example shows what that means in practice — and where the trade‑offs are.

## Where Gole helps on a device

| Device | Numbers on screen | Effect of Gole |
| --- | --- | --- |
| 128×64 OLED weather node | time, temperature, humidity, battery | Half the character cells → bigger digits or more fields |
| Smart electricity meter | `18452.75 kWh` (7 digits) | 4 symbols → fewer LCD segments/cells |
| Water / gas meter | `1203.448 m³` | 4 symbols instead of 7 digits |
| Wearables, appliances, EV chargers | time, %, kWh, cost | Fit on tiny displays |

## What is in this folder

| File | What it does |
| --- | --- |
| `Demo.tsx` | Simulated OLED weather node, LCD smart meter and water meter, plus a payload‑size comparison. From the repo root run `npm install && npm run dev`, then open http://localhost:3000/13-iot-and-embedded-displays/ (or the static build: `npm run build`, output in `out/`) |
| `gen_glyph_header.py` | Rasterises the 100 Gole glyphs from `GoleStandard_PUA.ttf` into a C header (`--size 16` → 3200 bytes) |
| `gole_glyphs_16.h` | Generated 16×16 1‑bit glyph table (100 symbols) |
| `gole_embedded.c` | C99, no malloc / no floats: base‑100 digit split, fixed‑point decimals, framebuffer blit, self‑test that prints a 128×64 screen as ASCII art |

```sh
python3 gen_glyph_header.py --size 16
cc -std=c99 -Wall -O2 -o gole_embedded gole_embedded.c && ./gole_embedded
# 1863486135148634156 -> 10 symbols: [01] [86] [34] [86] [13] [51] [48] [63] [41] [56]
# 7 (min 2 pairs)     -> [00][07]
# -4.50 (fixed2)      -> -[04].[50]
```

## Core routine

```c
/* Split v into base-100 digits, most significant first: each byte 0..99 is one Gole symbol. */
int gole_pairs_u64(uint64_t v, uint8_t *out, int max, int min_pairs) {
    uint8_t tmp[10]; int n = 0;
    do { tmp[n++] = v % 100; v /= 100; } while (v && n < 10);
    while (n < min_pairs) tmp[n++] = 0;
    for (int i = 0; i < n; i++) out[i] = tmp[n - 1 - i];
    return n;
}
```

On an Arduino/ESP32 with an SSD1306, replace `fb_set()` with `display.drawPixel()` (Adafruit_GFX) or copy whole glyph bitmaps with `drawBitmap(x, y, GOLE_GLYPHS[sym], 16, 16, WHITE)`.

## Storage and transmission — an honest comparison

| Encoding | Bytes per 2 decimal digits | Notes |
| --- | --- | --- |
| ASCII / UTF‑8 digits | 2 | Human‑readable text |
| **Base‑100 byte (1 Gole symbol)** | **1** | Directly indexes the glyph table; no division needed to display |
| Packed BCD | 1 | Same density; long used in meters and RTC chips |
| Pure binary | ≈ 0.83 (log₂100 ≈ 6.64 bits) | Densest, but needs repeated division by 10/100 to display |

So Gole halves *text* representations and display cells. Compared with binary it is not smaller; its advantage is that a base‑100 byte **is** the displayed symbol — conversion to the display is a table lookup, which suits tiny MCUs without hardware division. RTC chips (DS3231 etc.) already store time as BCD pairs, which map 1:1 to Gole symbols.

## Notes

- Glyph bitmaps come from the GoleStandard font and fall under the Gole Number System Community Licence v1.0 — check the licence before shipping firmware commercially.
- 16×16 is comfortable on 128×64 OLEDs; 12×12 works for status bars (`--size 12`).
