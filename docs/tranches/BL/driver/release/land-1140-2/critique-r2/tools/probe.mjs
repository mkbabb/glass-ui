// probe.mjs <chromium|webkit> <label,label...> [cells] [executablePath]: the round-2 critic's
// cells on trees/critic-r2-dist-<label>. One browser a run, a context per cell, each closed
// in `finally`; the servers stop in `finally`. Light and dark, at 1440 and 390, with motion
// allowed and under Reduce Motion. Writes critique-r2/readings/probe-<engine>-<labels>.json.
//   veil     which=dialog: a modal glass Dialog open from the start, at the default motion.
//            The veil's inline style, then `data-glass="opaque"` set on <html> at run time and
//            each of 30 frames read (display, opacity, backdrop filter, background, drawn or
//            not), then cleared and read the same. Green when the veil, drawn at rest, is
//            still drawn with an opacity between its ends on at least one frame after the
//            flip (it fades before it leaves), and on the way back is drawn first at an
//            opacity under its rest (it fades in). Red when it leaves or comes in with no
//            frame between.
//   bars     which=page&site=stadium: the wrapped Button and the vertical strip's first tab
//            (12 px each, LANDING B6), and under the defaults (6 px); the strip's track is
//            recorded beside (the concentric corner, the tab's plus its inset).
//   pointer  which=page: two boxes marked data-latch="out" by hand; elementFromPoint at each
//            one's button. Records whether the button with `pointer-events: auto !important`
//            in its style attribute takes the point (the README says no pointer-events of a
//            site's keeps an out unit live), and the plain one.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { serve } from "../../tools/serve.mjs";

