// crit-probe.mjs <chromium|webkit> <build,build...> [cells]: the critic's reads on the corners
// harness (trees/c-shape-<build>). One browser a run, a context per width, scheme and motion,
// each page and context closed in `finally`, the servers stopped in `finally`.
//   midflip  the build seat's four cases (set or clear while the Dialog opens or closes),
//            and three more: rest-set (the switch set with the Dialog at rest), rest-clear
//            (cleared with the Dialog open at rest under it), set-clear (set while the
//            Dialog opens, cleared 3 frames later). Each frame for 48 frames: the veil's
//            computed opacity and display. A jump: drawn at >= 0.15 then not drawn, or not
//            drawn then drawn at >= 0.15. Also whether an opacity transition runs on the veil
//            in the frame after the flip.
//   label    each group label's font size, line height, box height and colour, at 1440,
//            1024, 768 and 390.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { serve } from "./serve.mjs";

const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [E = "chromium", S = "base,cure", C = "midflip,label"] = process.argv.slice(2);
const BUILDS = S.split(",");
const CELLS = new Set(C.split(","));
const OUT = process.env.OUT ?? `${L}/critique-r1/readings/crit-${E}.json`;
const out = { engine: E, at: new Date().toString(), cells: [] };
const say = (ok, line) => console.log(`${ok ? "GREEN" : "RED  "} ${E} ${line}`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const launch = process.env.WEBKIT_PATH && E === "webkit" ? { executablePath: process.env.WEBKIT_PATH } : E === "chromium" && process.env.GPU === "1" ? { args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] } : {};
const CASES = (process.env.CASES ?? "set-open,set-close,clear-open,clear-close,rest-set,rest-clear,set-clear").split(",");

async function page(ctx, base, query) {
    const p = await ctx.newPage();
    p.errors = [];
    p.on("pageerror", (e) => p.errors.push(String(e).slice(0, 200)));
    await p.goto(`${base}/?${query}`, { waitUntil: "load", timeout: 30000 });
    await p.waitForFunction(() => window.__shapeReady === true, null, { timeout: 15000 });
    await sleep(400);
    return p;
}

async function midflipCase(which) {
    const frame = () => new Promise((r) => requestAnimationFrame(() => r()));
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const veil = () => document.querySelector(".glass-focus-veil");
    const scrim = () => document.querySelector('[data-slot="modal-scrim"]');
    const scrimAt = () => {
        const s = scrim();
        return s && s.style.opacity !== "" ? Number(s.style.opacity) : null;
    };
    const read = () => {
        const v = veil();
        if (!v) return { drawn: false, opacity: null, scrim: scrimAt() };
        const cs = getComputedStyle(v);
        return { drawn: cs.display !== "none", opacity: Math.round(Number(cs.opacity) * 1000) / 1000, inline: v.style.opacity, scrim: scrimAt() };
    };
    const flip = (on) => (on ? document.documentElement.setAttribute("data-glass", "opaque") : document.documentElement.removeAttribute("data-glass"));
    const until = async (cond, n = 120) => {
        for (let i = 0; i < n; i++) {
            if (cond()) return i;
            await frame();
        }
        return -1;
    };
    const moving = () => {
        const o = scrimAt();
        return o !== null && o > 0.15 && o < 0.85;
    };
    const transitions = () => (veil()?.getAnimations() ?? []).filter((a) => a.transitionProperty === "opacity").length;
    let found = 0;
    let set = true;
    if (which === "rest-set" || which === "rest-clear") {
        if (which === "rest-clear") flip(true);
        await wait(200);
        window.__open(true);
        await wait(1800);
        found = scrimAt() === null ? 0 : -1; // at rest the scrim carries no inline opacity
        set = which === "rest-set";
    } else {
        const [way, phase] = which.split("-");
        if (way === "clear") {
            flip(true);
            await wait(400);
        }
        if (phase === "close") {
            window.__open(true);
            await wait(1500);
            if (way === "clear") await wait(400);
            window.__open(false);
        } else window.__open(true);
        found = await until(moving);
        set = way !== "clear";
    }
    const seq = [read()];
    flip(set);
    let ran = 0;
    for (let i = 0; i < 48; i++) {
        await frame();
        if (i === 0) ran = transitions();
        if (which === "set-clear" && i === 2) flip(false);
        seq.push(read());
    }
    flip(false);
    window.__open(false);
    await wait(800);
    const jumps = [];
    for (let i = 0; i + 1 < seq.length; i++) {
        const [a, b] = [seq[i], seq[i + 1]];
        if (a.drawn && !b.drawn && a.opacity >= 0.15) jumps.push({ frame: i + 1, way: "left", at: a.opacity });
        if (!a.drawn && b.drawn && b.opacity >= 0.15) jumps.push({ frame: i + 1, way: "back", at: b.opacity });
    }
    const drawn = seq.filter((s) => s.drawn);
    return { which, moving: found >= 0, framesToMove: found, before: seq[0], ran, jumps, lastDrawn: drawn.length ? drawn[drawn.length - 1] : null, drawnFrames: drawn.length, ops: seq.slice(0, 24).map((s) => (s.drawn ? s.opacity : "x")) };
}

