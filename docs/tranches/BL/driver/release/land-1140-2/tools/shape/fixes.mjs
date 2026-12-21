// fixes.mjs <chromium|webkit> <build,build...> [cells]: the witnesses of the corners lane's
// four fixes at the landing, on the corners lane's harness pages (tools/shape/harness,
// built by build-harness.sh into trees/shape-dist-<build>). One browser a run, a context
// per cell, each closed in `finally`; the servers stop in `finally`. Light and dark, at
// 1440 and 390. Writes readings/shape/fixes-<engine>.json and prints a line a cell.
//   option   a Select open on the surfaces page under the defaults, the three role tokens
//            at 4 px (theme=4) and `--radius-control: 2px` alone (site=ctl2): the option's
//            drawn corner. Green when it is 6, 4 and 2.
//   stadium  the controls page under `--radius-control: var(--radius-stadium)` (site=
//            stadium) and under the defaults: each Button, icon Button and toggle item
//            draws half its height, and each Input, Select trigger and Textarea 16 px
//            (bounded at the pill); under the defaults every one of them draws 6. Round 2:
//            a wrapped Button and toggle item, a strip past 20rem and the vertical strip's
//            tabs draw 12 under the line (bounded at --radius-xl), 6 under the defaults.
//   subtree  the controls page with `--radius-control: 12px` on the page's own wrapper (not
//            the root): the Inputs and the Textarea both draw 12.
//   opaque   the surfaces page with nothing open, a Dialog, and a Popover; `data-glass=
//            "opaque"` set on <html> at run time, every frame read for 40 frames, then
//            cleared and read the same: each glass element's background colour, top border
//            colour and backdrop filter. A property that changes is a jump if no frame
//            shows a value between its two ends. Green when no surface jumps (the two
//            Buttons, controls, are recorded beside). With motion allowed and under
//            Reduce Motion.
//   flip     round 2: the flip page (every surface the round-1 critic found stepping, and
//            the rungs), with nothing open, a strong-scrim Sheet and a modal Dialog; the
//            switch set and cleared at run time, 48 frames read each way, each element's
//            background, top border colour, backdrop filter, opacity and box shadow. A
//            property that changes is a jump if no frame shows a value between its ends.
//            Then at rest under the switch, every drawn element's backdrop filter (the
//            dock's aside): green when none is left. The halo's return when the switch
//            clears is recorded apart (a kept step, LANDING's questions). With motion
//            allowed and under Reduce Motion. Round 3: an element drawn in one frame and
//            not drawn in the next while its opacity is still at its rest before the flip
//            is a jump (it left in one frame), and so is one not drawn and then drawn at
//            its rest after the flip (it came back in one); FIXES_OUT names the json.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { serve } from "../serve.mjs";

