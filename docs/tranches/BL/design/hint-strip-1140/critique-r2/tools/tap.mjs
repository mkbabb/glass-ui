// tap.mjs --engine chromium|webkit --builds base,cure [--motion no-preference|reduce]
// The critic's round-2 re-read of the lane's dock taps (tools/harness/pages/dock.vue, the
// lane's own page) with motion on, as a phone runs it: the lane's docktap cell ran every
// page under Reduce Motion. One headless browser, a context per page, closed in `finally`.
// A 390 x 844 phone, coarse pointer, light and dark, the dock that mounts folded and the
// one that never folds: tap the face, then each seat (the menu's item after the menu),
// and read every hint open at any frame for 1.5 s after each tap. The control: a mouse
// moved onto a seat afterwards opens its hint.
// Writes critique-r2/readings/tap-<engine>-<motion>.json.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "../../tools/serve.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const ENGINE = arg("engine", "chromium");
const MOTION = arg("motion", "no-preference");
const BUILDS = arg("builds", "base,cure").split(",");
const OUT = resolve(HERE, `../readings/tap-${ENGINE}-${MOTION}.json`);
const servers = {};
let browser;
const out = { engine: ENGINE, motion: MOTION, at: new Date().toString(), pages: [] };
try {
    for (const b of BUILDS) servers[b] = await serve(resolve(HERE, `../../trees/crit2-dist-${b}`));
    browser = await pw[ENGINE].launch({ headless: true });
    out.version = browser.version();
    for (const b of BUILDS) {
        for (const which of ["closed", "fixed"]) {
            for (const scheme of ["light", "dark"]) {
                const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, colorScheme: scheme, reducedMotion: MOTION, hasTouch: true, isMobile: true });
                try {
                    const page = await ctx.newPage();
                    await page.goto(`http://127.0.0.1:${servers[b].address().port}/?c=dock&which=${which}&scheme=${scheme}`);
                    await page.waitForFunction(() => window.__hintReady === true, null, { timeout: 30000 });
                    const media = await page.evaluate(() => ({ coarse: matchMedia("(pointer: coarse)").matches, hover: matchMedia("(hover: hover)").matches, reduce: matchMedia("(prefers-reduced-motion: reduce)").matches }));
                    const visible = (seat) => page.evaluate((seat) => {
                        const el = document.querySelector(`[data-seat="${seat}"]`);
                        if (!el) return false;
                        const r = el.getBoundingClientRect();
                        if (r.width < 4 || r.height < 4 || el.closest("[inert]")) return false;
                        const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
                        return !!hit && (hit === el || el.contains(hit));
                    }, seat);
                    const watch = (ms) => page.evaluate(async (ms) => {
                        const seen = new Set();
                        const t0 = performance.now();
                        while (performance.now() - t0 < ms) {
                            for (const el of document.querySelectorAll('[data-reveal="tooltip"]'))
                                if (/open/.test(el.getAttribute("data-state") ?? "")) seen.add(el.getAttribute("data-hint") ?? "?");
                            await new Promise((r) => requestAnimationFrame(r));
                        }
                        const a = document.activeElement;
                        return { hints: [...seen], focus: a && a !== document.body ? a.getAttribute("data-seat") ?? a.tagName.toLowerCase() : "body", focusVisible: !!a && a !== document.body && a.matches(":focus-visible") };
                    }, ms);
                    const tap = async (seat) => { await page.locator(`[data-seat="${seat}"]`).tap(); return watch(1500); };
                    const steps = [];
                    if (which === "closed") steps.push({ tap: "face", ...(await tap("face")) });
                    for (const seat of ["home", "menu", "theme"]) {
                        if (!(await visible(seat)) && (await visible("face"))) steps.push({ tap: "face again", ...(await tap("face")) });
                        if (!(await visible(seat))) { steps.push({ tap: seat, skipped: "not shown" }); continue; }
                        steps.push({ tap: seat, ...(await tap(seat)) });
                        if (seat === "menu") {
                            const item = page.locator('[data-item="one"]');
                            if (await item.count()) { await item.tap(); steps.push({ tap: "menu item", ...(await watch(1500)) }); }
                        }
                    }
                    const presses = await page.locator('[data-testid="presses"]').textContent();
                    const opened = steps.flatMap((s) => s.hints ?? []);
                    const seat = (await visible("home")) ? "home" : "face";
                    const box = await page.locator(`[data-seat="${seat}"]`).boundingBox();
                    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 4 });
                    const control = { seat, ...(await watch(1500)) };
                    const rec = { build: b, which, scheme, media, opened, presses, skipped: steps.filter((s) => s.skipped).length, control: control.hints, steps };
                    out.pages.push(rec);
                    console.log(`${ENGINE} ${MOTION} ${b} ${which} ${scheme}: coarse=${media.coarse} reduce=${media.reduce} taps=${steps.length} opened=[${opened}] skipped=${rec.skipped} presses=${presses} control=[${control.hints}]`);
                } finally {
                    await ctx.close();
                }
            }
        }
    }
} finally {
    if (browser) await browser.close();
    for (const s of Object.values(servers)) s.close();
    writeFileSync(OUT, JSON.stringify(out, null, 1));
    console.log("wrote", OUT);
}
