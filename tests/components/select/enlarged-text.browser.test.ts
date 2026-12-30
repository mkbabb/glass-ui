// A Select trigger is never shorter than its value. At the usual text size each trigger is
// the height its rung, its class or its site's rule gives it, with the value on one line; at
// twice the text size the value wraps and all of it shows, but for the few in KEPT. The text
// alone is enlarged, as a browser's text size does it: rem lengths stay. A trigger in any type
// class glass publishes, or Tailwind's own, is the rung's height too, on one line. Light and
// dark, at 1440 and at 390 under a mouse and a finger, in the engine `GLASS_BROWSER` names.

import { readFileSync } from "node:fs";
import type { Browser } from "playwright";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { buildPage, engineName, launch, type Built } from "../presentations/harness";

let browser: Browser;
let built: Built;

beforeAll(async () => {
    built = await buildPage(false, "../select/enlarged-text.fixture.ts");
    browser = await launch();
}, 180_000);

afterAll(async () => {
    await browser?.close();
});

/** Each trigger's height, how many lines its value takes, and how much of the value is cut
 *  by the value's own box or stands outside the trigger. */
const read = () =>
    Object.fromEntries(
        [...document.querySelectorAll<HTMLElement>('[data-slot="select-trigger"]')].map((trigger) => {
            const value = trigger.querySelector<HTMLElement>("span, div")!;
            const box = trigger.getBoundingClientRect();
            const own = value.getBoundingClientRect();
            return [
                trigger.parentElement!.id,
                {
                    height: Math.round(box.height * 10) / 10,
                    lines: Math.round(value.clientHeight / parseFloat(getComputedStyle(value).lineHeight)),
                    cut: Math.max(value.scrollHeight - value.clientHeight, box.top - own.top, own.bottom - box.bottom),
                },
            ];
        }),
    );

const enlarge = () => {
    for (const el of document.querySelectorAll<HTMLElement>('[data-slot="select-trigger"]')) {
        const { fontSize, lineHeight } = getComputedStyle(el);
        el.style.fontSize = `${parseFloat(fontSize) * 2}px`;
        el.style.lineHeight = `${parseFloat(lineHeight) * 2}px`;
    }
};

/** Each trigger's height, for a mouse at 1440 and at 390, and for a finger at 390. Under a
 *  finger one set lower than 44 px keeps its height, with the target an area around it. */
const HEIGHTS: Record<string, readonly [number, number, number]> = {
    rung: [40, 40, 50],
    "small rung": [28, 28, 44],
    "set by class": [32, 32, 32],
    "set by class, padded": [32, 32, 32],
    "set by class, padded all round": [36, 36, 36],
    "set by rule": [32, 32, 32],
    "set by rule, padded": [32, 32, 32],
    "padded by rule": [40, 40, 50],
    "a least height": [44, 44, 50],
    "its content's": [42.6, 39, 42],
    "its content's, fit": [42.6, 39, 42],
    "its content's, over a least": [42.6, 39, 42],
    "its content's, unpadded": [26.6, 23, 26],
    "its content's, padded": [50.6, 47, 50],
    "its content's, both ways": [42.6, 39, 42],
    "all of no height": [42.6, 39, 42],
    "half of no height": [21.3, 19.5, 21],
    "set by class, unpadded": [32, 32, 32],
    "set by class, flat": [32, 32, 32],
    "less than a line": [26.6, 24, 26],
    "large type": [40, 40, 50],
    "larger type, set by class": [48, 48, 48],
    "large type, its content's": [50, 50, 50],
    heading: [40, 40, 50],
    title: [40, 40, 50],
    "tall lines": [40, 40, 50],
    "large type by rule": [102, 102, 102],
    "its content's by rule": [26.6, 23, 26],
    "two lines of its own": [51.2, 44, 50],
};

/** The triggers that keep the height they had: a least height of the site's own, a share of
 *  the parent's, and large type a class names, which keeps its one line too. */