const servers = {};
let browser;
try {
    for (const b of BUILDS) servers[b] = await serve(`${L}/trees/c-shape-${b}`);
    browser = await pw[E].launch({ headless: true, ...launch });
    out.version = browser.version();
    out.gpu = process.env.GPU === "1";
    for (const b of BUILDS) {
        const base = `http://127.0.0.1:${servers[b].address().port}`;
        for (const scheme of ["light", "dark"]) {
            const sq = scheme === "dark" ? "&scheme=dark" : "";
            if (CELLS.has("label")) {
                for (const width of [1440, 1024, 768, 390]) {
                    const ctx = await browser.newContext({ viewport: { width, height: width < 500 ? 844 : 900 }, colorScheme: scheme });
                    try {
                        const p = await page(ctx, base, `c=label${sq}`);
                        try {
                            await p.waitForSelector('[data-slot="select-content"] [data-label]', { timeout: 10000 });
                            await sleep(300);
                            const got = await p.evaluate(() =>
                                [...document.querySelectorAll("[data-label]")].map((el) => {
                                    const cs = getComputedStyle(el);
                                    return { label: el.dataset.label, size: cs.fontSize, lh: cs.lineHeight, h: Math.round(el.getBoundingClientRect().height * 100) / 100, color: cs.color, weight: cs.fontWeight };
                                }),
                            );
                            const ok = got.length === 2 && got.every((g) => Number.parseFloat(g.size) >= 13.995);
                            out.cells.push({ cell: "label", build: b, scheme, width, ok, got });
                            say(ok, `${b} ${scheme} ${width} label ${got.map((g) => `${g.label}=${g.size}/lh ${g.lh}/h ${g.h}/${g.color}/${g.weight}`).join(" ")}`);
                        } finally {
                            await p.close();
                        }
                    } finally {
                        await ctx.close();
                    }
                }
            }
            if (CELLS.has("midflip")) {
                for (const width of [1440, 390]) {
                    for (const motion of ["no-preference", "reduce"]) {
                        const ctx = await browser.newContext({ viewport: { width, height: width < 500 ? 844 : 900 }, colorScheme: scheme, reducedMotion: motion });
                        try {
                            for (const which of CASES) {
                                const p = await page(ctx, base, `c=flip&which=dialog-live${sq}`);
                                try {
                                    const r = await p.evaluate(midflipCase, which);
                                    const ok = r.moving && r.jumps.length === 0;
                                    out.cells.push({ cell: "midflip", build: b, scheme, width, motion, ok, errors: p.errors, ...r });
                                    say(ok, `${b} ${scheme} ${width} ${motion} ${which}: ${r.moving ? `from ${r.before.drawn ? r.before.opacity : "not drawn"} (scrim ${r.before.scrim})` : "not moving / not at rest"}; transitions ${r.ran}; jumps ${r.jumps.map((j) => `${j.way}@${j.at}(f${j.frame})`).join(",") || "none"}; ${JSON.stringify(r.ops.slice(0, 14))}`);
                                } finally {
                                    await p.close();
                                }
                            }
                        } finally {
                            await ctx.close();
                        }
                    }
                }
            }
        }
    }
} finally {
    await browser?.close();
    for (const s of Object.values(servers)) s.close();
    writeFileSync(OUT, JSON.stringify(out, null, 1));
}
