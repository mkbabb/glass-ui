// A press held on a seat the run cuts still chooses that seat, and the run brings it to the
// middle once the button lifts; a press held while the run glides chooses the seat it was
// made on; a key's focus on a seat the run cuts by a few pixels brings it to the middle.
//
// The engine focuses a pressed seat on the button's down. The run used to reach on that
// focus, so it glided while the button was held, the seat left the pointer, and the click
// landed on the run: the press chose nothing. A glide begun before the press (the page
// moving `aria-current`) did the same. A click sent as one down and up in the same task
// never shows it, so the press here is held as a hand holds one: down, a wait, up. A seat
// cut by a few pixels is one no engine's own focus scroll moves, so only the run's reach
// brings it to the middle. A REAL ENGINE, because happy-dom lays nothing out and focuses
// nothing on a press. `GLASS_BROWSER=webkit` runs it in Playwright's WebKit.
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
 *  sets the layers' box (the port is 8 px more) and `pitches` the open seat's length in
 *  pitches. */
async function onRun(
    motion: "reduce" | "no-preference",
    body: (page: Page) => Promise<void>,
    { layers = 159, pitches }: { layers?: number; pitches?: number } = {},
) {
    const context = await browser.newContext({ reducedMotion: motion, viewport: { width: 390, height: 600 } });
    try {
        const page = await context.newPage();
        const seats = Array.from(
            { length: SEATS },
            (_, i) => `<a href="#${i}" data-glass-dock-seat${i === OPEN ? ' aria-current="true"' : ""}></a>`,
        ).join("");
        await page.setContent(
            `<style>${RUN}</style><style>${TOKENS}</style>` +
                `<style>.glass-dock { --dock-control-size: 44px; --dock-ring-reserve: 4px; ${pitches ? `--dock-open-pitches: ${pitches};` : ""} }` +
                `.dock-layers { display: flex; inline-size: ${layers}px; }` +
                `.dock-run { display: flex; flex: 1 1 auto; }` +
                `@layer components { .dock-run > a { flex: 0 0 auto; display: block; block-size: 44px; inline-size: ${SEAT}px; } }</style>` +
                `<button id="before">before</button>` +
                `<div class="glass-dock"><div class="dock-layers"><div class="dock-run is-active">${seats}</div></div></div>` +
                `<div role="status"></div>`,
        );
        await page.evaluate(
            ({ seat, open }) => {
                const dock = document.querySelector<HTMLElement>(".glass-dock")!;
                const run = dock.querySelector<HTMLElement>(".dock-run")!;
                const links = [...run.querySelectorAll<HTMLElement>("a")];
                const span = Math.max(...links.map((s) => s.offsetLeft + s.offsetWidth)) - Math.min(...links.map((s) => s.offsetLeft));
                dock.style.setProperty("--_dock-run-seat", `${seat}px`);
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
            { seat: SEAT, open: OPEN },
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
    it(`a press held ${HOLD_MS} ms on a seat the run cuts chooses it, and the run brings it to the middle after`, async () => {
        await onRun(motion, async (page) => {
            const r0 = await read(page);
            expect(Math.abs(r0.centres[OPEN]!), "the open seat rests in the middle").toBeLessThanOrEqual(1);
            // The first seat past the open one that the port cuts at its far end, pressed
            // in the middle of the part of it that shows.
            const cut = r0.boxes.findIndex(([l, r], k) => k > OPEN && r > r0.port.right + 0.5 && l < r0.port.right - 4);
            expect(cut, `boxes ${JSON.stringify(r0.boxes)}, port ${JSON.stringify(r0.port)}`).toBeGreaterThan(OPEN);
            const x = (r0.boxes[cut]![0] + r0.port.right) / 2;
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
        });
    });

    it(`a press held ${HOLD_MS} ms while the run glides chooses the seat it was made on`, async () => {
        await onRun(motion, async (page) => {
            // The page moves `aria-current` three seats on, and the run glides there; 60 ms
            // in, the seat past the old one is pressed where it shows, and held. The seat
            // pressed is the one under the pointer as the button goes down.
            await setCurrent(page, OPEN + 3);
            await page.waitForTimeout(60);
            const r0 = await read(page);
            const [l, r] = r0.boxes[OPEN + 1]!;
            const x = (Math.max(l, r0.port.left) + Math.min(r, r0.port.right)) / 2;
            await page.mouse.move(x, r0.port.mid);
            await page.mouse.down();
            const down = await read(page);
            const k = down.boxes.findIndex(([left, right]) => left <= x && x <= right);
            await page.waitForTimeout(HOLD_MS);
            const held = await read(page);
            await page.mouse.up();
            await page.waitForTimeout(1300);
            const after = await read(page);
            const clicks = await page.evaluate(() => (window as unknown as { clicks: number[] }).clicks);
            expect(k, "a seat under the pointer at the down").toBeGreaterThanOrEqual(0);
            expect(Math.abs(held.pos - down.pos), "the run holds still while the button is down").toBeLessThanOrEqual(0.5);
            expect(clicks, "the click lands on the pressed seat").toEqual([k]);
            expect(after.current).toBe(k);
            expect(Math.abs(after.centres[k]!), `seat ${k} at ${after.centres[k]}`).toBeLessThanOrEqual(1);
        });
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
