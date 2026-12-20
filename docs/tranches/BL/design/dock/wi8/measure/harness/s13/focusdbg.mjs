// s13/focusdbg.mjs <port>: MEASURE-13 part S. What `cells13 waits`' focus case reaches on w-pill: the element its
// `locator.focus()` takes, whether focus lands, and whether the dock opens; then the same by Tab from the page.
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [port] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let b;
try {
    b = await pw.chromium.launch({ headless: true });
    const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
    try {
        const p = await c.newPage();
        const sel = "[data-testid=w-pill]";
        await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=w-pill`); await p.waitForSelector(sel); await p.mouse.move(4, 890); await sleep(900);
        const first = await p.evaluate((s) => { const e = document.querySelector(`${s} [data-glass-dock-seat], ${s} button`); return e ? { tag: e.tagName, cls: e.className.toString().slice(0, 60), inert: !!e.closest("[inert]"), rects: e.getClientRects().length } : null; }, sel);
        await p.locator(`${sel} [data-glass-dock-seat], ${sel} button`).first().focus().catch((x) => console.log("focus threw", String(x).slice(0, 80)));
        await sleep(300);
        const after = await p.evaluate((s) => ({ active: document.activeElement?.tagName + "." + (document.activeElement?.className?.toString?.() ?? "").slice(0, 40), inDock: !!document.querySelector(s)?.contains(document.activeElement), expanded: document.querySelector(s).classList.contains("expanded") }), sel);
        console.log("first match", JSON.stringify(first), "| after focus()", JSON.stringify(after));
        await sleep(900);
        console.log("900 ms later expanded", await p.evaluate((s) => document.querySelector(s).classList.contains("expanded"), sel));
    } finally { await c.close(); }
} finally { if (b) await b.close(); }
