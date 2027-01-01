// A horizontal Switch or Checkbox stays on its name's line at any width, with no gap kept for a
// longer name; a field that is typed in stacks under 36rem as before.

import { afterAll, beforeAll, expect, it } from "vitest";
import type { Browser } from "playwright";
import { buildPage, engineName, launch, type Built } from "../presentations/harness";

let browser: Browser;
let built: Built;

beforeAll(async () => {
    built = await buildPage(false, "../labeled-field/one-line.fixture.ts");
    browser = await launch();
}, 180_000);

afterAll(async () => {
    await browser?.close();
});

it(`${engineName}: a Switch stays on its name's line`, async () => {
    const context = await browser.newContext({ viewport: { width: 760, height: 900 }, hasTouch: true, isMobile: true });
    try {
        const page = await context.newPage();
        await page.setContent(`<!doctype html><html><head><meta name=viewport content="width=device-width"><style>${built.sheet}</style></head><body></body></html>`);
        await page.addScriptTag({ content: built.bundle });
        await page.evaluate(() => (window as unknown as { fixture: { mount(): void } }).fixture.mount());
        const read = await page.evaluate(() =>
            Object.fromEntries(
                [...document.querySelectorAll<HTMLElement>("[id]:has(> .labeled-field, > form)")].map((box) => {
                    const at = (selector: string) => box.querySelector(selector)?.getBoundingClientRect();
                    const outer = box.getBoundingClientRect();
                    // The words, and not the box they stand in.
                    const words = document.createRange();
                    words.selectNodeContents(box.querySelector("label")!);
                    const name = words.getBoundingClientRect();
                    const mark = at('[data-slot="switch"], [data-slot="checkbox"], input')!;
                    const more = at(".more");
                    const error = at(".labeled-field-error");
                    return [box.id, {
                        beside: mark.left >= name.right && mark.top < name.bottom && mark.bottom > name.top,
                        gap: mark.left - name.right,
                        start: mark.left - outer.left,
                        end: outer.right - mark.right,
                        height: outer.height,
                        mark: mark.height,
                        // A second part of the control: under the mark, and level with its start.
                        more: more && { under: more.top >= mark.bottom, start: more.left - outer.left },
                        error: error && { below: error.top >= mark.bottom, start: error.left - outer.left, width: error.width },
                    }];
                }),
            ),
        );
        const at = (id: string) => read[id]!;
        for (const id of ["switch", "long", "described", "error", "fit", "checkbox", "form", "wide"])
            expect(at(id).beside, `${id}: beside its name`).toBe(true);
        expect(at("switch").height, "one line").toBe(at("switch").mark);
        for (const id of ["switch", "long", "described", "error", "checkbox"])
            expect(at(id).end, `${id}: at the line's end`).toBeCloseTo(0, 0);
        expect(at("fit").gap, "no gap for a longer name").toBeLessThanOrEqual(24);
        expect(at("error").error, "an error under both").toMatchObject({ below: true, start: 0, width: 366 });
        // From 36rem up the mark and its error start where an Input does.
        expect(at("wide").start).toBeCloseTo(at("wideInput").start, 0);
        expect(at("wideError").start).toBeCloseTo(at("wideInput").start, 0);
        expect(at("wideError").error!.start).toBeCloseTo(at("wideInput").start, 0);
        // `controlAlign="end"`: the line's end there too, with the error under both.
        for (const id of ["atEnd", "atEndError"]) {
            expect(at(id).beside, `${id}: beside its name`).toBe(true);
            expect(at(id).end, `${id}: at the line's end`).toBeCloseTo(0, 0);
        }
        expect(at("atEndError").error).toMatchObject({ below: true, start: 0, width: 720 });
        // A control that holds more than the mark is a column, stacked under its name or beside it.
        for (const id of ["Input", "Text", "Marks"]) {
            expect(at(`more${id}`).beside, `${id}: stacks on a phone`).toBe(false);
            expect(at(`more${id}`).more, `${id}: under the mark`).toEqual({ under: true, start: 0 });
            expect(at(`wideMore${id}`).more!.under, `${id}, wide: under the mark`).toBe(true);
            expect(at(`wideMore${id}`).more!.start, `${id}, wide: in the control's column`).toBeCloseTo(at("wideInput").start, 0);
        }
        expect(at("input").beside, "an Input stacks").toBe(false);
    } finally {
        await context.close();
    }
}, 60_000);
