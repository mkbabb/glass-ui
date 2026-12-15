// cellsw12.mjs <chromium|webkit> <label=wdist,...> <out.json> [--only edge,asa,hidden,q33]: MEASURE-12 part H.3, the cells on
// the invitation-form page (m12/wpage, built by m12/build12.sh over a tree into wdist-<label>), one browser per run, a
// context per cell, closed in finally; WebKit 2287.
//   edge    RU-254 (with M16 and C7) and RU-311. Six pages at 390 fine, mounted folded, light and dark, a static dock (the
//           site's `backdrop-mode="static"`) and a live one (`bd=live`). The edge colour is the plate's computed
//           border-top-color, read folded at rest, open at rest and on every frame of an open and a fold; each token it
//           may take is resolved by a probe element inside the dock (`color: var(--token)`). Forms:
//             one      `--dock-plate-expanded-border` alone (a single knob): wanted, folded, a static dock's end in the
//                      dock's hairline (`--glass-border-dock`) and a live dock's in `--glass-border-floating`; open, the
//                      knob's colour;
//             mix      both knobs a translucent `color-mix()` (RU-254's WebKit cell);
//             rel      both knobs a relative colour in daraksha's form, `oklch(from var(--foreground) l c h / 0.618)` (C7);
//             tokens   neither knob, `--glass-border-dock` and `--glass-border-floating` each a translucent `color-mix()`
//                      (RU-311's cell (c): the lerp's two arms);
//           for mix, rel and tokens: the page alive through the fold and the open (a page that crashes ends the cell
//           with its error), the edge painted (an alpha above 0) in every frame.
//   asa     RU-307: a seat passed `as="a"` and `href` (the page seats and Home) renders an anchor host with its `href`
//           and `aria-current` and no `type`; a seat with no `as` (the song) stays a `button` with `type="button"`.
//   hidden  RU-279 (M4): twelve pages at 390, a current element hidden by the page's own `display: none` outside any
//           DockLayer: page 3 current and at rest, page 8 hidden by the page, then `aria-current` moved to page 8; read
//           where the run rests (its offset against page 8's, page 3's and the range) and which seat holds the tab stop.
//           Read against v11.2.2's build in the same cell.
//   q33     RU-299 (C4): six pages at 390, mounted folded, Home and its divider in #persistent and the page's #collapsed
//           face: the folded dock's showing items (A, as built) and with `q33=b` (the narrow (B): where the dock fills
//           #collapsed the folded face shows it alone, the persistent seats appear as the dock opens), folded and open.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [eng, labels, outFile] = a;
const ONLY = a.includes("--only") ? a[a.indexOf("--only") + 1].split(",") : ["edge", "asa", "hidden", "q33"];
const DIST = Object.fromEntries(labels.split(",").map((kv) => kv.split("=")));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = [];
const say = (s) => console.log(s);
const b = await pw[eng].launch(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
const ctxFor = async (dist, o = {}) => {
    const c = await b.newContext({ viewport: { width: o.w ?? 390, height: 844 }, colorScheme: o.dark ? "dark" : "light" });
    await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); return existsSync(f) ? r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : r.fulfill({ status: 404, body: "" }); });
    return c;
};
const open = async (c, q) => { const p = await c.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(String(e).slice(0, 160))); p.on("crash", () => errs.push("page crashed")); await p.goto(`http://w.test/?${q}`); await p.waitForFunction(() => !!window.__root?.querySelector(".glass-dock"), null, { timeout: 15000 }); await p.mouse.move(2, 2); await sleep(1100); return [p, errs]; };
const EDGE = () => {
    const root = window.__root.querySelector(".glass-dock"); const plate = root.querySelector(":scope > .dock-plate");
    const probe = (v) => { const d = document.createElement("span"); d.style.color = `var(${v})`; root.appendChild(d); const c = getComputedStyle(d).color; d.remove(); return c; };
    return { open: root.classList.contains("expanded"), t: root.style.getPropertyValue("--dock-expand-t"), edge: getComputedStyle(plate).borderTopColor, hair: probe("--glass-border-dock"), floating: probe("--glass-border-floating"), knob: probe("--dock-plate-expanded-border") };
};
// a computed colour as [r, g, b, a] in 0..255 and 0..1, from rgb(), rgba() or color(srgb ...)
const rgba = (c) => { let m = /^rgba?\(([^)]+)\)/.exec(c); if (m) { const v = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat); return [v[0], v[1], v[2], v[3] ?? 1]; } m = /^color\(srgb ([^)]+)\)/.exec(c); if (m) { const [rgb, al] = m[1].split("/"); const v = rgb.trim().split(/\s+/).map((x) => parseFloat(x) * 255); return [v[0], v[1], v[2], al ? parseFloat(al) : 1]; } return null; };
const same = (a, b) => { const x = rgba(a), y = rgba(b); return !!x && !!y && x.slice(0, 3).every((v, i) => Math.abs(v - y[i]) <= 1.5) && Math.abs(x[3] - y[3]) <= 0.01; };
const alphaOf = (c) => { const m = /rgba?\(([^)]+)\)/.exec(c) || /color\(srgb ([^)]+)\)/.exec(c) || /oklch\(([^)]+)\)/.exec(c); if (!m) return null; const s = m[1].split("/"); return s.length > 1 ? parseFloat(s[1]) : (m[1].split(/[ ,]+/).filter(Boolean).length === 4 ? parseFloat(m[1].split(/[ ,]+/).filter(Boolean)[3]) : 1); };
try {
    for (const [label, dist] of Object.entries(DIST)) {
        if (ONLY.includes("edge")) {
            const FORMS = {
                one: { "--dock-plate-expanded-border": "rgb(200 0 0)" },
                mix: { "--dock-plate-expanded-border": "color-mix(in srgb, rgb(200 0 0) 50%, transparent)", "--dock-plate-collapsed-border": "color-mix(in srgb, rgb(0 0 200) 50%, transparent)" },
                rel: { "--dock-plate-expanded-border": "oklch(from var(--foreground) l c h / 0.618)", "--dock-plate-collapsed-border": "oklch(from var(--foreground) l c h / 0.618)" },
                tokens: { "--glass-border-dock": "color-mix(in srgb, rgb(0 120 0) 40%, transparent)", "--glass-border-floating": "color-mix(in srgb, rgb(120 0 120) 40%, transparent)" },
            };
            for (const [form, vars] of Object.entries(FORMS)) for (const bd of ["static", "live"]) for (const dark of [false, true]) {
                const c = await ctxFor(dist, { dark });
                const rec = { cell: "edge", label, eng, form, bd, scheme: dark ? "dark" : "light" };
                try {
                    const [p, errs] = await open(c, `n=6&mount=closed&compact=0${bd === "live" ? "&bd=live" : ""}${dark ? "&scheme=dark" : ""}`);
                    await p.evaluate((vars) => { const r = window.__root.querySelector(".glass-dock"); for (const [k, v] of Object.entries(vars)) r.style.setProperty(k, v); }, vars);
                    await sleep(300);
                    const folded = await p.evaluate(EDGE);
                    const frames = [];
                    const tick = p.evaluate(() => new Promise((res) => { const f = []; const t0 = performance.now(); const step = () => { const root = window.__root.querySelector(".glass-dock"); f.push({ t: +(performance.now() - t0).toFixed(1), e: getComputedStyle(root.querySelector(":scope > .dock-plate")).borderTopColor, x: root.style.getPropertyValue("--dock-expand-t") }); if (performance.now() - t0 < 1400) requestAnimationFrame(step); else res(f); }; requestAnimationFrame(step); }));
                    const box = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
                    await p.mouse.move(box.x, box.y); await sleep(700);
                    const opened = await p.evaluate(EDGE);
                    await p.mouse.move(2, 2); await p.mouse.down(); await p.mouse.up();
                    frames.push(...(await tick));
                    await sleep(500);
                    const refolded = await p.evaluate(EDGE);
                    rec.folded = folded; rec.opened = opened; rec.refolded = refolded; rec.errors = errs;
                    rec.unpainted = frames.filter((f) => { const al = alphaOf(f.e); return al !== null && al <= 0; }).length;
                    rec.frames = frames.length;
                    if (form === "one") {
                        const want = bd === "static" ? folded.hair : folded.floating;
                        rec.wantFolded = bd === "static" ? "the dock's hairline (--glass-border-dock)" : "--glass-border-floating";
                        rec.pass = same(folded.edge, want) && same(opened.edge, opened.knob);
                    } else rec.pass = !errs.length && rec.unpainted === 0;
                    say(`${eng} ${label} edge ${form} ${bd} ${rec.scheme}: folded ${folded.edge} (hairline ${folded.hair}, floating ${folded.floating}), open ${opened.edge} (knob ${opened.knob}); ${frames.length} frames, unpainted ${rec.unpainted}; errors ${errs.length ? errs.join(" | ") : "none"} -> ${rec.pass ? "pass" : "FAIL"}`);
                } catch (e) { rec.error = String(e).slice(0, 200); rec.pass = false; say(`${eng} ${label} edge ${form} ${bd} ${rec.scheme}: ERROR ${rec.error}`); }
                finally { out.push(rec); await c.close().catch(() => {}); }
            }
        }
        if (ONLY.includes("asa")) {
            const c = await ctxFor(dist);
            try {
                const [p] = await open(c, "n=6&mount=open&compact=0&cur=2");
                const r = await p.evaluate(() => { const root = window.__root.querySelector(".glass-dock"); const host = (sel) => { const e = root.querySelector(sel); return e ? { tag: e.tagName.toLowerCase(), href: e.getAttribute("href"), current: e.getAttribute("aria-current"), type: e.getAttribute("type") } : null; }; return { page: host('[data-page="2"]'), home: host('[data-testid="home"]'), song: host('[data-testid="song"]') }; });
                const okA = (h) => h && h.tag === "a" && !!h.href && h.type === null;
                const pass = okA(r.page) && r.page.current === "true" && okA(r.home) && r.song?.tag === "button" && r.song?.type === "button";
                out.push({ cell: "asa", label, eng, ...r, pass });
                say(`${eng} ${label} asa: page seat ${JSON.stringify(r.page)}, Home ${JSON.stringify(r.home)}, song ${JSON.stringify(r.song)} -> ${pass ? "pass" : "FAIL"}`);
            } finally { await c.close(); }
        }
        if (ONLY.includes("hidden")) {
            const c = await ctxFor(dist);
            try {
                const [p] = await open(c, "n=12&mount=open&compact=0&cur=3");
                await p.evaluate(() => window.__dock?.keepOpen()); await sleep(900);
                const before = await p.evaluate(() => +window.__root.querySelector(".glass-dock .dock-run").scrollLeft.toFixed(2));
                await p.evaluate(() => { const s = window.__root.querySelector('[data-page="8"]'); s.style.display = "none"; });
                await sleep(400);
                await p.evaluate(() => window.__setCur(8)); await sleep(1500);
                const r = await p.evaluate(() => { const run = window.__root.querySelector(".glass-dock .dock-run"); const tab = run.querySelector('[data-page][tabindex="0"]'); return { pos: +run.scrollLeft.toFixed(2), max: run.scrollWidth - run.clientWidth, tabStop: tab ? tab.getAttribute("data-page") : null, cur: window.__cur() }; });
                out.push({ cell: "hidden", label, eng, before, ...r });
                say(`${eng} ${label} hidden: page 3 current at offset ${before}; page 8 hidden by the page, then made current: the run rests at ${r.pos} (of ${r.max}), the tab stop on page ${r.tabStop}`);
            } finally { await c.close(); }
        }
        if (ONLY.includes("q33")) {
            for (const form of ["a", "b"]) {
                const c = await ctxFor(dist);
                try {
                    const [p] = await open(c, `n=6&mount=closed&compact=0&cur=3${form === "b" ? "&q33=b" : ""}`);
                    const shows = () => p.evaluate(() => { const root = window.__root.querySelector(".glass-dock"); const P = root.getBoundingClientRect(); return [...root.querySelectorAll("[data-glass-dock-seat], [role=separator], .dock-separator, [data-testid=face]")].filter((e) => { const r = e.getBoundingClientRect(); let o = 1; for (let n = e; n && n !== root; n = n.parentElement) o *= +getComputedStyle(n).opacity; return r.width > 0.5 && r.height > 0.5 && o > 0.5 && getComputedStyle(e).visibility !== "hidden" && r.right > P.left && r.left < P.right; }).map((e) => e.getAttribute("data-testid") || e.getAttribute("aria-label") || e.className.toString().split(" ")[0]); });
                    const folded = await shows();
                    const box = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
                    await p.mouse.move(box.x, box.y); await sleep(900);
                    const opened = await shows();
                    out.push({ cell: "q33", label, eng, form, folded, opened });
                    say(`${eng} ${label} q33 (${form.toUpperCase()}): folded shows [${folded.join(", ")}]; open shows [${opened.join(", ")}]`);
                } finally { await c.close(); }
            }
        }
    }
} finally { await b.close(); }
writeFileSync(outFile, JSON.stringify(out, null, 1));
