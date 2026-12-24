// format15.mjs <port> <out-dir> [--ground field]: the fifteenth pass, H.2 and H.3 (RU-440). Format, the action row's current button, in light
// and dark on its card, with Copy hovered: the frame's blur figure with the patch over the card (blur15.mjs), the same with the
// fourteenth's patch beside it (blur14m.mjs), and the crop a strip uses. Chromium with the flags; one browser, a context a scheme.
import { launch14, sleep, DOCK } from "../m14/dock14.mjs";
import { blurFigure, rendererOf, BLUR_MAX } from "./blur15.mjs";
import { blurFigure as old } from "../m14m/blur14m.mjs";
import { writeFileSync, mkdirSync } from "node:fs";
const a = process.argv.slice(2); const [port, dir] = a; mkdirSync(dir, { recursive: true }); const ground = a.includes("--ground") ? a[a.indexOf("--ground") + 1] : "field";
const b = await launch14("chromium"); const recs = [];
try {
    for (const scheme of ["light", "dark"]) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: scheme });
        try {
            const p = await c.newPage(); await p.goto(`http://127.0.0.1:${port}/?c=dock-comp&page=action-row&ground=${ground}${scheme === "dark" ? "&scheme=dark" : ""}`); await p.waitForFunction(() => window.__animReady === true, null, { timeout: 60000 }); await p.waitForSelector(DOCK); await sleep(2000);
            const o = await old(p), n = await blurFigure(p); await p.evaluate(() => { const e = [...document.querySelectorAll("[data-story-stage] .dock-tab-button")].find((x) => /Copy/.test(x.textContent)); e.setAttribute("data-f15", ""); });
            const q = await p.locator("[data-f15]").boundingBox(); await p.mouse.move(q.x + q.width / 2, q.y + q.height / 2, { steps: 3 }); await sleep(500);
            const m = await p.evaluate((s) => { const d = document.querySelector(s), pl = d.querySelector(".dock-plate"), r = pl.getBoundingClientRect(), f = [...d.querySelectorAll(".dock-tab-button")].find((x) => /Format/.test(x.textContent)), h = d.querySelector("[data-f15]"); return { box: [r.left, r.top, r.width, r.height], drawn: { w: r.width, h: r.height, corner: Math.min(parseFloat(getComputedStyle(pl).borderTopLeftRadius), r.height / 2) }, side: h.getBoundingClientRect().left < f.getBoundingClientRect().left ? "left" : "right", shadow: getComputedStyle(f).boxShadow }; }, DOCK);
            const file = `format.${scheme}.png`; await p.screenshot({ path: `${dir}/${file}`, clip: { x: m.box[0] - 24, y: m.box[1] - 16, width: m.box[2] + 48, height: m.box[3] + 32 } });
            recs.push({ set: "q23", file, page: "action-row", ground, scheme, posture: "open", drawn: m.drawn, side: m.side, blur: n.figure, blurOk: n.ok, renderer: rendererOf(b, "chromium"), edge: m.shadow, label: `Format, the current button, with the pointer on Copy to its left; ${scheme}` });
            console.log(`format15 ${scheme} on ${ground}: the figure ${n.figure} (${n.at}, its base ${n.varBeside}) -> ${n.ok ? "drawn" : `REFUSED, over ${BLUR_MAX}`}; the fourteenth's patch ${o.figure} (${o.at ?? "body"}, base ${o.varBeside}); ${JSON.stringify(m)}`);
        } finally { await c.close(); }
    }
} finally { await b.close(); writeFileSync(`${dir}/format15.json`, JSON.stringify(recs, null, 1)); }
