// witness.mjs <chromium|webkit> <base|cure> <out.json>
//
// BM-3's proof/witness.mjs, copied for the 11.4.0 landing: its builds are read from
// land-1140/trees/bm3w (the head's demo build as builds/demo-cure, its player and origin
// bundles in proof/out), and the sweep's story list from the landing's tree. Run with the
// label cure for the head.
//
// BM-3's witnesses, read on one tree's built demo (builds/demo-<label>), served from this
// process. One browser for the run; a new context per cell; every context, the browser and
// the server are closed in `finally`. Each cell runs at 1440 × 900 and 390 × 844, light and
// dark; the reduced cells run under `prefers-reduced-motion: reduce`, the rest with motion on.
//
//   tokens     G-1 on the built sheet: each --spring-* token, and each --enter-*, --route-*
//              register, as the page resolves it, parsed: one cubic-bezier, leaving rest at
//              no speed, passing 1 only where its row's damping is below one and by no more
//              than that row's own peak; and each row's clock under Reduce Motion
//   entrance   Popover, Dialog, Sheet, Toast: every frame of the surface's opening, its
//              translate and scale against its rest (no frame past it), and its share of
//              the travel and the fade at 200 ms
//   running    the timing function of the staff's landing note and of a chart bar, as the
//              page resolves it: a curve that never passes 1
//   player     a release from speed, a retarget mid-glide, a control's settle and a release
//              under Reduce Motion, each sampled frame by frame: on the cure by the settle
//              player, on the base by the one delivery it has, a CSS transition on the row;
//              and the handle after its playback ends: a release that lands and then
//              retargets, a glide stopped and then retargeted, a dip stopped and then
//              retargeted
//   cast       the cartoon cast after a press and its release: its travel and spread,
//              frame by frame, against their rest (no frame past it)
//   origin     a Dialog grown from the control that opened it (proof/origin.html, the
//              tree's own Dialog built by tools/vite.witness.config.mts): the plate's box,
//              frame by frame, against its rest (it never grows past its own box)
//   reduced    under Reduce Motion: a site's own 120 ms opacity rule; Popover, Sheet, Select
//              and the dock's fold, each opening's opacity frames and its box; the dock's
//              grasp after a press and its release; a native view transition; and glass's
//              own route changes, "Next page" (lateral) and a section's card into its page
//              (zoom), their view-transition animations and, for the zoom, whether a named
//              picture is drawn at a box other than its own
//   sweep      every element of every story page, at 1440 in light and at 390 in dark,
//              read with motion on and again under Reduce Motion on the same elements:
//              with motion on, each leg drawn on the page's thread shorter than 167 ms;
//              under Reduce Motion, each spatial leg that still runs (travel), each fade
//              over 150 ms (long), and each fade or colour leg that ran with motion on and
//              runs on a zero clock under Reduce Motion (a cut)
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium, webkit } = require("playwright");

const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/trees/bm3w";
const [ENGINE, LABEL, OUT] = process.argv.slice(2);
if (!["chromium", "webkit"].includes(ENGINE) || !["base", "cure"].includes(LABEL) || !OUT) {
    console.error("usage: witness.mjs <chromium|webkit> <base|cure> <out.json>");
    process.exit(2);
}
const ONLY = (process.env.CELLS ?? "tokens,entrance,running,canvas,cast,origin,player,cold,reduced,sweep").split(",");
// DEMO=demo-r2 reads an earlier round's demo build in the cure's place.
const ROOT = `${L}/builds/${process.env.DEMO ?? `demo-${LABEL}`}`;
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".wasm": "application/wasm" };
const css = readdirSync(`${ROOT}/assets`).filter((f) => f.startsWith("index-") && f.endsWith(".css")).map((f) => `/assets/${f}`);
// The player bundle the witness page loads: the cure's, or another by name (PLAYER=player-r1.js
// reads round 1's player for the dip cells' red, PLAYER=player-r2.js round 2's for the
// handle's end).
const PLAYER_BUNDLE = process.env.PLAYER ?? (LABEL === "cure" ? "player-cure.js" : "");
const playerScript = PLAYER_BUNDLE ? `<script src="/proof/out/${PLAYER_BUNDLE}"></script>` : "";
const PLAYER_PAGE = `<!doctype html><html><head><meta charset="utf-8">${css.map((h) => `<link rel="stylesheet" href="${h}">`).join("")}${playerScript}
<style>body{margin:0}#b{position:absolute;left:40px;top:80px;width:40px;height:40px;background:#888}.dim{opacity:.5}</style></head><body><div id="b"></div></body></html>`;

// A Dialog grown from its opener: the tree's own Dialog, bundled for this page.
const ORIGIN_PAGE = `<!doctype html><html><head><meta charset="utf-8">${css.map((h) => `<link rel="stylesheet" href="${h}">`).join("")}
<style>body{margin:0}#opener{position:fixed;left:40px;top:40px;width:44px;height:44px}</style></head>
<body><button id="opener" type="button">Open</button><div id="app"></div><script src="/proof/out/origin-${LABEL}.js"></script></body></html>`;

// The cold page loads no player up front: the first `pointerdown` on the body loads it, as a
// site at its cap would, and the release plays it. On the base there is no player to load.
const COLD_PAGE = `<!doctype html><html><head><meta charset="utf-8">${css.map((h) => `<link rel="stylesheet" href="${h}">`).join("")}
<style>body{margin:0}#b{position:absolute;left:40px;top:80px;width:40px;height:40px;background:#888;touch-action:none}</style></head><body><div id="b"></div>
<script>
const b = document.getElementById("b");
let loading = null;
b.addEventListener("pointerdown", () => {
    loading ??= new Promise((ok, fail) => {
        const s = document.createElement("script");
        s.src = "/proof/out/player-${LABEL}.js";
        s.onload = () => (window.playSpring ? ok(performance.now()) : fail(new Error("no player in the chunk")));
        s.onerror = () => fail(new Error("the chunk did not load"));
        document.head.appendChild(s);
    });
});
window.__release = (velocity) => loading.then(() => window.playSpring(b, { property: "translate", format: (v) => v + "px 0", row: "dock", from: 0, to: 240, velocity }));
</script></body></html>`;

