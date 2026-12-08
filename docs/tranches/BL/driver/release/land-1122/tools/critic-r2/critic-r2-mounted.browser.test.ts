// The round-2 critic's read of what 11.2.2's text now says of a press during a glide: the run
// holds under a held button, so a seat outside the two exchanging current seats stays under
// the pointer and the click chooses it; the seats between the two may slide. A mounted
// GlassDock (the round-1 critic's fixture, critic.fixture.ts) on the page and in a house's
// shadow root, both motions: twelve pages at 640 (horizontal) and atlas's rail at 1440, twelve
// rungs capped at 340 px (vertical). The page moves `aria-current`; once the run is 4 px along, the
// pointer goes down on a seat before or after both current seats, aimed at the part of it the
// run's travel keeps under the pointer, and is held 120 ms. The seat pressed is the one the
// engine sends the `pointerdown` to.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Where } from "./critic.fixture";

type Fixture = typeof import("./critic.fixture");
type Motion = "no-preference" | "reduce";

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const OUT: Record<string, unknown> = {};

let browser: Browser;
let bundle = "";
let sheet = "";

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        plugins: [tailwindcss(), vue()],
        resolve: { alias: { "@glass": at("../../../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: { write: false, minify: false, cssCodeSplit: false, lib: { entry: at("./critic.fixture.ts"), formats: ["iife"], name: "fixture" } },
    });
    for (const output of [out].flat())
        if ("output" in output)
            for (const file of output.output) {
                if (file.type === "chunk") bundle += file.code;
                else if (file.fileName.endsWith(".css")) sheet += String(file.source);
            }
    browser = await engine.launch();
}, 120_000);

afterAll(async () => {
    await browser?.close();
    const dir = process.env.CRITIC_OUT;
    if (dir) writeFileSync(`${dir}/mounted-${process.env.GLASS_BROWSER ?? "chromium"}-${process.env.CRITIC_TAG ?? "x"}.json`, JSON.stringify(OUT, null, 1));
});

async function onPage(how: { where: Where; motion: Motion; current: number; vertical: boolean }, body: (page: Page) => Promise<void>) {
    // At 1440 twelve letter seats fit; at 640 the horizontal run scrolls and shows seats
    // beyond the open one.
    const context = await browser.newContext({ reducedMotion: how.motion, viewport: { width: how.vertical ? 1440 : 640, height: 800 } });
    try {
        const page = await context.newPage();
        await page.setContent(`<style>${sheet}</style>`);
        await page.addScriptTag({ content: bundle });
        await page.evaluate(
            (o) =>
                (window as unknown as { fixture: Fixture }).fixture.mount(o.where, {
                    collapse: "open",
                    current: o.current,
                    n: 12,
                    vertical: o.vertical,
                    cap: o.vertical ? 340 : undefined,
                }),
            how,
        );
        await page.waitForTimeout(900);
        await body(page);
    } finally {
        await context.close();
    }
}

/** The run's offset and each page seat's box on the scroll axis. */
function read(page: Page, vertical: boolean) {
    return page.evaluate((v) => {
        const root = (window as unknown as { root: Document | ShadowRoot }).root;
        const run = root.querySelector<HTMLElement>(".dock-run.is-active") ?? root.querySelector<HTMLElement>(".dock-run")!;
        const port = run.getBoundingClientRect();
        const seats = Object.fromEntries(
            [...run.querySelectorAll<HTMLElement>("[data-page]")].map((a) => {
                const b = a.getBoundingClientRect();
                return [a.dataset.page!, v ? [b.top, b.bottom] : [b.left, b.right]];
            }),
        ) as Record<string, [number, number]>;
        return {
            pos: v ? run.scrollTop : run.scrollLeft,
            max: v ? run.scrollHeight - run.clientHeight : run.scrollWidth - run.clientWidth,
            port: v ? [port.top, port.bottom] : [port.left, port.right],
            cross: v ? port.left + port.width / 2 : port.top + port.height / 2,
            seats,
        };
    }, vertical);
}

const cases = [
    // [vertical, from, to, side]: the pressed seat is before both current seats or after both.
    [false, 6, 11, "before"],
    [false, 9, 4, "after"],
    [false, 9, 4, "before"],
    [false, 3, 8, "after"],
    [true, 6, 7, "before"],
    [true, 6, 7, "after"],
    [true, 7, 6, "before"],
    [true, 7, 6, "after"],
] as const;

