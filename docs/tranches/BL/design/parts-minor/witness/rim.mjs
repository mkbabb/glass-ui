// The progress rim draws as much as its value, on both edges, from the side the page reads from;
// and a `dir` passed to a part wins over the page's.
import { matrix, run } from "./lib.mjs";
const cut = (c) => { const m = /^inset\(([^)]*?)(?: round .*)?\)$/.exec(c); if (!m) return c; const v = m[1].split(" ").map(parseFloat); return [v[0], v[1] ?? v[0], v[2] ?? v[0], v[3] ?? v[1] ?? v[0]].map((x) => Math.round(x)).join(" "); };
await run("rim", matrix((o, id) => [
    ...["ltr", "rtl"].map((dir) => [`rim ${dir} ${id}`, { ...o, q: `s=rim&dir=${dir}` }, async (page) => {
        const d = Object.fromEntries((await page.$$eval("[data-rim]", (e) => e.map((x) => [x.dataset.rim, getComputedStyle(x.querySelector(".scroll-progress-rim__stroke, .scroll-progress-rim__fill")).clipPath]))).map(([k, c]) => [k, cut(c)]));
        const want = (v) => (dir === "ltr" ? `0 ${100 - v * 100} 0 0` : `0 0 0 ${100 - v * 100}`);
        return [Object.keys(d).length === 6 && Object.entries(d).every(([k, c]) => c === want(+k.split(" ")[1])), d];
    }]),
    [`dir passed ${id}`, { ...o, q: "s=dirs" }, async (page) => { const d = await page.$$eval("[data-d]", (e) => Object.fromEntries(e.map((x) => [x.dataset.d, getComputedStyle(x).direction]))); return [Object.keys(d).length === 6 && Object.values(d).every((x) => x === "rtl"), d]; }],
]));
