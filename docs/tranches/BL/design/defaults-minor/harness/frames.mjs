// frames.mjs <label>: the stills of the section 1 page, page/frames/<name>-<label>-<theme>-<width>.png.
import fs from "node:fs"; import { F, run, cell } from "./lib.mjs";
const label = process.argv[2], D = `${F}/page/frames`; fs.mkdirSync(D, { recursive: true });
const shot = async (p, name, o, clip) => p.screenshot({ path: `${D}/${name}-${label}-${o.theme}-${o.width}.png`, ...(clip ? { clip } : {}) });
await run("chromium", `${F}/trees/out/f${label}`, async (b, u) => {
    for (const theme of ["light", "dark"]) for (const width of [1440, 390]) for (const scene of ["weight", "status", "surfaces", "easing"]) await cell(b, u, { scene, theme, width }, async (p) => { await shot(p, scene, { theme, width }); return {}; });
    for (const theme of ["light", "dark"]) {
        const o = { theme, width: 900 };
        await cell(b, u, { scene: "engage", ...o }, async (p) => {
            await shot(p, "held-rest", o); const i = await p.locator('[data-t="number"] [data-slot="increment"]').boundingBox(); await p.mouse.move(i.x + 9, i.y + 9); await p.mouse.down(); await p.waitForTimeout(600); await shot(p, "held-hold", o); await p.evaluate(() => set("spacer", true)); await p.waitForTimeout(400); await shot(p, "held-moved", o); await p.mouse.up(); return {};
        });
        for (const [k, s] of [["select", "select"], ["menu", "menu"], ["popover", "popover"]]) await cell(b, u, { scene: "surfaces", ...o }, async (p) => { await p.locator(`[data-open="${s}"]`).click(); await p.waitForTimeout(700); await shot(p, `open-${k}`, o); return {}; });
        await cell(b, u, { scene: "easing", ...o }, async (p) => { await p.locator('[aria-label="Easing preset"]').click(); await p.waitForTimeout(600); await shot(p, "presets", o); return {}; });
        await cell(b, u, { scene: "route", ...o }, async (p) => { await p.evaluate(() => go(1, "both")); await p.waitForTimeout(70); await shot(p, "route-early", o); return {}; });
    }
});
