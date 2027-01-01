// A press held on a seat the run cuts still chooses that seat, and the run brings it to the
// middle once the button lifts; a press held while the run glides holds it, so the glide no
// longer carries the pressed seat away; a key's focus on a seat the run cuts by a few pixels
// brings it to the middle.
//
// The engine focuses a pressed seat on the button's down. The run used to reach on that
// focus, so it glided while the button was held, the seat left the pointer, and the click
// landed on the run: the press chose nothing. A glide begun before the press (the page
// moving `aria-current`) did the same. As `aria-current` moves, the two current seats also
// exchange lengths, and the seats between them slide whether the run holds or not, so the
// glide case presses a seat before both, which only the glide can move. A click sent as one
// down and up in the same task never shows it, so the press here is held as a hand holds
// one: down, a wait, up. A seat cut by a few pixels is one no engine's own focus scroll
// moves, so only the run's reach brings it to the middle. A REAL ENGINE, because happy-dom
// lays nothing out and focuses nothing on a press. `GLASS_BROWSER=webkit` runs it in
// Playwright's WebKit.
//
// The page is run.css's source bytes on a bare open run (`is-active`) of link seats, the
// tab stops the run writes, with the readings the dock's measure writes, and the run's
// composable mounted on it (run-press.fixture.ts), built by Vite in memory.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

type Fixture = typeof import("./run-press.fixture");

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const RUN = readFileSync("src/components/dock/styles/run.css", "utf8");
/** The dock row's reduced clock, as glass's sheet states its tokens. */
const TOKENS =
    ":root { --spring-dock-exit-duration: 0.126s; --exit-curve: cubic-bezier(0.3, 0.2, 0.7, 0.8); }";
const SEAT = 24;
const SEATS = 7;
/** The open seat (`aria-current`) the run rests in its middle when it opens. */
const OPEN = 3;
/** A hand's press: the button held this long between down and up. */
const HOLD_MS = 120;

let browser: Browser;
let bundle = "";

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        resolve: { alias: { "@glass": at("../../../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify: false,
            lib: { entry: at("./run-press.fixture.ts"), formats: ["iife"], name: "fixture" },
        },
    });
    for (const output of [out].flat())
        if ("output" in output) for (const file of output.output) if (file.type === "chunk") bundle += file.code;
    browser = await engine.launch();
}, 120_000);

afterAll(async () => {
    await browser?.close();
});

/** A fresh page holding the run in a 167 px port (a 390 px phone's), its open seat in the
 *  middle, under `motion`; `body` runs on it and the page's context closes after. `layers`
 *  sets the layers' box (the port is 8 px more), `pitches` the open seat's length in
 *  pitches and `seats` how many seats the run holds. */