function serve() {
    const server = createServer((req, res) => {
        const url = new URL(req.url, "http://localhost");
        if (url.pathname === "/proof/player.html") { res.writeHead(200, { "content-type": TYPES[".html"] }); res.end(PLAYER_PAGE); return; }
        if (url.pathname === "/proof/player-cold.html") { res.writeHead(200, { "content-type": TYPES[".html"] }); res.end(COLD_PAGE); return; }
        if (url.pathname === "/proof/origin.html") { res.writeHead(200, { "content-type": TYPES[".html"] }); res.end(ORIGIN_PAGE); return; }
        if (url.pathname.startsWith("/proof/out/") && !existsSync(join(L, url.pathname))) { res.writeHead(404); res.end(); return; }
        const base = url.pathname.startsWith("/proof/") ? L : ROOT;
        let path = normalize(join(base, decodeURIComponent(url.pathname)));
        if (!path.startsWith(base)) { res.writeHead(403); res.end(); return; }
        if (!existsSync(path) || statSync(path).isDirectory()) path = join(ROOT, "index.html");
        res.writeHead(200, { "content-type": TYPES[extname(path)] ?? "application/octet-stream" });
        res.end(readFileSync(path));
    });
    return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

const VIEWS = [
    { name: "1440", viewport: { width: 1440, height: 900 } },
    { name: "390", viewport: { width: 390, height: 844 }, hasTouch: true },
];
const THEMES = ["light", "dark"];

async function page(browser, origin, view, theme, reduced, path) {
    const context = await browser.newContext({
        viewport: view.viewport,
        hasTouch: !!view.hasTouch,
        reducedMotion: reduced ? "reduce" : "no-preference",
        colorScheme: theme,
    });
    const p = await context.newPage();
    p.setDefaultTimeout(4000);
    console.error(`  ${view.name} ${theme}${reduced ? " reduce" : ""} ${path}`);
    p.on("pageerror", (e) => (p.__errors ??= []).push(String(e).slice(0, 200)));
    await p.addInitScript((dark) => {
        try { localStorage.setItem("vueuse-color-scheme", dark ? "dark" : "light"); } catch {}
        document.addEventListener("DOMContentLoaded", () => document.documentElement.classList.toggle("dark", dark));
    }, theme === "dark");
    try {
        await p.goto(origin + path, { waitUntil: "load" });
        await p.waitForTimeout(700);
        await p.evaluate((dark) => document.documentElement.classList.toggle("dark", dark), theme === "dark");
    } catch (e) {
        await context.close().catch(() => {});
        throw e;
    }
    return { context, p };
}

// ── In-page helpers, installed per page. ──
const HELPERS = () => {
    const ζ = { press: 0.8, present: 1, dock: 0.88, panel: 0.71, bloom: 0.9, world: 1 };
    const parse = (v) => {
        const m = /^cubic-bezier\(\s*(-?[\d.]+),\s*(-?[\d.]+),\s*(-?[\d.]+),\s*(-?[\d.]+)\s*\)$/.exec(v.trim());
        if (m) return { kind: "bezier", p: m.slice(1).map(Number) };
        if (/^linear\(/.test(v.trim())) {
            const stops = v.trim().slice(7, -1).split(",").map((s) => Number.parseFloat(s.trim()));
            return { kind: "linear", max: Math.max(...stops), min: Math.min(...stops), n: stops.length };
        }
        return { kind: "other", v: v.trim().slice(0, 40) };
    };
    const peak = ([, y1, , y2]) => { let m = 0; for (let i = 0; i <= 4000; i++) { const s = i / 4000; m = Math.max(m, 3 * (1 - s) * (1 - s) * s * y1 + 3 * (1 - s) * s * s * y2 + s * s * s); } return m; };
    const resolved = (decl) => {
        const el = document.createElement("div");
        el.style.cssText = decl;
        document.body.appendChild(el);
        const cs = getComputedStyle(el);
        const out = { tf: cs.transitionTimingFunction, td: cs.transitionDuration };
        el.remove();
        return out;
    };
    window.__w = { ζ, parse, peak, resolved };
};

async function cellTokens(browser, origin) {
    const out = [];
    for (const view of VIEWS) for (const theme of THEMES) for (const reduced of [false, true]) {
        const { context, p } = await page(browser, origin, view, theme, reduced, "/containers/popover");
        try {
            await p.evaluate(HELPERS);
            const r = await p.evaluate(() => {
                const { ζ, parse, peak, resolved } = window.__w;
                const rows = {};
                for (const name of Object.keys(ζ)) {
                    const raw = getComputedStyle(document.documentElement).getPropertyValue(`--spring-${name}`).trim();
                    const tf = resolved(`transition: opacity 1s var(--spring-${name})`).tf;
                    const dur = resolved(`transition: opacity var(--spring-${name}-duration) linear`).td;
                    const exit = resolved(`transition: opacity var(--spring-${name}-exit-duration) linear`).td;
                    const c = parse(tf);
                    const own = ζ[name] < 1 ? Math.exp((-ζ[name] * Math.PI) / Math.sqrt(1 - ζ[name] * ζ[name])) : 0;
                    let pass;
                    if (c.kind === "bezier") {
                        const over = peak(c.p) - 1;
                        pass = c.p[1] === 0 && c.p[0] > 0 && over <= own + 1e-6 && (ζ[name] < 1 || over <= 1e-6);
                        rows[name] = { raw: raw.slice(0, 60), tf, over: +over.toFixed(5), own: +own.toFixed(5), dur, exit, pass };
                    } else rows[name] = { raw: raw.slice(0, 60), tf: tf.slice(0, 60), kind: c.kind, max: c.max, dur, exit, pass: false };
                }
                const registers = {};
                for (const reg of ["--enter-overlay-spring", "--enter-menu-spring", "--enter-tooltip-spring", "--route-route-spring", "--route-zoom-spring", "--route-lateral-spring", "--route-collapse-spring"]) {
                    const tf = resolved(`transition: opacity 1s var(${reg})`).tf;
                    const c = parse(tf);
                    const over = c.kind === "bezier" ? peak(c.p) - 1 : c.kind === "linear" ? c.max - 1 : 0;
                    registers[reg] = { tf: tf.slice(0, 60), over: +over.toFixed(5), pass: c.kind !== "linear" && over <= 1e-6 };
                }
                return { rows, registers };
            });
            out.push({ view: view.name, theme, reduced, ...r, pass: Object.values(r.rows).every((x) => x.pass) && Object.values(r.registers).every((x) => x.pass) });
        } finally { await context.close(); }
    }
    return out;
}

// Samples `selector`'s first match every frame from the moment it appears, for `ms`.
const SAMPLE = ({ selector, ms, box }) => new Promise((done) => {
    const frames = [];
    let t0 = null;
    const tick = () => {
        const el = [...document.querySelectorAll(selector)].find((e) => e.isConnected);
        const now = performance.now();
        if (el) {
            if (t0 === null) t0 = now;
            const cs = getComputedStyle(el);
            const r = el.getBoundingClientRect();
            frames.push({ t: +(now - t0).toFixed(1), op: +Number(cs.opacity).toFixed(4), tr: cs.translate, sc: cs.scale, ...(box ? { x: +r.x.toFixed(2), y: +r.y.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) } : {}) });
        }
        if (t0 !== null && now - t0 > ms) done(frames);
        else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    setTimeout(() => done(frames), ms + 3000);
});

const num = (v, i = 0) => { if (!v || v === "none") return i === 0 ? 0 : 0; const parts = v.split(/\s+/).map((s) => Number.parseFloat(s)); return parts[i] ?? parts[0] ?? 0; };

// Each story renders its overlay open; a cell closes it first, then opens it while the
// sampler watches. Triggers are pressed by a DOM click, so a part that covers the trigger
// at the phone width does not stop the press.
const press = (p, name) => p.getByRole("button", { name, exact: true }).first().evaluate((b) => b.click());
const OVERLAYS = [
    { name: "popover", path: "/containers/popover", selector: "[data-slot='popover-content']",
      prep: async (p) => { if (await p.locator("[data-slot='popover-content']").count()) { await press(p, "Dimensions"); await p.waitForTimeout(700); } },
      open: (p) => press(p, "Dimensions") },
    { name: "dialog", path: "/containers/dialog", selector: "[data-slot='dialog-content']",
      prep: async (p) => { if (await p.locator("[data-slot='dialog-content']").count()) { await p.locator("[data-slot='dialog-close']").first().evaluate((b) => b.click()); await p.waitForTimeout(700); } },
      open: (p) => press(p, "Rename") },
    { name: "sheet", path: "/containers/sheet", selector: "[data-slot='sheet-content']",
      prep: async (p) => { if (await p.locator("[data-slot='sheet-content']").count()) { await p.locator("[data-slot='dialog-close']").first().evaluate((b) => b.click()); await p.waitForTimeout(900); } },
      open: (p) => press(p, "Edit details") },
    { name: "toast", path: "/feedback/toast", selector: "[data-slot='toast']",
      prep: async () => {},
      open: (p) => press(p, "Success") },
];
const SELECT = { name: "select", path: "/forms/select", selector: "[data-slot='select-content']",
    prep: async () => {},
    open: (p) => p.locator("[data-slot='select-trigger']").first().evaluate((b) => { b.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, pointerType: "mouse", button: 0 })); b.click(); }) };

async function cellEntrance(browser, origin) {
    const out = [];
    for (const view of VIEWS) for (const theme of THEMES) for (const o of OVERLAYS) {
        const { context, p } = await page(browser, origin, view, theme, false, o.path);
        try {
            await o.prep(p);
            const sampling = p.evaluate(SAMPLE, { selector: o.selector, ms: 700, box: true });
            await o.open(p);
            const frames = await sampling;
            if (!frames.length) { out.push({ view: view.name, theme, part: o.name, error: "no surface" }); continue; }
            const last = frames[frames.length - 1];
            const restY = num(last.tr, 1), restX = num(last.tr, 0), restS = num(last.sc, 0) || 1;
            const startY = num(frames[0].tr, 1), startX = num(frames[0].tr, 0), startS = num(frames[0].sc, 0) || 1;
            // Past its rest: a frame beyond the rest on the far side from where it started.
            const past = (start, rest, v) => (start === rest ? 0 : Math.max(0, (v - rest) * Math.sign(rest - start)));
            let pastPx = 0, pastScale = 0;
            for (const f of frames) {
                pastPx = Math.max(pastPx, past(startY, restY, num(f.tr, 1)), past(startX, restX, num(f.tr, 0)));
                pastScale = Math.max(pastScale, past(startS, restS, num(f.sc, 0) || 1));
            }
            // G-5: each channel's largest one-frame share of its whole change, and how many
            // frames carry the change (at least five, no frame over two fifths).
            const channel = (get) => {
                const v = frames.map(get), total = Math.abs(v[v.length - 1] - v[0]);
                if (total < 1e-3) return null;
                let step = 0, moving = 0;
                for (let i = 1; i < v.length; i++) { const d = Math.abs(v[i] - v[i - 1]); step = Math.max(step, d); if (d > total * 0.005) moving++; }
                return { share: +(step / total).toFixed(3), frames: moving };
            };
            const g5 = { opacity: channel((f) => f.op), y: channel((f) => num(f.tr, 1)), x: channel((f) => num(f.tr, 0)), scale: channel((f) => num(f.sc, 0) || 1) };
            const g5pass = Object.values(g5).every((c) => !c || (c.share <= 0.4 && c.frames >= 5));
            const at200 = frames.reduce((a, f) => (Math.abs(f.t - 200) < Math.abs(a.t - 200) ? f : a), frames[0]);
            const travel = Math.hypot(restX - startX, restY - startY);
            const share = travel ? 1 - Math.hypot(restX - num(at200.tr, 0), restY - num(at200.tr, 1)) / travel : 1;
            out.push({
                view: view.name, theme, part: o.name, frames: frames.length,
                startTranslate: frames[0].tr, restTranslate: last.tr, startScale: frames[0].sc,
                pastRestPx: +pastPx.toFixed(3), pastRestScale: +pastScale.toFixed(5),
                at200: { t: at200.t, travelShare: +share.toFixed(3), opacity: at200.op },
                g5, g5pass,
                pass: pastPx <= 0.05 && pastScale <= 0.0005,
                errors: p.__errors,
            });
        } catch (e) { out.push({ view: view.name, theme, part: o.name, error: String(e).slice(0, 200) }); }
        finally { await context.close(); }
    }
    return out;
}

