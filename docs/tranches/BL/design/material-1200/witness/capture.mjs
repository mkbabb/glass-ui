// capture.mjs: the cure's demo twice, side by side: on the left with 11.4.0's blur and saturation put back by the lines MIGRATION gives, on the right as built. Nothing else differs.
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module"; import { HERE, chromium, read, serve } from "./lib.mjs";
const { PNG } = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("pngjs");
const V1140 = ":root{--glass-blur-wash-radius:10px;--glass-blur-quiet-radius:14px;--glass-blur-resting-radius:16px;--glass-saturate:1.5;--glass-blur-floating:blur(20px) saturate(1.5);--glass-blur-overlay:blur(22px) saturate(1.5)}";
const s = await serve(path.join(HERE, "demo/cure")), SIDES = [V1140, ""], seen = {}; const out = path.join(HERE, "../captures"); fs.mkdirSync(out, { recursive: true });
const PAGES = (process.env.PAGES ?? "/,/display/card,/display/surface,/display/buttons,/forms/select,/containers/dialog,/containers/popover,/substrates/aurora").split(",");
const b = await chromium.launch({ args: ["--ignore-gpu-blocklist", "--use-angle=metal", "--force-color-profile=srgb"] });
try { for (const [w, h] of [[1440, 900], [390, 844]]) for (const theme of ["light", "dark"]) for (const route of PAGES) { const shots = []; 
  for (const css of SIDES) { const c = await b.newContext({ viewport: { width: w, height: h }, colorScheme: theme, reducedMotion: "reduce" });
    try { const p = await c.newPage(); await p.addInitScript((t) => localStorage.setItem("vueuse-color-scheme", t), theme); await p.goto(s.base + route); await p.waitForSelector("main h1", { timeout: 20000 }); if (css) await p.addStyleTag({ content: css }); await p.waitForTimeout(1800);
      if (/dialog|popover|select/.test(route)) { if (!(await p.locator(":is([role=dialog], [role=listbox]):visible").count())) await p.locator("main button:visible").first().click({ timeout: 4000 }); await p.waitForSelector(":is([role=dialog], [role=listbox]):visible", { timeout: 6000 }); await p.waitForTimeout(900); }
      const f = await p.evaluate(() => [...document.querySelectorAll("*")].map((e) => getComputedStyle(e).backdropFilter).filter((v) => /blur/.test(v)).sort()); (seen[`${theme}-${w}${route}`] ??= []).push(f);
      shots.push(read(await p.screenshot())); } finally { await c.close(); } }
  const two = new PNG({ width: 2 * w + 16, height: h }); two.data.fill(255); shots.forEach((q, i) => PNG.bitblt(q, two, 0, 0, w, h, i * (w + 16), 0));
  fs.writeFileSync(path.join(out, `${theme}-${w}${route === "/" ? "-home" : route.replaceAll("/", "-")}.png`), PNG.sync.write(two)); } } finally { await b.close(); s.close(); }
const J = path.join(HERE, "../readings/captures.json"); fs.writeFileSync(J, JSON.stringify({ ...(process.env.PAGES ? JSON.parse(fs.readFileSync(J)) : {}), ...seen }, null, 1)); const same = Object.values(seen).filter(([a, c]) => JSON.stringify(a) === JSON.stringify(c)).length;
console.log(fs.readdirSync(out).length, "captures, 11.4.0's blur on the left;", same, "pairs draw the same filters on both sides");
