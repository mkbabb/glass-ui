// node critic2.mjs <chromium|webkit> <c2|c2base>
import { createRequire } from "node:module"; import { readFileSync } from "node:fs"; import { fileURLToPath } from "node:url";
const here = fileURLToPath(new URL(".", import.meta.url)); const [, , eng, name] = process.argv;
const pw = createRequire(`${here}../trees/${name}/package.json`)("playwright");
const [js, css] = ["w.js", "w.css"].map((f) => readFileSync(`${here}out/${name}/${f}`, "utf8"));
const browser = await pw[eng].launch();
async function cell(label, scene, fn, { box, w = 1440, h = 900, style } = {}) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    try { const p = await ctx.newPage(); p.setDefaultTimeout(4000);
        await p.route("**/*", (r) => { const u = new URL(r.request().url()).pathname; return u === "/w.js" ? r.fulfill({ contentType: "text/javascript; charset=utf-8", body: js }) : u === "/w.css" ? r.fulfill({ contentType: "text/css; charset=utf-8", body: css }) : u === "/" ? r.fulfill({ contentType: "text/html; charset=utf-8", body: '<!doctype html><html><head><link rel="stylesheet" href="/w.css"></head><body><script src="/w.js"></script></body></html>' }) : r.fulfill({ status: 204, body: "" }); });
        await p.goto("http://w.test/"); await p.waitForFunction(() => !!window.w); await p.evaluate(([s, b]) => w.mount(s, b), [scene, box]); if (style) await p.evaluate((s) => { w.q("box").style.cssText += s; }, style); await p.waitForTimeout(200);
        const r = await fn(p); console.log(`${r.pass ? "PASS" : "FAIL"} ${label} ${JSON.stringify(r)}`);
    } catch (e) { console.log(`ERR  ${label} ${String(e).split("\n")[0]}`); } finally { await ctx.close(); }
}
const set = (p, k, v = true) => p.evaluate(([k, v]) => (w.s[k] = v), [k, v]);
const at = (p, n) => p.evaluate((n) => { const r = w.q(n).getBoundingClientRect(); return [r.left + 8, r.top + r.height / 2]; }, n);
const focus = (p) => p.evaluate(() => document.activeElement?.dataset?.p ?? document.activeElement?.tagName);
try {
    for (const [scene, host, spot] of [["figure", "ec", "fig"], ["dialog", "dlg", "dlgp"], ["page", null, null]])
        await cell(`live Sheet opened from ${scene}: a press beside it closes it`, scene, async (p) => {
            if (host) { await set(p, host); await p.waitForTimeout(900); }
            await p.click('[data-p="sheett"]'); await p.waitForTimeout(900); const open = await p.evaluate(() => w.s.sheet);
            const [x, y] = spot ? await at(p, spot) : [500, 700]; const hit = await p.evaluate(([x, y]) => document.elementFromPoint(x, y)?.dataset?.p, [x, y]);
            await p.mouse.click(x, y); await p.waitForTimeout(500); const st = await p.evaluate(() => ({ ...w.s }));
            return { pass: open && !st.sheet && (!host || st[host]), open, hit, sheet: st.sheet, host: host && st[host] }; });
    await cell("a Dialog with an autofocus field gives focus back to its trigger", "auto", async (p) => { await p.focus('[data-p="dlgt"]'); await p.keyboard.press("Enter"); await p.waitForTimeout(800); const inside = await focus(p); await p.keyboard.press("Escape"); await p.waitForTimeout(800); const back = await focus(p); return { pass: back === "dlgt", inside, back }; });
    await cell("a Dialog kept in the page (unmountOnHide false) is raised and pressed at each open", "kept", async (p) => { const r = []; for (let i = 0; i < 2; i++) { await set(p, "dlg"); await p.waitForTimeout(700); r.push(await p.evaluate(() => { const b = w.q("dlgin").getBoundingClientRect(); return [w.q("dlg").closest("[popover]")?.matches(":popover-open") ?? null, document.elementFromPoint(b.x + 9, b.y + 9)?.dataset?.p]; })); await p.keyboard.press("Escape"); await p.waitForTimeout(700); r.push(await p.evaluate(() => [w.s.dlg, document.elementFromPoint(700, 450)?.tagName])); } return { pass: r[0][1] === "dlgin" && r[2][1] === "dlgin", r }; });
    await cell("a tall Dialog scrolled: its painted boxes", "tall", async (p) => { await set(p, "dlg"); await p.waitForTimeout(800); return p.evaluate(() => { const d = w.q("dlg"); const f = (x) => { const c = getComputedStyle(d, x); return c.content === "none" ? null : [c.position, c.inset, c.height, c.backgroundImage.slice(0, 40), c.boxShadow.slice(0, 40)]; }; return { pass: true, before: f("::before"), after: f("::after"), h: d.clientHeight, sh: d.scrollHeight, sw: d.scrollWidth - d.clientWidth }; }); });
    for (const [box, style, as] of [["popover", "", "a small native popover"], ["dialog", "", "a small native dialog"], ["popover", ";backdrop-filter:blur(8px)", "a small frosted native popover"], ["dialog", ";backdrop-filter:blur(8px)", "a small frosted native dialog"]]) for (const k of ["sel", "menu", "tip", "pop"])
        await cell(`${k} opened in ${as} is seen whole`, "parts", async (p) => { await set(p, k); await p.waitForTimeout(800); const r = await p.evaluate((k) => w.seen(k), k); return { pass: !!r && r.share >= 90 && r.h >= Math.min(r.scroll, 100), ...r }; }, { box, style });
} finally { await browser.close(); }