const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [E = "chromium", S = "head", C = "veil,bars,pointer", EXE = ""] = process.argv.slice(2);
const LABELS = S.split(",");
const CELLS = new Set(C.split(","));
const out = { engine: E, exe: EXE || "default", at: new Date().toString(), cells: [] };
const say = (ok, line) => console.log(`${ok ? "GREEN" : "RED  "} ${E} ${line}`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const servers = {};
let browser;
try {
    browser = await pw[E].launch(EXE ? { executablePath: EXE } : {});
    console.log(`${E} ${browser.version()}`);
    for (const label of LABELS) {
        servers[label] = await serve(`${L}/trees/critic-r2-dist-${label}`);
        const base = `http://127.0.0.1:${servers[label].address().port}`;
        for (const scheme of ["light", "dark"]) {
            for (const width of [1440, 390]) {
                const view = { viewport: { width, height: 900 }, deviceScaleFactor: 1 };
                const tag = `${label} ${scheme} ${width}`;
                const sq = scheme === "dark" ? "&scheme=dark" : "";
                for (const [cellName, which, sel] of [["veil", "dialog", ".glass-focus-veil"], ["halo", "sheet", '[data-slot="glass-graded-halo"]']]) {
                if (!CELLS.has(cellName)) continue;
                    for (const motion of ["no-preference", "reduce"]) {
                        const ctx = await browser.newContext({ ...view, reducedMotion: motion });
                        try {
                            const p = await ctx.newPage();
                            await p.goto(`${base}/?which=${which}${sq}`, { waitUntil: "load", timeout: 30000 });
                            await p.waitForFunction(() => window.__ready === true, null, { timeout: 30000 });
                            await sleep(1200);
                            const run = await p.evaluate(async (sel) => {
                                const frame = () => new Promise((r) => requestAnimationFrame(() => r()));
                                const veil = document.querySelector(sel);
                                if (!veil) return { none: true };
                                const read = () => {
                                    const cs = getComputedStyle(veil);
                                    const drawn = cs.display !== "none" && veil.getClientRects().length > 0;
                                    return { drawn, display: cs.display, opacity: Number(cs.opacity), backdrop: cs.backdropFilter, background: cs.backgroundColor, t: performance.now() };
                                };
                                const inline = veil.getAttribute("style");
                                const sweep = async (set) => {
                                    const seq = [read()];
                                    if (set) document.documentElement.setAttribute("data-glass", "opaque");
                                    else document.documentElement.removeAttribute("data-glass");
                                    for (let i = 0; i < 30; i++) {
                                        await frame();
                                        seq.push(read());
                                    }
                                    return seq;
                                };
                                const on = await sweep(true);
                                await new Promise((r) => setTimeout(r, 500));
                                const off = await sweep(false);
                                return { inline, on, off };
                            }, sel);
                            if (run.none) {
                                out.cells.push({ cell: cellName, label, scheme, width, motion, ok: false, note: "absent" });
                                say(false, `${tag} ${cellName} ${motion}: absent`);
                                continue;
                            }
                            const rest = run.on[0];
                            // On: frames after the flip that are drawn with an opacity strictly
                            // between the rest and 0.
                            const fadeOut = run.on.slice(1).filter((f) => f.drawn && f.opacity > 0.001 && f.opacity < rest.opacity - 0.001).length;
                            const goneAt = run.on.findIndex((f, i) => i > 0 && !f.drawn);
                            // Off: the first drawn frame after the clear, and its opacity.
                            const back = run.off.slice(1).find((f) => f.drawn);
                            const backAt = run.off.findIndex((f, i) => i > 0 && f.drawn);
                            const fadeIn = run.off.slice(1).filter((f) => f.drawn && f.opacity > 0.001 && f.opacity < 0.999).length;
                            // The halo's return in one frame is a kept step (LANDING's owner question 4), so
                            // the halo is judged on its way out only.
                            const ok = cellName === "halo" ? rest.drawn && fadeOut > 0 : rest.drawn && fadeOut > 0 && back && back.opacity < rest.opacity - 0.001 && fadeIn > 0;
                            out.cells.push({ cell: cellName, label, scheme, width, motion, ok, inline: run.inline, rest, fadeOut, goneAt, backAt, back, fadeIn, run });
                            say(ok, `${tag} ${cellName} ${motion}: inline "${run.inline}"; rest drawn ${rest.drawn} opacity ${rest.opacity}; on: fading frames ${fadeOut}, gone at frame ${goneAt}; off: back at frame ${backAt} opacity ${back?.opacity} background ${back?.background}, fading frames ${fadeIn}`);
                        } finally {
                            await ctx.close();
                        }
                    }
                }
                // close: no switch; the Dialog closed by Escape, the veil read each frame until it
                // leaves. Green when it fades (frames between its rest and 0) and leaves.
                if (CELLS.has("close")) {
                    for (const motion of ["no-preference", "reduce"]) {
                        const ctx = await browser.newContext({ ...view, reducedMotion: motion });
                        try {
                            const p = await ctx.newPage();
                            await p.goto(`${base}/?which=dialog${sq}`, { waitUntil: "load", timeout: 30000 });
                            await p.waitForFunction(() => window.__ready === true, null, { timeout: 30000 });
                            await sleep(1200);
                            const pre = await p.evaluate(() => {
                                const v = document.querySelector(".glass-focus-veil");
                                return v ? Number(getComputedStyle(v).opacity) : null;
                            });
                            const reading = p.evaluate(async () => {
                                const frame = () => new Promise((r) => requestAnimationFrame(() => r()));
                                const seq = [];
                                for (let i = 0; i < 60; i++) {
                                    await frame();
                                    const v = document.querySelector(".glass-focus-veil");
                                    seq.push(v ? Number(getComputedStyle(v).opacity) : null);
                                    if (!v) break;
                                }
                                return seq;
                            });
                            await p.keyboard.press("Escape");
                            const seq = await reading;
                            const between = seq.filter((o) => o != null && o > 0.001 && o < (pre ?? 1) - 0.001).length;
                            const gone = seq.includes(null);
                            const ok = pre != null && between > 0 && gone;
                            out.cells.push({ cell: "close", label, scheme, width, motion, ok, pre, between, gone, seq });
                            say(ok, `${tag} close ${motion}: rest ${pre}; frames between ${between}; left ${gone}; first ${seq.slice(0, 6).map((o) => (o == null ? "gone" : o.toFixed(3))).join(" ")}`);
                        } finally {
                            await ctx.close();
                        }
                    }
                }
                if (CELLS.has("bars")) {
                    for (const site of ["stadium", ""]) {
                        const ctx = await browser.newContext(view);
                        try {
                            const p = await ctx.newPage();
                            await p.goto(`${base}/?which=page${sq}${site ? `&site=${site}` : ""}`, { waitUntil: "load", timeout: 30000 });
                            await p.waitForFunction(() => window.__ready === true, null, { timeout: 30000 });
                            await sleep(300);
                            const r = await p.evaluate(() => {
                                const corner = (el) => {
                                    if (!el) return null;
                                    const cs = getComputedStyle(el);
                                    const b = el.getBoundingClientRect();
                                    return { r: Math.round(Math.min(parseFloat(cs.borderTopLeftRadius) || 0, b.height / 2) * 10) / 10, h: Math.round(b.height), shape: el.getAttribute("data-shape") };
                                };
                                const btn = document.querySelector('[data-cell="wrapped"]');
                                const strip = document.querySelector('[data-cell="vstrip"]');
                                const tabEl = strip?.querySelector('[role="tab"], button, [role="radio"]');
                                return { wrapped: corner(btn?.matches("button") ? btn : btn?.querySelector("button") ?? btn), strip: corner(tabEl), track: corner(strip) };
                            });
                            const want = site ? 12 : 6;
                            const ok = r.wrapped?.r === want && r.strip?.r === want;
                            out.cells.push({ cell: "bars", label, scheme, width, site: site || "default", ok, ...r });
                            say(ok, `${tag} bars ${site || "default"}: wrapped ${JSON.stringify(r.wrapped)} strip tab ${JSON.stringify(r.strip)} track ${JSON.stringify(r.track)} (want ${want})`);
                        } finally {
                            await ctx.close();
                        }
                    }
                }
                if (CELLS.has("pointer")) {
                    const ctx = await browser.newContext(view);
                    try {
                        const p = await ctx.newPage();
                        await p.goto(`${base}/?which=page${sq}`, { waitUntil: "load", timeout: 30000 });
                        await p.waitForFunction(() => window.__ready === true, null, { timeout: 30000 });
                        const r = await p.evaluate(() => {
                            const hit = (sel) => {
                                const el = document.querySelector(sel);
                                const b = el.getBoundingClientRect();
                                const at = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2);
                                return { takes: at === el, pe: getComputedStyle(el).pointerEvents };
                            };
                            return { important: hit('[data-cell="btn-important"]'), plain: hit('[data-cell="btn-plain"]') };
                        });
                        // Recorded, not judged here: green means the README's sentence holds.
                        const ok = !r.important.takes && !r.plain.takes;
                        out.cells.push({ cell: "pointer", label, scheme, width, ok, ...r });
                        say(ok, `${tag} pointer: inline !important takes ${r.important.takes} (${r.important.pe}); plain takes ${r.plain.takes} (${r.plain.pe})`);
                    } finally {
                        await ctx.close();
                    }
                }
            }
        }
    }
} finally {
    await browser?.close();
    for (const s of Object.values(servers)) s.close();
    writeFileSync(`${L}/critique-r2/readings/probe-${E}${EXE ? "-exe" : ""}-${LABELS.join("+")}.json`, JSON.stringify(out, null, 1));
}
