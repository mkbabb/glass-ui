// The edge a control draws under more contrast: 2px of its own ink when it is chosen, and the
// red of an invalid one whenever it is invalid, chosen or not.
//
// `GLASS_BROWSER=webkit` runs it in Playwright's WebKit.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { chromium, webkit, type Browser } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const sheet = readFileSync(join(process.cwd(), "src/styles/accessibility.css"), "utf8").replace(/@import[^;]*;/g, "");
const CHOSEN = ['aria-current="page"', 'aria-selected="true"', 'aria-pressed="true"', 'aria-checked="true"', 'data-state="checked"', 'data-state="on"'];
const INK = "rgb(1, 2, 3)", RED = "rgb(200, 0, 0)";
let browser: Browser;

beforeAll(async () => {
    browser = await engine.launch();
}, 60_000);

afterAll(async () => {
    await browser?.close();
});

it.each(["light", "dark"] as const)("%s: an invalid control keeps its red edge when it is chosen", async (colorScheme) => {
    const context = await browser.newContext({ contrast: "more", colorScheme });
    try {
        const page = await context.newPage();
        const box = (attributes: string) => `<button ${attributes}>x</button>`;
        await page.setContent(`<!doctype html><style>:root { --destructive: ${RED} } button { color: ${INK}; border: 1px solid gray }</style><style>${sheet}</style>
            ${CHOSEN.map((chosen) => box(chosen) + box(`${chosen} aria-invalid="true"`)).join("")}${box('aria-invalid="true"')}${box('aria-pressed="false"')}`);
        const edges = await page.locator("button").evaluateAll((all) =>
            all.map((control) => {
                const { borderTopWidth, borderTopColor } = getComputedStyle(control);
                return `${borderTopWidth} ${borderTopColor}`;
            }),
        );
        expect(edges).toEqual([...CHOSEN.flatMap(() => [`2px ${INK}`, `2px ${RED}`]), `2px ${RED}`, "1px rgb(128, 128, 128)"]);
    } finally {
        await context.close();
    }
});
