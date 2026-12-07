// rrprobe.mjs <chromium|webkit> <out.json> [context,...]: the critic's round-2 probe of a
// reversal under Reduce Motion while the fade still runs: an expand turned back into a fold
// after `at` ms, and a fold turned back into an expand. Read per frame: the capsule's last
// seat's strength (its own and the strongest copy of it the fade holds), the capsule
// plate's glass (its own and its copies), and after the fade, what is left: the posture,
// the seats' strength, copies still in the dock, and inline filters left on the seats.
// Page: critic/r2/page (cpage-dist-<tree> in trees/k1), hold=none. One browser; a new
// context per tree, context and scene, each closed in a finally. TREES=base,c2top.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/trees/k1";
const TREES = (process.env.TREES ?? "base,c2top").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const contexts = (only ?? "light-1440-fine-reduce,dark-390-coarse-reduce").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function ctxOf(name) {
    const [scheme, width, pointer] = name.split("-");
    return {
        scheme,
        ctx: {
            viewport: width === "390" ? { width: 390, height: 844 } : { width: 1440, height: 900 },
            colorScheme: scheme,
            reducedMotion: "reduce",
            ...(pointer === "coarse" ? { hasTouch: true, isMobile: true } : {}),
        },
    };
}

const READ = () => {
    const d = document.querySelector('[data-testid="dock"]');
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
    const own = d.querySelector('.dock-capsule:not([data-copy]) [data-testid="music"]');
    const copies = [...d.querySelectorAll('[data-copy] [data-testid="music"]')].map(strength);
    const cp = d.querySelector(".dock-capsule-plate:not([data-copy])");
    const cpShown = !!cp && cp.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    return {
        t: +performance.now().toFixed(1),
        posture: d.classList.contains("expanded") ? "e" : "c",
        seat: Math.max(strength(own), ...copies, 0),
        own: strength(own),
        plate: cpShown ? strength(cp) : 0,
        copies: d.querySelectorAll("[data-copy]").length,
    };
};

const LEFT = () => {
    const d = document.querySelector('[data-testid="dock"]');
    const seats = [...d.querySelectorAll(".dock-capsule:not([data-copy]) button")];
    return {
        posture: d.classList.contains("expanded") ? "e" : "c",
        copies: d.querySelectorAll("[data-copy]").length,
        seatFilters: seats.map((s) => s.style.getPropertyValue("filter")).filter(Boolean),
        capsuleInert: d.querySelector(".dock-capsule").hasAttribute("inert"),
        seatShown: seats.map((s) => s.checkVisibility({ opacityProperty: true, visibilityProperty: true })),
        plateShown: d.querySelector(".dock-capsule-plate:not([data-copy])").checkVisibility({ opacityProperty: true, visibilityProperty: true }),
    };
};

async function cell(browser, tree, name, first, second, at) {
    const o = ctxOf(name);
    const ctx = await browser.newContext(o.ctx);
    const r = { tree, context: name, scene: `${first}-${second}@${at}` };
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
        await page.goto(`http://page.local/page/?cell=site&scheme=${o.scheme}&hold=none`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        await sleep(900);
        if (first === "collapse") {
            await page.evaluate(() => window.__dock.expand());
            await sleep(900);
        }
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
        await page.evaluate(
            ([first, second, at]) =>
                new Promise((done) => {
                    window.__dock[first]();
                    setTimeout(() => {
                        window.__dock[second]();
                        done();
                    }, at);
                }),
            [first, second, at],
        );
        await sleep(900);
        const frames = await page.evaluate(() => {
            window.__sampling = false;
            return window.__frames;
        });
        let seatStep = 0, plateStep = 0, seatAt = null;
        for (let i = 1; i < frames.length; i++) {
            const d = Math.abs(frames[i].seat - frames[i - 1].seat);
            if (d > seatStep) { seatStep = d; seatAt = `${i}:${frames[i - 1].seat}->${frames[i].seat}`; }
            plateStep = Math.max(plateStep, Math.abs(frames[i].plate - frames[i - 1].plate));
        }
        r.seatStep = +seatStep.toFixed(3);
        r.seatAt = seatAt;
        r.plateStep = +plateStep.toFixed(3);
        r.seatPeak = Math.max(...frames.map((f) => f.seat));
        r.left = await page.evaluate(LEFT);
        r.frames = frames;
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
            for (const [first, second] of [["expand", "collapse"], ["collapse", "expand"]]) {
                for (const at of [40, 90]) {
                    const r = await cell(browser, tree, name, first, second, at);
                    results.push(r);
                    console.log(
                        `${engine} ${name} ${tree} ${r.scene}: ${r.error ? `ERROR ${r.error}` : `seatStep ${r.seatStep} (${r.seatAt}) plateStep ${r.plateStep} peak ${r.seatPeak} left ${JSON.stringify(r.left)}`}`,
                    );
                }
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify({ engine, version, results }, null, 1));