async function cellRunning(browser, origin) {
    const out = [];
    for (const view of VIEWS) for (const theme of THEMES) {
        const { context, p } = await page(browser, origin, view, theme, false, "/display/music-staff");
        try {
            await p.evaluate(HELPERS);
            const r = await p.evaluate(() => {
                const { parse, peak } = window.__w;
                const bar = document.createElement("div");
                bar.className = "viz-bar";
                bar.style.cssText = "width:20px;height:60px;--i:0";
                document.body.appendChild(bar);
                const read = (el) => { if (!el) return null; const tf = getComputedStyle(el).animationTimingFunction; const c = parse(tf); const over = c.kind === "bezier" ? peak(c.p) - 1 : c.kind === "linear" ? c.max - 1 : 0; return { tf: tf.slice(0, 70), dur: getComputedStyle(el).animationDuration, over: +over.toFixed(5), pass: c.kind !== "linear" && over <= 1e-6 }; };
                const note = [...document.querySelectorAll("*")].find((e) => /music-staff-note-land|music-staff-settle/.test(getComputedStyle(e).animationName));
                return { bar: read(bar), note: note ? { ...read(note), name: getComputedStyle(note).animationName } : null };
            });
            out.push({ view: view.name, theme, ...r, pass: !!r.bar?.pass && (r.note ? r.note.pass : true) });
        } finally { await context.close(); }
    }
    return out;
}

// The player's cells, run in the witness page. On the cure `window.playSpring` is the
// library's player; on the base it is absent and each cell plays the row by the one
// delivery the base has, a CSS transition on the row's token and clock.
const PLAYER = ({ cell, reduced }) => new Promise((done) => {
    const el = document.getElementById("b");
    const play = window.playSpring;
    const frames = [];
    const t0 = performance.now();
    const x = () => Number.parseFloat(getComputedStyle(el).translate.split(" ")[0]) || 0;
    const sample = (ms, then) => {
        const tick = () => {
            const t = performance.now() - t0;
            frames.push({ t: +t.toFixed(1), x: +x().toFixed(3), op: +Number(getComputedStyle(el).opacity).toFixed(4) });
            if (t < ms) requestAnimationFrame(tick); else then();
        };
        requestAnimationFrame(tick);
    };
    const viaTransition = (row, to) => { el.style.transition = `translate var(--spring-${row}-duration) var(--spring-${row})`; el.style.translate = `${to}px 0`; };
    el.style.translate = "0px 0";
    void el.offsetWidth;
    if (cell === "release") {
        if (play) play(el, { property: "translate", format: (v) => `${v}px 0`, row: "dock", from: 0, to: 240, velocity: 900 });
        else viaTransition("dock", 240);
        sample(900, () => done({ frames, player: !!play }));
    } else if (cell === "retarget") {
        let run = null;
        if (play) run = play(el, { property: "translate", format: (v) => `${v}px 0`, row: "dock", from: 0, to: 200 });
        else viaTransition("dock", 200);
        setTimeout(() => {
            const turnAt = performance.now() - t0;
            if (run) run.retarget(-40); else { el.style.translate = `-40px 0`; }
            frames.push({ turn: +turnAt.toFixed(1) });
        }, 90);
        sample(900, () => done({ frames, player: !!play }));
    } else if (cell === "control") {
        if (play) play(el, { property: "translate", format: (v) => `${v}px 0`, row: "press", from: 0, to: 30, velocity: 600, clamp: true });
        else viaTransition("press", 30);
        sample(600, () => done({ frames, player: !!play }));
    } else if (cell === "reduced") {
        if (play) play(el, { property: "translate", format: (v) => `${v}px 0`, row: "dock", from: 0, to: 120, velocity: 400 });
        else viaTransition("dock", 120);
        sample(500, () => done({ frames, player: !!play, reduced }));
    } else if (cell === "dip-class") {
        // A node a class sets to half opacity dips; once the dip ends the class comes off.
        el.classList.add("dim");
        if (play) play(el, { property: "translate", format: (v) => `${v}px 0`, row: "dock", from: 0, to: 120, velocity: 400 });
        else viaTransition("dock", 120);
        setTimeout(() => {
            const inlineOpacity = el.style.opacity, during = getComputedStyle(el).opacity;
            el.classList.remove("dim");
            done({ frames, player: !!play, reduced, inlineOpacity, withClass: during, after: getComputedStyle(el).opacity, end: x() });
        }, 450);
    } else if (cell === "dip-retarget") {
        // A retarget 60 ms into a dip, to a new rest.
        let run = null;
        if (play) run = play(el, { property: "translate", format: (v) => `${v}px 0`, row: "dock", from: 0, to: 120, velocity: 400 });
        else viaTransition("dock", 120);
        setTimeout(() => {
            frames.push({ turn: +(performance.now() - t0).toFixed(1) });
            if (run) run.retarget(200); else el.style.translate = "200px 0";
        }, 60);
        sample(600, () => done({ frames, player: !!play, reduced, inlineOpacity: el.style.opacity, after: getComputedStyle(el).opacity, end: x() }));
    } else if (cell === "land-retarget") {
        // A release lands and rests; a new target comes after it has rested.
        let run = null;
        if (play) run = play(el, { property: "translate", format: (v) => `${v}px 0`, row: "dock", from: 0, to: 240, velocity: 900 });
        else viaTransition("dock", 240);
        setTimeout(() => {
            frames.push({ turn: +(performance.now() - t0).toFixed(1), drawn: x(), state: run ? run.state() : null });
            if (run) run.retarget(100); else el.style.translate = "100px 0";
        }, 1000);
        sample(1700, () => done({ frames, player: !!play, end: x() }));
    } else if (cell === "stop-retarget") {
        // A glide is held mid-way by stop(); a new target comes once it is held.
        let run = null;
        if (play) run = play(el, { property: "translate", format: (v) => `${v}px 0`, row: "dock", from: 0, to: 240 });
        else viaTransition("dock", 240);
        setTimeout(() => {
            if (run) run.stop(); else el.style.translate = getComputedStyle(el).translate;
            frames.push({ stop: +(performance.now() - t0).toFixed(1), drawn: x(), state: run ? run.state() : null });
        }, 90);
        setTimeout(() => {
            frames.push({ turn: +(performance.now() - t0).toFixed(1), drawn: x(), state: run ? run.state() : null });
            if (run) run.retarget(-40); else el.style.translate = "-40px 0";
        }, 300);
        sample(1100, () => done({ frames, player: !!play, end: x() }));
    } else if (cell === "dip-stop") {
        // A dip is held by stop() in its first half, where the body is still drawn at its
        // start; a new target comes once it is held.
        let run = null;
        if (play) run = play(el, { property: "translate", format: (v) => `${v}px 0`, row: "dock", from: 0, to: 120, velocity: 400 });
        else viaTransition("dock", 120);
        setTimeout(() => {
            if (run) run.stop(); else el.style.translate = getComputedStyle(el).translate;
            frames.push({ stop: +(performance.now() - t0).toFixed(1), drawn: x(), state: run ? run.state() : null });
        }, 40);
        setTimeout(() => {
            frames.push({ turn: +(performance.now() - t0).toFixed(1), drawn: x(), state: run ? run.state() : null });
            if (run) run.retarget(200); else el.style.translate = "200px 0";
        }, 250);
        sample(700, () => done({ frames, player: !!play, reduced, inlineOpacity: el.style.opacity, after: getComputedStyle(el).opacity, end: x() }));
    }
});