async function onRun(
    motion: "reduce" | "no-preference",
    body: (page: Page) => Promise<void>,
    { layers = 159, pitches, seats = SEATS }: { layers?: number; pitches?: number; seats?: number } = {},
) {
    const context = await browser.newContext({ reducedMotion: motion, viewport: { width: 390, height: 600 } });
    try {
        const page = await context.newPage();
        const links = Array.from(
            { length: seats },
            (_, i) => `<a href="#${i}" data-glass-dock-seat${i === OPEN ? ' aria-current="true"' : ""}></a>`,
        ).join("");
        await page.setContent(
            `<style>${RUN}</style><style>${TOKENS}</style>` +
                `<style>.glass-dock { --dock-control-size: 44px; --dock-ring-reserve: 4px; ${pitches ? `--dock-open-pitches: ${pitches};` : ""} }` +
                `.dock-layers { display: flex; inline-size: ${layers}px; }` +
                `.dock-run { display: flex; flex: 1 1 auto; }` +
                `@layer components { .dock-run > a { flex: 0 0 auto; display: block; block-size: 44px; inline-size: ${SEAT}px; } }</style>` +
                `<button id="before">before</button>` +
                `<div class="glass-dock"><div class="dock-layers"><div class="dock-run is-active">${links}</div></div></div>` +
                `<div role="status"></div>`,
        );
        await page.evaluate(
            (open) => {
                const dock = document.querySelector<HTMLElement>(".glass-dock")!;
                const run = dock.querySelector<HTMLElement>(".dock-run")!;
                const links = [...run.querySelectorAll<HTMLElement>("a")];
                const span = Math.max(...links.map((s) => s.offsetLeft + s.offsetWidth)) - Math.min(...links.map((s) => s.offsetLeft));
                dock.style.setProperty("--_dock-run-port", `${run.clientWidth}px`);
                dock.style.setProperty("--_dock-run-beside", `${Math.min(run.clientWidth, span - links[open]!.offsetWidth)}px`);
                // The page's router: a click on a seat makes it the current one.
                const w = window as unknown as { clicks: number[] };
                w.clicks = [];
                run.addEventListener("click", (event) => {
                    const link = (event.target as Element).closest("a");
                    if (!link) return;
                    event.preventDefault();
                    w.clicks.push(links.indexOf(link));
                    for (const s of links) s.toggleAttribute("aria-current", s === link);
                    link.setAttribute("aria-current", "true");
                });
            },
            OPEN,
        );
        await page.addScriptTag({ content: bundle });
        await page.evaluate(() => (window as unknown as { fixture: Fixture }).fixture.mount());
        await page.waitForTimeout(300);
        await body(page);
    } finally {
        await context.close();
    }
}

/** The run's offset, and each seat's centre from the port's and its box in the viewport. */
function read(page: Page) {
    return page.evaluate(() => {
        const run = document.querySelector<HTMLElement>(".dock-run")!;
        const port = run.getBoundingClientRect();
        const seats = [...run.querySelectorAll<HTMLElement>("a")].map((s) => s.getBoundingClientRect());
        return {
            pos: run.scrollLeft,
            max: run.scrollWidth - run.clientWidth,
            port: { left: port.left, right: port.right, mid: port.top + port.height / 2 },
            centres: seats.map((b) => b.left + b.width / 2 - (port.left + port.width / 2)),
            boxes: seats.map((b) => [b.left, b.right] as const),
            current: [...run.querySelectorAll("a")].findIndex((s) => s.hasAttribute("aria-current")),
        };
    });
}

/** The page's own code makes seat `to` the current one, as a carousel does. */
function setCurrent(page: Page, to: number) {
    return page.evaluate((k) => {
        const links = [...document.querySelectorAll<HTMLElement>(".dock-run a")];
        for (const s of links) s.toggleAttribute("aria-current", s === links[k]);
        links[k]!.setAttribute("aria-current", "true");
    }, to);
}

