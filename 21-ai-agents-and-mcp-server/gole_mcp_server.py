#!/usr/bin/env python3
"""A minimal Model Context Protocol (MCP) server that gives AI agents Gole tools.

Tools: to_gole, from_gole, gole_pairs, explain_number, gole_symbol_info, compare_sizes.

    pip install "mcp[cli]"
    python3 gole_mcp_server.py                 # stdio transport (for Claude Desktop / Claude Code)
    mcp dev gole_mcp_server.py                 # MCP Inspector

eSetu also operates an official Gole MCP server: https://www.esetu.in/gole-number-system/mcp
This file is a small, self-contained example for building your own.
"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "shared"))
try:  # mcp >= 2.0
    from mcp.server.mcpserver import MCPServer as FastMCP  # noqa: E402
except ImportError:  # mcp 1.x
    from mcp.server.fastmcp import FastMCP  # noqa: E402

import gole  # noqa: E402

mcp = FastMCP("gole-number-system")

PUA_NOTE = "Render Ligature text with the GoleStandard font, PUA text with GoleStandard_PUA."


@mcp.tool()
def to_gole(value: str, decimals: int | None = None, min_pairs: int = 1, build: str = "ligature") -> dict:
    """Convert a decimal number (or text containing numbers) to the Gole Number System (base 100).

    Returns the padded text for the chosen font build, the digit pairs and the symbol count.
    Pass long numbers as strings. build is "ligature" (default) or "pua".
    """
    opts = {"min_pairs": min_pairs, "build": build}
    if decimals is not None:
        opts["decimals"] = decimals
    text = gole.to_gole(value, **opts)
    return {
        "input": value,
        "gole_text": text,
        "pua_codepoints": [f"U+{ord(c):04X}" for c in text if gole.PUA_BASE <= ord(c) <= gole.PUA_END] if build == "pua" else None,
        "pairs": gole.gole_pairs(value, **{k: v for k, v in opts.items() if k != "build"}),
        "symbols": gole.gole_count(value, **{k: v for k, v in opts.items() if k != "build"}),
        "decimal_label": gole.gole_label(value, **{k: v for k, v in opts.items() if k != "build"}),
        "note": PUA_NOTE,
    }


@mcp.tool()
def from_gole(text: str) -> dict:
    """Convert Gole text (padded digits or PUA characters U+E441..U+E4A4) back to an exact decimal string."""
    digits = gole.from_gole_pua(text)
    value = gole.from_gole(text)
    return {"padded_digits": digits, "decimal": None if value is None else format(value.normalize(), "f")}


@mcp.tool()
def gole_pairs(value: str) -> list[str]:
    """Return the decimal digit pairs (one per Gole symbol) of a number, e.g. "123" -> ["01", "23"]."""
    return gole.gole_pairs(value)


@mcp.tool()
def explain_number(value: str) -> str:
    """Explain step by step how a decimal number is written in Gole."""
    segs = gole.gole_segments(value)
    lines = [f"Decimal: {value}"]
    for s in segs:
        if s.type == "number":
            lines.append(f"- number {s.value!r}: pad -> {s.integer}{s.separator}{s.fraction}; pairs "
                         + " ".join(f"[{p}]" for p in s.pairs)
                         + "; each pair MN = main shape M (tens) + modifier stroke N (units)")
        elif s.text.strip():
            lines.append(f"- text {s.text!r} stays in the normal font")
    sv = gole.savings(value)
    lines.append(f"Result: {sv['digits']} decimal digits -> {sv['symbols']} Gole symbols ({sv['percent']}% fewer)")
    return "\n".join(lines)


@mcp.tool()
def gole_symbol_info(n: int) -> dict:
    """Describe the single Gole symbol for a value 0..99 (main digit, modifier digit, PUA code point)."""
    if not 0 <= n <= 99:
        raise ValueError("n must be between 0 and 99")
    return {"value": n, "ligature_text": f"{n:02d}", "main": n // 10, "modifier": n % 10,
            "pua_codepoint": f"U+{gole.PUA_BASE + n:04X}"}


@mcp.tool()
def compare_sizes(values: list[str]) -> list[dict]:
    """For each value, compare decimal digit count with Gole symbol count."""
    return [{"value": v, **gole.savings(v)} for v in values]


if __name__ == "__main__":
    mcp.run()
