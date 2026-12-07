// probe.mjs <chromium|webkit> <out.json> [test,...]: the critic's round-1 reads over
// trees/k1/cpage-dist-{base,r1}. Tests: paint (the folded rest against the first frame
// of an expand and the last frame of a fold, pixel for pixel, the twin with no capsule
// as the control, per shape), mountopen (the invitation's collapse="open": the first
// fold, per frame), reverse (the summary and run seats per frame through both
// reversals, against the twin), bare (a dock with only a capsule, no #collapsed face).
// Served through route; one browser per run, a new context per cell, each closed in a
// finally, the browser closed in a finally.
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/trees/k1";
const TREES = (process.env.TREES ?? "base,r1").split(",");
const TESTS = (only ?? "paint,mountopen,reverse,bare").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// A gate on requestAnimationFrame: while `__gate` is set, callbacks wait in `__q` and
// `__step()` runs them on the next real frame.
const GATE = () => {
    const raf = window.requestAnimationFrame.bind(window);
    window.__gate = false;
    window.__q = [];
    window.requestAnimationFrame = (cb) => {
        if (window.__gate) {
            window.__q.push(cb);
            return 0;
        }
        return raf(cb);
    };
    window.__open = () => {
        window.__gate = false;
        const q = window.__q;
        window.__q = [];
        raf((t) => q.forEach((cb) => cb(t)));
    };
};

