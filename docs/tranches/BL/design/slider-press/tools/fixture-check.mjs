// fixture-check.mjs <tree>: what the held fill's paint computes to on the tint browser test's
// page (its CLOCK tokens only), and with --foreground and --fill-selected added. One browser,
// closed in finally.
import { readFileSync } from "node:fs";
import { chromium } from "playwright";
const tree = process.argv[2];
const FILL = readFileSync(`${tree}/src/styles/glass/liquid-fill.css`, "utf8");
const SLIDER = readFileSync(`${tree}/src/components/slider/styles.css`, "utf8");
const CLOCK = `:root { --duration-fast: 400ms; --duration-normal: 300ms; --ease-standard: linear; --ease-cartoon-punch: linear; --motion-tempo: 1; --spring-press-duration: 200ms; --spring-press: linear; }`;
const TOKENS = `:root { --foreground: hsl(24 10% 10%); --fill-selected: 0.12; }`;
const BODY = `<div class="glass-slider" id="host" style="--slider-range-bg: oklch(0.6 0.2 25)"><span class="slider-range glass-liquid-fill" id="fill" style="display:block;width:200px;height:12px"></span></div>`;
const browser = await chromium.launch();
try {
    const out = {};
    for (const [name, extra] of [["clock only", ""], ["with the two tokens", TOKENS]]) {
        const page = await browser.newPage();
        await page.setContent(`<style>${CLOCK}${extra}</style><style>${FILL}</style><style>${SLIDER}</style>${BODY}`);
        out[name] = await page.evaluate(async () => {
            const host = document.getElementById("host");
            const fill = document.getElementById("fill");
            const read = () => ({ paint: getComputedStyle(fill).getPropertyValue("--liquid-fill-paint"), bg: getComputedStyle(fill).backgroundColor });
            const rest = read();
            host.setAttribute("data-held", "");
            await new Promise((r) => setTimeout(r, 600));
            return { rest, held: read() };
        });
        await page.close();
    }
    console.log(JSON.stringify(out, null, 1));
} finally {
    await browser.close();
}
