// r3.mjs <chromium|webkit>: round 3's cells, on the tag and on the cure. One browser, a context per cell.
import fs from "node:fs";
import path from "node:path";
import { HERE, chromium, dE, hex, mean, ratio, read, serve, webkit } from "./lib.mjs";
const engine = process.argv[2];
const labels = (process.env.LABELS ?? "base,cure").split(","), only = process.env.ONLY?.split(",");
const S = Object.fromEntries(await Promise.all(labels.map(async (l) => [l, await serve(path.join(HERE, "builds", l))])));
const rows = Object.fromEntries(labels.map((l) => [l, []]));
const row = (l, o) => { rows[l].push(o); console.log(l, JSON.stringify(o)); };
const b = await (engine === "webkit" ? webkit.launch() : chromium.launch({ args: ["--force-color-profile=srgb"] }));
const box = (p, k) => p.locator(`[data-probe="${k}"]`).first().boundingBox();
const ink = async (p, k, bg) => { const c = await p.locator(`[data-probe="${k}"]`).first().evaluate((e) => { const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true }); c.fillStyle = getComputedStyle(e).color; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data]; }); return c.slice(0, 3).map((v, i) => (v * c[3] + bg[i] * (255 - c[3])) / 255); };
async function cell(label, qs, fn, motion = "reduce") {
    if (only && !only.includes(qs.scene)) return;
    const ctx = await b.newContext({ viewport: { width: 1000, height: 760 }, deviceScaleFactor: 1, reducedMotion: motion });
    try {
        const p = await ctx.newPage();
        p.on("pageerror", (e) => row(label, { gate: "errors", scene: qs.scene, err: String(e), pass: false }));
        const q = { ...qs }; if (q.vars) q.vars = JSON.stringify(q.vars);
        await p.goto(`${S[label].base}/?${new URLSearchParams(q)}`);
        await p.waitForFunction(() => window.__ready === true); await p.waitForTimeout(600);
        return await fn(p, async () => read(await p.screenshot()));
    } catch (e) { row(label, { gate: "errors", scene: qs.scene, err: String(e).slice(0, 200), pass: false }); } finally { await ctx.close(); }
}
/** Distinct computed colours of a word over the 700 ms after `act`. */
async function frames(p, keys, act) {
    await p.evaluate((keys) => { const els = keys.map((k) => document.querySelector(`[data-probe="${k}"]`)); window.__f = keys.map(() => []); const t0 = performance.now(); const s = () => { els.forEach((e, i) => window.__f[i].push(getComputedStyle(e).color)); if (performance.now() - t0 < 700) requestAnimationFrame(s); }; s(); }, keys);
    await act(); await p.waitForTimeout(850);
    return p.evaluate(() => window.__f.map((f) => ({ n: new Set(f).size, first: f[0], last: f.at(-1), frames: f.length })));
}
const HOT = "oklch(0.55 0.19 5)", GR = { paper: "", white: "#fff", black: "#000", hot: HOT, blue: "oklch(0.62 0.16 240)", green: "oklch(0.62 0.16 120)", tan: "oklch(0.8 0.1 70)" };
try {
    for (const label of labels) for (const theme of ["light", "dark"]) {
        for (const motion of ["no-preference", "reduce"]) for (const [scene, target, keys] of [["cmd", "c1", ["c1s", "c1n"]], ["menu", "row-0", ["quiet"]], ["menu", "row-red", ["row-red"]], ["menu", "row-red2", ["red-in"]]])
            await cell(label, { scene, theme }, async (p) => {
                const r = await box(p, target), on = await frames(p, keys, () => p.mouse.move(r.x + 20, r.y + r.height / 2)), off = await frames(p, keys, () => p.mouse.move(990, 750));
                keys.forEach((key, i) => { const ns = [on[i], off[i]].map((f) => (f.first === f.last && f.n === 1 ? 0 : f.n)); row(label, { gate: "row-tween", scene, theme, key: `${key} ${motion}`, colours: [on[i].n, off[i].n], from: on[i].first, to: on[i].last, pass: ns.every((n) => n === 0 || n >= 5) }); });
            }, motion);
        // One field on a host that seats its own field fill and ink.
        for (const [ground, host] of theme === "dark" ? [["#b8a080", "oklch(0.15 0.01 60)"], ["oklch(0.55 0.12 70)", "oklch(0.92 0.006 75)"]] : [["#201018", "oklch(0.2 0.01 60)"], ["oklch(0.8 0.1 70)", "oklch(0.2 0.01 60)"]])
            for (const [w, css] of [["host", ""], ["host, control fill set", ".pane-host { --control-surface-bg: #2244cc }"]]) await cell(label, { scene: "host", theme, ground, vars: { "--host-ink": host }, css }, async (p, shot) => {
                const im = await shot(), at = async (k) => { const r = await box(p, k); return mean(im, r.x + r.width * 0.6, r.y + r.height * 0.35, r.width * 0.15, r.height * 0.3); };
                const [i, t, o] = [await at("h-input"), await at("h-trigger"), await (async () => { const r = await box(p, "h-off"); return mean(im, r.x + r.width * 0.9, r.y + r.height * 0.35, r.width * 0.04, r.height * 0.3); })()];
                row(label, { gate: "one-field", scene: "host", theme, ground, w, input: hex(i), trigger: hex(t), item: hex(o), dE: dE(i, t), words: [ratio(await ink(p, "h-input", i), i), ratio(await ink(p, "h-trigger", t), t)], pass: css ? dE(t, [34, 68, 204]) <= 0.01 && dE(o, [34, 68, 204]) <= 0.01 : dE(i, t) <= 0.01 && dE(o, t) <= 0.01 });
            });
        for (const [gname, ground] of Object.entries(GR)) {
            await cell(label, { scene: "danger", theme, ground }, async (p, shot) => {
                const im = await shot(), r = await box(p, "plate"), f = mean(im, r.x + r.width - 40, r.y + r.height - 30, 20, 10), o = {};
                if (theme === "dark" && (gname === "white" || gname === "paper")) fs.writeFileSync(path.join(HERE, "../readings", `r3-danger-${label}-${engine}-${gname}.png`), await p.screenshot());
                for (const k of ["err", "qd", "link"]) o[k] = ratio(await ink(p, k, f), f);
                row(label, { gate: "overlay-red", scene: "popover", theme, ground: gname, plate: hex(f), error: o.err, quietDestructive: o.qd, pass: Math.min(o.err, o.qd) >= 4.5 });
                row(label, { gate: "overlay-primary", scene: "popover", theme, ground: gname, primary: o.link, pass: null });
            });
            await cell(label, { scene: "menu", theme, ground }, async (p, shot) => {
                const o = {}; for (const [k, w] of [["row-red", "row-red"], ["row-red2", "red-in"]]) {
                    const r = await box(p, k), at = (im) => mean(im, r.x + r.width * 0.6, r.y + r.height * 0.3, r.width * 0.2, r.height * 0.4), read1 = async () => { const f = at(await shot()); return ratio(await ink(p, w, f), f); };
                    await p.mouse.move(990, 750); await p.waitForTimeout(350); const rest = await read1();
                    await p.mouse.move(r.x + 20, r.y + r.height / 2); await p.waitForTimeout(350); const hi = await read1();
                    await p.mouse.down(); await p.waitForTimeout(350); const held = await read1(); await p.mouse.move(990, 750); await p.mouse.up();
                    o[k] = [rest, hi, held];
                }
                row(label, { gate: "row-red", scene: "menu", theme, ground: gname, own: o["row-red"], inside: o["row-red2"], pass: Math.min(...o["row-red"], ...o["row-red2"]) >= 4.5 });
            });
        }
        // A theme that raises the base to 1, with its own paper as the ink: the plate does not move with the ground.
        const paper = theme === "dark" ? "oklch(0.265 0.012 250)" : "oklch(0.99 0.004 250)", vars = { "--glass-veil-base": "1", "--glass-veil-ink": paper, "--card": paper, "--popover": paper };
        for (const scene of ["popover", "select", "tooltip", "menu", "plates", "dialog"]) {
            const seen = {};
            for (const ground of ["#fff", "#000"]) await cell(label, { scene, theme, ground, vars }, async (p, shot) => {
                const im = await shot(), ks = scene === "plates" ? ["glass-resting", "glass-card", "glass-floating", "glass-overlay"] : ["plate"];
                for (const k of ks) { const r = await box(p, k); (seen[k] ??= []).push(scene === "plates" ? mean(im, r.x + 40, r.y + 90, 60, 30) : mean(im, r.x + r.width - 14, r.y + r.height / 2, 5, 5)); }
            });
            for (const [k, [w, bl]] of Object.entries(seen)) row(label, { gate: "solid-base", scene, theme, p: k, overWhite: hex(w), overBlack: hex(bl), dE: dE(w, bl), pass: dE(w, bl) <= 0.005 });
        }
    }
    // A dark section in a light page is the dark page's glass.
    for (const label of labels) {
        const got = {};
        for (const [theme, inner] of [["light", "dark"], ["dark", ""]]) await cell(label, { scene: "island", theme, inner, ground: GR.tan }, async (p, shot) => { const im = await shot(); got[theme] = {}; for (const k of ["glass-wash", "glass-quiet", "glass-resting", "glass-floating", "glass-overlay", "dock-rung", "plate-token"]) { const r = await box(p, k); got[theme][k] = mean(im, r.x + 40, r.y + 90, 60, 30); } });
        if (got.light && got.dark) for (const k of Object.keys(got.light)) row(label, { gate: "dark-section", scene: "island", p: k, inLight: hex(got.light[k]), inDark: hex(got.dark[k]), dE: dE(got.light[k], got.dark[k]), pass: dE(got.light[k], got.dark[k]) <= 0.01 });
    }
    // Each line a letter gives, painted as the site would write it.
    const L = [
        ["home-assistant", "light", "plates", "#8a6a4a", ["glass-card"], ".glass-card { --glass-veil-ink: oklch(1 0 0) }", ".glass-card { --glass-veil-resting: 0.14 }"],
        ["slides, a button", "light", "fills", "#8a6a4a", ["s1"], "main { --glass-veil-ink: oklch(0.985 0.012 88) }", "main { --glass-veil-quiet: 0.10 }"],
        ["home-assistant, a face", "light", "plates", "", ["glass-wash"], ".glass-wash { background: linear-gradient(var(--glass-plate-wash), var(--glass-plate-wash)), var(--card) !important }", ".glass-wash { background: linear-gradient(color-mix(in oklab, var(--foreground) 6%, transparent) 0 0), var(--card) !important }"],
        ["value.js", "dark", "plates", "#fff", ["glass-card"], "", "main { --glass-backdrop-luma: 1 }"],
        ["speedtest", "light", "plates", "#8a6a4a", ["glass-quiet"], ".glass-quiet { --glass-veil-tier: var(--glass-veil-chassis) }", ".glass-quiet { --glass-veil-chassis: 0.06; --glass-veil-ink: oklch(0.28 0.035 70) }"],
        ["gregg", "dark", "plates", "#fff", ["glass-floating"], "", ".glass-floating { --glass-veil-tier: var(--glass-bound) }"],
        ["daraksha", "light", "plates", "#000", ["glass-resting"], ".glass-resting { --glass-veil-dock: var(--glass-veil-base); --glass-veil-tier: var(--glass-veil-dock) }", ".glass-resting { --glass-veil-dock: min(var(--glass-veil-base), var(--glass-bound)) }"],
        ["daraksha", "dark", "plates", "#fff", ["glass-resting"], ".glass-resting { --glass-veil-dock: var(--glass-veil-base); --glass-veil-tier: var(--glass-veil-dock) }", ".glass-resting { --glass-veil-dock: min(var(--glass-veil-base), var(--glass-bound)) }"],
        ["sci-report", "light", "field", "", ["trigger-page"], ":root { --glass-plate-quiet: #fff }", ":root { --control-surface-bg: #fff }"],
    ];
    for (const [site, theme, scene, ground, ks, before, line] of L) for (const label of labels) {
        const o = {};
        for (const [n, css] of [["without", before], ["with", before + line]]) await cell(label, { scene, theme, ground, css }, async (p, shot) => { const im = await shot(); for (const k of ks) { const r = await box(p, k); (o[n] ??= {})[k] = hex(scene === "plates" ? mean(im, r.x + 40, r.y + 90, 60, 30) : mean(im, r.x + (scene === "field" ? r.width * 0.6 : 8), r.y + r.height / 2 - 4, 4, 8)); } });
        row(label, { gate: "letter-line", site, scene, theme, line, ...o, pass: null });
    }
} finally { await b.close(); for (const s of Object.values(S)) s.close(); }
for (const l of labels) { const out = path.join(HERE, "../readings", `${l}-${engine}`); fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(path.join(out, `rows-r3${process.env.TAG ?? ""}.json`), JSON.stringify(rows[l]).replaceAll("},{", "},\n{"));
    const by = {}; for (const r of rows[l]) { const k = (by[r.gate] ??= { pass: 0, fail: 0, read: 0 }); k[r.pass === null ? "read" : r.pass ? "pass" : "fail"]++; } console.log(l, engine); console.table(by); }
