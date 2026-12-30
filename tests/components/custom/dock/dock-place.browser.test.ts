// Where a dock stands while it changes (dock-place.fixture.ts).
//
// The page can move a dock between two of its changes: a block comes above it, or the dock is
// sticky and the page scrolls. The dock read its place at the last change and saw the next one after
// it had happened, so its glass and every icon went back to the old place in one frame, 40 px for a
// 40 px block, and eased from there. The move can also come in one flush with the change: the face
// that leaves was then left 40 px off the glass for its whole fade.
//
// Under Reduce Motion nothing travels: of two faces that change places, the one that leaves fades
// where it stood and the one that comes fades in where it will stand. Both went 10 px aside. What
// their seat holds beside them fades, lands and fades in; it jumped 46 px in one frame. With motion
// it keeps its distance from the glass's end, as every other seat does.
//
// A dock carried by its end, right to left or pinned at its right, moved every seat it kept by the
// length of the one that came or went, in one frame. And a seat that came after the window was
// resized threw the dock back to where it had stood before.
//
// The dock tells a move of the page by a second read of its own place at its old size. A place the
// host gives the open dock is not a move of the page: read so, it took the glass there in one frame,
// up to 687 px. And the read ended what was easing on the dock's root, a host's fade or the glass's
// own level, which landed in that frame.
//
// The folded face that an open leaves holds its place on both axes, and so does the word beside its
// glyph: the glyph's 16 px floor went with the posture, so a 14 px glyph shrank as the dock opened
// and the word stepped a pixel aside. And a face shorter than the row it opened to rose by half the
// difference.
//
// A REAL ENGINE, because happy-dom lays nothing out. `GLASS_BROWSER=webkit` runs it in Playwright's
// WebKit.

import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Form, Page as Fixed } from "./dock-place.fixture";

type Fixture = typeof import("./dock-place.fixture");
type Ink = [x: number, y: number, opacity: number];
interface Frame {
    t: number;
    glass: number;
    left: number;
    right: number;
    root: number;
    fade: number;
    level: number;
    ink: Record<string, Ink>;
}

const engine = process.env.GLASS_BROWSER === "webkit" ? webkit : chromium;
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));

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
        build: {
            write: false,
            minify: false,
            cssCodeSplit: false,
            lib: { entry: at("./dock-place.fixture.ts"), formats: ["iife"], name: "fixture" },
        },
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
});

async function onPage(form: Form, motion: "no-preference" | "reduce", width: number, body: (page: Page) => Promise<void>, dir = "ltr") {
    const context = await browser.newContext({ reducedMotion: motion, viewport: { width, height: 800 } });
    try {
        const page = await context.newPage();
        await page.setContent(`<html dir="${dir}"><style>${sheet}</style></html>`);
        await page.addScriptTag({ content: bundle });
        await page.evaluate((f) => (window as unknown as { fixture: Fixture }).fixture.mount(f), form);
        await page.waitForTimeout(500);
        await body(page);
    } finally {
        await context.close();
    }
}

/** The dock's painted frames for 700 ms, from the frame before `act` on. `push` moves the page in the
 *  same flush as the last change of the film. */
