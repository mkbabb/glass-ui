// addprobe.mjs <chromium|webkit> <out.json> [context,...]: the critic's round-2 probe of a
// capsule whose seats change while the page runs (Home Assistant's people come and go).
// Page: critic/r2/page with people=2&hold=none, built over each tree's src in trees/k1
// (cpage-dist-<tree>). Scenes, each in a new context:
//   fresh   mounted folded, never opened; a person added while folded; then the expand;
//   latched opened and folded once; a person added while folded; then the expand;
//   open    opened; a person added while open; then the fold.
// Each morph is read per frame: the silhouette's ends, the capsule plate's box, the last
// capsule seat's box and strength; then the rest it settles to. A stale open length shows
// as a step at the end of the morph (the frame after the last morph frame).
// One browser per run; a new context per scene, each closed in a finally; the browser
// closed in a finally. Served through route; no server runs. TREES=base,c2top.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/trees/k1";
const TREES = (process.env.TREES ?? "base,c2top").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const contexts = (only ?? "light-1440-fine-full,dark-390-coarse-full,light-1440-fine-reduce").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function optionsOf(name) {
    const [scheme, width, pointer, motion] = name.split("-");
    const coarse = pointer === "coarse";
    return {
        scheme,
        ctx: {
            viewport: width === "390" ? { width: 390, height: 844 } : { width: 1440, height: 900 },
            colorScheme: scheme,
            reducedMotion: motion === "reduce" ? "reduce" : "no-preference",
            ...(coarse ? { hasTouch: true, isMobile: true } : {}),
        },
    };
}

