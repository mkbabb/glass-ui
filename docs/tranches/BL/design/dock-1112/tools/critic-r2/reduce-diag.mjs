// reduce-diag.mjs <chromium|webkit> <cell> <out.json>: under Reduce Motion, every frame of
// the fold and the open on stack3 and cure2: each direct `.dock-plate` child of the root
// (a fade copy included) with its copy mark, opacity and painted leading and trailing
// corners, and the capsule plates the same. One browser; a context per tree; all closed in finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const [engine, cell, out] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/c1";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const SAMPLE = () => {
    const dock = document.querySelector(".glass-dock");
    const px = (s) => parseFloat(s);
    const two = (s) => { const p = s.split(" "); return [px(p[0]), px(p.at(-1))]; };
    const paint = (el) => {
        const cs = getComputedStyle(el);
        const c = { ss: two(cs.borderStartStartRadius), se: two(cs.borderStartEndRadius), es: two(cs.borderEndStartRadius), ee: two(cs.borderEndEndRadius) };
        const ow = el.offsetWidth || 1, oh = el.offsetHeight || 1;
        const f = Math.min(1, ow / (c.ss[0] + c.se[0] || 1), ow / (c.es[0] + c.ee[0] || 1), oh / (c.ss[1] + c.es[1] || 1), oh / (c.se[1] + c.ee[1] || 1));
        const r = el.getBoundingClientRect();
        const p = (k) => +Math.min(c[k][0] * f * (r.width / ow), c[k][1] * f * (r.height / oh)).toFixed(1);
        // The opacity the copy paints at: its own times each ancestor's up to the document.
        let o = 1; for (let a = el; a; a = a.parentElement) o *= +getComputedStyle(a).opacity;
        const host = el.closest("[data-copy]");
        const par = el.parentElement;
        return `${el.closest("[data-copy]") ? "copy" : "real"}${el.classList.contains("dock-capsule-plate") ? "-cap" : ""} eff${o.toFixed(2)} vis:${cs.visibility[0]} ss${p("ss")} se${p("se")} w${r.width.toFixed(0)} raw:${cs.borderStartStartRadius} parent:${par?.className?.toString().slice(0, 40)}/${par?.getAttribute("data-capsule") === null ? "" : "cap"}`;
    };
    const plates = [...document.querySelectorAll(".dock-plate")].filter((el) => dock.contains(el) || el.closest("[data-copy]"));
    return `${dock.hasAttribute("data-morphing") ? "m" : dock.classList.contains("expanded") ? "e" : "c"} ${dock.getAttribute("data-fading") ?? ""} | ` + [...document.querySelectorAll(".dock-plate")].map(paint).join(" || ");
};
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const res = { engine, version: browser.version(), cell, trees: {} };
try {
    for (const tree of ["stack3", "cure2"]) {
        const dist = join(TREE, `cpage2-dist-${tree}`);
        const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 }, reducedMotion: "reduce" });
        try {
            await ctx.route("http://page.local/**", (route) => {
                let p = new URL(route.request().url()).pathname.replace(/^\/page\//, "") || "index.html";
                const f = join(dist, p);
                return existsSync(f) ? route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : route.fulfill({ status: 404, body: "" });
            });
            const page = await ctx.newPage();
            await page.goto(`http://page.local/page/?cell=${cell}`);
            await page.waitForFunction(() => window.__ready === true);
            await sleep(700);
            await page.evaluate((src) => { const read = new Function(`return (${src})()`); window.__f = []; window.__on = true; const t = () => { window.__f.push(read()); if (window.__on) requestAnimationFrame(t); }; requestAnimationFrame(t); }, SAMPLE.toString());
            await sleep(60);
            await page.click("[data-testid=away]");
            await sleep(700);
            const fold = await page.evaluate(() => { window.__on = false; return window.__f; });
            res.trees[tree] = { fold };
        } finally { await ctx.close(); }
    }
} finally { await browser.close(); }
writeFileSync(out, JSON.stringify(res, null, 2));
for (const [t, v] of Object.entries(res.trees)) { console.log("==", t); let prev = ""; for (const l of v.fold) { if (l !== prev) console.log(l); prev = l; } }
