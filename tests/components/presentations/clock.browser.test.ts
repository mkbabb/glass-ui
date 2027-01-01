// A bigger move takes longer: each part that grows lands by how far its farthest edge goes, out and back, and a
// turn in flight has no step in place or speed. Read from the keyframes the browser plays, so no frame is timed.
import { afterAll, beforeAll, expect, it } from "vitest";
import type { Browser } from "playwright";
import { paceOf } from "@glass/components/_shared/overlay/grow-clock";
import type { Kind } from "./clock.fixture";
import { buildPage, launch, record, type Built } from "./harness";

let browser: Browser;
let built: Built;
beforeAll(async () => {
    built = await buildPage(false, "./clock.fixture.ts");
    browser = await launch();
}, 180_000);
afterAll(() => browser?.close());

interface Trip {
    travel: number;
    lands: number;
    clock: number;
}
const CELLS: [Kind, number][] = [
    ["popover", 300], ["popover", 500], ["popover", 760], ["popover", 1000], ["popover", 1250], ["popover", 1850],
    ["origin", 300], ["menu", 8], ["select", 8], ["dialog", 700], ["sheet", 300], ["expandable", 0],
];

it("lands by the distance, and turns round with no step", async () => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 2000 } });
    const out: Record<string, { out: Trip; back: Trip; turn: { step: number; before: number; after: number; fade: number } }> = {};
    try {
        for (const [kind, size] of CELLS) {
            const page = await context.newPage();
            page.setDefaultTimeout(5_000);
            await page.setContent(`<!doctype html><style>${built.sheet}</style><body></body>`);
            await page.addScriptTag({ content: built.bundle });
            await page.evaluate(([k, n]) => (window as any).fixture.mount(k, n), [kind, size] as const);
            const ask = (on: boolean) => page.evaluate((to) => void ((window as any).fixture.open.it = to), on);
            const moves = () => page.waitForFunction(() => !!(window as any).fixture.cut());
            const still = () => page.waitForFunction(() => !(window as any).fixture.cut());
            const trip = () => page.evaluate(() => (window as any).fixture.trip() as Trip);
            await ask(true);
            await moves();
            const there = await trip();
            await still();
            await ask(false);
            await moves();
            const back = await trip();
            await still();
            await ask(true);
            await moves();
            out[`${kind} ${size}`] = { out: there, back, turn: await page.evaluate(() => (window as any).fixture.turn(60)) };
            await page.close();
        }
    } finally {
        await context.close();
    }
    await record("clock", out);
    for (const [name, { out: there, back, turn }] of Object.entries(out)) {
        // The cut stands at its rest from the first keyframe past the landing, a few ms on.
        expect(Math.abs(there.lands - 267 * paceOf(there.travel)), name).toBeLessThan(14);
        expect(Math.abs(back.clock - there.clock), name).toBeLessThan(1);
        // Less than the edge itself goes in a ms, and on at the same speed.
        expect(turn.step, name).toBeLessThan(Math.abs(turn.before));
        expect(Math.abs(turn.before), name).toBeGreaterThan(1);
        expect(Math.abs(turn.after / turn.before - 1), name).toBeLessThan(0.2);
        expect(turn.fade, name).toBeLessThan(0.05);
    }
    expect(out["popover 1850"]!.out.lands - out["popover 300"]!.out.lands).toBeGreaterThan(95);
}, 120_000);