const film = (page: Page, act: "seat" | "swap" | "open" | "fold", turn = 0, push = false, scroll = 900) =>
    page.evaluate(
        ({ name, turn, push, scroll }) =>
            new Promise<Frame[]>((done) => {
                const dock = document.querySelector<HTMLElement>(".glass-dock")!;
                const plate = dock.querySelector(":scope > .dock-plate")!;
                const css = getComputedStyle(dock);
                const frames: Frame[] = [];
                const read = () => {
                    const ink: Record<string, Ink> = {};
                    for (const el of dock.querySelectorAll<HTMLElement>(".ink")) {
                        const box = el.getBoundingClientRect();
                        let opacity = 1;
                        for (let n: Element | null = el; n; n = n.parentElement) opacity *= Number(getComputedStyle(n).opacity);
                        if (box.width) ink[el.dataset.ink!] = [box.left, box.top, opacity];
                    }
                    const { top: glass, left, right } = plate.getBoundingClientRect();
                    frames.push({ t: performance.now(), glass, left, right, root: dock.getBoundingClientRect().top, fade: Number(css.opacity), level: Number(css.getPropertyValue("--glass-level")), ink });
                };
                const go = (what: typeof name) => {
                    if (what === "open") dock.querySelector<HTMLElement>(".dock-layer--summary")!.click();
                    else if (what === "fold") dock.querySelector(".dock-layer--full")!.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
                    else void (window as Fixed)[what]!();
                };
                const channel = new MessageChannel();
                const start = performance.now();
                channel.port1.onmessage = () => {
                    read();
                    if (frames.length === 1) {
                        if (push && !turn) (window as Fixed).push!();
                        go(name);
                        // The page scrolls under the travel, and the change turns back.
                        if (turn) setTimeout(() => (push ? (window as Fixed).push!() : window.scrollBy(0, scroll), go(name === "open" ? "fold" : name)), turn);
                    }
                    if (performance.now() - start > 700) done(frames);
                    else requestAnimationFrame(() => channel.port2.postMessage(0));
                };
                requestAnimationFrame(() => channel.port2.postMessage(0));
            }),
        { name: act, turn, push, scroll },
    );

const block = (page: Page) => page.evaluate(() => document.querySelector("#row")!.before(Object.assign(document.createElement("div"), { style: "block-size:40px" })));
const moves = { "a block above it": block, "a scroll under it": (page: Page) => page.evaluate(() => window.scrollBy(0, 900)) };

/** The furthest an ink stands from `from` on either axis in the frames that show it. */
const strays = (frames: Frame[], name: string, from: Ink) =>
    Math.max(...frames.map((f) => f.ink[name]).filter((i): i is Ink => !!i && i[2] >= 0.05).flatMap((i) => [Math.abs(i[0] - from[0]), Math.abs(i[1] - from[1])]));

/** No ink on show steps aside in one frame, nor flashes: with motion a slow frame of a glide is under 25 px. */
function steady(frames: Frame[], motion: "no-preference" | "reduce"): void {
    for (const [i, f] of frames.entries())
        for (const [name, ink] of Object.entries(f.ink)) {
            const was = frames[i - 1]?.ink[name];
            if (!was) continue;
            if (Math.min(ink[2], was[2]) >= 0.3) expect(Math.abs(ink[0] - was[0]), name).toBeLessThanOrEqual(motion === "reduce" ? 0.5 : 25);
            // One slow frame of a 100 ms fade is under 0.35; a flash back to full is more.
            if (f.t - frames[i - 1]!.t < 20) expect(Math.abs(ink[2] - was[2]), name).toBeLessThanOrEqual(0.35);
        }
}

/** The largest change of `of` from one painted frame to the next. */
const step = (frames: Frame[], of: (f: Frame) => number) => Math.max(...frames.slice(1).map((f, i) => Math.abs(of(f) - of(frames[i]!))));