const speedAt = (frames, from, to) => { const a = frames.filter((f) => f.x !== undefined && f.t >= from && f.t <= to); if (a.length < 2) return 0; return ((a[a.length - 1].x - a[0].x) / (a[a.length - 1].t - a[0].t)) * 1000; };

async function cellPlayer(browser, origin) {
    const out = [];
    for (const view of VIEWS) for (const theme of THEMES) for (const cell of ["release", "retarget", "control", "reduced", "dip-class", "dip-retarget", "land-retarget", "stop-retarget", "dip-stop"]) {
        const reduced = cell === "reduced" || cell.startsWith("dip");
        const { context, p } = await page(browser, origin, view, theme, reduced, "/proof/player.html");
        try {
            const r = await p.evaluate(PLAYER, { cell, reduced });
            const f = r.frames.filter((q) => q.x !== undefined);
            const last = f[f.length - 1];
            let verdict = {};
            if (cell === "release") {
                const first = speedAt(f, 0, 40);
                const steps = f.slice(1).map((q, i) => Math.abs(q.x - f[i].x));
                verdict = { firstSpeed: Math.round(first), end: last.x, lands: Math.abs(last.x - 240) <= 0.5, keepsSpeed: first >= 450, lastStep: +Math.max(...steps.slice(-5)).toFixed(3) };
                verdict.pass = verdict.lands && verdict.keepsSpeed;
            } else if (cell === "retarget") {
                // After the turn, the frames against two springs from where the body was:
                // one that carries on at its speed, one that sets out from still. The body
                // keeps its speed when the first is the closer.
                const turn = r.frames.find((q) => q.turn !== undefined)?.turn ?? 90;
                const pre = f.filter((q) => q.t <= turn).slice(-2);
                const x0 = pre[1].x, v0 = ((pre[1].x - pre[0].x) / (pre[1].t - pre[0].t)) * 1000;
                const dock = { response: 0.3, zeta: 0.88 };
                const at = (t, v) => { const w = (2 * Math.PI) / dock.response, z = dock.zeta, wd = w * Math.sqrt(1 - z * z), d = x0 + 40; return -40 + Math.exp(-z * w * t) * (d * Math.cos(wd * t) + ((v + z * w * d) / wd) * Math.sin(wd * t)); };
                const post = f.filter((q) => q.t > turn && q.t <= turn + 120);
                const rms = (v) => Math.sqrt(post.reduce((s, q) => s + (q.x - at((q.t - pre[1].t) / 1000, v)) ** 2, 0) / Math.max(1, post.length));
                const carry = rms(v0), still = rms(0);
                verdict = { turn, speedAtTurn: Math.round(v0), rmsCarriesOn: +carry.toFixed(2), rmsFromStill: +still.toFixed(2), end: last.x, kept: carry < still };
                verdict.pass = verdict.kept && Math.abs(last.x + 40) <= 0.5;
            } else if (cell === "control") {
                const max = Math.max(...f.map((q) => q.x));
                verdict = { max: +max.toFixed(3), end: last.x, pass: max <= 30.01 && Math.abs(last.x - 30) <= 0.5 };
            } else if (cell === "dip-class") {
                // The dip leaves no opacity of its own on the node: the class's half is drawn
                // while it holds, and the node's own 1 once it comes off.
                verdict = { inlineOpacity: r.inlineOpacity, withClass: r.withClass, afterClassOff: r.after, end: r.end };
                verdict.pass = r.player ? r.inlineOpacity === "" && r.after === "1" && Math.abs(r.end - 120) <= 0.5 : null;
                if (!r.player) verdict.reading = true;
            } else if (cell === "dip-retarget") {
                // After the turn the body never shows at the old rest, never travels, and rests
                // at the new one at the node's own opacity.
                const turn = r.frames.find((q) => q.turn !== undefined)?.turn ?? 60;
                const after = f.filter((q) => q.t > turn);
                const atOldRest = after.filter((q) => Math.abs(q.x - 120) <= 0.5 && q.op > 0.05).length;
                const travelling = f.filter((q) => q.op > 0.05 && ![0, 120, 200].some((v) => Math.abs(q.x - v) <= 0.5)).length;
                verdict = { turn, shownAtOldRest: atOldRest, travellingFrames: travelling, inlineOpacity: r.inlineOpacity, opacityAtRest: r.after, end: r.end };
                verdict.pass = r.player ? atOldRest === 0 && travelling === 0 && r.inlineOpacity === "" && r.after === "1" && Math.abs(r.end - 200) <= 0.5 : null;
                if (!r.player) verdict.reading = true;
            } else if (cell === "land-retarget" || cell === "stop-retarget") {
                // Once the playback has ended the handle reads where it left the body, at
                // speed 0, and a retarget sets out from there: the first frame after the turn
                // is within one frame's glide of that place, from still.
                const turn = r.frames.find((q) => q.turn !== undefined);
                const stop = r.frames.find((q) => q.stop !== undefined);
                const left = turn.drawn;
                const next = f.find((q) => q.t > turn.turn);
                const target = cell === "land-retarget" ? 100 : -40;
                const before = f.filter((q) => q.t <= turn.turn).slice(-1)[0];
                const around = f.filter((q) => q.t >= (before?.t ?? 0));
                const steps = around.slice(1).map((q, i) => Math.abs(q.x - around[i].x));
                verdict = { stoppedAt: stop ? stop.drawn : null, left, state: turn.state, firstAfterTurn: next ? next.x : null, largestStepAfterTurn: +Math.max(0, ...steps).toFixed(2), end: r.end };
                verdict.pass = r.player
                    ? !!turn.state && Math.abs(turn.state.value - left) <= 0.5 && turn.state.velocity === 0 && !!next && Math.abs(next.x - left) <= 40 && Math.abs(r.end - target) <= 0.5
                    : null;
                if (cell === "land-retarget" && r.player) verdict.pass = verdict.pass && Math.abs(left - 240) <= 0.5;
                if (!r.player) verdict.reading = true;
            } else if (cell === "dip-stop") {
                // The held dip reads its start, still; the retarget dips from there, so the body
                // is never shown at the old rest, never travels, and rests at the new one at the
                // node's own opacity.
                const turn = r.frames.find((q) => q.turn !== undefined);
                const stop = r.frames.find((q) => q.stop !== undefined);
                const atOldRest = f.filter((q) => Math.abs(q.x - 120) <= 0.5 && q.op > 0.05).length;
                const travelling = f.filter((q) => q.op > 0.05 && ![0, 120, 200].some((v) => Math.abs(q.x - v) <= 0.5)).length;
                verdict = { stoppedAt: stop?.drawn ?? null, stateWhenHeld: stop?.state ?? null, stateAtTurn: turn?.state ?? null, shownAtOldRest: atOldRest, travellingFrames: travelling, inlineOpacity: r.inlineOpacity, opacityAtRest: r.after, end: r.end };
                verdict.pass = r.player
                    ? !!turn?.state && turn.state.value === stop.drawn && turn.state.velocity === 0 && atOldRest === 0 && travelling === 0 && r.inlineOpacity === "" && r.after === "1" && Math.abs(r.end - 200) <= 0.5
                    : null;
                if (!r.player) verdict.reading = true;
            } else {
                const travelling = f.filter((q) => q.x > 0.5 && q.x < 119.5 && q.op > 0.05).length;
                const dipped = Math.min(...f.map((q) => q.op));
                const fading = f.filter((q) => q.op > 0.02 && q.op < 0.98).length;
                verdict = { travellingFrames: travelling, lowestOpacity: dipped, fadingFrames: fading, end: last.x, pass: travelling === 0 && fading >= 3 && Math.abs(last.x - 120) <= 0.5 };
            }
            out.push({ view: view.name, theme, cell, player: r.player, ...verdict });
        } catch (e) { out.push({ view: view.name, theme, cell, error: String(e).slice(0, 200) }); }
        finally { await context.close(); }
    }
    return out;
}

