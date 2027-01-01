// A feather that a port takes off at a landed edge eases off, and eases back. The width is a
// registered property the recipe transitions, which a real engine alone computes.
import { readFileSync } from "node:fs";
import { chromium, type Browser } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";

const css = ["base", "base-misc"].map((name) => readFileSync(`src/styles/utilities/${name}.css`, "utf8").replace(/^@(import|reference)[^;]*;/gm, "")).join("\n");
const TOKENS = ":root { --fade-scroll-width: 16px; --duration-control: 300ms; --duration-instant: 100ms; --ease-standard: linear; --focus-ring-width: 2px; --_focus-ring-rest: solid; }";

let browser: Browser;
beforeAll(async () => void (browser = await chromium.launch()), 60_000);
afterAll(async () => void (await browser?.close()));

it("eases a feather off and back, and moves nothing", async () => {
    const page = await browser.newPage();
    await page.setContent(`<style>${TOKENS}${css}</style><div id="port" class="fading-scroll fading-scroll--y" data-fade-start data-fade-end style="height:80px"><p id="row" style="height:400px;margin:0">Row</p></div>`);
    const film = (width: string) =>
        page.evaluate(async (width) => {
            const [port, row] = ["port", "row"].map((id) => document.getElementById(id)!);
            const at = () => [Number.parseFloat(getComputedStyle(port!).getPropertyValue("--fade-end")), row!.getBoundingClientRect().top];
            const out = [at()];
            port!.style.setProperty("--fade-end", width);
            const ends = new Promise((done) => port!.addEventListener("transitionend", done, { once: true }));
            let over = false;
            void ends.then(() => (over = true));
            while (!over) {
                await new Promise((next) => requestAnimationFrame(next));
                out.push(at());
            }
            return out;
        }, width);
    for (const [to, from, end] of [["0px", 16, 0], ["16px", 0, 16]] as const) {
        const seen = await film(to);
        expect([seen[0]![0], seen.at(-1)![0]]).toEqual([from, end]);
        expect(seen.filter(([width]) => width! > 0 && width! < 16).length).toBeGreaterThan(2);
        expect(new Set(seen.map(([, top]) => top)).size).toBe(1);
    }
    await page.close();
});
