// node slow.mjs <out> : after the critic's look.mjs, on DIST: a strip and a dock, mouse at 1440 and touch at 390, light and dark; the lift and the landing at a tenth of their speed.
import { withBrowser, withPage } from "./lib.mjs"; import { execFileSync } from "node:child_process";
const F = new URL(`../gates/frames/${process.argv[2] ?? 'slow'}/`, import.meta.url).pathname; (await import("node:fs")).mkdirSync(F, { recursive: true });
const cases = [["strip", ".dock-arms .segmented-tabs", ".segmented-tab", 1440, "light"], ["strip", ".dock-arms .segmented-tabs", ".segmented-tab", 390, "dark"], ["dock", "main .glass-dock", ".dock-run [data-glass-dock-seat]", 1440, "light"], ["rail", ".glass-dock.vertical.expanded", ".dock-run [data-glass-dock-seat]", 1440, "light"], ["dock", "main .glass-dock", ".dock-run [data-glass-dock-seat]", 1440, "dark"]];
await withBrowser(async (b) => { for (const [name, sel, seat, width, scheme] of cases.filter((c) => !process.env.ONLY || c[0] === process.env.ONLY)) try { await withPage(b, name === "rail" ? "rail" : "nav", { width, scheme, arms: { behind: "page" } }, async (p, d, errs) => {
  const id = `${name}-${width}-${scheme}`; const cdp = await p.context().newCDPSession(p); await cdp.send("Animation.enable");
  await p.screenshot({ path: `${F}${id}-page.png` });
  const s = p.locator(sel).first(); await s.scrollIntoViewIfNeeded(); const T = s.locator(seat).filter({ visible: true }); const n = await T.evaluateAll((E) => E.filter((e) => !e.closest(".glass-lens")).length);
  const q = await s.boundingBox(); const clip = { x: Math.max(0, q.x - 20), y: Math.max(0, q.y - 20), width: Math.min(q.width + 40, width - Math.max(0, q.x - 20)), height: q.height + 40 };
  const at = async (i) => { const r = await T.nth(i).boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; };
  const touch = width < 500; const P = async (type, x, y) => touch ? cdp.send("Input.dispatchTouchEvent", { type: { down: "touchStart", move: "touchMove", up: "touchEnd" }[type], touchPoints: type === "up" ? [] : [{ x, y }] }) : type === "move" ? p.mouse.move(x, y) : p.mouse[type]();
  await T.nth(0).click(); await p.waitForTimeout(900); const files = []; const snap = async (t) => { const f = `${F}${id}-${String(files.length).padStart(2, "0")}-${t}.png`; await p.screenshot({ path: f, clip }); files.push(f); };
  const a = await at(0), z = await at(n - 1), m = await at(Math.min(1, n - 1)); console.log(id, "places", n, JSON.stringify(q)); await snap("rest");
  if (!touch) { await P("move", ...a); await p.waitForTimeout(200); }
  await cdp.send("Animation.setPlaybackRate", { playbackRate: 0.05 }); await P("down", ...a); for (let i = 0; i < 4; i++) { await p.waitForTimeout(700); await snap("lift"); } await cdp.send("Animation.setPlaybackRate", { playbackRate: 1 }); await p.waitForTimeout(500); await snap("held");
  for (let i = 1; i <= 20; i++) { await P("move", a[0] + (z[0] - a[0]) * i / 20, a[1] + (z[1] - a[1]) * i / 20); await p.waitForTimeout(16); if (i % 5 === 0) await snap("slide"); } await p.waitForTimeout(300); await snap("still");
  await cdp.send("Animation.setPlaybackRate", { playbackRate: 0.05 }); await P("up", ...z); for (let i = 0; i < 9; i++) { await p.waitForTimeout(600); await snap("land"); } await cdp.send("Animation.setPlaybackRate", { playbackRate: 1 }); await p.waitForTimeout(900); await snap("rest");
  console.log(id, "chosen", await T.evaluateAll((E) => E.filter((e) => !e.closest(".glass-lens")).map((e) => +e.matches('[data-active],[aria-current="page"]')).join("")), "errors", errs.length, errs[0] ?? "");
  execFileSync("magick", ["montage", ...files, "-font", "/System/Library/Fonts/Helvetica.ttc", "-tile", name === "rail" ? "20x" : "3x", "-geometry", "+4+4", "-background", "#888", `${F}${id}.png`]);
}); } catch (e) { console.log(name, width, scheme, "FAILED", String(e).slice(0, 300)); } });
