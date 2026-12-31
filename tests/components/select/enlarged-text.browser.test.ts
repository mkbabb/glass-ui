// A Select trigger is never shorter than its value. At the usual text size each trigger is
// the height its rung, its class or its site's rule gives it, with the value on one line; at
// twice the text size the value wraps and all of it shows, but for the triggers in HELD, which
// keep the one line 11.4.1 draws and let it stand no further out. The text alone is enlarged,
// as a browser's text size does it: rem lengths stay. A trigger in any type class glass
// publishes, or Tailwind's own, is the rung's height too, on one line. A window turned from 844
// to 390, or back, leaves every trigger as a fresh page at the new width draws it, and so does
// one turned while the triggers' kept tab is off the page. Light and dark, at 1440 and at 390 under
// a mouse and a finger, in the engine `GLASS_BROWSER` names.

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

/** Each trigger's height, how many lines its value takes, how much of the value its own
 *  box cuts, and how far it stands outside the trigger. */
const read = () =>
    Object.fromEntries(
        [...document.querySelectorAll<HTMLElement>('[data-slot="select-trigger"]')].map((trigger) => {
            const value = trigger.querySelector("span")!;
            const box = trigger.getBoundingClientRect();
            const own = value.getBoundingClientRect();
            return [
                trigger.parentElement!.id,
                {
                    height: Math.round(box.height * 10) / 10,
                    lines: Math.round(value.clientHeight / parseFloat(getComputedStyle(value).lineHeight)),
                    cut: value.scrollHeight - value.clientHeight,
                    out: Math.round(Math.max(box.top - own.top, own.bottom - box.bottom, 0) * 10) / 10,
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

/** The heights 11.4.1 draws, for a mouse at 1440 and at 390, and for a finger at 390. */
const HEIGHTS: Record<string, readonly [number, number, number]> = {
    rung: [40, 40, 50],
    "small rung": [28, 28, 44],
    "set by class": [32, 32, 44],
    "set by class, padded": [32, 32, 44],
    "set by rule": [32, 32, 44],
    "padded by rule": [40, 40, 50],
    "a least height": [44, 44, 50],
    "its content's": [42.6, 39, 44],
    "its content's, fit": [42.6, 39, 44],
    "its content's, over a least": [42.6, 39, 42],
    "its content's, unpadded": [42.6, 39, 44],
    "its content's, padded": [50.6, 47, 50],
    "all of no height": [42.6, 39, 44],
    "half of no height": [21.3, 19.5, 44],
    "set by class, unpadded": [32, 32, 44],
    "set by class, flat": [32, 32, 44],
    "large type": [40, 40, 50],
    "larger type, set by class": [48, 48, 48],
    "large type, its content's": [50, 50, 50],
    "set by class, over a size": [40, 40, 50],
    heading: [40, 40, 50],
    title: [40, 40, 50],
    "tall lines": [40, 40, 50],
    "its content's, at least": [42.6, 40, 50],
    "laid out as a block": [40, 40, 50],
    "laid out in a column": [40, 40, 50],
    "sized by its content box": [58, 58, 68],
    "value at the top": [40, 40, 50],
    "padded above": [40, 40, 50],
    "a least height, by class": [44, 44, 50],
    "no least height": [40, 40, 50],
    "a least height over a set one": [44, 44, 44],
    "a least height, none by rule": [40, 40, 50],
    "its content's by rule, over a least": [44, 44, 44],
    "its content's, over a taller least": [44, 44, 44],
    "its content's, at most": [32, 32, 44],
    "at most, by rule": [40, 40, 44],
    "all of a set height": [40, 40, 44],
    "its content's in a wide window": [42.6, 32, 44],
    "a least height in a wide window": [44, 40, 50],
    "a least height in a narrow window": [40, 44, 50],
    "set by rule in a narrow window": [32, 40, 40],
};

/** The triggers that can't follow their text, or whose class names large type: how far 11.4.1's
 *  one line stands outside each at twice the size, at the same three. `null` where it grows. */
const HELD: Record<string, readonly [number | null, number | null, number | null]> = {
    "a least height": [2.6, 0, 0],
    "all of no height": [0, 0, 0],
    "half of no height": [7.8, 6, 2],
    "large type": [12, 12, 7],
    "larger type, set by class": [12, 12, 12],
    "large type, its content's": [0, 0, 0],
    heading: [11.1, 11.1, 6.1],
    title: [19.5, 19.5, 14.5],
    "tall lines": [20, 20, 15],
    "laid out as a block": [18.2, 11, 7],
    "laid out in a column": [0, 0, 0],
    "sized by its content box": [0, 0, 0],
    "value at the top": [18.2, 11, 7],
    "padded above": [6.6, 3, 1],
    "a least height, by class": [2.6, 0, 0],
    "no least height": [4.6, 1, 0],
    "a least height over a set one": [2.6, 0, 2],
    "a least height, none by rule": [4.6, 1, 0],
    "its content's, at most": [8.6, 5, 2],
    "all of a set height": [4.6, 1, 2],
    "its content's in a wide window": [null, 5, 2],
    "a least height in a wide window": [2.6, null, null],
    "a least height in a narrow window": [null, 0, 0],
    "set by rule in a narrow window": [null, 1, 4],
};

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
                    // In a column of a set height the value gives up its room to the chevron, as it did.
                    if (name !== "laid out in a column") expect(trigger.lines, `${name}: its lines`).toBe(1);
                }

                await page.evaluate(enlarge);
                const twice = await page.evaluate(read);
                for (const [name, trigger] of Object.entries(twice)) {
                    const held = HELD[name]?.[touch ? 2 : width === 390 ? 1 : 0] ?? null;
                    if (held !== null) {
                        expect(trigger.lines, `${name}: its lines at twice the size`).toBeLessThanOrEqual(1);
                        expect(trigger.out, `${name}: how far it stands out at twice the size`).toBeLessThanOrEqual(held + 1);
                        continue;
                    }
                    expect(trigger.lines, `${name}: its lines at twice the size`).toBeGreaterThan(1);
                    expect(Math.max(trigger.cut, trigger.out), `${name}: what is cut or stands out at twice the size`).toBeLessThanOrEqual(1);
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

    for (const [away, touch] of [[false, false], [false, true], [true, false], [true, true]] as const)
        it(`${engineName} turned${away ? " on another tab" : ""}${touch ? " touch" : ""}`, async () => {
            /** Every trigger at twice the size at `to`, in a page that mounted at `from`; `left`
             *  when their tab is left before the turn and shown again after it. */
            const turned = async (from: number, to: number, left = false) => {
                const context = await browser.newContext({ viewport: { width: from, height: 900 }, hasTouch: touch, isMobile: touch });
                try {
                    const page = await context.newPage();
                    await page.setContent(`<!doctype html><html><head><meta name="viewport" content="width=device-width"><style>${built.sheet}</style></head><body></body></html>`);
                    await page.addScriptTag({ content: built.bundle });
                    await page.evaluate(() => (window as unknown as { fixture: { mount(d: boolean): void } }).fixture.mount(false));
                    await page.waitForTimeout(150);
                    const show = (on: boolean) =>
                        page.evaluate((value) => void ((window as unknown as { fixture: { shown: { value: boolean } } }).fixture.shown.value = value), on);
                    if (left) {
                        await show(false);
                        await page.waitForFunction(() => !document.querySelector('[data-slot="select-trigger"]'));
                    }
                    await page.setViewportSize({ width: to, height: 900 });
                    await page.waitForFunction((width) => innerWidth === width, to);
                    await page.waitForTimeout(150);
                    if (left) {
                        await show(true);
                        await page.waitForSelector('[data-slot="select-trigger"]');
                        await page.waitForTimeout(150);
                    }
                    await page.evaluate(enlarge);
                    return await page.evaluate(read);
                } finally {
                    await context.close();
                }
            };
            for (const [from, to] of [[844, 390], [390, 844]] as const) {
                const fresh = await turned(to, to);
                const after = await turned(from, to, away);
                for (const name of ["a least height in a narrow window", "set by rule in a narrow window"])
                    expect(fresh[name]!.lines > 1, `${name}: a second line in a fresh page at ${to}`).toBe(to === 844);
                expect(after, `from ${from} to ${to}`).toEqual(fresh);
            }
        }, 60_000);
});