const KEPT = /^(a least height|half of no height|large type|larger type.*|large type, .*|heading|title|tall lines)$/;

/** Every type class: glass's, from the roster it publishes, and Tailwind's own. Glass clears
 *  Tailwind's `text-sm` and `text-xs`, so those two are in the roster and make no class. */
const TYPES = [
    ...new Set([
        ...readFileSync(".published-roster", "utf8").matchAll(/^(?:utility |theme --)((?:text|leading)-(?!shadow|sm$|xs$)\S+)/gm),
    ].map((line) => line[1]!)),
    ...["xl", "2xl", "3xl", "4xl", "5xl", "6xl", "7xl", "8xl", "9xl"].map((size) => `text-${size}`),
    ...["none", "tight", "snug", "normal", "relaxed", "loose", "7", "8", "9", "10"].map((line) => `leading-${line}`),
];

const CELLS = (["light", "dark"] as const).flatMap((scheme) =>
    ([[1440, false], [390, false], [390, true]] as const).map(([width, touch]) => ({ scheme, width, touch })),
);

describe("a Select trigger grows with its text", () => {
    for (const { scheme, width, touch } of CELLS)
        it(`${engineName} ${scheme} ${width}${touch ? " touch" : ""}`, async () => {
            const context = await browser.newContext({ colorScheme: scheme, viewport: { width, height: 900 }, hasTouch: touch, isMobile: touch });
            try {
                const page = await context.newPage();
                await page.setContent(`<!doctype html><html><head><meta name="viewport" content="width=device-width"><style>${built.sheet}</style></head><body></body></html>`);
                await page.addScriptTag({ content: built.bundle });
                const mount = (types?: string[]) =>
                    page.evaluate(
                        ([dark, names]) => {
                            document.body.replaceChildren();
                            (window as unknown as { fixture: { mount(d: boolean, t?: string[]): void } }).fixture.mount(dark as boolean, names as string[] | undefined);
                        },
                        [scheme === "dark", types] as const,
                    );
                await mount();
                await page.waitForTimeout(150);
                expect(await page.evaluate(() => matchMedia("(pointer: coarse)").matches)).toBe(touch);

                const usual = await page.evaluate(read);
                expect(Object.keys(usual)).toEqual(Object.keys(HEIGHTS));
                for (const [name, trigger] of Object.entries(usual)) {
                    expect(trigger.height, `${name}: its height`).toBeCloseTo(HEIGHTS[name]![touch ? 2 : width === 390 ? 1 : 0], 0);
                    if (!/^(large type by rule|two lines of its own)$/.test(name)) expect(trigger.lines, `${name}: its lines`).toBe(1);
                }

                await page.evaluate(enlarge);
                const twice = await page.evaluate(read);
                for (const [name, trigger] of Object.entries(twice)) {
                    if (KEPT.test(name)) continue;
                    expect(trigger.lines, `${name}: its lines at twice the size`).toBeGreaterThan(1);
                    expect(trigger.cut, `${name}: what is cut at twice the size`).toBeLessThanOrEqual(1);
                }

                await mount(TYPES);
                // Glass's body type grows with the window, so a wide one is read too.
                for (const across of width === 1440 ? [1440, 2560] : [width]) {
                    await page.setViewportSize({ width: across, height: 900 });
                    await page.waitForTimeout(150);
                    const typed = await page.evaluate(read);
                    expect(Object.keys(typed)).toEqual(TYPES);
                    const moved = Object.entries(typed).filter(([, t]) => Math.abs(t.height - HEIGHTS.rung![touch ? 2 : 0]) > 0.4 || t.lines !== 1);
                    expect(moved, `the type classes that move the trigger at ${across}`).toEqual([]);
                }
                // Each class is in the page's sheet: a new one is added to enlarged-text.fixture.css.
                expect(TYPES.filter((name) => !built.sheet.includes(`.${name} {`) && !built.sheet.includes(`.${name}{`))).toEqual([]);
            } finally {
                await context.close();
            }
        }, 60_000);
});
