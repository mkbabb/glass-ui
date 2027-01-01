// The chosen word or icon in a dock is never fainter than its neighbours, over a dark, a mid
// and a light ground, in light and in dark. Its fill brings its ground nearer to its ink, so
// it holds only while the others stand at a lighter weight. Read from the picture's pixels:
// a seat's ground is its commonest colour, its ink the hundredth of it furthest from that.

import { PNG } from "pngjs";
import type { Browser } from "playwright";
import { afterAll, beforeAll, expect, it } from "vitest";
import { buildPage, engineName, launch, type Built } from "../../presentations/harness";

let browser: Browser;
let built: Built;

beforeAll(async () => {
    built = await buildPage(false, "../custom/dock/chosen-ink.fixture.ts");
    browser = await launch();
}, 180_000);

afterAll(async () => {
    await browser?.close();
});

const linear = (byte: number) => {
    const c = byte / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

function contrast(picture: Buffer): number {
    const { data } = PNG.sync.read(picture);
    const counts = new Map<number, number>();
    const all: number[] = [];
    for (let i = 0; i < data.length; i += 4) {
        const y = 0.2126 * linear(data[i]!) + 0.7152 * linear(data[i + 1]!) + 0.0722 * linear(data[i + 2]!);
        all.push(y);
        counts.set(y, (counts.get(y) ?? 0) + 1);
    }
    const ground = [...counts].sort((a, b) => b[1] - a[1])[0]![0];
    const ink = all.sort((a, b) => Math.abs(b - ground) - Math.abs(a - ground))[Math.floor(all.length / 100)]!;
    return (Math.max(ink, ground) + 0.05) / (Math.min(ink, ground) + 0.05);
}

it.each(["dark", "light"] as const)(`the chosen seat is never the faintest, ${engineName} %s`, async (scheme) => {
    const context = await browser.newContext({ viewport: { width: 700, height: 300 }, deviceScaleFactor: 4 });
    try {
        const page = await context.newPage();
        await page.setContent(`<!doctype html><html><head><style>${built.sheet}</style></head><body></body></html>`);
        await page.addScriptTag({ content: built.bundle });
        await page.evaluate((dark) => (window as unknown as { fixture: { mount(d: boolean): void } }).fixture.mount(dark), scheme === "dark");
        for (const ground of ["#1f1a15", "#3b7dd8", "#dddddd"]) {
            await page.evaluate((color) => (document.body.style.background = color), ground);
            await page.waitForTimeout(500);
            for (const dock of ["words", "icons"]) {
                const seats: number[] = [];
                for (const seat of await page.locator(`[data-dock="${dock}"] button`).all()) {
                    const box = (await seat.boundingBox())!;
                    seats.push(contrast(await page.screenshot({ clip: { x: box.x + 8, y: box.y + 8, width: box.width - 16, height: box.height - 16 } })));
                }
                const [chosen] = seats.splice(2, 1);
                expect(seats).toHaveLength(3);
                expect(chosen, `${dock} over ${ground}`).toBeGreaterThanOrEqual(Math.max(...seats));
            }
        }
    } finally {
        await context.close();
    }
}, 60_000);
