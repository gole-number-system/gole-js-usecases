#!/usr/bin/env python3
"""Start gole_mcp_server.py over stdio and call its tools (smoke test).  python3 test_client.py"""
import asyncio
import pathlib

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

SERVER = str(pathlib.Path(__file__).with_name("gole_mcp_server.py"))


async def main():
    params = StdioServerParameters(command="python3", args=[SERVER])
    async with stdio_client(params) as (read, write):
        async with ClientSession(read, write) as session:
            await session.initialize()
            tools = await session.list_tools()
            print("tools:", [t.name for t in tools.tools])
            for name, args in [
                ("to_gole", {"value": "1863486135148634156"}),
                ("explain_number", {"value": "Total 12.5 kg on 20/11/2026"}),
                ("from_gole", {"text": ""}),
                ("gole_symbol_info", {"n": 35}),
                ("compare_sizes", {"values": ["384400000", "2026", "7"]}),
            ]:
                result = await session.call_tool(name, args)
                print(f"\n# {name}({args})\n" + result.content[0].text)


if __name__ == "__main__":
    asyncio.run(main())
