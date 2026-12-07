// pop2.mjs <chromium|webkit> <out.json> [context,...]: round 2's popover witness (the
// critic's B1). A default Popover on the capsule's Music seat (the page's hold off:
// hold=none), opened on the open dock, then the dock folded while it is open, by
// `collapse()` and by the idle window. Opened by a press (focus stays on the seat) or by
// the keyboard (Enter on Music, then focus moved into the popover, onto its Play button).
// After the fold: is the popover open, is Music painted and inert, and where is focus.
// GREEN: the popover closed with the fold, and focus on the folded face (the summary)
// where it stood in the dock or the popover (a press that left focus on the page leaves it there). A context is <scheme>-<width>-<pointer>-<motion>.
// Trees (TREES, default base2,r1on2,b1) are served from trees/c1/cpage-dist-<tree> by route.
// One browser per run; a new context per cell, closed in a finally; the browser in a finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/trees/c1";
const TREES = (process.env.TREES ?? "base2,r1on2,b1").split(",");
const QUERY = process.env.QUERY ?? "hold=none";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const ALL = ["light-1440-fine-full", "dark-1440-fine-reduce", "dark-390-coarse-full", "light-390-coarse-reduce"];
const contexts = only ? only.split(",") : ALL;
const SCENES = (process.env.SCENES ?? "collapse-press,collapse-keyboard,idle-press,idle-keyboard").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function optionsOf(name) {
    const [scheme, width, pointer, motion] = name.split("-");
    const coarse = pointer === "coarse";
    return {
        scheme,
        coarse,
        ctx: {
            viewport: width === "390" ? { width: 390, height: 844 } : { width: 1440, height: 900 },
            colorScheme: scheme,
            reducedMotion: motion === "reduce" ? "reduce" : "no-preference",
            ...(coarse ? { hasTouch: true, isMobile: true } : {}),
        },
    };
}

const STATE = () => {
    const d = document.querySelector('[data-testid="dock"]');
    const m = d.querySelector('.dock-capsule:not([data-copy]) [data-testid="music"]');
    const pop = document.querySelector('[data-testid="pop"]');
    const a = document.activeElement;
    const mb = m.getBoundingClientRect();
    const pb = pop?.getBoundingClientRect();
    return {
        posture: d.hasAttribute("data-morphing") ? "m" : d.classList.contains("expanded") ? "e" : "c",
        popOpen: !!pop && pop.checkVisibility(),
        popDx: pb && pop.checkVisibility() ? +((pb.left + pb.right) / 2 - (mb.left + mb.right) / 2).toFixed(1) : null,
        popFace: !!pop && pop.closest("[data-glass-dock-face]") !== null,
        musicShown: m.checkVisibility({ opacityProperty: true, visibilityProperty: true }),
        musicInert: !!m.closest("[inert]"),
        active:
            a === document.body
                ? "body"
                : a?.classList?.contains("dock-layer--summary")
                  ? "summary"
                  : (a?.getAttribute("data-testid") ?? a?.tagName ?? null),
        inDock: !!a && (d.contains(a) || (!!pop && pop.contains(a))),
        reduce: matchMedia("(prefers-reduced-motion: reduce)").matches,
    };
};

async function cell(browser, tree, name, scene) {
    const o = optionsOf(name);
    const ctx = await browser.newContext(o.ctx);
    const r = { tree, context: name, scene };
    try {
        await ctx.route("http://page.local/**", async (route) => {
            const u = new URL(route.request().url());
            let p = u.pathname.replace(/^\/page\//, "");
            if (!p || p.endsWith("/")) p += "index.html";
            const f = join(TREE, `cpage-dist-${tree}`, p);
            if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
            return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
        });
        const page = await ctx.newPage();
        await page.goto(`http://page.local/page/?cell=site&scheme=${o.scheme}&${QUERY}`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        await sleep(900);
        await page.evaluate(() => window.__dock.expand());
        await sleep(1200);
        const [how, by] = [scene.split("-")[0], scene.split("-")[1]];
        if (by === "press") {
            if (o.coarse) await page.tap('[data-testid="music"]');
            else await page.click('[data-testid="music"]');
        } else {
            await page.focus('[data-testid="music"]');
            await page.keyboard.press("Enter");
            await sleep(400);
            await page.evaluate(() => document.querySelector('[data-testid="in-pop"]')?.focus());
        }
        await sleep(500);
        r.opened = await page.evaluate(STATE);
        const t0 = Date.now();
        if (how === "idle") {
            // The pointer leaves the dock (a mouse moves off it; a finger was never over it)
            // and the dock is left alone until it folds.
            if (!o.coarse) await page.mouse.move(10, 10, { steps: 4 });
            await page.waitForFunction(() => document.querySelector('[data-testid="dock"]').classList.contains("collapsed"), null, { timeout: 12000 }).catch(() => {});
            r.foldMs = Date.now() - t0;
            await sleep(1300);
        } else {
            await page.evaluate(() => window.__dock.collapse());
            await sleep(1300);
        }
        r.folded = await page.evaluate(STATE);
        r.verdict =
            r.folded.posture === "c" && !r.folded.popOpen && (r.folded.active === "summary" || !r.opened.inDock)
                ? "GREEN"
                : r.folded.posture !== "c"
                  ? "NOFOLD"
                  : r.folded.popOpen && !r.folded.musicShown
                    ? "RED"
                    : r.folded.popOpen
                      ? "OPEN-ON-LIVE-SEAT"
                      : "CLOSED-FOCUS-" + r.folded.active;
        r.errors = await page.evaluate(() => window.__errors);
    } catch (e) {
        r.error = String(e).slice(0, 300);
    } finally {
        await ctx.close();
    }
    return r;
}

const launcher = engine === "webkit" ? webkit : chromium;
const browser = await launcher.launch({ headless: true });
const version = browser.version();
const results = [];
try {
    for (const name of contexts)
        for (const scene of SCENES)
            for (const tree of TREES) {
                const r = await cell(browser, tree, name, scene);
                results.push(r);
                console.log(engine, name, scene, tree, r.verdict ?? r.error, JSON.stringify(r.folded ?? {}));
            }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify({ engine, version, query: QUERY, results }, null, 1));
