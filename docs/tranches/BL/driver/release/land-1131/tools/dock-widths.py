#!/usr/bin/env python3
"""dock-widths.py: tools/dock-cells.mjs reads each cell at 1440 (a mouse) and 390 (touch),
and a cell with no scheme of its own in light and in dark, as the landing's brief asks of
each row's witnesses; the critic's copy read 1280 and mostly light."""
import pathlib

p = pathlib.Path(__file__).resolve().parent / "dock-cells.mjs"
s = p.read_text()
old_loop = """    for (const [name, q] of cells) {
        const id = `${name} | ${q.mode ?? "live"} | ${q.theme ?? "light"}`;
        const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "no-preference" });"""
new_loop = """    const VIEW = {
        1440: { viewport: { width: 1440, height: 900 } },
        390: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
    };
    const runs = [];
    for (const [name, q0] of cells)
        for (const theme of q0.theme ? [q0.theme] : ["light", "dark"])
            for (const w of ["1440", "390"]) runs.push([name, { ...q0, theme }, w]);
    for (const [name, q, w] of runs) {
        const id = `${name} | ${q.mode ?? "live"} | ${q.theme} | ${w}`;
        const ctx = await browser.newContext({ ...VIEW[w], reducedMotion: "no-preference" });"""
assert s.count(old_loop) == 1
s = s.replace(old_loop, new_loop)
s = s.replace(
    "// Each cell gets a fresh context; the browser and every context close in finally.",
    "// Each cell is read at 1440 (a mouse) and 390 (touch), and a cell with no scheme of its own\n"
    "// in light and in dark. Each gets a fresh context; the browser and every context close in\n"
    "// finally.",
)
p.write_text(s)
print("dock-cells.mjs: 1440 and 390, light and dark")
