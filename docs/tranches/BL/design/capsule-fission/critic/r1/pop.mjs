// pop.mjs <chromium|webkit> <out.json>: a popover opened from a capsule seat, then the
// dock folded (`collapse()`) while it is open: is the popover still open, where does it
// stand against its trigger, is the trigger hidden and inert, and where is focus, then
// after Escape. Opened by a press and by the keyboard (focus inside the popover).
// One browser; a new context per cell, closed in a finally; the browser in a finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out] = process.argv.slice(2);
// SCEN=idle: a default Popover (hold=0 on the page, no keepDockOpen): opened by a press,
// then the pointer leaves and the idle window folds the dock. DIST names the page build.
const SCEN = process.env.SCEN ?? "collapse";
const DIST = process.env.DIST ?? "cpage-dist";
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/trees/k1";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const STATE = () => {
    const d = document.querySelector('[data-testid="dock"]');
    const m = document.querySelector('[data-testid="music"]');
    const pop = document.querySelector('[data-testid="pop"]');
    const a = document.activeElement;
    const mb = m.getBoundingClientRect();
    const pb = pop?.getBoundingClientRect();
    return {
        posture: d.hasAttribute("data-morphing") ? "m" : d.classList.contains("expanded") ? "e" : "c",
        popOpen: !!pop && pop.checkVisibility(),
        popDx: pb ? +((pb.left + pb.right) / 2 - (mb.left + mb.right) / 2).toFixed(1) : null,
        musicVisible: m.checkVisibility({ visibilityProperty: true }),
        musicInert: !!m.closest("[inert]"),
        active: a === document.body ? "body" : a?.getAttribute("data-testid") ?? a?.className?.toString().slice(0, 40) ?? a?.tagName,
        activeInPop: !!pop && pop.contains(a),
    };
};
const launcher = engine === "webkit" ? webkit : chromium;
const browser = await launcher.launch({ headless: true });
const results = [];
try {
    for (const tree of ["base", "r1"]) {
        for (const how of SCEN === "idle" ? ["press"] : ["press", "keyboard"]) {
            const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
            try {
                await ctx.route("http://page.local/**", async (route) => {
                    const u = new URL(route.request().url());
                    let p = u.pathname.replace(/^\/page\//, "");
                    if (!p || p.endsWith("/")) p += "index.html";
                    const f = join(TREE, `${DIST}-${tree}`, p);
                    if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
                    return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
                });
                const page = await ctx.newPage();
                await page.goto(`http://page.local/page/?cell=site${SCEN === "idle" ? "&hold=0" : ""}`);
                await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
                await sleep(900);
                await page.evaluate(() => window.__dock.expand());
                await sleep(1200);
                if (how === "press") {
                    await page.click('[data-testid="music"]');
                } else {
                    await page.focus('[data-testid="music"]');
                    await page.keyboard.press("Enter");
                }
                await sleep(600);
                const opened = await page.evaluate(STATE);
                if (SCEN === "idle") {
                    await page.mouse.move(10, 10, { steps: 4 });
                    await sleep(7600);
                } else {
                    await page.evaluate(() => window.__dock.collapse());
                    await sleep(1500);
                }
                const folded = await page.evaluate(STATE);
                await page.keyboard.press("Escape");
                await sleep(800);
                const escaped = await page.evaluate(STATE);
                results.push({ tree, how, opened, folded, escaped });
                console.log(engine, tree, how, JSON.stringify({ opened, folded, escaped }));
            } finally {
                await ctx.close();
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify({ engine, version: browser.version(), results }, null, 1));
