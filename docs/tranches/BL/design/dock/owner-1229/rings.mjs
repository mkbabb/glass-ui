// node rings.mjs <port> <name>: the canvas tools' current seat in light and dark, at rest and under a pointer, with every box that paints on it.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("@playwright/test");
const [port, name] = process.argv.slice(2);
const dir = new URL(".", import.meta.url).pathname;
const b = await pw.chromium.launch(); const out = {};
try {
  for (const scheme of ["light", "dark"]) {
    const c = await b.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: scheme, deviceScaleFactor: 2 });
    try {
      const p = await c.newPage();
      await p.goto(`http://localhost:${port}/dock/canvas-tools`, { waitUntil: "load" }); await p.waitForTimeout(1500);
      const docks = p.locator("main .glass-dock"); const n = await docks.count();
      const d = docks.first(); await d.scrollIntoViewIfNeeded();
      const read = () => d.evaluate((el) => {
        const r = (x) => { const q = x.getBoundingClientRect(); return [q.width, q.height].map((v) => +v.toFixed(1)).join("x"); };
        const o = [];
        for (const e of [el, ...el.querySelectorAll("*")]) for (const ps of [null, "::before", "::after"]) {
          const s = getComputedStyle(e, ps); if (ps && (s.content === "none" || s.content === "normal")) continue;
          const bg = s.backgroundColor, sh = s.boxShadow, bd = parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== "none" ? s.borderTopWidth + " " + s.borderTopColor : "";
          const clear = /, 0\)$|\/ 0\)$/.test(bg);
          if (clear && sh === "none" && !bd && s.backgroundImage === "none") continue;
          if (s.opacity === "0" || s.visibility === "hidden") continue;
          o.push({ el: (e.tagName + "." + (e.getAttribute("class") ?? "")).slice(0, 90) + (ps ?? ""), box: ps ? s.width + "x" + s.height : r(e), radius: s.borderRadius, bg: clear ? "" : bg, img: s.backgroundImage.slice(0, 80), shadow: sh.slice(0, 160), border: bd, op: s.opacity });
        }
        return o;
      });
      const shot = async (k) => { const q = await d.boundingBox(); await p.screenshot({ path: `${dir}${name}-${scheme}-${k}.png`, clip: { x: q.x - 30, y: q.y - 25, width: q.width + 60, height: q.height + 50 } }); };
      out[scheme] = { docks: n, cls: await d.getAttribute("class"), rest: await read() }; await shot("rest");
      const cur = d.locator('[aria-current]:not([aria-current="false"]), [aria-pressed="true"], .is-active.dock-icon-button, [data-active]').last();
      if (await cur.count()) { await cur.hover({ timeout: 4000 }).catch(() => {}); await p.waitForTimeout(700); out[scheme].hover = await read(); await shot("hover"); }
    } finally { await c.close(); }
  }
} finally { await b.close(); }
writeFileSync(`${dir}${name}.json`, JSON.stringify(out, null, 1)); console.log(name, "done");
