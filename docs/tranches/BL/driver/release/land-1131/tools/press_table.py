#!/usr/bin/env python3
"""press_table.py <engine> [<engine label>...]: the press witness's table for one engine, the
rows build (11.3.0 with the WCAG rows) against the fix (the head), from readings/press.*.json,
in the WCAG critic's form (critic-r3/logs/table.press.*.md), and a summary of the held-down
reads under 4.5:1 and the lowest read in each scheme and state. Writes
readings/table.press.<engine>.md and prints the summary."""
import json
import pathlib
import sys

R = pathlib.Path(__file__).resolve().parent.parent / "readings"
engine = sys.argv[1]
rows = json.loads((R / f"press.rows.{engine}.json").read_text())
fix = json.loads((R / f"press.fix.{engine}.json").read_text())


def reads(doc):
    out = {}
    for rec in doc["results"]:
        if "error" in rec:
            out[(rec["cell"], "error")] = {"error": rec["error"], "crashed": rec.get("crashed")}
            continue
        for k, v in rec.items():
            if isinstance(v, dict) and ("drawn" in v or "glyphs" in v):
                out[(rec["cell"], k)] = v
    return out


a, b = reads(rows), reads(fix)
lines = [
    f"# The press witness, {engine} ({fix.get('version')})",
    "",
    "Under Reduce Motion, at 2x, a new context per cell. `rows`: v11.3.0 with the WCAG rows 1",
    "to 8 (`9fa168b88`); `fix`: the head (`c897e1ab7` and on). Each figure is the highest ratio",
    "of a drawn glyph pixel to the ground under it, the text shot drawn and then made",
    "transparent.",
    "",
    "| cell | reading | rows | fix | :active | ink on ground (fix) |",
    "|---|---|---|---|---|---|",
]
summary = {}
for key in sorted(set(a) | set(b)):
    cell, reading = key
    x, y = a.get(key, {}), b.get(key, {})
    if reading == "error":
        lines.append(f"| {cell} | error | {x.get('error', '')[:60]} | {y.get('error', '')[:60]} | | |")
        continue
    rx, ry = x.get("drawn"), y.get("drawn")
    mark = lambda r: "none" if r is None else (f"{r} **under 4.5**" if r < 4.5 else f"{r}")
    act = y.get("active")
    lines.append(
        f"| {cell} | {reading} | {mark(rx)} | {mark(ry)} | {act} | {y.get('ink')} on {y.get('ground')} |"
    )
    scheme = "dark" if " dark " in f" {cell} " else "light"
    state = reading.rsplit("-", 1)[1]
    for label, r, rec in (("rows", rx, x), ("fix", ry, y)):
        s = summary.setdefault((scheme, state, label), {"n": 0, "under": 0, "low": None, "inactive": 0})
        if r is None:
            continue
        s["n"] += 1
        s["under"] += r < 4.5
        if state == "press" and rec.get("active") is False:
            s["inactive"] += 1
        if s["low"] is None or r < s["low"][0]:
            s["low"] = (r, cell, reading)

out = ["", "## Summary", "", "| scheme | state | build | reads | under 4.5 | lowest | where | press not engaged |", "|---|---|---|---|---|---|---|---|"]
for (scheme, state, label), s in sorted(summary.items()):
    low = s["low"] or (None, "", "")
    out.append(f"| {scheme} | {state} | {label} | {s['n']} | {s['under']} | {low[0]} | {low[1]} {low[2]} | {s['inactive']} |")
(R / f"table.press.{engine}.md").write_text("\n".join(out[1:] + [""] + lines) + "\n")
print("\n".join(out))