// The first gesture on a cold page: a press loads the player, the release flings at 900 px/s.
const COLD = () => new Promise((done) => {
    const el = document.getElementById("b");
    const frames = [];
    const x = () => Number.parseFloat(getComputedStyle(el).translate.split(" ")[0]) || 0;
    const r = el.getBoundingClientRect();
    const at = { clientX: r.x + 20, clientY: r.y + 20, bubbles: true, pointerId: 1, pointerType: "touch", isPrimary: true };
    const t0 = performance.now();
    el.dispatchEvent(new PointerEvent("pointerdown", at));
    setTimeout(() => {
        el.dispatchEvent(new PointerEvent("pointerup", at));
        const up = performance.now() - t0;
        window.__release(900).then(
            () => {
                const played = performance.now() - t0;
                const s = performance.now();
                const tick = () => {
                    const t = performance.now() - s;
                    frames.push({ t: +t.toFixed(1), x: +x().toFixed(3) });
                    if (t < 900) requestAnimationFrame(tick); else done({ up, played, frames });
                };
                requestAnimationFrame(tick);
            },
            (e) => done({ up, error: String(e) }),
        );
    }, 60);
});

async function cellCold(browser, origin) {
    const out = [];
    for (const view of VIEWS) for (const theme of THEMES) {
        const { context, p } = await page(browser, origin, view, theme, false, "/proof/player-cold.html");
        try {
            const r = await p.evaluate(COLD);
            if (r.error) { out.push({ view: view.name, theme, cell: "cold", releasedAt: r.up, error: r.error, pass: false }); continue; }
            const f = r.frames, last = f[f.length - 1];
            const first = speedAt(f, 0, 40);
            out.push({ view: view.name, theme, cell: "cold", releasedAt: +r.up.toFixed(1), playedAt: +r.played.toFixed(1), firstSpeed: Math.round(first), end: last.x, pass: first >= 450 && Math.abs(last.x - 240) <= 0.5 });
        } catch (e) { out.push({ view: view.name, theme, cell: "cold", error: String(e).slice(0, 200), pass: false }); }
        finally { await context.close(); }
    }
    return out;
}

// A canvas that opts into its first appearance: the properties its reveal animates.
async function cellCanvas(browser, origin) {
    const out = [];
    for (const view of VIEWS) for (const theme of THEMES) {
        const { context, p } = await page(browser, origin, view, theme, false, "/substrates/blob");
        try {
            const r = await p.evaluate(() => new Promise((done) => {
                const c = document.createElement("canvas");
                c.width = c.height = 40;
                c.setAttribute("data-substrate-reveal", "");
                document.body.appendChild(c);
                requestAnimationFrame(() => {
                    const a = c.getAnimations().find((x) => x.animationName === "substrate-reveal-bloom");
                    if (!a) { done({ found: false }); return; }
                    const kf = a.effect.getKeyframes();
                    const props = [...new Set(kf.flatMap((k) => Object.keys(k).filter((n) => !["offset", "easing", "composite", "computedOffset"].includes(n))))];
                    done({ found: true, props, duration: a.effect.getComputedTiming().duration, filters: kf.map((k) => k.filter).filter(Boolean) });
                });
            }));
            out.push({ view: view.name, theme, part: "canvas-reveal", ...r, pass: r.found && r.props.length === 1 && r.props[0] === "opacity" });
        } catch (e) { out.push({ view: view.name, theme, part: "canvas-reveal", error: String(e).slice(0, 200), pass: false }); }
        finally { await context.close(); }
    }
    return out;
}

// Past its rest: how far a channel goes beyond its rest on the far side from where it started.
const pastRest = (frames, get) => {
    if (frames.length < 2) return 0;
    const start = get(frames[0]), rest = get(frames[frames.length - 1]);
    if (Math.abs(rest - start) < 1e-9) return 0;
    return Math.max(0, ...frames.map((f) => (get(f) - rest) * Math.sign(rest - start)));
};
// G-5's frame read of one channel: its largest one-frame share of its whole change, and how
// many frames carry the change.
const shareOf = (frames, get) => {
    const v = frames.map(get), total = Math.abs(v[v.length - 1] - v[0]);
    if (total < 1e-3) return null;
    let step = 0, moving = 0;
    for (let i = 1; i < v.length; i++) { const d = Math.abs(v[i] - v[i - 1]); step = Math.max(step, d); if (d > total * 0.005) moving++; }
    return { share: +(step / total).toFixed(3), frames: moving };
};

// The cartoon cast: its host's press ramp goes to 1, then back to 0. The cast's travel and
// spread are filmed every frame and read against their rest.
async function cellCast(browser, origin) {
    const out = [];
    for (const view of VIEWS) for (const theme of THEMES) {
        const { context, p } = await page(browser, origin, view, theme, false, "/containers/popover");
        try {
            const r = await p.evaluate(() => new Promise((done) => {
                const host = document.createElement("div");
                host.style.cssText = "position:fixed;left:200px;top:200px;width:120px;height:44px;border-radius:12px;--motion-weight:1;--cartoon-press-t:0";
                const cast = document.createElement("span");
                cast.className = "cartoon-cast";
                host.appendChild(cast);
                document.body.appendChild(host);
                const read = () => {
                    const cs = getComputedStyle(cast);
                    const t = cs.translate === "none" ? [0, 0] : cs.translate.split(/\s+/).map(Number.parseFloat);
                    return { x: t[0] || 0, y: t[1] ?? 0, s: cs.scale === "none" ? 1 : Number.parseFloat(cs.scale) };
                };
                void read();
                const film = (to, ms) => new Promise((ok) => {
                    const frames = [];
                    const t0 = performance.now();
                    host.style.setProperty("--cartoon-press-t", String(to));
                    const tick = () => {
                        const t = performance.now() - t0;
                        frames.push({ t: +t.toFixed(1), ...read() });
                        if (t < ms) requestAnimationFrame(tick); else ok(frames);
                    };
                    requestAnimationFrame(tick);
                });
                const transition = getComputedStyle(cast).transition.slice(0, 160);
                requestAnimationFrame(async () => {
                    const press = await film(1, 700);
                    const release = await film(0, 700);
                    host.remove();
                    done({ transition, press, release });
                });
            }));
            const leg = (frames) => ({
                frames: frames.length,
                from: frames[0], rest: frames[frames.length - 1],
                pastPx: +Math.max(pastRest(frames, (f) => f.x), pastRest(frames, (f) => f.y)).toFixed(3),
                pastScale: +pastRest(frames, (f) => f.s).toFixed(5),
                g5: { x: shareOf(frames, (f) => f.x), scale: shareOf(frames, (f) => f.s) },
            });
            const press = leg(r.press), release = leg(r.release);
            const moves = Math.abs(press.rest.x - press.from.x) > 1;
            out.push({ view: view.name, theme, part: "cartoon-cast", transition: r.transition, press, release, pass: moves && [press, release].every((l) => l.pastPx <= 0.05 && l.pastScale <= 0.0005), errors: p.__errors });
        } catch (e) { out.push({ view: view.name, theme, part: "cartoon-cast", error: String(e).slice(0, 200), pass: false }); }
        finally { await context.close(); }
    }
    return out;
}

