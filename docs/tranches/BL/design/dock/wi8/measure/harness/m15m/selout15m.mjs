// selout15m.mjs <port> <label>: MEASURE-15 part M. The published case release-11-1-1.spec.ts:86 "outside" on a phone: a dock Select opened by a
// tap, then a tap at (195, 300). Prints the list's box, what lies under that point, and the list's state after it; then a tap at (195, 700).
import { createRequire } from "node:module";
const { chromium } = createRequire(process.env.TREE + "/package.json")("@playwright/test"); const [port, lab] = process.argv.slice(2); const b = await chromium.launch();
try { for (const y of [300, 700, 60]) for (const wait of [700, 1500]) { const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true }); try { const p = await c.newPage();
    await p.goto(`http://127.0.0.1:${port}/tests-visual/release-11-1-1/exits-harness.html`); await p.locator("body[data-ready='1']").waitFor({ state: "attached" }); await p.waitForTimeout(300);
    const t = await p.locator('[data-testid="x-select"]').boundingBox(); await p.touchscreen.tap(t.x + t.width / 2, t.y + t.height / 2);
    const s = '[data-testid="x-select-content"]'; await p.locator(`${s}[data-state="open"]`).waitFor(); await p.waitForTimeout(wait);
    const box = await p.locator(s).boundingBox(); const under = await p.evaluate((y) => { const d = (e) => e && `${e.tagName}.${String(e.className?.baseVal ?? e.className).slice(0, 60)}[${e.getAttribute("data-testid") ?? ""}]`; window.__ev = []; for (const k of ["pointerdown", "pointerup", "click", "touchstart"]) addEventListener(k, (e) => window.__ev.push([k, d(e.target), e.defaultPrevented]), true); const e = document.elementFromPoint(195, y); return [d(e), d(e?.parentElement), getComputedStyle(document.body).pointerEvents]; }, y);
    await p.touchscreen.tap(195, y); await p.waitForTimeout(900);
    const after = await p.evaluate((s) => { const e = document.querySelector(s); return [e?.dataset.state ?? "gone", document.querySelector(".glass-dock")?.className.slice(0, 80), window.__ev]; }, s);
    console.log(`${lab} tap y=${y} after ${wait} ms: trigger ${JSON.stringify(t)} list ${JSON.stringify(box)} under ${JSON.stringify(under)} -> ${JSON.stringify(after)}`);
} finally { await c.close(); } } } finally { await b.close(); }
