// One base size: a page that sets only `--ui-base-size` draws every part at that size's
// geometry, whatever its root is.
import { boxes, matrix, run } from "./lib.mjs";
const SCENES = ["parts", "fields", "hit", "dialog", "sheet", "popover", "tooltip", "menu", "options", "toast"];
const same = (a, b) => { const off = []; if (a.length !== b.length) off.push(`count ${a.length} ${b.length}`); a.forEach((x, i) => { const y = b[i]; if (!y) return; const d = Math.max(...["x", "y", "w", "h", "f"].map((k) => Math.abs(x[k] - y[k]))); if (d > 0.6) off.push(`${x.k} ${["x", "y", "w", "h", "f"].map((k) => `${k} ${x[k].toFixed(1)}/${y[k].toFixed(1)}`).join(" ")}`); }); return off; };
const cells = matrix((o, id) => o.theme === "dark" ? [] : SCENES.flatMap((s) => [
    // What a 14px root draws is what glass draws at 14px. The page's own lengths are px.
    ...[14, 20].map((n) => [`${s} base ${n} = root ${n} · ${id}`, o, async (_, open) => { const a = await boxes(await open(`s=${s}&root=${n}px`)); const b = await boxes(await open(`s=${s}&base=${n}px`)); const c = await boxes(await open(`s=${s}`)); const off = same(a, b); return [off.length === 0 && same(b, c).length > 0, { n: a.length, off: off.length, first: off.slice(0, 5) }]; }]),
    [`${s} root 14, base 16 = root 16 · ${id}`, o, async (_, open) => { const a = await boxes(await open(`s=${s}`)); const b = await boxes(await open(`s=${s}&root=14px&base=16px`)); const off = same(a, b); return [off.length === 0, { n: a.length, off: off.length, first: off.slice(0, 5) }]; }],
]));
await run("base", cells);
