// exp.mjs <engine> <out.json>: which focus a press hands a slider thumb, in each engine, under
// reka's own handler and under two cures run ahead of it. One browser, a context per case,
// each closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const [engine, out] = process.argv.slice(2);
const url = (mode) => `file://${fileURLToPath(new URL("./page.html", import.meta.url))}?mode=${mode}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await { chromium, webkit }[engine].launch({ headless: true });
const rows = [];
try {
  const MODES = (process.argv[4] ?? "reka,fv-false,blur").split(",");
  const TOUCH = process.argv[5] === "touch";
  for (const mode of MODES) {
    for (const before of ["none", "tab", "script", "click"]) {
      for (const press of ["thumb", "track"]) {
        const ctx = await browser.newContext(TOUCH ? { viewport: { width: 390, height: 600 }, isMobile: engine !== "firefox", hasTouch: true } : { viewport: { width: 800, height: 400 } });
        try {
          const page = await ctx.newPage();
          await page.goto(url(mode));
          const support = await page.evaluate(() => {
            let read = false;
            const o = { get focusVisible() { read = true; return false; } };
            document.getElementById("after").focus(o);
            document.getElementById("after").blur();
            return read;
          });
          if (before === "tab") await page.keyboard.press("Tab");
          if (before === "script") await page.evaluate(() => document.getElementById("before").focus());
          if (before === "click") await page.click("#before");
          const b = await page.evaluate(() => window.__state());
          const [x, y] = press === "thumb" ? [70, 0] : [150, 0];
          const box = await page.locator("#root").boundingBox();
          if (TOUCH) await page.touchscreen.tap(box.x + x, box.y + 20);
          else {
            await page.mouse.move(box.x + x, box.y + 20);
            await page.mouse.down(); await sleep(60); await page.mouse.up();
            await page.mouse.move(5, 5);
          }
          await sleep(100);
          const pressed = await page.evaluate(() => window.__state());
          await page.keyboard.press("ArrowRight");
          await sleep(50);
          const key = await page.evaluate(() => window.__state());
          rows.push({ engine, touch: TOUCH, mode, before, press, support, b, pressed, key });
          console.log(engine, mode, before, press, "support", support, "before", JSON.stringify(b), "pressed", JSON.stringify(pressed), "key", JSON.stringify(key));
        } finally { await ctx.close(); }
      }
    }
  }
} finally {
  await browser.close();
  writeFileSync(out, JSON.stringify(rows, null, 1));
}
