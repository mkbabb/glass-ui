// node cap.mjs <port> <name> [page,page] : each dock demo page in light and dark, one seat at rest, hovered,
// pressed and focused by the keyboard, with every box that paints on the dock and its seats.
import { createRequire } from "node:module";
import { writeFileSync, mkdirSync } from "node:fs";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("@playwright/test");
const [port, name, only] = process.argv.slice(2);
const dir = new URL("./shots/", import.meta.url).pathname; mkdirSync(dir, { recursive: true });
const PAGES = only ? only.split(",") : ["canvas-tools", "nav", "pager", "transport", "rail", "figure-tools", "chrome", "capsule", "dials", "corner-controls", "action-row"];
const read = (el) => {
  const clear = (c) => /, 0\)$|\/ 0\)$/.test(c) || c === "transparent";
  const out = [];
  for (const e of [el, ...el.querySelectorAll("*")]) for (const ps of [null, "::before", "::after"]) {
    const s = getComputedStyle(e, ps); if (ps && (s.content === "none" || s.content === "normal")) continue;
    if (s.visibility === "hidden" || +s.opacity === 0) continue;
    const q = e.getBoundingClientRect(); if (!ps && q.width * q.height === 0) continue;
    const bw = parseFloat(s.borderTopWidth) || 0, ow = s.outlineStyle === "none" ? 0 : parseFloat(s.outlineWidth);
    const sh = s.boxShadow === "none" ? [] : s.boxShadow.split(/,(?![^(]*\))/).map((x) => x.trim()).filter((x) => !/, 0\)|\/ 0\)/.test(x) && !/ 0px 0px 0px 0px/.test(x));
    const o = {};
    if (!clear(s.backgroundColor) || (s.backgroundImage !== "none")) { o.fill = clear(s.backgroundColor) ? s.backgroundImage.slice(0, 60) : s.backgroundColor; o.clip = s.backgroundClip; o.pad = s.padding; }
    if (sh.length) o.shadow = sh; if (bw && !clear(s.borderTopColor)) o.border = bw + " " + s.borderTopColor;
    if (ow) o.outline = `${ow} ${s.outlineColor} at ${s.outlineOffset}`;
    if (!Object.keys(o).length) continue;
    out.push({ el: e.tagName.toLowerCase() + "." + (e.getAttribute("class") ?? "").slice(0, 70) + (ps ?? ""), box: [q.width, q.height].map((v) => +v.toFixed(1)).join("x"), r: s.borderRadius, ...o });
  }
  return out;
};
const eng = process.env.ENGINE ?? "chromium"; const b = await pw[eng].launch(); const out = {};
try {
  for (const page of PAGES) for (const scheme of ["light", "dark"]) {
    const c = await b.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: scheme, deviceScaleFactor: 2 });
    const key = `${page}-${scheme}`; const o = (out[key] = {});
    try {
      const p = await c.newPage(); p.setDefaultTimeout(5000);
      await p.goto(`http://localhost:${port}/dock/${page}`, { waitUntil: "load", timeout: 40000 });
      await p.locator("main .glass-dock").first().waitFor({ timeout: 20000 }); await p.waitForTimeout(900);
      const d = p.locator("main .glass-dock").first(); await d.scrollIntoViewIfNeeded();
      const shot = async (k) => { const q = await d.boundingBox(); await p.screenshot({ path: `${dir}${name}-${key}-${k}.png`, clip: { x: Math.max(0, q.x - 16), y: Math.max(0, q.y - 16), width: Math.min(q.width + 32, 1280), height: Math.min(q.height + 32, 640) } }); };
      o.cls = await d.getAttribute("class"); o.dock = await d.evaluate((e) => { const q = e.getBoundingClientRect(), pl = e.querySelector(".dock-plate"); return { box: [q.width, q.height], r: getComputedStyle(pl ?? e).borderRadius }; });
      o.rest = await d.evaluate(read); await shot("rest");
      const q = await d.boundingBox(); await p.mouse.move(q.x + q.width / 2, q.y + q.height / 2, { steps: 4 }); await p.waitForTimeout(1200);
      o.open = await d.evaluate(read); await shot("open");
      const cur = d.locator('[aria-current]:not([aria-current="false"]), [aria-pressed="true"], [data-active]').filter({ visible: true });
      const any = d.locator("[data-glass-dock-seat], .dock-icon-button, .dock-tab-button, .dock-trigger").filter({ visible: true });
      const t = (await cur.count()) ? cur.last() : any.last(); o.seat = await t.evaluate((e) => e.outerHTML.slice(0, 160)).catch((e) => String(e).slice(0, 80));
      const n = await any.count();
      if (n) { await any.first().hover({ force: true }).catch(() => {}); await p.waitForTimeout(400); o.hover = await any.first().evaluate(read); await shot("hover"); }
      await t.hover({ force: true }).catch(() => {}); await p.mouse.down(); await p.waitForTimeout(250); o.press = await t.evaluate(read); await shot("press");
      await p.mouse.move(5, 5); await p.mouse.up();
      await d.locator("button, a, [tabindex]").first().focus().catch(() => {}); await p.keyboard.press("Shift+Tab"); await p.keyboard.press("Tab"); await p.waitForTimeout(700);
      for (let i = 0; i < 14 && !(await t.evaluate((e) => e === document.activeElement || e.contains(document.activeElement)).catch(() => true)); i++) await p.keyboard.press("Tab");
      await p.waitForTimeout(500); o.focus = await t.evaluate(read).catch(() => null); o.focused = await p.evaluate(() => document.activeElement?.outerHTML.slice(0, 120)); await shot("focus");
    } catch (e) { o.err = String(e).slice(0, 200); } finally { await c.close(); }
  }
} finally { await b.close(); }
writeFileSync(`${dir}${name}.json`, JSON.stringify(out, null, 1)); console.log(name, Object.entries(out).map(([k, v]) => k + (v.err ? " ERR " + v.err : "")).join("\n"));