async function open(browser, tree, query, ctxOptions, init) {
    const dist = join(TREE, `cpage-dist-${tree}`);
    const ctx = await browser.newContext(ctxOptions);
    await ctx.route("http://page.local/**", async (route) => {
        const u = new URL(route.request().url());
        let p = u.pathname.replace(/^\/page\//, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
        return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    for (const fn of init ?? []) await page.addInitScript(fn);
    await page.goto(`http://page.local/page/?${query}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    return { ctx, page };
}

const ctxOf = (scheme, width, coarse) => ({
    viewport: width === 390 ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    colorScheme: scheme,
    reducedMotion: "no-preference",
    ...(coarse ? { hasTouch: true, isMobile: true } : {}),
});

function diff(a, b) {
    const pa = PNG.sync.read(a), pb = PNG.sync.read(b);
    if (pa.width !== pb.width || pa.height !== pb.height) return { sizeMismatch: true };
    let n = 0, max = 0, x0 = Infinity, x1 = -1, y0 = Infinity, y1 = -1;
    for (let y = 0; y < pa.height; y++)
        for (let x = 0; x < pa.width; x++) {
            const i = (y * pa.width + x) * 4;
            const d = Math.max(Math.abs(pa.data[i] - pb.data[i]), Math.abs(pa.data[i + 1] - pb.data[i + 1]), Math.abs(pa.data[i + 2] - pb.data[i + 2]));
            if (d > max) max = d;
            if (d > 12) {
                n++;
                x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
            }
        }
    return { over12: n, max, bbox: n ? [x0, y0, x1, y1] : null, w: pa.width };
}

// THE PAINT AT THE MORPH'S ENDS. The folded rest against the expand's first frame (T 0,
// `[data-morphing]` set, the spring gated before its first step) and against a fold's
// last (T 0, the scalar written to the fold's end), for the dock and its twin.
async function paint(browser, tree, scheme, shape) {
    const rows = [];
    for (const who of ["dock", "twin"]) {
        const { ctx, page } = await open(browser, tree, `cell=site&shape=${shape}&scheme=${scheme}`, ctxOf(scheme, 1440, false), [GATE]);
        try {
            await sleep(900);
            const api = who === "dock" ? "__dock" : "__twin";
            const clip = await page.evaluate((who) => {
                const b = document.querySelector(`[data-testid="${who}"]`).getBoundingClientRect();
                return { x: Math.floor(b.left - 24), y: Math.floor(b.top - 24), width: Math.ceil(b.width + 48), height: Math.ceil(b.height + 48) };
            }, who);
            const rest = await page.screenshot({ clip, animations: "disabled" });
            await page.evaluate((api) => {
                window.__gate = true;
                window[api].expand();
            }, api);
            await page.evaluate(() => new Promise((r) => setTimeout(r, 0)));
            const st0 = await page.evaluate((who) => {
                const d = document.querySelector(`[data-testid="${who}"]`);
                return { morphing: d.hasAttribute("data-morphing"), mt: d.style.getPropertyValue("--dock-morph-t") };
            }, who);
            const first = await page.screenshot({ clip, animations: "disabled" });
            await page.evaluate(() => window.__open());
            await sleep(1500);
            await page.evaluate((api) => {
                window.__gate = true;
                window[api].collapse();
            }, api);
            await page.evaluate(() => new Promise((r) => setTimeout(r, 0)));
            await page.evaluate((who) => document.querySelector(`[data-testid="${who}"]`).style.setProperty("--dock-morph-t", "1"), who);
            const last = await page.screenshot({ clip, animations: "disabled" });
            const stL = await page.evaluate((who) => {
                const d = document.querySelector(`[data-testid="${who}"]`);
                return { morphing: d.hasAttribute("data-morphing"), collapsed: d.classList.contains("collapsed") };
            }, who);
            await page.evaluate(() => window.__open());
            await sleep(1500);
            const rest2 = await page.screenshot({ clip, animations: "disabled" });
            if (process.env.SAVE) for (const [n, buf] of [["rest", rest], ["first", first], ["last", last]]) writeFileSync(join(process.env.SAVE, `${tree}-${scheme}-${shape}-${who}-${n}.png`), buf);
            rows.push({ tree, scheme, shape, who, st0, stL, expandFirst: diff(rest, first), foldLast: diff(rest, last), restAgain: diff(rest, rest2) });
        } finally {
            await ctx.close();
        }
    }
    return rows;
}

// One frame of the dock and the twin: posture, T, the plates, the face, the run's first
// and last seats and the capsule's theme seat, each box with its strength.
const READ = () => {
    const strength = (el, top) => {
        if (!el) return 0;
        if (getComputedStyle(el).visibility === "hidden") return 0;
        let s = 1;
        for (let e = el; e && e !== top.parentElement; e = e.parentElement) {
            const cs = getComputedStyle(e);
            s *= Number.parseFloat(cs.opacity);
            for (const m of cs.filter.matchAll(/opacity\(([\d.]+)(%?)\)/g)) s *= Number.parseFloat(m[1]) / (m[2] ? 100 : 1);
        }
        return +s.toFixed(3);
    };
    const box = (el) => {
        if (!el) return null;
        const b = el.getBoundingClientRect();
        return [+b.left.toFixed(2), +b.right.toFixed(2), +b.top.toFixed(2), +b.bottom.toFixed(2)];
    };
    const one = (who, face, c1, c5) => {
        const d = document.querySelector(`[data-testid="${who}"]`);
        const morphing = d.hasAttribute("data-morphing");
        const folding = d.classList.contains("collapsed");
        const mt = Number.parseFloat(getComputedStyle(d).getPropertyValue("--dock-morph-t"));
        const el = (id) => d.querySelector(`[data-testid="${id}"]`);
        return {
            posture: morphing ? "m" : d.classList.contains("expanded") ? "e" : "c",
            T: +(morphing ? (folding ? 1 - mt : mt) : folding ? 0 : 1).toFixed(4),
            root: box(d),
            main: box(d.querySelector(":scope > .dock-plate:not([data-copy])")),
            cap: box(d.querySelector(".dock-capsule-plate:not([data-copy])")),
            capVis: (() => {
                const c = d.querySelector(".dock-capsule-plate:not([data-copy])");
                return c ? getComputedStyle(c).visibility : null;
            })(),
            face: box(el(face)),
            faceS: strength(el(face), d),
            c1: box(el(c1)),
            c1S: strength(el(c1), d),
            c5: box(el(c5)),
            c5S: strength(el(c5), d),
            theme: box(el("theme")),
            themeS: strength(el("theme"), d),
        };
    };
    return { t: +performance.now().toFixed(1), dock: one("dock", "face", "card1", "card5"), twin: one("twin", "tface", "tcard1", "tcard5") };
};

async function sampler(page) {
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
}
const stop = (page) =>
    page.evaluate(() => {
        window.__sampling = false;
        return window.__frames;
    });

// The largest frame-to-frame move of a box's centre on the morph axis while it is
// painted (strength above 0.02 in both frames), and where.
function stepOf(frames, who, key) {
    let step = 0, at = null;
    for (let i = 1; i < frames.length; i++) {
        const a = frames[i - 1][who], b = frames[i][who];
        if (!a[key] || !b[key] || a[`${key}S`] <= 0.02 || b[`${key}S`] <= 0.02) continue;
        const ca = (a[key][0] + a[key][1]) / 2, cb = (b[key][0] + b[key][1]) / 2;
        const d = Math.abs(cb - ca);
        if (d > step) {
            step = d;
            at = `${i}:${a.posture}${a.T}->${b.posture}${b.T}`;
        }
    }
    return { step: +step.toFixed(2), at };
}
// The silhouette (the dock's own plate's leading edge to the last plate's trailing edge)
// frame to frame, and the step at the settle (the last morph frame to the first rest).
function silhouette(frames, who) {
    const rows = frames.map((f) => {
        const x = f[who];
        const capOn = x.cap && x.capVis !== "hidden";
        return { p: x.posture, T: x.T, L: x.main?.[0], R: capOn ? Math.max(x.cap[1], x.main[1]) : x.main?.[1], bud: capOn ? x.cap[1] - x.cap[0] : null };
    });
    let settle = null, start = null, maxStep = 0;
    for (let i = 1; i < rows.length; i++) {
        const a = rows[i - 1], b = rows[i];
        const d = Math.max(Math.abs(b.L - a.L), Math.abs(b.R - a.R));
        if (d > maxStep) maxStep = d;
        if (a.p === "m" && b.p !== "m") settle = { L: +(b.L - a.L).toFixed(2), R: +(b.R - a.R).toFixed(2), T: a.T, bud: a.bud };
        if (a.p !== "m" && b.p === "m") start = { L: +(b.L - a.L).toFixed(2), R: +(b.R - a.R).toFixed(2), T: b.T, bud: b.bud };
    }
    return { start, settle, maxStep: +maxStep.toFixed(2), first: rows[0], last: rows.at(-1) };
}

async function mountopen(browser, tree, scheme, width, coarse) {
    const { ctx, page } = await open(browser, tree, `cell=site&mount=open&scheme=${scheme}`, ctxOf(scheme, width, coarse));
    try {
        await sampler(page);
        // The dock mounts open; with no pointer on it, it folds on the idle window.
        await page.waitForFunction(() => document.querySelector('[data-testid="dock"]').classList.contains("collapsed") && !document.querySelector('[data-testid="dock"]').hasAttribute("data-morphing"), null, { timeout: 12000 }).catch(() => {});
        await sleep(400);
        const frames = await stop(page);
        const rest = await page.evaluate(() => {
            const w = (id) => +document.querySelector(`[data-testid="${id}"]`).getBoundingClientRect().width.toFixed(2);
            return { dock: w("dock"), twin: w("twin"), posture: document.querySelector('[data-testid="dock"]').className };
        });
        return {
            tree, scheme, width, coarse,
            frames: frames.length,
            morphFrames: frames.filter((f) => f.dock.posture === "m").length,
            dock: silhouette(frames, "dock"),
            twin: silhouette(frames, "twin"),
            faceStep: stepOf(frames, "dock", "face"),
            twinFaceStep: stepOf(frames, "twin", "face"),
            room: +(rest.dock - rest.twin).toFixed(2),
            rest,
        };
    } finally {
        await ctx.close();
    }
}

async function reverse(browser, tree, scheme, width, coarse) {
    const { ctx, page } = await open(browser, tree, `cell=site&scheme=${scheme}`, ctxOf(scheme, width, coarse));
    const res = { tree, scheme, width, coarse };
    try {
        await sleep(900);
        for (const [first, second] of [["expand", "collapse"], ["collapse", "expand"]]) {
            if (first === "collapse") {
                await page.evaluate(() => { window.__dock.expand(); window.__twin.expand(); });
                await sleep(1300);
            }
            await sampler(page);
            await sleep(60);
            await page.evaluate(
                ([first, second]) =>
                    new Promise((done) => {
                        const d = document.querySelector('[data-testid="dock"]');
                        window.__dock[first]();
                        window.__twin[first]();
                        const t0 = performance.now();
                        const tick = () => {
                            const mt = Number.parseFloat(getComputedStyle(d).getPropertyValue("--dock-morph-t"));
                            if ((d.hasAttribute("data-morphing") && mt >= 0.45) || performance.now() - t0 > 400) {
                                window.__dock[second]();
                                window.__twin[second]();
                                done();
                            } else requestAnimationFrame(tick);
                        };
                        requestAnimationFrame(tick);
                    }),
                [first, second],
            );
            await sleep(1300);
            const frames = await stop(page);
            const k = `${first}-${second}`;
            res[k] = {
                frames: frames.length,
                dock: { face: stepOf(frames, "dock", "face"), c1: stepOf(frames, "dock", "c1"), c5: stepOf(frames, "dock", "c5"), sil: silhouette(frames, "dock").maxStep },
                twin: { face: stepOf(frames, "twin", "face"), c1: stepOf(frames, "twin", "c1"), c5: stepOf(frames, "twin", "c5"), sil: silhouette(frames, "twin").maxStep },
            };
            if (process.env.KEEP) res[`${k}-raw`] = frames;
            await sleep(300);
        }
    } finally {
        await ctx.close();
    }
    return res;
}

async function bare(browser, tree, scheme) {
    const { ctx, page } = await open(browser, tree, `cell=site&face=none&scheme=${scheme}`, ctxOf(scheme, 1440, false));
    try {
        await sleep(900);
        const r = await page.evaluate(() => {
            const d = document.querySelector('[data-testid="dock"]');
            const b = (el) => (el ? [+el.getBoundingClientRect().width.toFixed(2), +el.getBoundingClientRect().height.toFixed(2)] : null);
            const s = d.querySelector(".dock-layer--summary");
            return {
                cls: d.className,
                summary: d.getAttribute("data-summary"),
                root: b(d),
                plate: b(d.querySelector(":scope > .dock-plate")),
                twin: b(document.querySelector('[data-testid="twin"]')),
                summaryBox: b(s),
                summaryRole: s.getAttribute("role"),
                summaryName: s.getAttribute("aria-label"),
                capsuleVis: getComputedStyle(d.querySelector(".dock-capsule")).visibility,
            };
        });
        r.aria = await page.locator('[data-testid="dock"]').ariaSnapshot();
        return { tree, ...r };
    } finally {
        await ctx.close();
    }
}


// A popover opened from a capsule seat, then the dock folded while it is open: by
// `collapse()` (the page's own hold on the popover), and by the idle window (hold=0, a
// default Popover, the pointer gone). Built page: cpage2-dist.
const POPSTATE = () => {
    const d = document.querySelector('[data-testid="dock"]');
    const m = document.querySelector('[data-testid="music"]');
    const pop = document.querySelector('[data-testid="pop"]');
    const a = document.activeElement;
    return {
        posture: d.hasAttribute("data-morphing") ? "m" : d.classList.contains("expanded") ? "e" : "c",
        popOpen: !!pop && pop.checkVisibility(),
        musicVisible: m.checkVisibility({ visibilityProperty: true }),
        musicInert: !!m.closest("[inert]"),
        active: a === document.body ? "body" : a?.getAttribute("data-testid") ?? (a?.classList.contains("dock-layer--summary") ? "summary" : a?.tagName),
    };
};
async function popFold(browser, tree, scen) {
    const dist = join(TREE, `cpage2-dist-${tree}`);
    const ctx = await browser.newContext(ctxOf("light", 1440, false));
    try {
        await ctx.route("http://page.local/**", async (route) => {
            const u = new URL(route.request().url());
            let p = u.pathname.replace(/^\/page\//, "");
            if (!p || p.endsWith("/")) p += "index.html";
            const f = join(dist, p);
            if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
            return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
        });
        const page = await ctx.newPage();
        await page.goto(`http://page.local/page/?cell=site${scen === "idle" ? "&hold=0" : ""}`);
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
        await sleep(900);
        await page.evaluate(() => window.__dock.expand());
        await sleep(1200);
        await page.click('[data-testid="music"]');
        await sleep(600);
        const opened = await page.evaluate(POPSTATE);
        if (scen === "idle") {
            await page.mouse.move(10, 10, { steps: 4 });
            await sleep(7600);
        } else {
            await page.evaluate(() => window.__dock.collapse());
            await sleep(1500);
        }
        const folded = await page.evaluate(POPSTATE);
        return { tree, scen, opened, folded };
    } finally {
        await ctx.close();
    }
}

const launcher = engine === "webkit" ? webkit : chromium;
const browser = await launcher.launch({ headless: true });
const results = { engine, version: browser.version() };
try {
    for (const test of TESTS) {
        results[test] = [];
        for (const tree of TREES) {
            if (test === "paint") {
                for (const scheme of ["light", "dark"]) for (const shape of ["pill", "card", "rounded"]) results.paint.push(...(await paint(browser, tree, scheme, shape)));
            } else if (test === "mountopen") {
                results.mountopen.push(await mountopen(browser, tree, "light", 1440, false));
                results.mountopen.push(await mountopen(browser, tree, "dark", 390, true));
            } else if (test === "reverse") {
                results.reverse.push(await reverse(browser, tree, "light", 1440, false));
                results.reverse.push(await reverse(browser, tree, "dark", 390, true));
            } else if (test === "bare") {
                results.bare.push(await bare(browser, tree, "light"));
            }
            console.log(`${engine} ${test} ${tree} done`);
        }
    }
    if (process.env.POP !== "0") {
        results.pop = [];
        for (const tree of TREES) for (const scen of ["collapse", "idle"]) results.pop.push(await popFold(browser, tree, scen));
        console.log(`${engine} pop done`);
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(results, null, 1));
