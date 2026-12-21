// Where focus goes on a press that lands on no seat: on the leaving row, and on the plate
// between seats. Focus starts in the drawer. One browser; a new context per cell.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
const [engineName, base, out] = process.argv.slice(2);
const engine = { chromium, webkit }[engineName];
const result = { engine: engineName, cells: {} };
const describe = () =>
    document.activeElement === document.body
        ? "BODY"
        : (() => {
              const a = document.activeElement;
              const seat = a.getAttribute("data-seat");
              if (seat) return seat;
              const inRow = a.closest(".two-row-dock__row") ? "row's " : "";
              const outer = a.closest(".two-row-dock") === a.closest(".glass-dock") ? "plate's " : inRow;
              return `${outer}${a.tagName.toLowerCase()}.${[...a.classList].slice(0, 3).join(".")}`;
          })();
const browser = await engine.launch({ headless: true });
try {
    result.version = browser.version();
    for (const name of ["leavingRow", "plateGap", "rowGap"]) {
        const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
        try {
            const page = await context.newPage();
            await page.goto(`${base}/`, { waitUntil: "networkidle" });
            await page.waitForSelector('[data-seat="Menu"]');
            await page.waitForTimeout(700);
            await page.evaluate(() => window.__check.setSecond(true));
            await page.waitForTimeout(900);
            await page.evaluate(() => document.querySelector('[data-seat="drawer-first"]').focus());
            let x, y;
            if (name === "leavingRow") {
                const b = await page.locator('[data-seat="Map"]').boundingBox();
                [x, y] = [b.x + b.width / 2, b.y + b.height / 2];
                await page.evaluate(() => window.__check.setSecond(false));
                await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => r())));
            } else if (name === "plateGap") {
                // Right of the last seat of the second row, inside the plate.
                const plate = await page.locator(".two-row-dock").boundingBox();
                const more = await page.locator('[data-seat="More"]').boundingBox();
                [x, y] = [(more.x + more.width + plate.x + plate.width) / 2, more.y + more.height / 2];
            } else {
                const menu = await page.locator('[data-seat="Menu"]').boundingBox();
                const plate = await page.locator(".two-row-dock").boundingBox();
                [x, y] = [(menu.x + menu.width + plate.x + plate.width) / 2, menu.y + menu.height / 2];
            }
            await page.mouse.click(x, y);
            await page.waitForTimeout(100);
            result.cells[name] = { at: [Math.round(x), Math.round(y)], active: await page.evaluate(describe) };
        } finally {
            await context.close();
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 2));
console.log(result.version, JSON.stringify(result.cells));
