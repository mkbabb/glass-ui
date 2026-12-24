// What each overlay animates as it opens and closes, and how far it goes in one frame.
// node motion.mjs [chromium|webkit] [--build=<name>] [--only=<text>]
import { ENG, open, wait } from "./lib.mjs";
const { cell, done } = await open();
const PARTS = [["sel", "parts"], ["pop", "parts"], ["menu", "parts"], ["tip", "parts"], ["dlg", "dialog"], ["sheet", "sheet"], ["ec", "ec"], ["cmd", "command"]];
const film = (page, k, to) => page.evaluate(([k, to]) => new Promise((resolve) => {
    const frames = []; const anims = new Map(); const t0 = performance.now();
    const plate = () => k === "cmd" ? document.querySelector('[data-slot="dialog-content"]') : k === "ec" ? document.querySelector('.expandable-container[data-state="expanded"] [data-part="panel"]') : w.q(k);
    const seen = new Set();
    const tick = () => {
        const el = plate(), scrim = document.querySelector('[data-slot="modal-scrim"]');
        const now = performance.now() - t0;
        for (const e of [el, scrim].filter(Boolean)) for (const a of e.getAnimations()) {
            const props = a instanceof CSSTransition ? [a.transitionProperty] : [...new Set(a.effect.getKeyframes().flatMap((f) => Object.keys(f)))].filter((p) => !/^(offset|computedOffset|easing|composite)$/.test(p));
            const key = `${e === scrim ? "scrim" : "plate"}:${a.animationName ?? ""}:${props}`; if (!seen.has(key)) { seen.add(key); anims.set(key, { props, ms: a.effect.getComputedTiming().duration, on: e === scrim ? "scrim" : "plate" }); }
        }
        const c = el && getComputedStyle(el), r = el?.getBoundingClientRect();
        frames.push({ t: now, there: !!el, o: c ? +c.opacity : null, x: r?.left, y: r?.top, w: r?.width, h: r?.height, s: scrim ? +getComputedStyle(scrim).opacity : null, count: el?.dataset.motionCount });
        now < 1100 ? requestAnimationFrame(tick) : resolve({ frames, anims: [...anims.values()] });
    };
    w.set(k, to); requestAnimationFrame(tick);
}), [k, to]);
// The largest share of a channel's travel in one frame, and how many frames it moved in.
function worst(frames, key) {
    const v = frames.filter((f) => f.there && f[key] != null); let travel = 0, big = 0, n = 0;
    for (let i = 1; i < v.length; i++) { const d = Math.abs(v[i][key] - v[i - 1][key]); travel += d; if (d > (key === "o" || key === "s" ? 0.002 : 0.05)) n++; const dt = Math.max(1, (v[i].t - v[i - 1].t) / 16.7); big = Math.max(big, d / dt); }
    return { travel: +travel.toFixed(3), share: travel ? +(big / travel).toFixed(3) : 0, n };
}
for (const motion of ["no-preference", "reduce"]) for (const [at, c] of [["1440", {}], ["390", { w: 390, h: 844 }]]) for (const [k, scene] of PARTS)
    await cell(`${k} · ${motion} · ${at}`, { scene, motion, ...c }, async (page) => {
        const out = {}; let pass = true; const why = [];
        for (const to of [true, false]) {
            const f = await film(page, k, to); await wait(page, 200); const edge = to ? "open" : "close";
            const ch = Object.fromEntries(["o", "x", "y", "w", "h", "s"].map((key) => [key, worst(f.frames, key)]));
            out[edge] = { ch, anims: f.anims, count: f.frames.find((x) => x.count)?.count };
            for (const [key, r] of Object.entries(ch)) { const min = key === "o" || key === "s" ? 0.1 : 3; if (r.travel >= min && (r.share > 0.4 || r.n < 5)) { pass = false; why.push(`${edge} ${key} ${r.share} of ${r.travel} in ${r.n} frames`); } if (motion === "reduce" && !"os".includes(key) && r.travel > 1) { pass = false; why.push(`${edge} ${key} travels ${r.travel} under Reduce Motion`); } }
            const other = f.anims.filter((a) => a.ms > 200 && a.props.some((p) => !/^(translate|scale|rotate|transform|opacity)$/.test(p))); if (other.length) { why.push(`${edge} animates ${other.map((a) => `${a.on} ${a.props} ${a.ms}ms`)}`); if (!["menu", "sel"].includes(k)) pass = false; }
        }
        return { pass, why, ...out };
    });
await done("motion");
