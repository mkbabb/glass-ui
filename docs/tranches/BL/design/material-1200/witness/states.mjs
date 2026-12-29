// states.mjs chromium|webkit: a hovered tab with motion off, and the Slider's fill against its track, on the demo of each arm
import path from "node:path"; import { HERE, chromium, webkit, dE, hex, mean, ratio, read, serve } from "./lib.mjs";
const engine = process.argv[2]; let bad = 0; const out = (o) => { if (!o.pass) bad++; console.log(JSON.stringify(o)); };
const b = await (engine === "webkit" ? webkit.launch() : chromium.launch({ args: ["--force-color-profile=srgb"] }));
try { for (const arm of (process.env.ARMS ?? "base,cure").split(",")) { const s = await serve(path.join(HERE, "demo", arm)); try { for (const theme of ["light", "dark"]) {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: theme, reducedMotion: "reduce" });
    try { const p = await c.newPage(); await p.addInitScript((t) => localStorage.setItem("vueuse-color-scheme", t), theme);
        const open = async (r) => { await p.goto(s.base + r); await p.waitForSelector("main h1"); await p.waitForTimeout(1200); await p.mouse.move(1430, 5); await p.waitForTimeout(300); };
        await open(process.env.TABS ?? "/navigation/tabs");
        const tab = p.locator('main [role=tab][data-state=inactive], main [role=tab][aria-selected=false]').first(); const r = await tab.boundingBox();
        const clip = { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) };
        const a = read(await p.screenshot({ clip })); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.waitForTimeout(500); const h = read(await p.screenshot({ clip }));
        let n = 0; for (let i = 0; i < a.data.length; i += 4) if (dE([...a.data.subarray(i, i + 3)], [...h.data.subarray(i, i + 3)]) >= 0.02) n++;
        out({ gate: "tab-hover-no-motion", engine, arm, theme, moved: +(n / (a.data.length / 4)).toFixed(3), pass: n / (a.data.length / 4) >= 0.05 });
        await open(process.env.SLIDER ?? "/forms/slider");
        for (const [i, el] of (await p.locator("main .glass-slider:not([data-orientation=vertical])").all()).entries()) { if (i > 3) break; const t = await el.locator(".slider-track").first().boundingBox(), g = await el.locator(".slider-thumb").first().boundingBox(); if (!t || !g || t.width < 80) continue; await el.scrollIntoViewIfNeeded();
            const im = read(await p.screenshot()), y = t.y + t.height / 2 - 1, m = g.x + g.width / 2; const at = (x) => mean(im, x, y, 3, 2);
            const fill = at(t.x + Math.max(6, (m - t.x) / 2)), track = at(m + (t.x + t.width - m) * 0.7); let edge = 1; for (let x = g.x - 8; x < g.x + g.width + 8; x++) edge = Math.max(edge, ratio(mean(im, x, y, 1, 2), track));
            const v = await el.getAttribute("data-variant"); out({ gate: "slider-value", engine, arm, theme, variant: v, fill: hex(fill), track: hex(track), fillVsTrack: ratio(fill, track), markVsTrack: edge, pass: Math.max(ratio(fill, track), edge) >= 3 }); }
    } finally { await c.close(); } } } finally { s.close(); } } } finally { await b.close(); }
process.exitCode = bad ? 1 : 0;
