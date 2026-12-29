#!/usr/bin/env node
/**
 * Solves the stand-in faces for Plus Jakarta Sans (src/styles/typography/scale.css).
 *
 * A stand-in is a face the reader's machine has, scaled so that text set in it takes the
 * room the brand face will. `size-adjust` is the brand face's advance width over the local
 * face's for one line of text; `ascent-override` and `descent-override` are the brand
 * face's own, over that scale. Text is read at 16px and a heading at 48px, since SF draws
 * itself narrower as it grows. The widths are read in a browser, from the brand's woff2 and
 * from each local face the machine has. A face it lacks is named, not solved: Segoe UI needs
 * Windows and Roboto needs Android or Linux.
 *
 *     node scripts/fonts/calibrate-fallback.mjs [--engine webkit]
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const BRAND = resolve(import.meta.dirname, "../../src/fonts/plus-jakarta-sans/plus-jakarta-sans-latin.woff2");
/** The brand face's ascent and descent over its em (its `hhea` table). */
const METRICS = { ascent: 1.038, descent: 0.222 };
const TEXT = "The quick brown fox jumps over the lazy dog while the glass settles over the field and the ink reads.";
const HEADING = "Typography carries the whole system";
const FACES = [
    { family: "SF", weight: 400, text: TEXT, names: ["System Font", "-apple-system", "SFPro-Regular"] },
    { family: "SF", weight: 700, text: HEADING, names: ["System Font", "-apple-system", "SFPro-Bold"] },
    { family: "Segoe", weight: 400, text: TEXT, names: ["Segoe UI"] },
    { family: "Roboto", weight: 400, text: TEXT, names: ["Roboto Regular", "Roboto-Regular"] },
    { family: "Arial", weight: 400, text: TEXT, names: ["Arial", "ArialMT"] },
    { family: "Arial", weight: 700, text: HEADING, names: ["Arial Bold", "Arial-BoldMT"] },
];

const { default: playwright } = await import("playwright");
const engine = process.argv.includes("--engine") ? process.argv[process.argv.indexOf("--engine") + 1] : "chromium";
const browser = await playwright[engine].launch(
    process.env.PLAYWRIGHT_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_EXECUTABLE } : {},
);
try {
    const page = await browser.newPage();
    const widths = await page.evaluate(
        async ({ brand, faces }) => {
            const bytes = Uint8Array.from(atob(brand), (char) => char.charCodeAt(0));
            const load = async (family, source, weight) => {
                const face = new FontFace(family, source, { weight });
                await face.load();
                document.fonts.add(face);
            };
            await load("Brand", bytes, "200 800");
            const width = (family, weight, text) => {
                const span = document.createElement("span");
                span.style.cssText = `position:absolute;white-space:nowrap;font:${weight} ${weight === 400 ? 16 : 48}px "${family}"`;
                span.textContent = text;
                document.body.append(span);
                return span.getBoundingClientRect().width;
            };
            const rows = [];
            for (const [index, { weight, text, names }] of faces.entries()) {
                try {
                    await load(`Local${index}`, names.map((name) => `local("${name}")`).join(", "), String(weight));
                    rows.push(width("Brand", weight, text) / width(`Local${index}`, weight, text));
                } catch {
                    rows.push(null);
                }
            }
            return rows;
        },
        { brand: readFileSync(BRAND).toString("base64"), faces: FACES },
    );
    const percent = (value) => `${(value * 100).toFixed(4)}%`;
    for (const [index, { family, weight }] of FACES.entries()) {
        const scale = widths[index];
        console.log(
            scale === null
                ? `${family} ${weight}: this machine has no such face`
                : `${family} ${weight}: size-adjust ${percent(scale)}; ascent-override ${percent(METRICS.ascent / scale)}; descent-override ${percent(METRICS.descent / scale)}`,
        );
    }
} finally {
    await browser.close();
}
