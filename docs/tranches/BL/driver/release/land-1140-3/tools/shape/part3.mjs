// part3.mjs <chromium|webkit> <build,build...> [cells]: part 3's cells on the corners lane's
// harness pages (tools/shape/harness, built by build-harness.sh into trees/shape-dist-<build>).
// One browser a run, a context per cell, each page and context closed in `finally`, the
// servers stopped in `finally`. Light and dark. Writes $OUT (a json) and prints a line a cell.
//   midflip  the flip page's `dialog-live` modal, opened and closed by the probe; the switch
//            flipped while the scrim moves (its inline opacity between 0.15 and 0.85), four
//            ways: set while it opens, set while it closes, cleared while it opens, cleared
//            while it closes. Every frame for 48 frames after the flip: the focus veil's
//            computed opacity and display, its inline opacity and the scrim's. A veil drawn
//            at 0.15 or more in one frame and not drawn in the next left in one frame; one
//            not drawn and then drawn at 0.15 or more came back in one. Each is a jump. With
//            motion allowed and under Reduce Motion, at 1440 and 390.
//   label    the label page (an open Select with two groups): each group label's computed
//            font size at 1440, 1024, 768 and 390. Green when every one is 14 px or more.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { serve } from "../serve.mjs";

const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [E = "chromium", S = "base,head", C = "midflip,label"] = process.argv.slice(2);
const BUILDS = S.split(",");
const CELLS = new Set(C.split(","));
const OUT = process.env.OUT ?? `${L}/readings/part3-${E}.json`;
const out = { engine: E, at: new Date().toString(), cells: [] };
const say = (ok, line) => console.log(`${ok ? "GREEN" : "RED  "} ${E} ${line}`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const launch = process.env.WEBKIT_PATH && E === "webkit" ? { executablePath: process.env.WEBKIT_PATH } : {};

async function page(ctx, base, query) {
    const p = await ctx.newPage();
    p.errors = [];
    p.on("pageerror", (e) => p.errors.push(String(e).slice(0, 200)));
    await p.goto(`${base}/?${query}`, { waitUntil: "load", timeout: 30000 });
    await p.waitForFunction(() => window.__shapeReady === true, null, { timeout: 15000 });
    await sleep(400);
    return p;
}

// In the page: one case of the mid-motion flip.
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
        if (!v) return { drawn: false, opacity: null, display: null, inline: null, scrim: scrimAt() };
        const cs = getComputedStyle(v);
        const opacity = Math.round(Number(cs.opacity) * 1000) / 1000;
        return { drawn: cs.display !== "none", opacity, display: cs.display, inline: v.style.opacity, scrim: scrimAt() };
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
    const found = await until(moving);
    // Where the veil stands among the modal's parts: a rule written for the scrim's child
    // matches nothing when it is the scrim's sibling.
    const order = {
        veilInScrim: !!document.querySelector('[data-slot="modal-scrim"] > .glass-focus-veil'),
        veilAfterScrim: !!document.querySelector('[data-slot="modal-scrim"] + .glass-focus-veil'),
        scrimBeforeContent: !!document.querySelector('[data-slot="modal-scrim"]:has(+ [data-slot="dialog-content"])'),
        veilBeforeContent: !!document.querySelector('.glass-focus-veil:has(+ [data-slot="dialog-content"])'),
    };
    const seq = [read()];
    flip(way === "set");
    for (let i = 0; i < 48; i++) {
        await frame();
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
    return { which, order, moving: found >= 0, framesToMove: found, before: seq[0], jumps, lastDrawn: drawn.length ? drawn[drawn.length - 1] : null, drawnFrames: drawn.length, seq };
}

const servers = {};
let browser;
try {
    for (const b of BUILDS) servers[b] = await serve(`${L}/trees/shape-dist-${b}`);
    browser = await pw[E].launch({ headless: true, ...launch });
    out.version = browser.version();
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
                                [...document.querySelectorAll("[data-label]")].map((el) => ({ label: el.dataset.label, size: getComputedStyle(el).fontSize, rung: getComputedStyle(el).getPropertyValue("--dropdown-text-secondary").trim() })),
                            );
                            const ok = got.length === 2 && got.every((g) => Number.parseFloat(g.size) >= 13.995);
                            out.cells.push({ cell: "label", build: b, scheme, width, ok, got });
                            say(ok, `${b} ${scheme} ${width} label ${got.map((g) => `${g.label}=${g.size}`).join(" ")} (rung ${got[0]?.rung})`);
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
                            for (const which of ["set-open", "set-close", "clear-open", "clear-close"]) {
                                const p = await page(ctx, base, `c=flip&which=dialog-live${sq}`);
                                try {
                                    const r = await p.evaluate(midflipCase, which);
                                    const ok = r.moving && r.jumps.length === 0;
                                    out.cells.push({ cell: "midflip", build: b, scheme, width, motion, ok, errors: p.errors, ...r });
                                    say(ok, `${b} ${scheme} ${width} ${motion} midflip ${which}: ${r.moving ? `moving at ${r.before.scrim}, veil ${r.before.drawn ? r.before.opacity : "not drawn"}` : "the scrim never moved"}; jumps ${r.jumps.map((j) => `${j.way} at ${j.at} (frame ${j.frame})`).join(", ") || "none"}; drawn ${r.drawnFrames} frames, last at ${r.lastDrawn?.opacity ?? "-"}`);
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
