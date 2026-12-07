// regmix.mjs <chromium|webkit> <out.json>: does a mix of two registered <color> copies of
// two host color-mix() tokens abort the page, where the bare mix of the two tokens does?
// One browser, a new context per cell, each closed in a finally; pages set by setContent.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
const [engine, out] = process.argv.slice(2);
const A = "color-mix(in srgb, rgb(200 0 0) 60%, transparent)";
const B = "color-mix(in srgb, rgb(0 0 200) 40%, transparent)";
const page = (body) => `<!doctype html><style>
@property --ra { syntax: "<color>"; inherits: false; initial-value: transparent; }
@property --rb { syntax: "<color>"; inherits: false; initial-value: transparent; }
.host { --a: ${A}; --b: ${B}; --t: 0.5; }
.box { width: 120px; height: 40px; border: 4px solid transparent; ${body} }
</style><div class="host"><div class="box"></div></div>`;
const cells = {
  bare: "border-color: color-mix(in srgb, var(--a) calc(var(--t) * 100%), var(--b));",
  registered: "--ra: var(--a); --rb: var(--b); border-color: color-mix(in srgb, var(--ra) calc(var(--t) * 100%), var(--rb));",
  registeredRel: "--ra: var(--a); --rb: var(--b); --e: color-mix(in srgb, var(--ra) calc(var(--t) * 100%), var(--rb)); border-color: rgb(from var(--e) r g b / calc(alpha * 0.5));",
  registeredSelf: "--ra: var(--a); --rb: var(--a); border-color: color-mix(in srgb, var(--ra) calc(var(--t) * 100%), var(--rb));",
  oneArm: "border-color: color-mix(in srgb, var(--a) calc(var(--t) * 100%), rgb(0 0 0 / 0.1));",
};
const res = {};
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
  for (const [name, css] of Object.entries(cells)) {
    const ctx = await browser.newContext();
    try {
      const p = await ctx.newPage();
      let crashed = false;
      p.on("crash", () => (crashed = true));
      let v = null, ra = null;
      try {
        await p.setContent(page(css));
        await p.waitForTimeout(150);
        v = await p.evaluate(() => getComputedStyle(document.querySelector(".box")).borderTopColor);
        ra = await p.evaluate(() => getComputedStyle(document.querySelector(".box")).getPropertyValue("--ra"));
      } catch (e) { v = "error: " + String(e).split("\n")[0]; }
      res[name] = { crashed, borderTopColor: v, ra };
    } finally { await ctx.close(); }
  }
} finally { await browser.close(); }
res.engine = engine; res.version = browser.version();
writeFileSync(out, JSON.stringify(res, null, 1));
console.log(JSON.stringify(res));