describe.each(["page", "shadow"] as const)("a press during a glide, on a seat outside the two current seats (%s root)", (where) => {
    for (const motion of ["no-preference", "reduce"] as const)
        it.each(cases)(`${motion}: vertical %s, current %i to %i, a seat %s both`, async (vertical, from, to, side) => {
            const key = `${where}-${motion}-${vertical ? "v" : "h"}-${from}-${to}-${side}`;
            await onPage({ where, motion, current: from, vertical }, async (page) => {
                await page.mouse.move(vertical ? 1430 : 630, vertical ? 790 : 5);
                await page.evaluate((v) => {
                    const w = window as unknown as { root: Document | ShadowRoot; down: unknown };
                    const run = w.root.querySelector<HTMLElement>(".dock-run.is-active") ?? w.root.querySelector<HTMLElement>(".dock-run")!;
                    w.down = null;
                    w.root.addEventListener(
                        "pointerdown",
                        (event) => {
                            const seat = ((event as PointerEvent).composedPath()[0] as Element).closest?.("[data-page]");
                            const b = seat?.getBoundingClientRect();
                            w.down = {
                                seat: seat ? Number(seat.getAttribute("data-page")) : null,
                                pos: v ? run.scrollTop : run.scrollLeft,
                                lo: b ? (v ? b.top : b.left) : null,
                            };
                        },
                        { capture: true, once: true },
                    );
                }, vertical);
                const r0 = await read(page, vertical);
                await page.evaluate((t) => (window as unknown as { setCurrent: (k: number) => void }).setCurrent(t), to);
                const sign = to > from ? 1 : -1;
                const moved = await page
                    .waitForFunction(
                        ([p0, sign, v]) => {
                            const root = (window as unknown as { root: Document | ShadowRoot }).root;
                            const run = root.querySelector<HTMLElement>(".dock-run.is-active") ?? root.querySelector<HTMLElement>(".dock-run")!;
                            return sign * ((v ? run.scrollTop : run.scrollLeft) - p0) > 4;
                        },
                        [r0.pos, sign, vertical] as const,
                        { polling: "raf", timeout: 1000 },
                    )
                    .then(() => true)
                    .catch(() => false);
                if (!moved) {
                    OUT[key] = { na: "the run did not glide 4 px", r0 };
                    return;
                }
                const r1 = await read(page, vertical);
                const lo = Math.min(from, to);
                const hi = Math.max(from, to);
                // Candidates: seats on the asked side whose aimed part shows (the leading part
                // when the run scrolls on, the trailing part when it scrolls back), 16 px or
                // more of each inside the port; nearest the pair first.
                const ids = Object.keys(r1.seats)
                    .map(Number)
                    .filter((k) => (side === "before" ? k < lo : k > hi))
                    .filter((k) => {
                        const [a, b] = r1.seats[k]!;
                        return sign > 0 ? a >= r1.port[0] + 1 && Math.min(b, r1.port[1]) - a >= 16 : b <= r1.port[1] - 1 && b - Math.max(a, r1.port[0]) >= 16;
                    })
                    .sort((a, b) => Math.abs(a - (side === "before" ? lo : hi)) - Math.abs(b - (side === "before" ? lo : hi)));
                if (ids.length === 0) {
                    OUT[key] = { na: "no seat on that side shows its aimed part", r1 };
                    return;
                }
                const aim = ids[0]!;
                const [a, b] = r1.seats[aim]!;
                // The run's travel moves the seats toward the start when it scrolls on (to >
                // from), so aim at the seat's leading part; toward the end otherwise.
                const along = sign > 0 ? a + 3 : b - 3;
                const x = vertical ? r1.cross : along;
                const y = vertical ? along : r1.cross;
                await page.mouse.move(x, y);
                await page.mouse.down();
                await page.waitForTimeout(120);
                const held = await read(page, vertical);
                await page.mouse.up();
                await page.waitForTimeout(1300);
                const after = await read(page, vertical);
                const { down, clicks } = await page.evaluate(() => {
                    const w = window as unknown as { down: { seat: number | null; pos: number; lo: number | null } | null; clicks: number[] };
                    return { down: w.down, clicks: w.clicks };
                });
                const seat = down?.seat ?? null;
                const res = {
                    aim,
                    down,
                    runHeld: down ? Math.abs(held.pos - down.pos) : null,
                    seatShift: seat !== null && down?.lo !== null && down?.lo !== undefined ? held.seats[seat]![0] - down.lo : null,
                    clicks,
                    after: after.pos,
                    max: after.max,
                };
                OUT[key] = res;
                expect(seat, `a seat under the pointer at the down: ${JSON.stringify(res)}`).not.toBeNull();
                const outside = side === "before" ? seat! < lo : seat! > hi;
                expect(outside, `the down lands outside the pair: ${JSON.stringify(res)}`).toBe(true);
                expect(res.runHeld!, `the run holds: ${JSON.stringify(res)}`).toBeLessThanOrEqual(0.5);
                expect(Math.abs(res.seatShift ?? 99), `the seat holds: ${JSON.stringify(res)}`).toBeLessThanOrEqual(0.5);
                expect(clicks, JSON.stringify(res)).toEqual([seat]);
            });
        }, 30_000);
});
