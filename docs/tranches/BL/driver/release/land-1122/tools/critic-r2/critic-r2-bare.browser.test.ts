// The round-2 critic's read of run-press.browser.test.ts's glide case: the same page and the
// same steps, repeated, each repeat's margins written out (how far the run travels between
// the read that aims and the engine's pointerdown, and where in the pressed seat the pointer
// lands), so a pass says how near it came to a miss. Two more cases on the same page: the
// press made later in the glide (12 px along), and a glide back (seat 6 to seat 3) with a seat
// after both current seats pressed, which the exchange of their lengths also leaves still.

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

type Fixture = typeof import("./run-press.fixture");

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const RUN = readFileSync("src/components/dock/styles/run.css", "utf8");
const TOKENS =
    ":root { --spring-dock-exit-duration: 0.126s; --exit-curve: cubic-bezier(0.3, 0.2, 0.7, 0.8); }";
const SEAT = 24;
const OPEN = 3;
const HOLD_MS = 120;
const REPEATS = Number(process.env.CRITIC_REPEATS ?? 8);
const OUT: Record<string, unknown> = {};

let browser: Browser;
let bundle = "";

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        resolve: { alias: { "@glass": at("../../../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: { write: false, minify: false, lib: { entry: at("./run-press.fixture.ts"), formats: ["iife"], name: "fixture" } },
    });
    for (const output of [out].flat())
        if ("output" in output) for (const file of output.output) if (file.type === "chunk") bundle += file.code;
    browser = await engine.launch();
}, 120_000);

afterAll(async () => {
    await browser?.close();
    const dir = process.env.CRITIC_OUT;
    if (dir) writeFileSync(`${dir}/bare-${process.env.GLASS_BROWSER ?? "chromium"}-${process.env.CRITIC_TAG ?? "x"}.json`, JSON.stringify(OUT, null, 1));
});

async function onRun(motion: "reduce" | "no-preference", body: (page: Page) => Promise<void>) {
    const context = await browser.newContext({ reducedMotion: motion, viewport: { width: 390, height: 600 } });
    try {
        const page = await context.newPage();
        const links = Array.from(
            { length: 12 },
            (_, i) => `<a href="#${i}" data-glass-dock-seat${i === OPEN ? ' aria-current="true"' : ""}></a>`,
        ).join("");
        await page.setContent(
            `<style>${RUN}</style><style>${TOKENS}</style>` +
                `<style>.glass-dock { --dock-control-size: 44px; --dock-ring-reserve: 4px; }` +
                `.dock-layers { display: flex; inline-size: 312px; }` +
                `.dock-run { display: flex; flex: 1 1 auto; }` +
                `@layer components { .dock-run > a { flex: 0 0 auto; display: block; block-size: 44px; inline-size: ${SEAT}px; } }</style>` +
                `<button id="before">before</button>` +
                `<div class="glass-dock"><div class="dock-layers"><div class="dock-run is-active">${links}</div></div></div>` +
                `<div role="status"></div>`,
        );
        await page.evaluate((open) => {
            const dock = document.querySelector<HTMLElement>(".glass-dock")!;
            const run = dock.querySelector<HTMLElement>(".dock-run")!;
            const links = [...run.querySelectorAll<HTMLElement>("a")];
            const span = Math.max(...links.map((s) => s.offsetLeft + s.offsetWidth)) - Math.min(...links.map((s) => s.offsetLeft));
            dock.style.setProperty("--_dock-run-port", `${run.clientWidth}px`);
            dock.style.setProperty("--_dock-run-beside", `${Math.min(run.clientWidth, span - links[open]!.offsetWidth)}px`);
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
        }, OPEN);
        await page.addScriptTag({ content: bundle });
        await page.evaluate(() => (window as unknown as { fixture: Fixture }).fixture.mount());
        await page.waitForTimeout(300);
        await body(page);
    } finally {
        await context.close();
    }
}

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

function setCurrent(page: Page, to: number) {
    return page.evaluate((k) => {
        const links = [...document.querySelectorAll<HTMLElement>(".dock-run a")];
        for (const s of links) s.toggleAttribute("aria-current", s === links[k]);
        links[k]!.setAttribute("aria-current", "true");
    }, to);
}

function armDown(page: Page) {
    return page.evaluate(() => {
        const run = document.querySelector<HTMLElement>(".dock-run")!;
        const links = [...run.querySelectorAll("a")];
        const w = window as unknown as { downOn: number | null; downPos: number | null; downBox: number[] | null };
        w.downOn = w.downPos = w.downBox = null;
        run.addEventListener(
            "pointerdown",
            (event) => {
                const link = (event.target as Element).closest("a");
                w.downOn = link ? links.indexOf(link) : -1;
                w.downPos = run.scrollLeft;
                const b = link?.getBoundingClientRect();
                w.downBox = b ? [b.left, b.right] : null;
            },
            { capture: true, once: true },
        );
    });
}

