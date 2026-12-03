/*
 * gole_embedded.c — Gole Number System for microcontrollers (C99, no malloc, no floats).
 *
 *   - gole_pairs_u32/u64: split an integer into base-100 digits (one per byte, 0..99)
 *   - gole_pack / gole_unpack: store a reading as base-100 bytes (each byte = one Gole symbol)
 *   - gole_draw: blit symbols into a 1-bit framebuffer using gole_glyphs_16.h
 *
 * Build and run the self-test on a PC:
 *   python3 gen_glyph_header.py --size 16
 *   cc -std=c99 -Wall -O2 -o gole_embedded gole_embedded.c && ./gole_embedded
 *
 * Gole Number System(TM) by eSetu Solutions Pvt. Ltd. - https://www.esetu.in
 */
#include <stdint.h>
#include <stdio.h>
#include <string.h>

#include "gole_glyphs_16.h"

/* Split v into base-100 digits, most significant first. Returns the symbol count (>= min_pairs). */
static int gole_pairs_u64(uint64_t v, uint8_t *out, int max, int min_pairs) {
    uint8_t tmp[10]; /* 2^64 has 20 decimal digits -> at most 10 symbols */
    int n = 0;
    do { tmp[n++] = (uint8_t)(v % 100u); v /= 100u; } while (v && n < 10);
    while (n < min_pairs && n < 10) tmp[n++] = 0;
    if (n > max) return -1;
    for (int i = 0; i < n; i++) out[i] = tmp[n - 1 - i];
    return n;
}

/* Fixed-point value (e.g. temperature in centi-degrees: 2537 = 25.37) -> whole + 1 fraction symbol. */
static int gole_pairs_fixed2(int32_t centi, uint8_t *out, int max, int *negative) {
    *negative = centi < 0;
    uint32_t a = (uint32_t)(centi < 0 ? -centi : centi);
    int n = gole_pairs_u64(a / 100u, out, max - 1, 1);
    if (n < 0) return -1;
    out[n] = (uint8_t)(a % 100u); /* the fraction pair */
    return n + 1;
}

/* Framebuffer: 128x64 monochrome, row-major, 1 bit per pixel (like an SSD1306 page buffer, simplified). */
#define FB_W 128
#define FB_H 64
static uint8_t fb[FB_H][FB_W / 8];

static void fb_set(int x, int y) { if (x >= 0 && x < FB_W && y >= 0 && y < FB_H) fb[y][x >> 3] |= (uint8_t)(0x80 >> (x & 7)); }

/* Draw one Gole symbol (0..99) at (x, y). */
static void gole_draw_symbol(int x, int y, uint8_t sym) {
    const uint8_t *g = GOLE_GLYPHS[sym];
    for (int row = 0; row < GOLE_GLYPH_H; row++)
        for (int col = 0; col < GOLE_GLYPH_W; col++)
            if (g[row * GOLE_GLYPH_ROW_BYTES + (col >> 3)] & (0x80 >> (col & 7))) fb_set(x + col, y + row);
}

/* Draw a sequence of symbols; returns the x after the last one. */
static int gole_draw(int x, int y, const uint8_t *syms, int n) {
    for (int i = 0; i < n; i++, x += GOLE_GLYPH_W + 1) gole_draw_symbol(x, y, syms[i]);
    return x;
}

static void fb_dot(int x, int y) { fb_set(x, y); fb_set(x + 1, y); fb_set(x, y + 1); fb_set(x + 1, y + 1); }

static void fb_print_ascii(void) {
    for (int y = 0; y < FB_H; y++) {
        for (int x = 0; x < FB_W; x++) putchar(fb[y][x >> 3] & (0x80 >> (x & 7)) ? '#' : '.');
        putchar('\n');
    }
}

int main(void) {
    uint8_t s[10];
    int n, neg;

    /* --- self-tests --- */
    n = gole_pairs_u64(1863486135148634156ull, s, 10, 1);
    printf("1863486135148634156 -> %d symbols:", n);
    for (int i = 0; i < n; i++) printf(" [%02u]", s[i]);
    printf("\n");
    n = gole_pairs_u64(7, s, 10, 2);
    printf("7 (min 2 pairs)     -> [%02u][%02u]\n", s[0], s[1]);
    n = gole_pairs_fixed2(-450, s, 10, &neg);
    printf("-4.50 (fixed2)      -> %s[%02u].[%02u]\n", neg ? "-" : "", s[0], s[1]);

    /* --- a sensor screen on a 128x64 OLED: time, temperature, humidity --- */
    memset(fb, 0, sizeof fb);
    uint8_t t[3] = {9, 5, 7};             /* 09:05:07 -> three symbols */
    int x = gole_draw(0, 2, t, 1); fb_dot(x, 7); fb_dot(x, 13);
    x = gole_draw(x + 4, 2, t + 1, 1); fb_dot(x, 7); fb_dot(x, 13);
    gole_draw(x + 4, 2, t + 2, 1);

    n = gole_pairs_fixed2(2537, s, 10, &neg); /* 25.37 C */
    x = gole_draw(0, 24, s, n - 1); fb_dot(x, 37); gole_draw(x + 3, 24, s + n - 1, 1);

    n = gole_pairs_u64(1013, s, 10, 1);       /* 1013 hPa -> 2 symbols */
    gole_draw(0, 46, s, n);
    fb_print_ascii();
    printf("Screen: 09:05:07 | 25.37 C | 1013 hPa (units would be drawn with a normal font)\n");
    return 0;
}