// A Dialog grown from the control that opened it: the plate's box every frame, against its
// rest. With motion on it never grows past its own box; under Reduce Motion it fades where it
// rests and its box never moves.
async function cellOrigin(browser, origin) {
    const out = [];
    for (const reduced of [false, true]) for (const view of VIEWS) for (const theme of THEMES) {
        const { context, p } = await page(browser, origin, view, theme, reduced, "/proof/origin.html");
        try {
            const frames = await p.evaluate(() => new Promise((done) => {
                const frames = [];
                let t0 = null;
                const tick = () => {
                    const el = document.querySelector("[data-slot='dialog-content']");
                    const now = performance.now();
                    if (el) {
                        if (t0 === null) t0 = now;
                        const b = el.getBoundingClientRect();
                        frames.push({ t: +(now - t0).toFixed(1), x: +b.x.toFixed(2), y: +b.y.toFixed(2), w: +b.width.toFixed(2), h: +b.height.toFixed(2), op: +Number(getComputedStyle(el).opacity).toFixed(4) });
                    }
                    if (t0 !== null && now - t0 > 1100) done(frames); else requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
                window.__openDialog();
                setTimeout(() => done(frames), 4000);
            }));
            const shown = frames.filter((f) => f.op > 0.01);
            if (shown.length < 2) { out.push({ view: view.name, theme, reduced, part: "dialog-origin", error: "no plate", frames: frames.length, pass: false }); continue; }
            const rest = shown[shown.length - 1];
            const pastW = Math.max(0, ...shown.map((f) => f.w - rest.w)), pastH = Math.max(0, ...shown.map((f) => f.h - rest.h));
            const sized = shown.filter((f) => Math.abs(f.w - rest.w) > 1 || Math.abs(f.h - rest.h) > 1 || Math.abs(f.x - rest.x) > 1 || Math.abs(f.y - rest.y) > 1).length;
            const fading = shown.filter((f) => f.op > 0.02 && f.op < 0.98).length;
            const begins = shown.find((f) => f.op > 0.02);
            const opaque = shown.find((f) => f.op >= 0.98);
            const row = { view: view.name, theme, reduced, part: "dialog-origin", frames: shown.length, first: shown[0], rest, pastRestW: +pastW.toFixed(2), pastRestH: +pastH.toFixed(2) };
            if (!reduced) out.push({ ...row, grows: sized > 0, pass: sized > 0 && pastW <= 0.5 && pastH <= 0.5 });
            else {
                // From the first frame it shows to the first it is whole.
                const fadeMs = opaque && begins ? +(opaque.t - begins.t).toFixed(1) : null;
                out.push({ ...row, framesOfTravel: sized, fadingFrames: fading, fadeMs, pass: sized === 0 && fading >= 3 && fadeMs !== null && fadeMs <= 200 });
            }
        } catch (e) { out.push({ view: view.name, theme, reduced, part: "dialog-origin", error: String(e).slice(0, 200), pass: false }); }
        finally { await context.close(); }
    }
    return out;
}

// The dock's fold under Reduce Motion: the demo's pager dock, folded at rest, on a page with no
// overlay open. At 1440 it unfolds on a hover, as the mouse comes onto its folded face, and
// folds as the mouse leaves; at 390 (a coarse pointer) it unfolds on a tap of its folded face
// and folds on a tap outside. Its two faces' opacity and the dock's box, every frame.
async function cellFold(browser, origin, view, theme) {
    const DOCK = '[data-testid="bottom-dock-collapsible"]';
    const { context, p } = await page(browser, origin, view, theme, true, "/forms/select");
    try {
        await p.locator(DOCK).first().waitFor({ state: "attached" });
        const film = async (act) => {
            await p.evaluate((dock) => {
                const d = document.querySelector(dock);
                const face = (cls) => d.querySelector(`.dock-layer--${cls}`);
                const seen = (el) => { if (!el) return -1; const cs = getComputedStyle(el); return cs.visibility === "hidden" || cs.display === "none" ? 0 : +Number(cs.opacity).toFixed(4); };
                const f = { t0: performance.now(), frames: [], stop: false };
                window.__fold = f;
                const tick = (now) => {
                    const r = d.getBoundingClientRect();
                    f.frames.push({ t: +(now - f.t0).toFixed(1), full: seen(face("full")), summary: seen(face("summary")), box: [r.x, r.y, r.width, r.height].map((v) => +v.toFixed(2)) });
                    if (!f.stop) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            }, DOCK);
            await p.waitForTimeout(50);
            await act();
            await p.waitForTimeout(700);
            return p.evaluate(() => { window.__fold.stop = true; return window.__fold.frames; });
        };
        const b = await p.locator(`${DOCK} .dock-layer--summary`).first().boundingBox();
        const touch = !!view.hasTouch;
        if (!touch) await p.mouse.move(4, 4);
        const unfold = await film(() => (touch ? p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2) : p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 4 })));
        const fold = await film(() => (touch ? p.touchscreen.tap(4, 4) : p.mouse.move(4, 4, { steps: 4 })));
        const judge = (frames, entering) => {
            const leaving = entering === "full" ? "summary" : "full";
            const inter = (k) => frames.filter((f) => f[k] > 0.02 && f[k] < 0.98).length;
            const ends = (k, up) => { const a = frames.findIndex((f) => (up ? f[k] > 0.02 : f[k] < 0.98)); const b = frames.findIndex((f, i) => i >= Math.max(a, 0) && (up ? f[k] >= 0.98 : f[k] <= 0.02)); return a >= 0 && b >= 0 ? +(frames[b].t - frames[a].t).toFixed(1) : null; };
            const first = frames[0].box, last = frames[frames.length - 1].box;
            const off = (b, c) => b.some((v, i) => Math.abs(v - c[i]) > 1);
            const travel = frames.filter((f) => off(f.box, first) && off(f.box, last)).length;
            return { entering, reached: frames[frames.length - 1][entering], enteringFrames: inter(entering), enteringMs: ends(entering, true), leavingFrames: inter(leaving), leavingMs: ends(leaving, false), framesOfTravel: travel, boxFrom: first, boxTo: last };
        };
        const legs = { unfold: judge(unfold, "full"), fold: judge(fold, "summary") };
        const ok = (l) => l.reached >= 0.98 && l.enteringFrames >= 3 && l.leavingFrames >= 3 && l.enteringMs !== null && l.enteringMs <= 200 && l.framesOfTravel === 0;
        return { view: view.name, theme, part: "dock-fold", ...legs, pass: ok(legs.unfold) && ok(legs.fold) };
    } catch (e) { return { view: view.name, theme, part: "dock-fold", error: String(e).slice(0, 200), pass: false }; }
    finally { await context.close(); }
}

