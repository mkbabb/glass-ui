// boxes12.mjs <dist-dir> <width> <query> [coarse]: MEASURE-12 part H, a one-cell read of the invitation-form page's dock
// boxes at rest (root, plate, capsule plate, each region's margin box, the run's port, `--_dock-shed`), the dock open.
// One browser, one context, closed in finally. For the prototype's debugging and the record's printed boxes.
import { readFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium } = require("playwright");
const [, , dist, width, query = "n=6&mount=open&compact=0&capn=2", coarse = "1"] = process.argv;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const b = await chromium.launch();
try {
    const c = await b.newContext({ viewport: { width: +width, height: 844 }, ...(coarse === "1" ? { hasTouch: true, isMobile: true } : {}) });
    await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); return existsSync(f) ? r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : r.fulfill({ status: 404, body: "" }); });
    const p = await c.newPage();
    await p.goto(`http://w.test/?${query}`); await p.waitForTimeout(1500);
    console.log(JSON.stringify(await p.evaluate(() => {
        const root = document.querySelector(".glass-dock"); const bx = (e) => { if (!e) return null; const r = e.getBoundingClientRect(), s = getComputedStyle(e); return [+r.left.toFixed(2), +r.width.toFixed(2), s.marginLeft, s.marginRight]; };
        const run = root.querySelector(".dock-run.is-active");
        return { cls: root.className, root: bx(root), pad: getComputedStyle(root).paddingLeft + " " + getComputedStyle(root).paddingRight, shed: root.style.getPropertyValue("--_dock-shed"), plate: bx(root.querySelector(":scope > .dock-plate")), cap: bx(root.querySelector(".dock-capsule-plate")), regions: [...root.querySelectorAll(":scope > .dock-controls > *")].map((e) => [e.className.split(" ").slice(0, 2).join("."), bx(e)]), run: bx(run), runPad: getComputedStyle(run).paddingLeft, runCW: run.clientWidth, window: run.style.getPropertyValue("--_dock-run-window"), whole: run.hasAttribute("data-run-whole"), parent: bx(root.parentElement) };
    })));
} finally { await b.close(); }
