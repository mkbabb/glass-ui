// smoke10.mjs <port> <engine> <out.json> [cells...]: MEASURE-10 part H. Each of the tenth page's new cells mounts: the
// dock's root box, its posture class, the console errors. One browser per run, a context per cell, closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import { loadavg } from "node:os";
const [port, engine, out, ...rest] = process.argv.slice(2);
const cells = rest.length ? rest : ["w-roundf", "w-speedtest", "w-ha", "w-arail", "w-ring", "w-xfout", "w-kfedge", "w-cockpit", "w-blockpad", "w-slides", "w-curword", "w-seatset184"];
const WK = `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh`;
const res = { engine, port, load: loadavg()[0], cells: [] };
const browser = await (engine === "webkit" ? webkit.launch({ headless: true, executablePath: WK }) : chromium.launch({ headless: true }));
try {
    for (const cell of cells) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        try {
            const page = await ctx.newPage();
            const errs = [];
            page.on("pageerror", (e) => errs.push(String(e).slice(0, 200)));
            page.on("console", (m) => m.type() === "error" && errs.push(m.text().slice(0, 200)));
            await page.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=${cell}`, { waitUntil: "load" });
            await page.waitForTimeout(1500);
            const r = await page.evaluate((c) => {
                const el = document.querySelector(`[data-testid=${c}]`);
                if (!el) return null;
                const b = el.getBoundingClientRect();
                return { cls: el.className, w: +b.width.toFixed(2), h: +b.height.toFixed(2), x: +b.x.toFixed(2), y: +b.y.toFixed(2) };
            }, cell);
            res.cells.push({ cell, root: r, errs });
            console.log(cell, JSON.stringify(r), errs.length ? errs.join(" | ") : "");
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(res, null, 1));
