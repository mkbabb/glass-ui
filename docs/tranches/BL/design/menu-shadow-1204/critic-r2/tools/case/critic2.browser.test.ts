// Critic round 2. Readings, not the row's witness: every change of `aria-expanded` in
// one press, on the default spring, by touch and by mouse; and a keyboard return to the
// trigger from a non-modal surface's content. `OBS` lines are the readings.
import { fileURLToPath } from "node:url";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import type { Surface, Where } from "./critic2.fixture";

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const at = (p: string) => fileURLToPath(new URL(p, import.meta.url));
let browser: Browser;
let bundle = "";

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        plugins: [vue()],
        resolve: { alias: { "@glass": at("../../../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify: false,
            lib: { entry: at("./critic2.fixture.ts"), formats: ["iife"], name: "fixture" },
        },
    });
    for (const o of [out].flat())
        if ("output" in o) for (const f of o.output) if (f.type === "chunk") bundle += f.code;
    browser = await engine.launch();
}, 120_000);

afterAll(async () => {
    await browser?.close();
});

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
            ([k, w, m]) => (window as any).fixture.mount(k, w, m),
            [kind, where, how.motion] as const,
        );
        await body(page);
    } finally {
        await context.close();
    }
}

async function press(page: Page, id: string, touch = false, wait = 300): Promise<void> {
    const box = await page.getByTestId(id).boundingBox();
    if (!box) throw new Error(`${id} has no box`);
    const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
    await (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
    await page.waitForTimeout(wait);
}

const flips = (page: Page) => page.evaluate(() => (window as any).flips as string[]);
const reset = (page: Page) => page.evaluate(() => (window as any).reset());
const deep = (page: Page) => page.evaluate(() => (window as any).deep() as string);
const isOpen = async (page: Page) =>
    (await page.getByTestId("trigger").getAttribute("aria-expanded")) === "true";

const SURFACES: Surface[] = ["menu", "popover", "dialog", "sheet"];
const PLACES: Where[] = ["page", "root", "root-body"];
const E = process.env.GLASS_BROWSER ?? "chromium";

describe.each(["touch", "mouse"] as const)("%s, default spring", (pointer) => {
    describe.each(SURFACES)("%s", (kind) => {
        test.each(PLACES)("%s: one press on the open trigger makes one change", (where) =>
            onPage(kind, where, { touch: pointer === "touch" }, async (page) => {
                await press(page, "trigger", pointer === "touch", 1200);
                expect(await isOpen(page), "open").toBe(true);
                await reset(page);
                await press(page, "trigger", pointer === "touch", 600);
                const f = await flips(page);
                console.log(`OBS ${E} ${pointer} ${kind} ${where}: ${f.join(" -> ")} focus=${await deep(page)}`);
                expect(f, "one change, to closed").toEqual(["true", "false"]);
            }),
        );
    });
});

describe.each(["popover", "dialog", "sheet"] as const)("keyboard, %s", (kind) => {
    test.each(PLACES)("%s: Shift+Tab from the content back to the trigger", (where) =>
        onPage(kind, where, {}, async (page) => {
            await page.getByTestId("trigger").focus();
            await page.keyboard.press("Enter");
            await page.waitForTimeout(600);
            const before = await deep(page);
            expect(await isOpen(page), "open").toBe(true);
            await page.keyboard.press("Shift+Tab");
            await page.waitForTimeout(600);
            console.log(
                `OBS ${E} keyboard ${kind} ${where}: focus ${before} -> ${await deep(page)}, open=${await isOpen(page)}`,
            );
        }),
    );
});
