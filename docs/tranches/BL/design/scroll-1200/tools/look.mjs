// look.mjs --dist <dist> --engine <e> --label <l>: headless captures of the parts that wear the feather, for reading by eye,
// into readings/look/<label>-<engine>/: the configurator, the Command, a Select and the demo's own dock strip, each at
// the start, midway and at the end, light and dark, 1440 and 390; with each port's boxes in look.json.
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "./serve.mjs";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json")("playwright");
const opt = { engine: "chromium" }, av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const OUT = resolve(dirname(fileURLToPath(import.meta.url)), "../readings/look", `${opt.label}-${opt.engine}`);
mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PAGES = {
    configurator: { url: "/containers/configurator", port: ".configurator-controls" },
    command: { url: "/containers/command", port: ".command__list" },
    select: { url: "/forms/select", port: "[data-slot=select-viewport]", open: "[data-slot=select-trigger], button[role=combobox]" },
    dock: { url: "/navigation/tabs", port: ".demo-bottom-dock__tabs", open: "[data-testid=bottom-dock-collapsible]" },
    code: { url: "/containers/command", port: ".story-code-block-scroll.fading-scroll" },
};
const server = await serve(opt.dist), base = `http://127.0.0.1:${server.address().port}`, log = {};
const browser = await pw[opt.engine].launch({ headless: true });
try {
    for (const scheme of ["light", "dark"]) for (const w of [1440, 390]) for (const [name, p] of Object.entries(PAGES).filter(([n]) => !opt.only || opt.only.split(",").includes(n))) {
        const ctx = await browser.newContext({ viewport: { width: w, height: 844 }, deviceScaleFactor: 2, colorScheme: scheme, reducedMotion: "reduce" });
        const key = `${name}-${scheme}-${w}`;
        try {
            const page = await ctx.newPage();
            await page.goto(base + p.url, { waitUntil: "load" });
            await page.evaluate((d) => document.documentElement.classList.toggle("dark", d), scheme === "dark");
            await sleep(900);
            if (p.open) { const o = page.locator(p.open).first(); await (name === "dock" ? o.hover({ timeout: 4000 }) : o.click({ timeout: 4000 })); await sleep(1200); }
            if (name === "code") { await page.getByText("Code", { exact: true }).first().click({ timeout: 4000 }); await sleep(600); }
            const port = page.locator(p.port).first();
            await port.waitFor({ timeout: 4000 });
            log[key] = await port.evaluate((el) => { const cs = getComputedStyle(el), r = el.getBoundingClientRect(), h = el.parentElement.getBoundingClientRect(), f = el.firstElementChild?.getBoundingClientRect(); return { port: [r.x, r.y, r.width, r.height], parent: [h.x, h.y, h.width, h.height], first: f && [f.x, f.y, f.width, f.height], scroll: [el.scrollWidth, el.clientWidth, el.scrollHeight, el.clientHeight], pad: cs.padding, margin: cs.margin, box: cs.boxSizing, mask: cs.maskImage.slice(0, 160), start: cs.getPropertyValue("--fade-start"), end: cs.getPropertyValue("--fade-end") }; });
            const b = log[key].parent, clip = { x: Math.max(0, b[0] - 24), y: Math.max(0, b[1] - 24), width: Math.min(w, b[2] + 48), height: Math.min(800, b[3] + 48) };
            clip.width = Math.min(clip.width, w - clip.x); clip.height = Math.min(clip.height, 844 - clip.y);
            for (const [n, f] of [["start", 0], ["mid", 0.5], ["end", 1]]) {
                await port.evaluate((el, f) => { el.scrollTop = (el.scrollHeight - el.clientHeight) * f; el.scrollLeft = (el.scrollWidth - el.clientWidth) * f; }, f);
                await sleep(200);
                await page.screenshot({ path: join(OUT, `${key}-${n}.png`), clip });
            }
        } catch (e) { log[key] = String(e).slice(0, 200); } finally { await ctx.close(); }
    }
} finally { await browser.close(); server.close(); }
writeFileSync(join(OUT, "look.json"), JSON.stringify(log, null, 1));