async function open(browser, tree, name) {
    const o = optionsOf(name);
    const dist = join(TREE, `cpage-dist-${tree}`);
    const ctx = await browser.newContext(o.ctx);
    await ctx.route("http://page.local/**", async (route) => {
        const u = new URL(route.request().url());
        let p = u.pathname.replace(/^\/page\//, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
        return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    await page.goto(`http://page.local/page/?cell=site&scheme=${o.scheme}&people=2&hold=none`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    return { ctx, page };
}

const READ = () => {
    const d = document.querySelector('[data-testid="dock"]');
    const box = (el) => {
        if (!el) return null;
        const b = el.getBoundingClientRect();
        return [+b.left.toFixed(2), +b.right.toFixed(2)];
    };
    const plate = d.querySelector(":scope > .dock-plate:not([data-copy])");
    const cp = d.querySelector(".dock-capsule-plate:not([data-copy])");
    const seats = [...d.querySelectorAll(".dock-capsule:not([data-copy]) button")];
    const last = seats.at(-1);
    const strength = (el) => {
        if (!el || getComputedStyle(el).visibility === "hidden") return 0;
        let s = 1;
        for (let e = el; e && e !== d.parentElement; e = e.parentElement) {
            const cs = getComputedStyle(e);
            s *= Number.parseFloat(cs.opacity);
            for (const m of cs.filter.matchAll(/opacity\(([\d.]+)(%?)\)/g)) s *= Number.parseFloat(m[1]) / (m[2] ? 100 : 1);
        }
        return +s.toFixed(3);
    };
    const capShown = !!cp && cp.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    const main = box(plate);
    const cap = box(cp);
    return {
        t: +performance.now().toFixed(1),
        posture: d.hasAttribute("data-morphing") ? "m" : d.classList.contains("expanded") ? "e" : "c",
        root: box(d),
        L: main?.[0],
        R: capShown && cap ? Math.max(cap[1], main[1]) : main?.[1],
        cap: capShown ? cap : null,
        seats: seats.length,
        lastSeat: box(last),
        lastS: strength(last),
        E: getComputedStyle(d).getPropertyValue("--dock-expanded-px"),
        K: getComputedStyle(d).getPropertyValue("--dock-capsule-px"),
    };
};

async function sample(page, action, ms) {
    await page.evaluate((src) => {
        const read = new Function(`return (${src})()`);
        window.__frames = [];
        window.__sampling = true;
        const tick = () => {
            window.__frames.push(read());
            if (window.__sampling) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, READ.toString());
    await sleep(50);
    await action();
    await sleep(ms);
    return page.evaluate(() => {
        window.__sampling = false;
        return window.__frames;
    });
}

function steps(frames, key) {
    let max = 0, at = null;
    for (let i = 1; i < frames.length; i++) {
        const a = frames[i - 1][key], b = frames[i][key];
        if (a == null || b == null) continue;
        const d = Math.abs(b - a);
        if (d > max) { max = d; at = `${i}:${frames[i - 1].posture}${a}->${frames[i].posture}${b}`; }
    }
    return { max: +max.toFixed(2), at };
}

function reads(frames, rest) {
    const morph = frames.filter((f) => f.posture === "m");
    const lastM = morph.at(-1);
    const lastF = frames.at(-1);
    return {
        frames: frames.length,
        morphFrames: morph.length,
        R: steps(frames, "R"),
        L: steps(frames, "L"),
        // The step from the morph's last frame to the rest after it, on each end.
        endStepR: lastM && lastF ? +Math.abs(lastF.R - lastM.R).toFixed(2) : null,
        endStepL: lastM && lastF ? +Math.abs(lastF.L - lastM.L).toFixed(2) : null,
        lastSeatStep: steps(
            frames.map((f) => ({ ...f, x: f.lastS > 0.01 && f.lastSeat ? f.lastSeat[0] : null })),
            "x",
        ),
        lastS: [frames[0]?.lastS, lastF?.lastS],
        E: [frames[0]?.E, lastM?.E, lastF?.E],
        K: [frames[0]?.K, lastF?.K],
        seats: [frames[0]?.seats, lastF?.seats],
        rest,
    };
}

async function scene(browser, tree, name, kind) {
    const { ctx, page } = await open(browser, tree, name);
    const r = { tree, context: name, scene: kind };
    try {
        await sleep(900);
        const twin = () =>
            page.evaluate(() => {
                const w = (s) => +document.querySelector(s).getBoundingClientRect().width.toFixed(2);
                return +(w('[data-testid="dock"]') - w('[data-testid="twin"]')).toFixed(2);
            });
        if (kind === "latched") {
            await page.evaluate(() => window.__dock.expand());
            await sleep(1200);
            await page.evaluate(() => window.__dock.collapse());
            await sleep(1200);
        }
        if (kind === "open") {
            await page.evaluate(() => window.__dock.expand());
            await sleep(1200);
            await page.evaluate(() => window.__addPerson());
            await sleep(600);
            r.openAfterAdd = await page.evaluate(READ);
            const frames = await sample(page, () => page.evaluate(() => window.__dock.collapse()), 1300);
            r.morph = reads(frames, await page.evaluate(READ));
            r.foldedRoom = await twin();
        } else {
            r.foldedRoomBefore = await twin();
            await page.evaluate(() => window.__addPerson());
            await sleep(600);
            r.foldedRoomAfter = await twin();
            r.foldedAfterAdd = await page.evaluate(READ);
            const frames = await sample(page, () => page.evaluate(() => window.__dock.expand()), 1300);
            r.morph = reads(frames, await page.evaluate(READ));
        }
        r.errors = await page.evaluate(() => window.__errors);
    } catch (e) {
        r.error = String(e).slice(0, 400);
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
    for (const name of contexts) {
        for (const tree of TREES) {
            for (const kind of ["fresh", "latched", "open"]) {
                const r = await scene(browser, tree, name, kind);
                results.push(r);
                const m = r.morph;
                console.log(
                    `${engine} ${name} ${tree} ${kind}: ${r.error ? `ERROR ${r.error}` : `R ${m.R.max} endR ${m.endStepR} endL ${m.endStepL} lastSeat ${m.lastSeatStep.max} seats ${m.seats} E ${m.E} K ${m.K}`}`,
                );
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify({ engine, version, results }, null, 1));
