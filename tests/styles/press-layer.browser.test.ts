// The layer a press lays over a control's fill, on a ground the site paints by the `background`
// shorthand: under the words, on the control's whole border box and no more, eased, and drawn
// for every part that takes a press.
//
// `GLASS_BROWSER=webkit` runs it in Playwright's WebKit.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { chromium, webkit, type Browser } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const read = (f: string) => readFileSync(join(process.cwd(), "src", f), "utf8").replace(/@import[^;]*;/g, "");
const PARTS = [
    'class="button" data-emphasis="secondary"', 'class="button" data-emphasis="quiet"', 'class="button" data-emphasis="text"',
    'class="control-surface"', 'class="interactive-item"', 'class="glass-menu-row"', 'class="glass-chip--interactive"',
    'class="glass-chip__remove"', 'class="glass-corner-affordance"', 'class="select-scroll-button"', 'class="disclosure-group-trigger"',
    'class="toast-action"', 'class="card" role="option"', 'class="configurator-layer-trigger"',
    'class="configurator-preset-chip"', 'data-slot="configurator-reset"', 'class="data-table-sort"',
];
const SITE = "button { background: rgb(200, 210, 220) !important; color: rgb(10, 20, 30); border: 3px solid red; border-radius: 9px }";
const page = `<!doctype html><style>:root { --engage-control-engage-release: 180ms; --ease-standard: ease; --fill-hover: 0.05; --fill-selected: 0.12 } * { box-sizing: border-box } ${SITE}</style>
    <style>${read("styles/utilities/base.css")}</style><style>${read("components/button/styles.css")}</style>
    ${PARTS.map((part) => `<button ${part}>x</button>`).join("")}`;
let browser: Browser;

beforeAll(async () => {
    browser = await engine.launch();
}, 60_000);

afterAll(async () => {
    await browser?.close();
});

it.each(["no-preference", "reduce"] as const)("a press shows on a site's own ground (%s)", async (reducedMotion) => {
    const context = await browser.newContext({ reducedMotion });
    try {
        const tab = await context.newPage();
        await tab.setContent(page);
        const layers = () =>
            tab.locator("button").evaluateAll((all) =>
                all.map((control) => {
                    const layer = getComputedStyle(control, "::before");
                    const alpha = /[/,]\s*([\d.]+)\)$/.exec(layer.backgroundColor)?.[1];
                    return {
                        shown: layer.opacity === "1",
                        tint: Number(alpha) > 0.04 && Number(alpha) < 0.2,
                        under: layer.zIndex,
                        wide: Math.round(parseFloat(layer.width) + 2 * parseFloat(layer.borderLeftWidth)) === Math.round(control.getBoundingClientRect().width),
                        corner: layer.borderTopLeftRadius === getComputedStyle(control).borderTopLeftRadius,
                        transition: layer.transitionProperty,
                        scale: getComputedStyle(control).scale,
                    };
                }),
            );
        const layer = { tint: true, under: "-1", wide: true, corner: true, transition: "opacity", scale: "none" };
        expect(await layers()).toEqual(PARTS.map(() => ({ shown: false, ...layer })));
        await tab.locator("button").evaluateAll((all) => all.forEach((control) => control.setAttribute("data-glass-press", "")));
        await tab.waitForTimeout(260);
        expect(await layers()).toEqual(PARTS.map(() => ({ shown: true, ...layer })));
        await tab.locator("button").evaluateAll((all) => all.forEach((control) => ((control as HTMLButtonElement).disabled = true)));
        await tab.waitForTimeout(260);
        expect((await layers()).some((control) => control.shown)).toBe(false);
    } finally {
        await context.close();
    }
});
