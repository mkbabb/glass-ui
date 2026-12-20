// s13/e3probe.mjs <port> [engine]: MEASURE-13 part S, RU-373's `:683` (e3) cause on the spec's own page: at 390, the
// root, its ghosts (::before, ::after), each flex child of the root and of .dock-controls, and the run's window.
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [port, engine = "chromium"] = process.argv.slice(2);
let b;
try {
    b = await pw[engine].launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
    const c = await b.newContext({ viewport: { width: 390, height: 844 } });
    try {
        const p = await c.newPage();
        await p.goto(`http://127.0.0.1:${port}/tests-visual/release-10-1-5/harness.html?scene=seats&fit=0&maxw=360&persistent=1&kinds=${Array(12).fill("icon").join(",")}`);
        await p.waitForFunction(() => window.__ready, null, { timeout: 60000 });
        await p.waitForTimeout(1200);
        const r = await p.evaluate(() => {
            const d = document.querySelector(".glass-dock");
            const bx = (e) => { const q = e.getBoundingClientRect(); return [+q.left.toFixed(1), +q.right.toFixed(1)]; };
            const cs = getComputedStyle(d);
            const ps = (w) => { const s = getComputedStyle(d, w); return { w: s.width, flex: s.flex, display: s.display, cols: s.gridTemplateColumns }; };
            const kids = [...d.children].map((e) => ({ cls: e.className.toString().slice(0, 40), box: bx(e), flex: getComputedStyle(e).flex, display: getComputedStyle(e).display }));
            const ctl = d.querySelector(":scope > .dock-controls");
            const ckids = ctl ? [...ctl.children].map((e) => ({ cls: e.className.toString().slice(0, 50), box: bx(e), flex: getComputedStyle(e).flex, minw: getComputedStyle(e).minWidth })) : [];
            const run = d.querySelector(".dock-run");
            const lay = d.querySelector(".dock-layers"); const layKids = [...lay.children].map((e) => ({ cls: e.className.toString().slice(0, 50), box: bx(e), pos: getComputedStyle(e).position, w: getComputedStyle(e).width, iw: getComputedStyle(e).inlineSize }));
            return { root: bx(d), rootStyle: { display: cs.display, w: cs.width, maxw: cs.maxInlineSize, minw: cs.minInlineSize, ghost: d.style.getPropertyValue("--_dock-ghost"), shed: d.style.getPropertyValue("--_dock-shed") }, before: ps("::before"), after: ps("::after"), kids, ckids, layKids, layStyle: { w: getComputedStyle(lay).width, flex: getComputedStyle(lay).flex, display: getComputedStyle(lay).display, cols: getComputedStyle(lay).gridTemplateColumns }, run: { box: bx(run), cw: run.clientWidth, sw: run.scrollWidth, pad: getComputedStyle(run).paddingInlineStart, whole: run.hasAttribute("data-run-whole"), window: run.style.getPropertyValue("--_dock-run-window") }, lead: bx(document.querySelector('[data-witness="lead"]')), tail: bx(document.querySelector('[data-witness="tail"]')) };
        });
        delete r.kids; delete r.before; delete r.after; console.log(JSON.stringify(r));
    } finally { await c.close(); }
} finally { if (b) await b.close(); }