const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [E = "chromium", S = "red,green", C = "option,stadium,subtree,opaque,flip"] = process.argv.slice(2);
const BUILDS = S.split(",");
const CELLS = new Set(C.split(","));
const out = { engine: E, at: new Date().toString(), cells: [] };
const say = (ok, line) => console.log(`${ok ? "GREEN" : "RED  "} ${E} ${line}`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const READY = () => window.__shapeReady === true;
const drawn = () => {
    window.__drawn = (el) => {
        const cs = getComputedStyle(el);
        const r = parseFloat(cs.borderTopLeftRadius) || 0;
        const b = el.getBoundingClientRect();
        return { r: Math.round(Math.min(r, b.height / 2, b.width / 2) * 10) / 10, h: Math.round(b.height * 10) / 10, raw: cs.borderTopLeftRadius };
    };
};

async function page(ctx, base, query) {
    const p = await ctx.newPage();
    await p.addInitScript(drawn);
    await p.goto(`${base}/?${query}`, { waitUntil: "load", timeout: 30000 });
    await p.waitForFunction(READY, null, { timeout: 15000 });
    await sleep(500);
    return p;
}

const servers = {};
let browser;
try {
    for (const b of BUILDS) servers[b] = await serve(`${L}/trees/shape-dist-${b}`);
    browser = await pw[E].launch({ headless: true });
    out.version = browser.version();
    for (const b of BUILDS) {
        const base = `http://127.0.0.1:${servers[b].address().port}`;
        for (const width of [1440, 390]) {
            for (const scheme of ["light", "dark"]) {
                const sq = scheme === "dark" ? "&scheme=dark" : "";
                const view = { viewport: { width, height: width < 500 ? 844 : 900 }, colorScheme: scheme };
                const tag = `${b} ${scheme} ${width}`;
                if (CELLS.has("option")) {
                    const ctx = await browser.newContext(view);
                    try {
                        const got = {};
                        for (const [name, q, want] of [["defaults", "", 6], ["theme4", "&theme=4", 4], ["ctl2", "&site=ctl2", 2]]) {
                            const p = await page(ctx, base, `c=surfaces&which=select${q}${sq}`);
                            await p.waitForSelector('[data-slot="select-viewport"] [role="option"]', { timeout: 10000 });
                            await sleep(500);
                            got[name] = await p.evaluate(() => window.__drawn(document.querySelector('[data-slot="select-viewport"] [role="option"]')));
                            got[name].want = want;
                            await p.close();
                        }
                        const ok = Object.values(got).every((g) => Math.abs(g.r - g.want) < 0.6);
                        out.cells.push({ cell: "option", build: b, scheme, width, ok, got });
                        say(ok, `${tag} option ${Object.entries(got).map(([k, g]) => `${k}=${g.r}/${g.want}`).join(" ")}`);
                    } finally {
                        await ctx.close();
                    }
                }
                if (CELLS.has("stadium")) {
                    const ctx = await browser.newContext(view);
                    try {
                        for (const [name, q] of [["stadium", "&site=stadium"], ["defaults", ""]]) {
                            const p = await page(ctx, base, `c=controls${q}${sq}`);
                            const parts = await p.evaluate(() => {
                                const rows = [];
                                const add = (kind, el) => el && rows.push({ kind, ...window.__drawn(el) });
                                for (const el of document.querySelectorAll("button.button")) if (!el.closest("[data-cell=wrapped-button]") && el.dataset.cell !== "wrapped-button") add(el.getAttribute("aria-label") ? "icon" : "button", el);
                                for (const el of document.querySelectorAll('[data-slot="toggle-group-item"]')) if (el.dataset.cell !== "wrapped-toggle") add("toggle", el);
                                for (const el of document.querySelectorAll('.field-control[data-kind="input"]')) add("input", el);
                                for (const el of document.querySelectorAll('.field-control[data-kind="textarea"]')) add("textarea", el);
                                for (const el of document.querySelectorAll('[data-slot="select-trigger"]')) add("select", el);
                                // Round 2: the bars (a wrapped Button and toggle item, a strip past
                                // 20rem) and the vertical strip's tabs, bounded at 12 px.
                                for (const el of document.querySelectorAll('[data-cell="wrapped-button"], [data-cell="wrapped-toggle"]')) add("bar", el);
                                for (const el of document.querySelectorAll('.segmented-tabs[data-shape="bar"]:not(.segmented-tabs--vertical) .segmented-tab')) add("bar", el);
                                for (const el of document.querySelectorAll('.segmented-tabs--vertical .segmented-tab')) add("strip", el);
                                return rows;
                            });
                            const bad = parts.filter((x) => {
                                const field = ["input", "textarea", "select"].includes(x.kind);
                                const bar = ["bar", "strip"].includes(x.kind);
                                const want = name === "defaults" ? Math.min(6, x.h / 2) : field ? Math.min(16, x.h / 2) : bar ? Math.min(12, x.h / 2) : x.h / 2;
                                x.want = Math.round(want * 10) / 10;
                                return Math.abs(x.r - want) > 0.6;
                            });
                            const ok = bad.length === 0 && parts.length > 0;
                            out.cells.push({ cell: `stadium-${name}`, build: b, scheme, width, ok, parts });
                            say(ok, `${tag} stadium ${name} ${parts.length - bad.length}/${parts.length}${bad.length ? " off: " + bad.slice(0, 4).map((x) => `${x.kind} ${x.r} (h ${x.h}, want ${x.want})`).join("; ") : ""}`);
                            await p.close();
                        }
                    } finally {
                        await ctx.close();
                    }
                }
                if (CELLS.has("subtree")) {
                    const ctx = await browser.newContext(view);
                    try {
                        const p = await page(ctx, base, `c=controls${sq}`);
                        await p.evaluate(() => document.querySelector('[data-testid="shape-root"]').style.setProperty("--radius-control", "12px"));
                        await sleep(400);
                        const parts = await p.evaluate(() => [...document.querySelectorAll(".field-control")].map((el) => ({ kind: el.dataset.kind, ...window.__drawn(el) })));
                        const ok = parts.length > 0 && parts.every((x) => Math.abs(x.r - Math.min(12, x.h / 2)) < 0.6);
                        out.cells.push({ cell: "subtree", build: b, scheme, width, ok, parts });
                        say(ok, `${tag} subtree ${parts.map((x) => `${x.kind}=${x.r}`).join(" ")}`);
                        await p.close();
                    } finally {
                        await ctx.close();
                    }
                }
                if (CELLS.has("opaque")) {
                    for (const motion of ["no-preference", "reduce"]) {
                        for (const which of ["", "dialog", "popover"]) {
                            const ctx = await browser.newContext({ ...view, reducedMotion: motion });
                            try {
                                const p = await page(ctx, base, `c=surfaces${which ? `&which=${which}` : ""}${sq}`);
                                if (which) await sleep(900);
                                const run = await p.evaluate(async () => {
                                    const frame = () => new Promise((r) => requestAnimationFrame(() => r()));
                                    const els = [...document.querySelectorAll('[data-cell], [data-slot="dialog-content"], [data-slot="popover-content"], .glass-focus-veil')];
                                    const name = (el) => el.dataset.cell ?? el.dataset.slot ?? el.className.split(" ")[0];
                                    const read = () => els.map((el) => {
                                        const cs = getComputedStyle(el);
                                        return [cs.backgroundColor, cs.borderTopColor, cs.backdropFilter, cs.opacity];
                                    });
                                    const sweep = async (set) => {
                                        const seq = [read()];
                                        if (set) document.documentElement.setAttribute("data-glass", "opaque");
                                        else document.documentElement.removeAttribute("data-glass");
                                        for (let i = 0; i < 40; i++) {
                                            await frame();
                                            seq.push(read());
                                        }
                                        const props = ["background", "border", "backdrop", "veil opacity"];
                                        const moves = [];
                                        els.forEach((el, e) => {
                                            for (let k = 0; k < 4; k++) {
                                                if (k === 3 && !el.classList.contains("glass-focus-veil")) continue;
                                                const vals = seq.map((s) => s[e][k]);
                                                const [a, z] = [vals[0], vals[vals.length - 1]];
                                                if (a === z) continue;
                                                const between = new Set(vals.filter((v) => v !== a && v !== z)).size;
                                                const last = vals.lastIndexOf(a);
                                                const first = vals.indexOf(z);
                                                moves.push({ el: name(el), prop: props[k], from: a, to: z, between, frames: first - last });
                                            }
                                        });
                                        return moves;
                                    };
                                    const on = await sweep(true);
                                    await new Promise((r) => setTimeout(r, 300));
                                    const off = await sweep(false);
                                    return { on, off };
                                });
                                // A surface is judged; a control (the two Buttons) is recorded beside it.
                                const control = (m) => m.el.startsWith("button");
                                const all = [...run.on.map((m) => ({ ...m, way: "on" })), ...run.off.map((m) => ({ ...m, way: "off" }))];
                                const jumps = all.filter((m) => m.between === 0 && !control(m));
                                const controlJumps = all.filter((m) => m.between === 0 && control(m));
                                const moved = all.filter((m) => !control(m)).length;
                                const ok = jumps.length === 0 && moved > 0;
                                out.cells.push({ cell: "opaque", build: b, scheme, width, motion, which: which || "page", ok, moved, jumps, controlJumps, run });
                                say(ok, `${tag} opaque ${motion} ${which || "page"} surfaces moved ${moved}, jumps ${jumps.length}${jumps.length ? ": " + [...new Set(jumps.map((j) => `${j.el} ${j.prop} ${j.way}`))].slice(0, 6).join("; ") : ""}; controls' one-frame steps ${controlJumps.length}`);
                                await p.close();
                            } finally {
                                await ctx.close();
                            }
                        }
                    }
                }
                if (CELLS.has("flip")) {
                    for (const motion of ["no-preference", "reduce"]) {
                        for (const which of ["", "sheet", "dialog"]) {
                            const ctx = await browser.newContext({ ...view, reducedMotion: motion });
                            try {
                                const p = await page(ctx, base, `c=flip${which ? `&which=${which}` : ""}${sq}`);
                                if (which) await sleep(900);
                                const run = await p.evaluate(async () => {
                                    const frame = () => new Promise((r) => requestAnimationFrame(() => r()));
                                    const els = [...document.querySelectorAll('[data-cell], [data-cell] .glass-capsule-track, [data-cell] .glass-capsule, [data-cell] [data-part="trigger"], [data-slot="dialog-content"], [data-slot="sheet-content"], [data-slot="glass-graded-halo"], .glass-focus-veil')];
                                    const name = (el) => el.dataset.cell ?? el.dataset.slot ?? el.dataset.part ?? [...el.classList].find((c) => c.startsWith("glass-")) ?? el.className.split(" ")[0];
                                    const read = () => els.map((el) => {
                                        const cs = getComputedStyle(el);
                                        return [cs.backgroundColor, cs.borderTopColor, cs.backdropFilter, cs.opacity, cs.boxShadow, cs.display];
                                    });
                                    const props = ["background", "border", "backdrop", "opacity", "shadow"];
                                    const sweep = async (set) => {
                                        const seq = [read()];
                                        if (set) document.documentElement.setAttribute("data-glass", "opaque");
                                        else document.documentElement.removeAttribute("data-glass");
                                        for (let i = 0; i < 48; i++) {
                                            await frame();
                                            seq.push(read());
                                        }
                                        const moves = [];
                                        els.forEach((el, e) => {
                                            // Round 3: an element drawn in one frame and gone in the
                                            // next while its opacity is still the one it rested at
                                            // before the flip left in one frame; one gone and then
                                            // drawn at the opacity it rests at after came back in
                                            // one. Each is a jump (the frames below skip a frame
                                            // where it is not drawn, so they cannot see this).
                                            const [from, to] = [seq[0][e][3], seq[seq.length - 1][e][3]];
                                            for (let i = 0; i + 1 < seq.length; i++) {
                                                const [a, b] = [seq[i][e], seq[i + 1][e]];
                                                if (a[5] !== "none" && b[5] === "none" && a[3] === from && Number(from) > 0)
                                                    moves.push({ el: name(el), prop: "presence", from: `drawn at ${a[3]}`, to: "gone", between: 0, frame: i + 1 });
                                                if (a[5] === "none" && b[5] !== "none" && b[3] === to && Number(to) > 0)
                                                    moves.push({ el: name(el), prop: "presence", from: "gone", to: `drawn at ${b[3]}`, between: 0, frame: i + 1 });
                                            }
                                            for (let k = 0; k < 5; k++) {
                                                // A value read while the element is not drawn is no frame of its fade.
                                                const vals = seq.filter((s) => s[e][5] !== "none").map((s) => s[e][k]);
                                                if (vals.length < 2) continue;
                                                const [a, z] = [vals[0], vals[vals.length - 1]];
                                                if (a === z) continue;
                                                const between = new Set(vals.filter((v) => v !== a && v !== z)).size;
                                                moves.push({ el: name(el), prop: props[k], from: a, to: z, between });
                                            }
                                        });
                                        return moves;
                                    };
                                    const on = await sweep(true);
                                    await new Promise((r) => setTimeout(r, 400));
                                    // At rest under the switch: every drawn element's backdrop filter.
                                    const resident = [...document.querySelectorAll("body *")]
                                        .filter((el) => !el.closest(".glass-dock") && el.getClientRects().length > 0)
                                        .map((el) => [el, getComputedStyle(el).backdropFilter])
                                        .filter(([, f]) => f && f !== "none")
                                        .map(([el, f]) => ({ el: name(el), filter: f }));
                                    const off = await sweep(false);
                                    return { on, off, resident };
                                });
                                const all = [...run.on.map((m) => ({ ...m, way: "on" })), ...run.off.map((m) => ({ ...m, way: "off" }))];
                                const kept = all.filter((m) => m.between === 0 && m.way === "off" && m.el === "glass-graded-halo");
                                const jumps = all.filter((m) => m.between === 0 && !kept.includes(m));
                                const ok = jumps.length === 0 && run.resident.length === 0 && all.length > 0;
                                out.cells.push({ cell: "flip", build: b, scheme, width, motion, which: which || "page", ok, moved: all.length, jumps, kept, resident: run.resident, run });
                                say(ok, `${tag} flip ${motion} ${which || "page"} moved ${all.length}, jumps ${jumps.length}${jumps.length ? ": " + [...new Set(jumps.map((j) => `${j.el} ${j.prop} ${j.way}`))].slice(0, 8).join("; ") : ""}; resident filters ${run.resident.length}${run.resident.length ? ": " + run.resident.slice(0, 4).map((r) => r.el).join(", ") : ""}; kept ${kept.length}`);
                                await p.close();
                            } finally {
                                await ctx.close();
                            }
                        }
                    }
                }
            }
        }
    }
} finally {
    await browser?.close();
    for (const s of Object.values(servers)) s.close();
    writeFileSync(process.env.FIXES_OUT ?? `${L}/readings/shape/fixes-${E}.json`, JSON.stringify(out, null, 1));
}
