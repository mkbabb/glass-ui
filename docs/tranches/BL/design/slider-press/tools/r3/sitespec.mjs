// sitespec.mjs (round 3 copy of the critic's round 2 tool; one change: keyframes' "every visible
// thumb" read leaves out the page's own image-thumb fixture `i`, which no keyframes page has):
// two consumer specs' own rest assertions,
// read on the critic's page with each site's paint set on the v slider by a stylesheet:
//   keyframes.js test/e2e/slider-thumb.spec.mjs: each visible slider's thumb has
//     backgroundImage "none", and its backgroundColor equals var(--slider-range-bg) resolved
//   fourier-analysis web/e2e/o41-shell-rows.spec.ts audit 14: the row thumb's backgroundImage is
//     "none", and its backgroundColor equals the range's --liquid-fill-tint resolved
// At rest, untouched, light and dark. One browser per label, a context per scheme, closed in
// finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [engineName, port, out, labelsArg] = process.argv.slice(2);
const engine = engineName === "webkit" ? pw.webkit : pw.chromium;
const sites = {
    keyframes: "--slider-range-bg: light-dark(oklch(0.56 0.17 295), oklch(0.74 0.13 305)); --slider-thumb-bg: var(--slider-range-bg)",
    fourier: "--slider-range-bg: oklch(0.7 0.15 60); --slider-thumb-bg: var(--slider-range-bg, var(--slider-fill-ink))",
};
const results = [];
for (const label of labelsArg.split(",")) {
    const browser = await engine.launch({ headless: true });
    try {
        for (const [site, paint] of Object.entries(sites)) {
            for (const scheme of ["light", "dark"]) {
                const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme });
                try {
                    const page = await ctx.newPage();
                    await page.goto(`http://127.0.0.1:${port}/${label}/?cr=1${scheme === "dark" ? "&dark=1" : ""}`);
                    await page.waitForFunction(() => window.__crReady === true, null, { timeout: 30000 });
                    const m = await page.evaluate(({ paint }) => {
                        const st = document.createElement("style");
                        st.textContent = `[data-name="v"] .glass-slider { ${paint.split(";").map((d) => d.trim()).filter(Boolean).map((d) => `${d} !important`).join("; ")} }`;
                        document.head.append(st);
                        const r = document.querySelector('[data-name="v"] .glass-slider');
                        const thumb = r.querySelector(".slider-thumb");
                        const range = r.querySelector(".slider-range");
                        const cs = getComputedStyle(thumb);
                        const p1 = document.createElement("span");
                        p1.style.backgroundColor = "var(--slider-range-bg)";
                        r.appendChild(p1);
                        const kfFill = getComputedStyle(p1).backgroundColor;
                        p1.remove();
                        const p2 = document.createElement("span");
                        p2.style.color = getComputedStyle(range).getPropertyValue("--liquid-fill-tint");
                        r.appendChild(p2);
                        const frFill = getComputedStyle(p2).color;
                        p2.remove();
                        // keyframes' spec reads every visible slider, so glass's own thumb (p) too.
                        const others = [...document.querySelectorAll('.glass-slider:not([data-variant="spectrum"]):not(.cr-site-img) .slider-thumb')].map((t) => getComputedStyle(t).backgroundImage);
                        return { image: cs.backgroundImage, color: cs.backgroundColor, kfFill, frFill, everyScrubberThumbImageNone: others.every((i) => i === "none"), scrubberThumbImages: [...new Set(others)] };
                    }, { paint });
                    const row = { label, site, scheme, ...m };
                    row.keyframesSpec = m.everyScrubberThumbImageNone && m.color === m.kfFill ? "holds" : `fails: ${m.everyScrubberThumbImageNone ? "" : "a thumb's image is not none; "}${m.color === m.kfFill ? "" : "thumb colour is not the fill's"}`;
                    row.fourierAudit14 = m.image === "none" && m.color === m.frFill ? "holds" : `fails: ${m.image === "none" ? "" : "image is not none; "}${m.color === m.frFill ? "" : "colour is not the fill's"}`;
                    results.push(row);
                    console.log(JSON.stringify({ label, site, scheme, image: m.image.slice(0, 60), keyframesSpec: site === "keyframes" ? row.keyframesSpec : "-", fourierAudit14: site === "fourier" ? row.fourierAudit14 : "-" }));
                } finally { await ctx.close(); }
            }
        }
    } finally { await browser.close(); }
}
writeFileSync(out, JSON.stringify(results, null, 1));