describe.each(["no-preference", "reduce"] as const)("motion %s", (motion) => {
    describe.each([1440, 390])("at %i px", (width) => {
        for (const [how, move] of Object.entries(moves))
            it.each([
                ["folded", "seat"],
                ["faces", "swap"],
            ] as const)(`a dock moved by ${how} changes where it stands: %s`, async (form, act) => {
                await onPage(form, motion, width, async (page) => {
                    // The change and the change back, each after a move of the page.
                    for (let k = 0; k < 2; k++) {
                        await move(page);
                        await page.waitForTimeout(200);
                        const frames = await film(page, act);
                        expect(frames.length).toBeGreaterThan(10);
                        expect(Math.max(...frames.map((f) => Math.abs(f.glass - f.root)))).toBeLessThanOrEqual(0.5);
                        for (const [name, ink] of Object.entries(frames[0]!.ink)) if (ink[2] > 0.5) expect(Math.max(...frames.flatMap((f) => (f.ink[name]?.[2] ?? 0) >= 0.05 ? [Math.abs(f.ink[name]![1] - ink[1])] : [])), name).toBeLessThanOrEqual(0.5);
                    }
                });
            });

        it.each([
            ["folded", "seat"],
            ["faces", "swap"],
        ] as const)("a scroll under a travel, and the change turned back: %s", async (form, act) => {
            await onPage(form, motion, width, async (page) => {
                const frames = await film(page, act, 80);
                expect(Math.max(...frames.map((f) => Math.abs(f.glass - f.root)))).toBeLessThanOrEqual(0.5);
            });
        });

        it.each([
            ["folded", "seat"],
            ["folded", "open"],
            ["faces", "swap"],
            ["kept", "swap"],
        ] as const)("the page moves the dock in one flush with the change: %s, %s", async (form, act) => {
            await onPage(form, motion, width, async (page) => {
                for (const by of act === "open" ? [40] : [40, -40]) {
                    const frames = await film(page, act, 0, true);
                    if (act !== "open") expect(Math.max(...frames.slice(1).map((f) => Math.abs(f.glass - f.root)))).toBeLessThanOrEqual(0.5);
                    // An open also grows the row, which moves the seat beside the face; the face holds.
                    for (const [name, ink] of Object.entries(frames[0]!.ink))
                        if (ink[2] > 0.5 && !(act === "open" && name === "Enlarge")) expect(Math.max(...frames.slice(1).flatMap((f) => ((f.ink[name]?.[2] ?? 0) >= 0.05 ? [Math.abs(f.ink[name]![1] - ink[1] - by)] : []))), name).toBeLessThanOrEqual(0.5);
                }
            });
        });

        it("the page moves the dock in one flush with the change turned back", async () => {
            await onPage("faces", motion, width, async (page) => {
                const frames = await film(page, "swap", 80, true);
                const [, y] = frames[0]!.ink.Grid!;
                for (const f of frames) for (const [name, ink] of Object.entries(f.ink)) if (ink[2] >= 0.05) expect(Math.abs(ink[1] - f.glass - (y - frames[0]!.glass)), name).toBeLessThanOrEqual(0.5);
            });
        });

        it.each([
            [50, "faces"],
            [50, "kept"],
            [150, "kept"],
        ] as const)("a change turned back after %i ms goes on from what it shows: %s", async (turn, form) => {
            await onPage(form, motion, width, async (page) => {
                // The page stays: the second change alone, in a flush of its own.
                steady(await film(page, "swap", turn, false, 0), motion);
            });
        });

        it.each([
            ["right to left", "rtl", ".glass-dock{margin-inline:auto}"],
            ["pinned at its right", "ltr", ".glass-dock{position:absolute;right:20px}"],
        ])("a dock %s changes its seats and its faces with no jump, the window resized before", async (_, dir, content) => {
            await onPage(
                "kept",
                motion,
                width,
                async (page) => {
                    await page.addStyleTag({ content });
                    await page.setViewportSize({ width: width - 40, height: 800 });
                    await page.waitForTimeout(200);
                    for (const act of ["seat", "swap", "seat", "swap"] as const) steady(await film(page, act), motion);
                },
                dir,
            );
        });

        it.each(["ltr", "rtl"])("what stands beside two faces in their seat does not jump: %s", async (dir) => {
            await onPage("kept", motion, width, async (page) => {
                for (let k = 0; k < 2; k++) {
                    const frames = await film(page, "swap");
                    const first = frames[0]!;
                    const end = frames.at(-1)!;
                    expect(Math.abs(end.ink.Toggle![0] - first.ink.Toggle![0])).toBeGreaterThan(20);
                    for (const name of ["Back", "Toggle"]) {
                        expect(end.ink[name]![2], name).toBe(1);
                        if (motion === "reduce") {
                            // It shows only where it stood and where it will stand, and no frame shows it well in both.
                            for (const [i, f] of frames.entries()) {
                                const ink = f.ink[name]!;
                                const was = frames[i - 1]?.ink[name];
                                if (was && Math.abs(ink[0] - was[0]) > 0.5) expect(Math.max(ink[2], was[2]), name).toBeLessThanOrEqual(0.4);
                                if (ink[2] >= 0.05) expect(Math.min(...[first, end].map((e) => Math.abs(e.ink[name]![0] - ink[0]))), name).toBeLessThanOrEqual(0.5);
                            }
                        } else {
                            const off = (f: Frame) => ((name === "Back") === (dir === "ltr") ? f.ink[name]![0] - f.left : f.right - f.ink[name]![0]);
                            expect(Math.max(...frames.map((f) => Math.abs(off(f) - off(first)))), name).toBeLessThanOrEqual(0.5);
                        }
                    }
                }
            }, dir);
        });

        it.each([
            ["centred by a translate", ".glass-dock{position:fixed;bottom:8px;right:20px}.glass-dock.expanded{right:auto;left:50%;translate:-50% 0}"],
            ["centred by a margin", ".glass-dock{position:fixed;bottom:8px;right:20px}.glass-dock.expanded{right:auto;left:50%;margin-left:-69px}"],
            ["lifted", ".glass-dock{position:fixed;bottom:8px;left:20px}.glass-dock.expanded{bottom:32px}"],
            ["aligned by its row", "#row{height:300px;align-items:end!important}#row:has(.expanded){align-items:start!important}"],
        ])("a dock its host places elsewhere when it opens goes there and back with no jump: %s", async (_, content) => {
            await onPage("folded", motion, width, async (page) => {
                await page.addStyleTag({ content });
                await page.waitForTimeout(200);
                for (const act of ["open", "fold"] as const) {
                    const frames = await film(page, act);
                    const travels = ([(f) => f.left, (f) => f.glass] as Array<(f: Frame) => number>).map((of) => [Math.abs(of(frames.at(-1)!) - of(frames[0]!)), step(frames, of)] as const).filter(([travel]) => travel > 15);
                    expect(travels.length, act).toBeGreaterThan(0);
                    for (const [travel, most] of travels) expect(most / travel, act).toBeLessThanOrEqual(0.5);
                }
            });
        });

        it("what eases on the dock's root eases on through a change the page moves it in", async () => {
            await onPage("kept", motion, width, async (page) => {
                await page.addStyleTag({ content: ".glass-dock{transition:opacity 2s linear,--glass-level 2s linear}.glass-dock.dim{opacity:0;--glass-level-dock:0}" });
                await page.evaluate(() => document.querySelector(".glass-dock")!.classList.add("dim"));
                await page.waitForTimeout(100);
                const frames = await film(page, "seat", 0, true);
                for (const of of [(f: Frame) => f.fade, (f: Frame) => f.level]) {
                    expect(of(frames[0]!)).toBeGreaterThan(0.6);
                    expect(step(frames, of)).toBeLessThanOrEqual(0.2);
                }
            });
        });

        it("what the posture eases on the dock's root turns back from the value it shows", async () => {
            await onPage("folded", motion, width, async (page) => {
                await page.addStyleTag({ content: ".glass-dock{position:fixed;bottom:8px;right:20px;transition:opacity 600ms linear}.glass-dock.expanded{right:auto;left:50%;opacity:0}" });
                const frames = await film(page, "open", 250, false, 0);
                expect(Math.min(...frames.map((f) => f.fade))).toBeLessThan(0.8);
                expect(frames.at(-1)!.fade).toBeGreaterThan(0.9);
                expect(step(frames, (f) => f.fade)).toBeLessThanOrEqual(0.2);
            });
        });

        it("the folded face an open leaves holds its place", async () => {
            await onPage("folded", motion, width, async (page) => {
                const frames = await film(page, "open");
                for (const name of ["face", "word"]) expect(strays(frames, name, frames[0]!.ink[name]!), name).toBeLessThanOrEqual(0.25);
            });
        });

        if (motion === "reduce")
            it.each(["faces", "kept"] as const)("two faces change places with no travel: %s", async (form) => {
                await onPage(form, motion, width, async (page) => {
                    for (const [leaves, comes] of [["Grid", "Two"], ["Two", "Grid"]] as const) {
                        const frames = await film(page, "swap");
                        expect(strays(frames, leaves, frames[0]!.ink[leaves]!), `${leaves} leaves`).toBeLessThanOrEqual(0.5);
                        expect(strays(frames, comes, frames.at(-1)!.ink[comes]!), `${comes} comes`).toBeLessThanOrEqual(0.5);
                    }
                });
            });
    });
});
