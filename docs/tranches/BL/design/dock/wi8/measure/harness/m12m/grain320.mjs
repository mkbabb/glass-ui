// grain320.mjs <port> <tag> [--engine chromium|webkit]: MEASURE-12 part M (RU-320). The cell `d4b06c675` (11.1.0's plate
// grain drawn as gradient dots, not a mask) has had no witness. From the commit's own words: the plate's grain is a
// field of three gradient dot lattices at 7x7, 11x13 and 17x19 px in the text colour; no `url()` image paints in the
// dock (an SVG grain became a page's Largest Contentful Paint, timed by the dock's land); and the dock's band carries
// no mask-image. Read folded and open, light and dark, on w-pill at 1440: the plate's ::after, then every element of
// the dock and its ::before and ::after. Plant, in the page: the rule the commit replaced (the ink masked by the same
// lattices) put back on the plate's ::after. One browser, a context per cell, closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2), [port, tag] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PLANT = `.dock-plate::after { background-image: none !important; background-color: var(--foreground) !important; mask-image: radial-gradient(circle at 30% 40%, #000 0 0.5px, transparent 0.9px), radial-gradient(circle at 70% 25%, #000 0 0.5px, transparent 0.9px) !important; mask-size: 7px 7px, 11px 13px !important; }`;
const READ = () => {
    const dock = document.querySelector("[data-testid=w-pill]"), plate = dock.querySelector(".dock-plate") ?? dock.parentElement.querySelector(".dock-plate");
    const g = getComputedStyle(plate, "::after");
    const bad = [];
    for (const el of [dock, ...dock.querySelectorAll("*")]) for (const ps of [null, "::before", "::after"]) {
        const s = getComputedStyle(el, ps); if (ps && s.content === "none") continue;
        const m = s.maskImage || s.webkitMaskImage || "none";
        if (m !== "none") bad.push(`${el.className || el.tagName}${ps ?? ""} mask ${m.slice(0, 60)}`);
        if (/url\(/.test(s.backgroundImage)) bad.push(`${el.className || el.tagName}${ps ?? ""} background url`);
    }
    return { open: !dock.classList.contains("collapsed"), image: g.backgroundImage, size: g.backgroundSize, color: g.backgroundColor, opacity: +g.opacity, blend: g.mixBlendMode, ink: getComputedStyle(plate).getPropertyValue("--foreground").trim(), bad };
};
const out = { engine, tag, cells: [] };
const b = await pw[engine].launch(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
try {
    for (const plant of [false, true]) for (const scheme of ["light", "dark"]) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme });
        try {
            const p = await c.newPage();
            await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=w-pill`);
            await p.waitForSelector("[data-testid=w-pill]", { timeout: 20000 });
            await p.evaluate((d) => document.documentElement.classList.toggle("dark", d), scheme === "dark"); await sleep(900);
            if (plant) await p.addStyleTag({ content: PLANT });
            for (const post of ["folded", "open"]) {
                if (post === "open") { const r = await p.locator("[data-testid=w-pill]").boundingBox(); await p.mouse.move(r.x - 60, r.y - 60); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2, { steps: 4 }); await sleep(1500); }
                const r = await p.evaluate(READ);
                const ok = (r.image.match(/radial-gradient/g) ?? []).length === 3 && !/url\(/.test(r.image) && r.size === "7px 7px, 11px 13px, 17px 19px" && r.opacity > 0 && r.bad.length === 0 && r.open === (post === "open");
                out.cells.push({ plant, scheme, post, ok, ...r });
                console.log(`grain ${engine}${plant ? " PLANT (the mask back)" : ""} ${scheme} ${post}: ${(r.image.match(/radial-gradient/g) ?? []).length} gradient lattices at ${r.size}, opacity ${r.opacity}, ${r.blend}; ${r.bad.length ? r.bad.slice(0, 3).join("; ") : "no mask and no url() image on the dock's elements"} -> ${ok ? "pass" : "FAIL"}`);
            }
        } finally { await c.close(); }
    }
} finally { await b.close(); }
writeFileSync(new URL(`../../logs/m12m-grain320.${engine}.json`, import.meta.url), JSON.stringify(out, null, 1));
