// menupress-css.mjs: menupress.mjs with one rule added in the page (a sketch of a cure,
// not a landing's): while a capsule dock opens, its capsule takes no pointer, so a press
// there reaches the dock's root.
// menupress.mjs <chromium|webkit> <out.json>: the critic's round-2 read of a capsule seat
// that acts on pointerdown. The page is critic/r2/page built over the head's src
// (trees/critic2/cpage-dist), `trig=dropdown`: the capsule's last seat (`music`) is a
// DockTrigger for a DropdownMenu, which opens on pointerdown; `trig=popover` is the
// landing's page as it is (a PopoverTrigger, which opens on click), as the control.
// The pointer comes onto the folded dock 18 px inside its trailing end (place=end), the
// hover opens the dock, and a mouse press (down, up at once) lands there `d` ms after the
// root first carries data-morphing (sync), or `t` ms after the pointer arrived (arrive).
// Each cell reads at the press: what is under the pointer, the capsule's opacity and the
// scalar; after: whether the menu (or popover) opened and the capsule's click count.
// One browser per run, a new context per cell, each closed in a finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out] = process.argv.slice(2);
const DIST = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/trees/critic2/cpage-dist";
const CTXS = (process.env.CTXS ?? "light-1440-full,dark-390-full,dark-1440-reduce").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const INSET = Number(process.env.INSET ?? 18);
const RULE = `.glass-dock[data-capsule][data-morphing].expanded > .dock-controls > .dock-capsule { pointer-events: none; }`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function ctxOf(name) {
    const [scheme, width, motion] = name.split("-");
    return {
        scheme,
        options: {
            viewport: width === "390" ? { width: 390, height: 844 } : { width: 1440, height: 900 },
            colorScheme: scheme,
            reducedMotion: motion === "reduce" ? "reduce" : "no-preference",
        },
    };
}

const AT_PRESS = ([x, y]) => {
    const d = document.querySelector('[data-testid="dock"]');
    const cap = d.querySelector(".dock-capsule:not([data-copy])");
    const under = document.elementFromPoint(x, y);
    return {
        posture: d.hasAttribute("data-morphing") ? "m" : d.classList.contains("collapsed") ? "c" : "e",
        t: getComputedStyle(d).getPropertyValue("--dock-expand-t").trim(),
        under: under ? (under.closest("[data-testid]")?.getAttribute("data-testid") ?? String(under.className).slice(0, 40)) : null,
        underInCapsule: !!under?.closest(".dock-capsule"),
        capsuleOpacity: cap ? getComputedStyle(cap).opacity : null,
        capsuleInert: cap ? cap.hasAttribute("inert") : null,
    };
};

async function cell(browser, trig, ctxName, mode, wait) {
    const { scheme, options } = ctxOf(ctxName);
    const ctx = await browser.newContext(options);
    try {
        await ctx.route("http://page.local/**", async (route) => {
            const u = new URL(route.request().url());
            let p = u.pathname.replace(/^\/page\//, "");
            if (!p || p.endsWith("/")) p += "index.html";
            const f = join(DIST, p);
            if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
            return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
        });
        const page = await ctx.newPage();
        await page.goto(`http://page.local/page/?cell=site&place=end&trig=${trig}&scheme=${scheme}`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        await page.addStyleTag({ content: RULE });
        await page.evaluate(() => {
            window.__morphAt = null;
            const d = document.querySelector('[data-testid="dock"]');
            new MutationObserver(() => {
                if (window.__morphAt === null && d.hasAttribute("data-morphing")) window.__morphAt = performance.now();
            }).observe(d, { attributes: true, attributeFilter: ["data-morphing"] });
        });
        await page.mouse.move(5, 5);
        await sleep(300);
        const box = await page.locator('[data-testid="dock"]').boundingBox();
        const x = Math.round(box.x + box.width - INSET);
        const y = Math.round(box.y + box.height / 2);
        await page.mouse.move(x, y - 60, { steps: 2 });
        await page.mouse.move(x, y, { steps: 3 });
        const arrived = Date.now();
        if (mode === "sync") {
            await page.waitForFunction(() => window.__morphAt !== null, null, { timeout: 3000, polling: "raf" });
            if (wait) await sleep(wait);
        } else {
            await sleep(Math.max(0, wait - (Date.now() - arrived)));
        }
        const atPress = await page.evaluate(AT_PRESS, [x, y]);
        await page.mouse.down();
        await page.mouse.up();
        await sleep(700);
        const res = await page.evaluate(() => ({
            menuOpened: window.__menuOpened(),
            menuShown: !!document.querySelector('[data-testid="menu"]'),
            popoverShown: !!document.querySelector('[data-testid="pop"]'),
            capsuleClicks: window.__presses(),
            expanded: !document.querySelector('[data-testid="dock"]').classList.contains("collapsed"),
            errors: window.__errors,
        }));
        return { trig, ctx: ctxName, mode, wait, point: [x, y], atPress, ...res };
    } finally {
        await ctx.close();
    }
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const results = { engine, version: browser.version(), inset: INSET, cells: [] };
try {
    const PLAN = [
        ["sync", 0],
        ["sync", 40],
        ["arrive", 120],
        ["arrive", 200],
    ];
    for (const c of CTXS)
        for (const trig of ["dropdown", "popover"])
            for (const [mode, wait] of PLAN) {
                const tag = `${engine} ${c} ${trig} ${mode} ${wait}`;
                try {
                    const r = await cell(browser, trig, c, mode, wait);
                    results.cells.push(r);
                    const a = r.atPress;
                    console.log(`${tag}: at press ${a.posture} T=${a.t} under ${a.under} op ${a.capsuleOpacity} inert ${a.capsuleInert} | menu opened ${r.menuOpened} shown ${r.menuShown} popover ${r.popoverShown} capsule clicks ${r.capsuleClicks}`);
                } catch (e) {
                    results.cells.push({ trig, ctx: c, mode, wait, error: String(e).slice(0, 300) });
                    console.log(`${tag}: ERROR ${String(e).slice(0, 160)}`);
                }
            }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