describe.each(["no-preference", "reduce"] as const)("motion %s", (motion) => {
    // The run's own observer takes a node put in it for a new seat and centres the current one again.
    it("a change of place puts nothing in the run, and the new place comes to the middle", async () => {
        await onRun(motion, async (page) => {
            await page.evaluate(() => {
                const w = window as unknown as { put: number };
                w.put = 0;
                new MutationObserver((records) => (w.put += records.length)).observe(
                    document.querySelector(".dock-run")!,
                    { childList: true },
                );
            });
            await setCurrent(page, OPEN + 1);
            await page.waitForTimeout(1300);
            expect(await page.evaluate(() => (window as unknown as { put: number }).put)).toBe(0);
            const r = await read(page);
            expect(Math.abs(r.centres[OPEN + 1]!)).toBeLessThanOrEqual(1);
            // Of seven seats the fifth is too near the end for the range to reach its centre.
        }, { seats: 11 });
    });

    it(`a press held ${HOLD_MS} ms on a seat the run cuts chooses it, and the run brings it to the middle after`, async () => {
        await onRun(motion, async (page) => {
            const r0 = await read(page);
            expect(Math.abs(r0.centres[OPEN]!), "the open seat rests in the middle").toBeLessThanOrEqual(1);
            // A seat the port cuts at either end, pressed in the middle of the part of it
            // that shows. (W-I.8 RU-28: every seat is one seat long, the current one included,
            // so the cut seat can lie before the current one as well as after it.)
            const far = r0.boxes.findIndex(([l, r], k) => k > OPEN && r > r0.port.right + 0.5 && l < r0.port.right - 4);
            const near = r0.boxes.findIndex(([l, r], k) => k < OPEN && l < r0.port.left - 0.5 && r > r0.port.left + 4);
            const cut = far >= 0 ? far : near;
            expect(cut, `boxes ${JSON.stringify(r0.boxes)}, port ${JSON.stringify(r0.port)}`).toBeGreaterThanOrEqual(0);
            const [cl, cr] = r0.boxes[cut]!;
            const x = cut > OPEN ? (cl + r0.port.right) / 2 : (r0.port.left + cr) / 2;
            await page.mouse.move(x, r0.port.mid);
            await page.mouse.down();
            await page.waitForTimeout(HOLD_MS);
            const held = await read(page);
            await page.mouse.up();
            await page.waitForTimeout(1300);
            const r = await read(page);
            const clicks = await page.evaluate(() => (window as unknown as { clicks: number[] }).clicks);
            expect(Math.abs(held.pos - r0.pos), "the run holds still while the button is down").toBeLessThanOrEqual(0.5);
            expect(clicks, "the click lands on the pressed seat").toEqual([cut]);
            expect(r.current).toBe(cut);
            expect(Math.abs(r.centres[cut]!), `seat ${cut} at ${r.centres[cut]}`).toBeLessThanOrEqual(1);
            // A 180 px port: one-seat seats on the 32 px pitch leave the port's edge inside a
            // seat (at 167 px it falls in a gap, and no seat is cut); eleven seats, so the
            // cut seat is not an end seat and the range reaches its centre.
        }, { layers: 172, seats: 11 });
    });

    it(`a press held ${HOLD_MS} ms while the run glides holds it, and chooses the seat it was made on`, async () => {
        await onRun(motion, async (page) => {
            // Twelve seats in a 320 px port, so the seats before the open one show as the
            // glide begins. The page moves `aria-current` three seats on, and the run glides
            // there; once it is 4 px along, the button goes down 3 px inside the leading edge
            // of the seat two before the old current one, and is held. The seat pressed is
            // the one the engine sends the `pointerdown` to: the run travels a few pixels
            // between the read and the down (about half a seat in WebKit), and a pointer
            // aimed at a seat's leading part stays on a seat before both current seats.
            const from = await read(page);
            await page.evaluate(() => {
                const run = document.querySelector<HTMLElement>(".dock-run")!;
                const links = [...run.querySelectorAll("a")];
                const w = window as unknown as { downOn: number | null; downPos: number | null };
                w.downOn = w.downPos = null;
                run.addEventListener(
                    "pointerdown",
                    (event) => {
                        const link = (event.target as Element).closest("a");
                        w.downOn = link ? links.indexOf(link) : -1;
                        w.downPos = run.scrollLeft;
                    },
                    { capture: true, once: true },
                );
            });
            await setCurrent(page, OPEN + 3);
            await page.waitForFunction(
                (p0) => document.querySelector<HTMLElement>(".dock-run")!.scrollLeft > p0 + 4,
                from.pos,
                { polling: "raf", timeout: 1000 },
            );
            const r0 = await read(page);
            const aim = OPEN - 2;
            const [l, r] = r0.boxes[aim]!;
            expect(l >= r0.port.left && r <= r0.port.right, `seat ${aim} shows whole: ${l} to ${r} in ${JSON.stringify(r0.port)}`).toBe(true);
            await page.mouse.move(l + 3, r0.port.mid);
            await page.mouse.down();
            const down = await read(page);
            await page.waitForTimeout(HOLD_MS);
            const held = await read(page);
            await page.mouse.up();
            await page.waitForTimeout(1300);
            const after = await read(page);
            const { clicks, downOn, downPos } = await page.evaluate(() => {
                const w = window as unknown as { clicks: number[]; downOn: number; downPos: number };
                return { clicks: w.clicks, downOn: w.downOn, downPos: w.downPos };
            });
            const k = downOn;
            const at = `the run at ${from.pos}, ${r0.pos} at the read, ${downPos} at the down, of ${down.max}; seat ${OPEN + 3} at ${down.centres[OPEN + 3]}`;
            // At the down the glide has begun and has not reached its rest: the new current
            // seat in the middle, or the run flush at its end.
            expect(downPos - from.pos, `the run is gliding at the down: ${at}`).toBeGreaterThan(0.5);
            expect(Math.abs(down.centres[OPEN + 3]!) > 1 && downPos < down.max - 0.5, `the glide is short of its rest at the down: ${at}`).toBe(true);
            expect(k >= 0 && k < OPEN, `the button goes down on a seat before both current seats: seat ${k}; ${at}`).toBe(true);
            expect(Math.abs(held.pos - downPos), "the run holds still while the button is down").toBeLessThanOrEqual(0.5);
            expect(clicks, "the click lands on the pressed seat").toEqual([k]);
            expect(after.current).toBe(k);
            // The pressed seat rests in the middle where the run can scroll to centre it, and
            // the run rests flush at its start otherwise.
            const rests = Math.abs(after.centres[k]!) <= 1 || (after.pos <= 0.5 && after.centres[k]! < 0);
            expect(rests, `seat ${k} at ${after.centres[k]}, the run at ${after.pos}`).toBe(true);
        }, { layers: 312, seats: 12 });
    });

    it("a key's focus on a seat the run cuts by a few pixels brings it to the middle", async () => {
        await onRun(motion, async (page) => {
            // With the open seat one pitch long, in a 120 px port, the run rests on the
            // seat before the open seat, the tab stop, which that rest cuts by 4 px at the
            // port's far end: an engine's focus scroll of that much lands back on the same
            // rest, so only the run's reach brings the seat to the middle. Tab from the
            // button before the dock focuses it.
            const { cut, tried } = await page.evaluate((open) => {
                const run = document.querySelector<HTMLElement>(".dock-run")!;
                const links = [...run.querySelectorAll<HTMLElement>("a")];
                const tried: unknown[] = [];
                for (let j = 0; j < open; j++) {
                    const port = run.getBoundingClientRect();
                    const seat = links[j]!.getBoundingClientRect();
                    run.scrollLeft += seat.left + seat.width / 2 - (port.left + port.width / 2);
                    const box = links[open]!.getBoundingClientRect();
                    const by = box.right - run.getBoundingClientRect().right;
                    tried.push({ j, pos: run.scrollLeft, port: [port.left, port.right], open: [box.left, box.right], by });
                    if (by > 0.5 && by < 8) return { cut: by, tried };
                }
                return { cut: null, tried };
            }, OPEN);
            expect(cut, `a rest that cuts the open seat by a few pixels: ${JSON.stringify(tried)}`).not.toBeNull();
            await page.waitForTimeout(300);
            const r0 = await read(page);
            expect(r0.boxes[OPEN]![1] - r0.port.right, "the open seat is cut at the far end").toBeGreaterThan(0.5);
            await page.focus("#before");
            await page.keyboard.press("Tab");
            await page.waitForTimeout(1300);
            const r = await read(page);
            const focused = await page.evaluate(() =>
                [...document.querySelectorAll(".dock-run a")].indexOf(document.activeElement!),
            );
            expect(focused).toBe(OPEN);
            expect(Math.abs(r.centres[OPEN]!), `seat ${OPEN} at ${r.centres[OPEN]}`).toBeLessThanOrEqual(1);
        }, { layers: 112, pitches: 1 });
    });
});
