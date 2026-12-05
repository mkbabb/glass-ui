// Critic round 1: the edges the row's own witness leaves out. GLASS_BROWSER=webkit runs
// WebKit; CRITIC_CSS=1 loads glass's stylesheet in the page and in each shadow root;
// CRITIC_DARK=1 the dark scheme; CRITIC_RM=1 reduced motion. Lines starting "OBS" are
// readings, not assertions.
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import type { Kind, Opts, Where } from "./critic.fixture";

type Fixture = typeof import("./critic.fixture");
const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const CSS = process.env.CRITIC_CSS === "1";
const DARK = process.env.CRITIC_DARK === "1";
const RM = process.env.CRITIC_RM === "1";
const at = (p: string) => fileURLToPath(new URL(p, import.meta.url));

let browser: Browser;
let bundle = "";
let css = "";

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        plugins: CSS ? [tailwindcss(), vue()] : [vue()],
        resolve: { alias: { "@glass": at("../../../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify: false,
            cssCodeSplit: false,
            lib: {
                entry: at(CSS ? "./critic-styled.entry.ts" : "./critic.fixture.ts"),
                formats: ["iife"],
                name: "fixture",
            },
        },
    });
    for (const o of [out].flat())
        if ("output" in o)
            for (const f of o.output)
                if (f.type === "chunk") bundle += f.code;
                else if (CSS && f.fileName.endsWith(".css")) css += String(f.source);
    if (CSS && css.length < 10_000) throw new Error(`stylesheet too small: ${css.length}`);
    browser = await engine.launch();
}, 240_000);

afterAll(async () => {
    await browser?.close();
});

async function onPage(
    kind: Kind,
    where: Where,
    touch: boolean,
    body: (page: Page) => Promise<void>,
    opts: Opts = {},
): Promise<void> {
    const context = await browser.newContext({
        hasTouch: touch,
        colorScheme: DARK ? "dark" : "light",
        reducedMotion: RM ? "reduce" : "no-preference",
    });
    try {
        const page = await context.newPage();
        page.on("pageerror", (e) => console.log("OBS pageerror", kind, where, e.message));
        await page.addScriptTag({ content: bundle });
        await page.evaluate(
            ([k, w, o, dark]) => {
                if (dark) document.documentElement.classList.add("dark");
                (window as unknown as { fixture: Fixture }).fixture.mount(k, w, o);
            },
            [kind, where, { ...opts, css: CSS ? css : undefined }, DARK] as const,
        );
        await page.waitForTimeout(100);
        await body(page);
    } finally {
        await context.close();
    }
}

const fx = (page: Page) => ({
    box: (id: string) =>
        page.evaluate((i) => (window as unknown as { fixture: Fixture }).fixture.box(i), id),
    state: () =>
        page.evaluate(() => (window as unknown as { fixture: Fixture }).fixture.focusState()),
    openRef: () =>
        page.evaluate(() => (window as unknown as { fixture: Fixture }).fixture.openRef()),
});

async function press(
    page: Page,
    id: string,
    how: "mouse" | "touch" | "right" = "mouse",
    wait = 300,
): Promise<void> {
    const b = await fx(page).box(id);
    if (!b) throw new Error(`${id} has no box`);
    if (how === "touch") await page.touchscreen.tap(b.x, b.y);
    else await page.mouse.click(b.x, b.y, { button: how === "right" ? "right" : "left" });
    await page.waitForTimeout(wait);
}

const isOpen = async (page: Page) => (await fx(page).state()).expanded === "true";

async function closesOnce(page: Page, how: "mouse" | "touch" = "mouse") {
    await press(page, "trigger", how);
    expect(await isOpen(page), "open").toBe(true);
    await press(page, "trigger", how);
    expect(await isOpen(page), "closed by its trigger").toBe(false);
    await page.waitForTimeout(300);
    expect(await isOpen(page), "still closed").toBe(false);
    await press(page, "trigger", how);
    expect(await isOpen(page), "open again").toBe(true);
}

const CORE: Kind[] = ["menu", "popover", "dialog", "sheet"];