async function cellReduced(browser, origin) {
    const out = [];
    for (const view of VIEWS) for (const theme of THEMES) {
        // A site's own unlayered 120 ms opacity transition keeps its clock.
        {
            const { context, p } = await page(browser, origin, view, theme, true, "/containers/popover");
            try {
                const td = await p.evaluate(() => {
                    const s = document.createElement("style");
                    s.textContent = ".site-fade{transition:opacity 120ms linear}";
                    document.head.appendChild(s);
                    const el = document.createElement("div");
                    el.className = "site-fade";
                    document.body.appendChild(el);
                    return getComputedStyle(el).transitionDuration;
                });
                out.push({ view: view.name, theme, part: "site-120ms", transitionDuration: td, pass: td === "0.12s" });
            } finally { await context.close(); }
        }
        // Each opening: opacity frames between its ends, and no frame of travel.
        for (const o of [...OVERLAYS.filter((q) => q.name === "popover" || q.name === "sheet"), SELECT]) {
            const { context, p } = await page(browser, origin, view, theme, true, o.path);
            try {
                await o.prep(p);
                const sampling = p.evaluate(SAMPLE, { selector: o.selector, ms: 450, box: true });
                await o.open(p);
                const frames = await sampling;
                const last = frames[frames.length - 1] ?? {};
                const inter = frames.filter((f) => f.op > 0.02 && f.op < 0.98).length;
                const moved = frames.filter((f) => f.op > 0.02 && (Math.abs(f.x - last.x) > 1 || Math.abs(f.y - last.y) > 1 || Math.abs(f.w - last.w) > 1)).length;
                const end = frames.find((f) => f.op >= 0.98);
                out.push({ view: view.name, theme, part: o.name, frames: frames.length, intermediateOpacityFrames: inter, framesOfTravel: moved, fadeMs: end ? end.t : null, pass: inter >= 3 && moved === 0 && (end ? end.t <= 200 : false) });
            } catch (e) { out.push({ view: view.name, theme, part: o.name, error: String(e).slice(0, 200) }); }
            finally { await context.close(); }
        }
        out.push(await cellFold(browser, origin, view, theme));
        // The dock's grasp release: the plate's own markup (glass/grasp.css), held, then let
        // go as a release does. The dock unmounts the two carriers on the release fade's own
        // `transitionend`; a fade on a zero clock never ends, and the carriers stay.
        {
            const { context, p } = await page(browser, origin, view, theme, true, "/dock/nav");
            try {
                const r = await p.evaluate(() => new Promise((done) => {
                    const plate = document.createElement("div");
                    plate.className = "dock-plate";
                    plate.setAttribute("data-held", "");
                    plate.innerHTML = '<span class="glass-grasp-carrier" data-grasp="rest"></span><span class="glass-grasp-carrier" data-grasp="grasp"></span>';
                    document.body.appendChild(plate);
                    const grasp = plate.querySelector("[data-grasp='grasp']");
                    void getComputedStyle(grasp).opacity;
                    requestAnimationFrame(() => requestAnimationFrame(() => {
                        let ended = false;
                        grasp.addEventListener("transitionend", (e) => { if (e.propertyName === "opacity") ended = true; });
                        plate.removeAttribute("data-held");
                        const cs = getComputedStyle(grasp);
                        const duration = cs.transitionDuration, property = cs.transitionProperty;
                        setTimeout(() => done({ duration, property, ended }), 700);
                    }));
                }));
                out.push({ view: view.name, theme, part: "dock-grasp-release", ...r, pass: r.ended && Number.parseFloat(r.duration) > 0 && Number.parseFloat(r.duration) <= 0.15 });
            } catch (e) { out.push({ view: view.name, theme, part: "dock-grasp-release", error: String(e).slice(0, 200) }); }
            finally { await context.close(); }
        }
        // A site's own native view transition: two named boxes trade places.
        {
            const { context, p } = await page(browser, origin, view, theme, true, "/containers/popover");
            try {
                const anims = await p.evaluate(() => new Promise((done) => {
                    if (typeof document.startViewTransition !== "function") { done(null); return; }
                    const a = document.createElement("div"), b = document.createElement("div");
                    a.style.cssText = "position:fixed;left:20px;top:20px;width:60px;height:60px;background:#c33;view-transition-name:w-a";
                    b.style.cssText = "position:fixed;left:220px;top:20px;width:60px;height:60px;background:#33c;view-transition-name:w-b";
                    document.body.append(a, b);
                    const seen = new Map();
                    const t0 = performance.now();
                    const tick = () => {
                        for (const an of document.getAnimations()) {
                            const pe = an.effect?.pseudoElement;
                            if (!pe || !pe.startsWith("::view-transition")) continue;
                            const kf = an.effect.getKeyframes();
                            const props = [...new Set(kf.flatMap((k) => Object.keys(k).filter((n) => !["offset", "easing", "composite", "computedOffset"].includes(n))))];
                            const key = `${pe}|${props.join("+")}`;
                            if (!seen.has(key)) seen.set(key, { pseudo: pe, duration: an.effect.getComputedTiming().duration, props });
                        }
                        if (performance.now() - t0 < 600) requestAnimationFrame(tick); else done([...seen.values()]);
                    };
                    document.startViewTransition(() => { a.style.left = "220px"; b.style.left = "20px"; });
                    requestAnimationFrame(tick);
                }));
                const travel = (anims ?? []).filter((a) => a.props.some((n) => /transform|translate|scale|width|height|filter/.test(n)) && a.duration > 0);
                const fades = (anims ?? []).filter((a) => a.props.includes("opacity") && a.duration > 0);
                out.push({ view: view.name, theme, part: "native-view-transition", animations: anims, travelling: travel.length, fading: fades.length, longestFade: Math.max(0, ...fades.map((a) => a.duration)), pass: anims ? travel.length === 0 && fades.length > 0 && Math.max(...fades.map((a) => a.duration)) <= 150 : null });
            } catch (e) { out.push({ view: view.name, theme, part: "native-view-transition", error: String(e).slice(0, 200) }); }
            finally { await context.close(); }
        }
        // A route change: the view transition's animations under Reduce Motion.
        {
            const { context, p } = await page(browser, origin, view, theme, true, "/containers/popover");
            try {
                const hasVT = await p.evaluate(() => typeof document.startViewTransition === "function");
                const link = p.getByRole("button", { name: "Next page", exact: true }).first();
                let anims = null;
                if (hasVT && (await link.count())) {
                    const reading = p.evaluate(() => new Promise((done) => {
                        const seen = new Map();
                        const t0 = performance.now();
                        const tick = () => {
                            for (const a of document.getAnimations()) {
                                const pe = a.effect?.pseudoElement;
                                if (!pe || !pe.startsWith("::view-transition")) continue;
                                const key = `${pe}|${a.animationName ?? a.effect?.getKeyframes?.().map((k) => Object.keys(k).filter((n) => !["offset", "easing", "composite", "computedOffset"].includes(n)).join("+")).join(",")}`;
                                if (!seen.has(key)) {
                                    const kf = a.effect.getKeyframes();
                                    const props = [...new Set(kf.flatMap((k) => Object.keys(k).filter((n) => !["offset", "easing", "composite", "computedOffset"].includes(n))))];
                                    seen.set(key, { pseudo: pe, name: a.animationName ?? null, duration: a.effect.getComputedTiming().duration, props });
                                }
                            }
                            if (performance.now() - t0 < 700) requestAnimationFrame(tick); else done([...seen.values()]);
                        };
                        requestAnimationFrame(tick);
                    }));
                    await link.evaluate((b) => b.click());
                    anims = await reading;
                }
                const travel = (anims ?? []).filter((a) => a.props.some((n) => /transform|translate|scale|width|height|filter/.test(n)) && a.duration > 0);
                const fades = (anims ?? []).filter((a) => a.props.includes("opacity") && a.duration > 0);
                // glass's own route change under Reduce Motion: its two pictures cross-fade, on
                // 150 ms or less, and nothing travels. A swap in one frame runs no animation.
                const longest = Math.max(0, ...fades.map((a) => a.duration));
                out.push({ view: view.name, theme, part: "route-view-transition", hasVT, animations: anims, travelling: travel.length, fading: fades.length, longestFade: longest, pass: hasVT ? fades.length > 0 && travel.length === 0 && longest <= 150 : null });
            } catch (e) { out.push({ view: view.name, theme, part: "route-view-transition", error: String(e).slice(0, 200) }); }
            finally { await context.close(); }
        }
        // glass's zoom route under Reduce Motion: a section's card into its page. A window named
        // there would land at the page's box at once and its old picture, the card, would be
        // drawn at the page's size while it fades. The swap should cross-fade with no named
        // picture drawn at a box other than its own, nothing travelling, on 150 ms or less.
        {
            const { context, p } = await page(browser, origin, view, theme, true, "/containers");
            try {
                const hasVT = await p.evaluate(() => typeof document.startViewTransition === "function");
                const card = p.locator('[data-story-card][data-route-window="/containers/popover"]').first();
                let anims = null, source = null, target = null;
                if (hasVT && (await card.count())) {
                    source = await card.evaluate((el) => { const b = el.getBoundingClientRect(); return { x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1) }; });
                    const reading = p.evaluate(() => new Promise((done) => {
                        const seen = new Map();
                        const t0 = performance.now();
                        const tick = () => {
                            for (const a of document.getAnimations()) {
                                const pe = a.effect?.pseudoElement;
                                if (!pe || !pe.startsWith("::view-transition")) continue;
                                const kf = a.effect.getKeyframes();
                                const props = [...new Set(kf.flatMap((k) => Object.keys(k).filter((n) => !["offset", "easing", "composite", "computedOffset"].includes(n))))];
                                const key = `${pe}|${a.animationName ?? props.join("+")}`;
                                if (!seen.has(key)) seen.set(key, { pseudo: pe, name: a.animationName ?? null, duration: a.effect.getComputedTiming().duration, props });
                            }
                            if (performance.now() - t0 < 700) requestAnimationFrame(tick); else done([...seen.values()]);
                        };
                        requestAnimationFrame(tick);
                    }));
                    await card.evaluate((el) => el.click());
                    anims = await reading;
                    await p.waitForTimeout(200);
                    target = await p.evaluate(() => {
                        const el = document.querySelector('[data-route-window="/containers/popover"]');
                        if (!el) return null;
                        const b = el.getBoundingClientRect();
                        return { x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1), path: location.pathname };
                    });
                }
                const travel = (anims ?? []).filter((a) => a.props.some((n) => /transform|translate|scale|width|height|filter/.test(n)) && a.duration > 0);
                const fades = (anims ?? []).filter((a) => a.props.includes("opacity") && a.duration > 0);
                const named = (anims ?? []).filter((a) => !/\(root\)$/.test(a.pseudo));
                const longest = Math.max(0, ...fades.map((a) => a.duration));
                // A named window's group sits at the page's box, so its old picture is drawn at
                // the page's width: the card's picture stretched by this ratio.
                const windowNamed = named.some((a) => a.pseudo.includes("gl-route-window"));
                const stretch = windowNamed && source && target ? +(target.w / source.w).toFixed(3) : null;
                const drawnElsewhere = windowNamed && !!source && !!target && (Math.abs(target.w - source.w) > 1 || Math.abs(target.h - source.h) > 1);
                out.push({ view: view.name, theme, part: "route-zoom", hasVT, animations: anims, source, target, namedPictures: named.length, stretch, travelling: travel.length, fading: fades.length, longestFade: longest, pass: hasVT ? fades.length > 0 && travel.length === 0 && longest <= 150 && !drawnElsewhere && target?.path === "/containers/popover" : null });
            } catch (e) { out.push({ view: view.name, theme, part: "route-zoom", error: String(e).slice(0, 200) }); }
            finally { await context.close(); }
        }
    }
    return out;
}

