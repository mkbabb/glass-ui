// fit15.mjs <chromium|webkit> [--dpr 1,2,3]: MEASURE-15 part S, RU-437's fit gate. On every demo page that holds a SegmentedTabs
// and on the layer group's switcher (harness 10.1.5), at 1440 and 390, light: each shown mark's four sides against its selected
// tab's own box, at rest and after a click on the last and the first tab (and a scroll of the page by 7 px). Prints the largest
// gap per page and RED over half a CSS px; the underline kind, whose mark is a line by design, is read on the strip's axis only.
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
const eng = process.argv[2], a = process.argv, dprs = (a.includes("--dpr") ? a[a.indexOf("--dpr") + 1] : "1,2,3").split(",").map(Number);
const PAGES = (process.env.FIT_PAGES || "").split(",").filter(Boolean);
const b = await (eng === "webkit" ? webkit.launch({ executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` }) : chromium.launch());
let red = 0, read = 0;
const READ = () => { const out = []; for (const m of document.querySelectorAll(".segmented-indicator, .dock-layer-tab-indicator")) { const r = m.getBoundingClientRect(); if (r.width < 3 || !m.checkVisibility({ opacityProperty: true })) continue;
  const box = m.closest(".segmented-tabs, .dock-layer-switcher"), t = [...box.querySelectorAll(".segmented-tab, .dock-layer-tab")].find((e) => e.matches("[aria-selected=true], [aria-pressed=true], [data-state=active], [aria-current]:not([aria-current=false])")); if (!t) { out.push({ none: true }); continue; }
  const q = t.getBoundingClientRect(), ul = !!m.closest(".segmented-tabs--underline"), v = !!m.closest(".segmented-tabs--vertical"); const dx = [r.left - q.left, r.right - q.right], dy = [r.top - q.top, r.bottom - q.bottom]; const g = ul ? (v ? dy : dx) : [...dx, ...dy];
  const s = devicePixelRatio, off = ul ? 0 : Math.max(...[r.left, r.right].map((x) => Math.abs(x * s - Math.round(x * s)) / s)); out.push({ gap: Math.max(...g.map(Math.abs)), off, name: t.textContent.trim().slice(0, 20) }); } return out; };
try { for (const page of PAGES) for (const w of [1440, 390]) for (const dpr of dprs) { const c = await b.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: dpr });
  try { const p = await c.newPage(); await p.goto(`${process.env.BASE}${page}`); await p.waitForTimeout(1800); const got = [...await p.evaluate(READ)];
    const n = await p.locator(".segmented-tabs, .dock-layer-switcher").count();
    for (let i = 0; i < Math.min(n, 12); i++) for (const at of ["last", "first"]) { const t = p.locator(".segmented-tabs, .dock-layer-switcher").nth(i).locator(".segmented-tab, .dock-layer-tab")[at](); if (!(await t.isVisible().catch(() => false))) continue; await t.click({ timeout: 2000 }).catch(() => {}); await p.waitForTimeout(900); got.push(...await p.evaluate(READ)); }
    await p.evaluate(() => scrollBy(0, 7)); await p.waitForTimeout(200); got.push(...await p.evaluate(READ));
    const g = got.filter((x) => !x.none); read += g.length; const top = g.reduce((m, x) => (x.gap > m.gap ? x : m), { gap: 0 }), off = Math.max(0, ...g.map((x) => x.off)); if (top.gap > 0.5 + 1e-3) red++;
    console.log(`${eng} ${page} ${w} x${dpr}: ${g.length} marks read, largest gap ${top.gap.toFixed(3)} (${top.name ?? "-"}), side off a device pixel by ${off.toFixed(3)}${top.gap > 0.501 ? " RED" : ""}`);
  } finally { await c.close(); } } } finally { await b.close(); }
console.log(read ? `${read} marks, ${red} pages RED` : "NOT READ"); process.exit(read && !red ? 0 : 1);