/** One press during a glide from `from` to `to`, aimed at `aim` once the run is `along` px on. */
async function pressDuring(page: Page, o: { from: number; to: number; aim: number; along: number; side: "lead" | "trail" }) {
    if (o.from !== OPEN) {
        await setCurrent(page, o.from);
        await page.waitForTimeout(1300);
    }
    const from = await read(page);
    await armDown(page);
    await setCurrent(page, o.to);
    const sign = o.to > o.from ? 1 : -1;
    await page.waitForFunction(
        ([p0, along, sign]) => sign * (document.querySelector<HTMLElement>(".dock-run")!.scrollLeft - p0) > along,
        [from.pos, o.along, sign] as const,
        { polling: "raf", timeout: 1000 },
    );
    const r0 = await read(page);
    const [l, r] = r0.boxes[o.aim]!;
    const x = o.side === "lead" ? l + 3 : r - 3;
    await page.mouse.move(x, r0.port.mid);
    await page.mouse.down();
    const down = await read(page);
    await page.waitForTimeout(HOLD_MS);
    const held = await read(page);
    await page.mouse.up();
    await page.waitForTimeout(1300);
    const after = await read(page);
    const w = await page.evaluate(() => {
        const w = window as unknown as { clicks: number[]; downOn: number; downPos: number; downBox: number[] | null };
        return { clicks: w.clicks, downOn: w.downOn, downPos: w.downPos, downBox: w.downBox };
    });
    const heldBox = w.downOn >= 0 ? held.boxes[w.downOn]! : null;
    return {
        from: from.pos,
        atRead: r0.pos,
        atDown: w.downPos,
        travelReadToDown: Math.abs(w.downPos - r0.pos),
        aimSeat: [l, r],
        x,
        downOn: w.downOn,
        inSeat: w.downBox ? x - w.downBox[0]! : null,
        seatShift: heldBox && w.downBox ? heldBox[0] - w.downBox[0]! : null,
        runHeld: Math.abs(held.pos - w.downPos),
        downCentreTo: down.centres[o.to],
        max: down.max,
        clicks: w.clicks,
        afterCurrent: after.current,
        afterCentre: w.downOn >= 0 ? after.centres[w.downOn] : null,
        afterPos: after.pos,
    };
}

describe.each(["no-preference", "reduce"] as const)("motion %s", (motion) => {
    it(`the head's glide case, ${REPEATS} times, with its margins`, async () => {
        const rows: unknown[] = [];
        for (let i = 0; i < REPEATS; i++)
            await onRun(motion, async (page) => {
                rows.push(await pressDuring(page, { from: OPEN, to: OPEN + 3, aim: OPEN - 2, along: 4, side: "lead" }));
            });
        OUT[`head-case-${motion}`] = rows;
        const bad = rows.filter((x) => {
            const r = x as { downOn: number; clicks: number[]; runHeld: number };
            return !(r.downOn >= 0 && r.downOn < OPEN && r.runHeld <= 0.5 && r.clicks.length === 1 && r.clicks[0] === r.downOn);
        });
        expect(bad, JSON.stringify(rows)).toEqual([]);
    }, 120_000);

    it("a press later in the glide (12 px along) on a seat before both", async () => {
        const rows: unknown[] = [];
        for (const aim of [1, 2])
            await onRun(motion, async (page) => {
                rows.push({ aim, ...(await pressDuring(page, { from: OPEN, to: OPEN + 3, aim, along: 12, side: "lead" })) });
            });
        OUT[`later-${motion}`] = rows;
        const bad = rows.filter((x) => {
            const r = x as { downOn: number; clicks: number[]; runHeld: number; seatShift: number | null };
            return !(r.downOn >= 0 && r.downOn < OPEN && r.runHeld <= 0.5 && Math.abs(r.seatShift ?? 99) <= 0.5 && r.clicks[0] === r.downOn);
        });
        expect(bad, JSON.stringify(rows)).toEqual([]);
    }, 60_000);

    it("a glide back from seat 6 to seat 3, a seat after both pressed", async () => {
        const rows: unknown[] = [];
        for (const aim of [7, 8])
            await onRun(motion, async (page) => {
                rows.push({ aim, ...(await pressDuring(page, { from: OPEN + 3, to: OPEN, aim, along: 4, side: "trail" })) });
            });
        OUT[`back-after-${motion}`] = rows;
        const bad = rows.filter((x) => {
            const r = x as { downOn: number; clicks: number[]; runHeld: number; seatShift: number | null };
            return !(r.downOn > OPEN + 3 && r.runHeld <= 0.5 && Math.abs(r.seatShift ?? 99) <= 0.5 && r.clicks[0] === r.downOn);
        });
        expect(bad, JSON.stringify(rows)).toEqual([]);
    }, 60_000);
});