// Every element of every story page, read with motion on and then, on the same elements,
// under Reduce Motion (the page's media switched in place). With motion on: each leg drawn
// on the page's thread (any property but opacity, transform, translate, scale, rotate and
// filter) that runs above zero and under 167 ms, and each one outside G-2's set (a spatial
// leg off the compositor, or an effect there over 200 ms). Under Reduce Motion: each spatial leg that
// still runs (travel), each fade or colour leg over 150 ms (long), and each fade or colour
// leg that ran with motion on and runs on a zero clock, or is gone from the list (a cut).
const SWEEP_VIEWS = [
    { view: VIEWS[0], theme: "light" },
    { view: VIEWS[1], theme: "dark" },
];
const SWEEP_ON = () => {
  window.__readLegs = () => {
    const sec = (v) => (v.endsWith("ms") ? Number.parseFloat(v) / 1000 : Number.parseFloat(v));
    const legs = new Map();
    for (const el of document.querySelectorAll("*")) {
        const cs = getComputedStyle(el);
        const props = cs.transitionProperty.split(",").map((x) => x.trim());
        const durs = cs.transitionDuration.split(",").map((x) => sec(x.trim()));
        const own = {};
        props.forEach((prop, i) => { own[prop] = Math.max(own[prop] ?? 0, durs[i % durs.length]); });
        legs.set(el, own);
    }
    return legs;
  };
  window.__legsOn = window.__readLegs();
  return window.__legsOn.size;
};
const SWEEP_JUDGE = () => {
    const on = window.__legsOn;
    const reduced = window.__readLegs();
    const SP = /^(transform|translate|scale|rotate|width|height|inline-size|block-size|min-|max-|inset|top|left|right|bottom|margin|padding|grid-template|filter|backdrop-filter|-webkit-backdrop-filter|clip-path|border-radius|font-size|gap|all)/;
    const EF = /^(opacity|color|background|border-color|outline|box-shadow|fill|stroke|text-decoration|caret)/;
    const COMP = /^(opacity|transform|translate|scale|rotate|filter)$/;
    const DISCRETE = /^(display|overlay|visibility|content-visibility|none)$/;
    const name = (el) => {
        const cls = typeof el.className === "string" ? el.className : el.getAttribute("class") ?? "";
        const host = el.closest("[class]") === el ? el.parentElement?.closest("[class]") : el.closest("[class]");
        return `${el.tagName.toLowerCase()}${cls.trim() ? "." + cls.trim().split(/\s+/).slice(0, 2).join(".") : host ? " in ." + (host.getAttribute("class") ?? "").trim().split(/\s+/)[0] : ""}`.slice(0, 70);
    };
    const short = [], g2 = [], travel = [], long = [], cut = [];
    for (const [el, legs] of on) {
        if (!el.isConnected) continue;
        const red = reduced.get(el) ?? {};
        for (const [prop, d] of Object.entries(legs)) {
            if (DISCRETE.test(prop)) continue;
            if (d > 0 && d < 0.167 && !COMP.test(prop)) short.push(`${name(el)} | ${prop} ${d}s`);
            // G-2: a leg off the compositor that is not an effect of 200 ms or less.
            if (d > 0 && !COMP.test(prop) && (SP.test(prop) || d > 0.2000001)) g2.push(`${name(el)} | ${prop} ${d}s`);
            if (EF.test(prop) && d > 0 && !(red[prop] > 0)) cut.push(`${name(el)} | ${prop} ${d}s -> ${red[prop] ?? "gone"}`);
        }
        for (const [prop, d] of Object.entries(red)) {
            if (DISCRETE.test(prop) || !(d > 0)) continue;
            if (SP.test(prop)) travel.push(`${name(el)} | ${prop} ${d}s`);
            else if (EF.test(prop) && d > 0.1500001) long.push(`${name(el)} | ${prop} ${d}s`);
        }
    }
    const uniq = (a) => [...new Set(a)];
    return { short: uniq(short), g2: uniq(g2), travel: uniq(travel), long: uniq(long), cut: uniq(cut) };
};

async function cellSweep(origin) {
    const stories = readdirSync("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/trees/c-head/demo/stories", { withFileTypes: true })
        .filter((d) => d.isDirectory() && d.name !== "manifest")
        .flatMap((d) => readdirSync(`/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/trees/c-head/demo/stories/${d.name}`)
            .filter((f) => f.endsWith(".vue") && !/\.(stage|card|tile)\.vue$/.test(f))
            .map((f) => `/${d.name}/${f.replace(/\.vue$/, "")}`))
        .filter((path) => !process.env.PAGES || process.env.PAGES.split(",").includes(path));
    const out = { pages: stories.length, views: [] };
    for (const { view, theme } of SWEEP_VIEWS) {
        const v = { view: view.name, theme, short: {}, g2: {}, travel: {}, long: {}, cut: {}, perPage: {} };
        for (const path of stories) {
            // A page that takes the browser down is recorded, and the one browser is launched
            // again for the pages after it (the old one is closed first).
            if (!browser.isConnected()) { await browser.close().catch(() => {}); browser = await launch(); out.relaunched = (out.relaunched ?? 0) + 1; }
            let context = null;
            try {
                const opened = await page(browser, origin, view, theme, false, path);
                context = opened.context;
                const p = opened.p;
                await p.evaluate(SWEEP_ON);
                await p.emulateMedia({ reducedMotion: "reduce" });
                await p.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))));
                const r = await p.evaluate(SWEEP_JUDGE);
                v.perPage[path] = { short: r.short.length, g2: r.g2.length, travel: r.travel.length, long: r.long.length, cut: r.cut.length, ...(process.env.PAGES ? { legs: r } : {}) };
                for (const k of ["short", "g2", "travel", "long", "cut"]) for (const leg of r[k]) v[k][leg] = (v[k][leg] ?? 0) + 1;
            } catch (e) { v.perPage[path] = { error: String(e).slice(0, 120) }; }
            finally { if (context) await context.close().catch(() => {}); }
        }
        for (const k of ["short", "g2", "travel", "long", "cut"]) v[`${k}Legs`] = Object.keys(v[k]).length;
        out.views.push(v);
    }
    return out;
}

let browser = null, server = null;
const launch = () => (ENGINE === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    server = await serve();
    const origin = `http://127.0.0.1:${server.address().port}`;
    browser = await launch();
    const result = { engine: ENGINE, version: browser.version(), label: LABEL, at: new Date().toISOString() };
    if (ONLY.includes("tokens")) result.tokens = await cellTokens(browser, origin).catch((e) => [{ error: String(e).slice(0, 300) }]);
    if (ONLY.includes("entrance")) result.entrance = await cellEntrance(browser, origin).catch((e) => [{ error: String(e).slice(0, 300) }]);
    if (ONLY.includes("running")) result.running = await cellRunning(browser, origin).catch((e) => [{ error: String(e).slice(0, 300) }]);
    if (ONLY.includes("player")) result.player = await cellPlayer(browser, origin).catch((e) => [{ error: String(e).slice(0, 300) }]);
    if (ONLY.includes("canvas")) result.canvas = await cellCanvas(browser, origin).catch((e) => [{ error: String(e).slice(0, 300) }]);
    if (ONLY.includes("cast")) result.cast = await cellCast(browser, origin).catch((e) => [{ error: String(e).slice(0, 300) }]);
    if (ONLY.includes("origin")) result.origin = await cellOrigin(browser, origin).catch((e) => [{ error: String(e).slice(0, 300) }]);
    if (ONLY.includes("cold")) result.cold = await cellCold(browser, origin).catch((e) => [{ error: String(e).slice(0, 300) }]);
    if (ONLY.includes("reduced")) result.reduced = await cellReduced(browser, origin).catch((e) => [{ error: String(e).slice(0, 300) }]);
    if (ONLY.includes("sweep")) result.sweep = await cellSweep(origin).catch((e) => [{ error: String(e).slice(0, 300) }]);
    writeFileSync(OUT, JSON.stringify(result, null, 1));
    const sum = (cells) => (cells ? `${cells.filter((c) => c.pass === true).length}/${cells.filter((c) => !c.reading).length}` : "-");
    const sweep = result.sweep?.views ? result.sweep.views.map((v) => `${v.view} ${v.theme}: ${v.shortLegs} short, ${v.g2Legs} off G-2, ${v.travelLegs} travel, ${v.longLegs} long, ${v.cutLegs} cut`).join("; ") : "-";
    console.log(ENGINE, LABEL, result.version, "tokens", sum(result.tokens), "entrance", sum(result.entrance), "running", sum(result.running), "canvas", sum(result.canvas), "cast", sum(result.cast), "origin", sum(result.origin), "player", sum(result.player), "cold", sum(result.cold), "reduced", sum(result.reduced), "sweep", sweep);
} finally {
    if (browser) await browser.close();
    if (server) server.close();
}
