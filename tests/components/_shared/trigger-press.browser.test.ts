// A press on an open surface's own trigger closes it once and leaves it closed, in an
// open shadow root as on the page; a press beside it still closes it.
//
// reka's layer hears an outside press on the document and tests its trigger with
// `contains(event.target)`. Inside a shadow root the document sees the outermost host
// as the target, so the press read as outside: the surface closed on pointerdown and
// the trigger's click opened it again. happy-dom does not retarget, so this needs a
// real engine. `GLASS_BROWSER=webkit` runs it in Playwright's WebKit.
//
// The page is the fixture, built by Vite in memory, with no stylesheet: reka places
// the plate inline, and the touch veil's box is inline.

import { fileURLToPath } from "node:url";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import type { Surface, Where } from "./trigger-press.fixture";

type Fixture = typeof import("./trigger-press.fixture");

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));

let browser: Browser;
let bundle = "";

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        plugins: [vue()],
        resolve: { alias: { "@glass": at("../../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify: false,
            lib: {
                entry: at("./trigger-press.fixture.ts"),
                formats: ["iife"],
                name: "fixture",
            },
        },
    });
    for (const output of [out].flat())
        if ("output" in output)
            for (const file of output.output)
                if (file.type === "chunk") bundle += file.code;
    browser = await engine.launch();
}, 120_000);

afterAll(async () => {
    await browser?.close();
});

/** Runs `body` on a fresh page holding `kind` mounted `where`, then closes it. */
async function onPage(
    kind: Surface,
    where: Where,
    how: { touch?: boolean; motion?: "off" },
    body: (page: Page) => Promise<void>,
): Promise<void> {
    const context = await browser.newContext({ hasTouch: !!how.touch });
    try {
        const page = await context.newPage();
        await page.addScriptTag({ content: bundle });
        await page.evaluate(
            ([k, w, m]) =>
                (window as unknown as { fixture: Fixture }).fixture.mount(k, w, m),
            [kind, where, how.motion] as const,
        );
        await body(page);
    } finally {
        await context.close();
    }
}

/** A press at the centre of the element named `testid`, then time for a reopen. */
async function press(page: Page, testid: string, touch = false): Promise<void> {
    const box = await page.getByTestId(testid).boundingBox();
    if (!box) throw new Error(`${testid} has no box`);
    const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
    await (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
    await page.waitForTimeout(300);
}

const isOpen = async (page: Page) =>
    (await page.getByTestId("trigger").getAttribute("aria-expanded")) === "true";

const SURFACES: Surface[] = ["menu", "popover", "dialog", "sheet"];
const PLACES: Where[] = [
    "on the page",
    "in a shadow root",
    "in a shadow root, its content in body",
];

describe.each(SURFACES)("a %s", (kind) => {
    test.each(PLACES)("%s: its own trigger closes it, and it stays closed", (where) =>
        onPage(kind, where, {}, async (page) => {
            await press(page, "trigger");
            expect(await isOpen(page), "open").toBe(true);
            await press(page, "trigger");
            expect(await isOpen(page), "closed by its trigger").toBe(false);
            await page.waitForTimeout(300);
            expect(await isOpen(page), "still closed").toBe(false);
            await press(page, "trigger");
            expect(await isOpen(page), "open again").toBe(true);
        }),
    );

    test.each(PLACES)("%s: a press beside it closes it, in its tree or not", (where) =>
        onPage(kind, where, {}, async (page) => {
            for (const elsewhere of ["beside", "outside"]) {
                await press(page, "trigger");
                expect(await isOpen(page), "open").toBe(true);
                await press(page, elsewhere);
                expect(await isOpen(page), `closed by ${elsewhere}`).toBe(false);
            }
        }),
    );
});

// A menu or popover a tap opened lays a clear layer that takes the next tap. A
// non-modal Dialog or Sheet lays none: the tap reaches its trigger and Chromium
// focuses it, so with the content in `body` focus enters the shadow root from outside,
// which reka read as outside, and the tap's click opened the surface again. With its
// spring on, the leaving content kept reka's own outside press, which for a finger
// waits for that click, and it closed the surface once more in the same tap, so these
// run with the spring off.
describe.each(SURFACES)("a %s opened by touch", (kind) => {
    test.each(PLACES)("%s: a tap on its trigger closes it, and it stays closed", (w) =>
        onPage(kind, w, { touch: true, motion: "off" }, async (page) => {
            await press(page, "trigger", true);
            expect(await isOpen(page), "open").toBe(true);
            await press(page, "trigger", true);
            expect(await isOpen(page), "closed").toBe(false);
            await page.waitForTimeout(300);
            expect(await isOpen(page), "still closed").toBe(false);
        }),
    );
});
