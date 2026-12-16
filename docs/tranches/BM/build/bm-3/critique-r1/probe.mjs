// probe.mjs <chromium|webkit> <out.json>: the critic's round-1 reads of BM-3's cure.
//
//   player   the settle player's edges (proof/out/player-cure.js, the cure's playSpring with
//            keyframes.js 6.6.1): what a reduced dip leaves on the node, a reduced retarget
//            mid-dip, a clamped control retargeted while held at its rest, and the value a
//            finished settle commits
//   route    the demo's "Next page" route change on builds/demo-cure and builds/demo-base,
//            with motion on and under Reduce Motion: the view-transition animations it runs
//
// One browser for the run, a new context per cell; every context, the browser and the
// server are closed in `finally`. Read-only on the lane's builds.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium, webkit } = require("playwright");
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3";
const [ENGINE, OUT] = process.argv.slice(2);
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".wasm": "application/wasm" };

const PLAYER_PAGE = `<!doctype html><html><head><meta charset="utf-8"><script src="/player.js"></script>
<style>body{margin:0}#b{position:absolute;left:40px;top:80px;width:40px;height:40px;background:#888}.dim{opacity:.5}</style></head><body><div id="b"></div></body></html>`;

// One server per demo build, each at its own root (the demo's router reads the path from /).
function serve(label) {
    const server = createServer((req, res) => {
        const url = new URL(req.url, "http://localhost");
        if (url.pathname === "/player.html") { res.writeHead(200, { "content-type": TYPES[".html"] }); res.end(PLAYER_PAGE); return; }
        if (url.pathname === "/player.js") { res.writeHead(200, { "content-type": TYPES[".js"] }); res.end(readFileSync(`${L}/proof/out/player-cure.js`)); return; }
        const root = `${L}/builds/demo-${label}`;
        let path = normalize(join(root, decodeURIComponent(url.pathname)));
        if (!path.startsWith(root)) { res.writeHead(403); res.end(); return; }
        if (!existsSync(path) || statSync(path).isDirectory()) path = join(root, "index.html");
        res.writeHead(200, { "content-type": TYPES[extname(path)] ?? "application/octet-stream" });
        res.end(readFileSync(path));
    });
    return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

async function cell(browser, reduced, url, fn) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: reduced ? "reduce" : "no-preference" });
    try {
        const p = await context.newPage();
        p.setDefaultTimeout(5000);
        await p.goto(url, { waitUntil: "load" });
        return await fn(p);
    } catch (e) {
        return { error: String(e).slice(0, 300) };
    } finally {
        await context.close().catch(() => {});
    }
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let browser = null;
const servers = {};
const result = { engine: ENGINE, at: new Date().toISOString() };
try {
    for (const label of ["base", "cure"]) servers[label] = await serve(label);
    const at = (label) => `http://127.0.0.1:${servers[label].address().port}`;
    const origin = at("cure");
    browser = await (ENGINE === "webkit" ? webkit : chromium).launch({ headless: true });
    result.version = browser.version();

    // 1. A reduced dip: what it leaves in the node's own style, and whether a class's opacity
    //    still reaches the node after it.
    result.reducedDipLeavesOpacity = await cell(browser, true, `${origin}/player.html`, async (p) => {
        await p.evaluate(() => { const b = document.getElementById("b"); b.classList.add("dim"); window.__run = window.playSpring(b, { property: "translate", format: (v) => v + "px 0", row: "dock", from: 0, to: 120, velocity: 400 }); });
        await wait(450);
        return await p.evaluate(() => {
            const b = document.getElementById("b");
            const before = { inlineOpacity: b.style.opacity, inlineTranslate: b.style.translate, computed: getComputedStyle(b).opacity };
            b.classList.remove("dim");
            const after = { computedOpacityWithClassGone: getComputedStyle(b).opacity };
            return { before, after, pass: before.inlineOpacity === "" && after.computedOpacityWithClassGone === "1" };
        });
    });

    // 2. A reduced retarget in the dip's first half: what opacity the node is left at.
    result.reducedRetargetMidDip = await cell(browser, true, `${origin}/player.html`, async (p) => {
        await p.evaluate(() => { const b = document.getElementById("b"); window.__run = window.playSpring(b, { property: "translate", format: (v) => v + "px 0", row: "dock", from: 0, to: 120, velocity: 400 }); });
        await wait(60);
        await p.evaluate(() => { window.__run2 = window.__run.retarget(200); });
        await wait(450);
        return await p.evaluate(() => {
            const b = document.getElementById("b");
            return { inlineOpacity: b.style.opacity, computedOpacity: getComputedStyle(b).opacity, inlineTranslate: b.style.translate, pass: getComputedStyle(b).opacity === "1" };
        });
    });

    // 3. A clamped control held at its rest, then retargeted: the speed the state reports while
    //    the body is drawn still, and the second run's first-segment speed.
    result.clampedRetargetWhileHeld = await cell(browser, false, `${origin}/player.html`, async (p) => {
        return await p.evaluate(() => new Promise((done) => {
            const b = document.getElementById("b");
            const run = window.playSpring(b, { property: "translate", format: (v) => v + "px 0", row: "press", from: 0, to: 30, velocity: 900, clamp: true });
            const kfs = run.animation.effect.getKeyframes().map((k) => ({ o: k.offset, v: Number.parseFloat(k.translate) }));
            const dur = run.animation.effect.getComputedTiming().duration;
            const heldFrom = kfs.find((k) => k.v >= 30)?.o * dur;
            const lastHeld = [...kfs].reverse().find((k) => k.v >= 30)?.o * dur;
            const readTarget = heldFrom + 8;
            const tick = () => {
                if (Number(run.animation.currentTime ?? 0) < readTarget) { requestAnimationFrame(tick); return; }
                const readAt = Number(run.animation.currentTime);
                const s = run.state();
                const run2 = run.retarget(60);
                const k2 = run2.animation.effect.getKeyframes().map((k) => ({ o: k.offset, v: Number.parseFloat(k.translate) }));
                const d2 = run2.animation.effect.getComputedTiming().duration;
                const firstSpeed = (k2[1].v - k2[0].v) / ((k2[1].o * d2) / 1000);
                done({ durationMs: dur, heldFromMs: heldFrom, heldToMs: lastHeld, readAtMs: readAt, stateWhileHeld: s, secondRunFirstSegmentPxPerS: firstSpeed, pass: Math.abs(s.velocity) < 1 });
            };
            requestAnimationFrame(tick);
        }));
    });

    // 4. A finished settle: the value committed to the node, and whether any animation is left.
    result.finishedCommit = await cell(browser, false, `${origin}/player.html`, async (p) => {
        await p.evaluate(() => { window.__run = window.playSpring(document.getElementById("b"), { property: "translate", format: (v) => v + "px 0", row: "dock", from: 0, to: 240, velocity: 900 }); });
        await wait(1200);
        return await p.evaluate(() => { const b = document.getElementById("b"); return { inlineTranslate: b.style.translate, animations: b.getAnimations().length, pass: b.style.translate === "240px" || b.style.translate === "240px 0px" }; });
    });

    // 5. The demo's route change, motion on and reduced, on each tree.
    result.route = [];
    for (const label of ["base", "cure"]) for (const reduced of [false, true]) {
        const r = await cell(browser, reduced, `${at(label)}/containers/popover`, async (p) => {
            await p.waitForTimeout(700);
            const hasVT = await p.evaluate(() => typeof document.startViewTransition === "function");
            const link = p.getByRole("button", { name: "Next page", exact: true }).first();
            if (!(await link.count())) return { hasVT, link: false };
            const reading = p.evaluate(() => new Promise((done) => {
                const seen = new Map();
                let vtTypes = null;
                const t0 = performance.now();
                const tick = () => {
                    if (document.activeViewTransition && !vtTypes) vtTypes = [...(document.activeViewTransition.types ?? [])];
                    for (const a of document.getAnimations()) {
                        const pe = a.effect?.pseudoElement;
                        if (!pe || !pe.startsWith("::view-transition")) continue;
                        const props = [...new Set(a.effect.getKeyframes().flatMap((k) => Object.keys(k).filter((n) => !["offset", "easing", "composite", "computedOffset"].includes(n))))];
                        const key = `${pe}|${props.join("+")}`;
                        if (!seen.has(key)) seen.set(key, { pseudo: pe, name: a.animationName ?? null, duration: a.effect.getComputedTiming().duration, props });
                    }
                    if (performance.now() - t0 < 900) requestAnimationFrame(tick); else done({ animations: [...seen.values()], vtTypes });
                };
                requestAnimationFrame(tick);
            }));
            const pathBefore = await p.evaluate(() => location.pathname);
            await link.evaluate((b) => b.click());
            const r = await reading;
            const pathAfter = await p.evaluate(() => location.pathname);
            return { hasVT, pathBefore, pathAfter, ...r, vtAnimations: r.animations.length };
        });
        result.route.push({ tree: label, reduced, ...r });
    }
} finally {
    if (browser) await browser.close().catch(() => {});
    for (const s of Object.values(servers)) await new Promise((ok) => s.close(ok));
}
writeFileSync(OUT, JSON.stringify(result, null, 1));
console.log(JSON.stringify(result.route.map((r) => ({ tree: r.tree, reduced: r.reduced, n: r.vtAnimations, path: `${r.pathBefore} -> ${r.pathAfter}`, error: r.error }))));
