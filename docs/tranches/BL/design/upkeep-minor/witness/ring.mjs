// --focus-ring-offset: as it was, and set on its own. --shadow-card: the same shadow, still following --glass-shadow-resting, whose release from it is 12.0.0 row.
import { run } from "./lib.mjs"; const cells = [];
for (const t of ["light", "dark"]) for (const w of [390, 1440]) {
    cells.push([`ring/${t}/${w}`, { s: "ring", t, w }, async (page) => {
        const read = (n) => page.locator(`[data-p="${n}"]`).evaluate(async (e) => { e.focus({ focusVisible: true }); await new Promise((r) => setTimeout(r, 500)); const c = getComputedStyle(e); return `${c.outlineStyle} ${c.outlineWidth} ${c.outlineOffset}`; });
        const ring = await read("ring"), own = await read("own"); return [/2px$/.test(ring) && /5px$/.test(own), { ring, own }];
    }]);
    cells.push([`shadow/${t}/${w}`, { s: "ring", t, w }, async (page) => {
        const d = await page.evaluate(async () => { const settle = () => new Promise((r) => setTimeout(r, 900)); const card = document.querySelector('[data-p="card"]'), root = document.documentElement; const s = () => getComputedStyle(card).boxShadow; const layers = (v) => v.split(/,(?![^(]*\))/).map((x) => x.trim()); const rest = s(); root.style.setProperty("--glass-shadow-resting", "0 0 9px 9px red"); await settle(); const follows = s() !== rest; root.style.removeProperty("--glass-shadow-resting"); await settle(); root.style.setProperty("--shadow-card", "0 0 #0000"); await settle(); const flat = s(); return { last: layers(rest).at(-1), whole: rest, follows, flat: layers(flat).at(-1) }; });
        return [/ 4px 20px 0px$/.test(d.last) && d.follows && / 0px 0px 0px 0px$/.test(d.flat), d];
    }]);
}
await run("ring", cells);