if (!CSS) {
    describe("deeper and closed shadow roots", () => {
        for (const kind of CORE)
            test.each(["nested", "nested-body", "closed"] as Where[])(
                `${kind} %s: its own trigger closes it once`,
                (where) => onPage(kind, where, false, (p) => closesOnce(p)),
            );
        for (const kind of CORE)
            test(`${kind} nested: a press beside, then outside, closes it`, () =>
                onPage(kind, "nested", false, async (page) => {
                    for (const el of ["beside", "outside"]) {
                        await press(page, "trigger");
                        expect(await isOpen(page), "open").toBe(true);
                        await press(page, el);
                        expect(await isOpen(page), `closed by ${el}`).toBe(false);
                    }
                }));
    });

    describe("the dock seat's pointerdown trigger", () => {
        test.each(["page", "shadow", "shadow-body"] as Where[])(
            "menu-pd %s: its own trigger closes it once",
            (where) => onPage("menu-pd", where, false, (p) => closesOnce(p)),
        );
    });

    describe("a popover with no trigger, against a reference", () => {
        test.each(["page", "shadow", "shadow-body"] as Where[])(
            "%s: a press beside, then outside, closes it",
            (where) =>
                onPage("popover-ref", where, false, async (page) => {
                    for (const el of ["beside", "outside"]) {
                        await fx(page).openRef();
                        await page.waitForTimeout(300);
                        expect(await isOpen(page), "open").toBe(true);
                        await press(page, el);
                        expect(await isOpen(page), `closed by ${el}`).toBe(false);
                    }
                }),
        );
    });

    describe("a non-modal dialog and sheet by touch", () => {
        for (const kind of ["dialog", "sheet"] as Kind[])
            test.each(["page", "shadow", "shadow-body"] as Where[])(
                `${kind} %s: a tap on its trigger closes it once`,
                (where) => onPage(kind, where, true, (p) => closesOnce(p, "touch")),
            );
    });

    describe("the spring's motion on (dialog and sheet)", () => {
        for (const kind of ["dialog", "sheet"] as Kind[])
            test.each(["page", "shadow", "shadow-body"] as Where[])(
                `${kind} %s, motion on: its own trigger closes it once`,
                (where) => onPage(kind, where, false, (p) => closesOnce(p), { motion: true }),
            );
    });

    describe("two menus in one tree", () => {
        test.each(["page", "shadow"] as Where[])(
            "%s: B's trigger closes A and opens B",
            (where) =>
                onPage("two-menus", where, false, async (page) => {
                    await press(page, "trigger");
                    expect(await isOpen(page), "A open").toBe(true);
                    await press(page, "trigger-b");
                    expect(await isOpen(page), "A closed").toBe(false);
                    const b = await page.evaluate(() => {
                        const r = (window as unknown as { __roots: ShadowRoot[] }).__roots;
                        const sel = '[data-testid="trigger-b"]';
                        const el =
                            document.querySelector(sel) ??
                            r.map((x) => x.querySelector(sel)).find(Boolean);
                        return el?.getAttribute("aria-expanded");
                    });
                    expect(b, "B open").toBe("true");
                }),
        );
    });

    describe("readings", () => {
        for (const kind of ["menu", "popover"] as Kind[])
            test.each(["page", "shadow"] as Where[])(
                `${kind} %s: a right press on its open trigger`,
                (where) =>
                    onPage(kind, where, false, async (page) => {
                        await press(page, "trigger");
                        await press(page, "trigger", "right");
                        console.log("OBS right-press", kind, where, JSON.stringify(await fx(page).state()));
                    }),
            );
        for (const kind of ["menu", "popover", "menu-pd", "dialog"] as Kind[])
            test.each(["page", "shadow"] as Where[])(
                `${kind} %s: focus after its trigger closes it`,
                (where) =>
                    onPage(kind, where, false, async (page) => {
                        await press(page, "trigger");
                        console.log("OBS focus-open", kind, where, JSON.stringify(await fx(page).state()));
                        await press(page, "trigger", "mouse", 600);
                        console.log("OBS focus-trigger-close", kind, where, JSON.stringify(await fx(page).state()));
                    }),
            );
        test.each(["page", "shadow"] as Where[])("menu %s: focus after an item closes it", (where) =>
            onPage("menu", where, false, async (page) => {
                await press(page, "trigger");
                await press(page, "item", "mouse", 600);
                console.log("OBS focus-item-close", "menu", where, JSON.stringify(await fx(page).state()));
            }),
        );
    });
} else {
    describe(`styled${DARK ? ", dark" : ""}${RM ? ", reduced motion" : ""}`, () => {
        for (const kind of CORE)
            test.each(["page", "shadow", "shadow-body"] as Where[])(
                `${kind} %s: its own trigger closes it once; beside and outside close it`,
                (where) =>
                    onPage(
                        kind,
                        where,
                        false,
                        async (page) => {
                            await closesOnce(page);
                            await press(page, "beside");
                            expect(await isOpen(page), "closed by beside").toBe(false);
                            await press(page, "trigger");
                            await press(page, "outside");
                            expect(await isOpen(page), "closed by outside").toBe(false);
                        },
                        { motion: true },
                    ),
            );
    });
}
