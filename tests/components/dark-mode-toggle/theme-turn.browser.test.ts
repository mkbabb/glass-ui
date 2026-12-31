// The dark-mode toggle's face and the theme's one turn, in a real engine
// (`GLASS_BROWSER=webkit` runs Playwright's WebKit). The page is built by Vite in memory with
// glass's sheet (theme-turn.fixture.ts).
//
// THE FACE. The large toggle's glyph is read by pixels: in light a gold eight-point star with
// its points; in dark a gold crescent, the bite and the points showing the page. Under forced
// colours the night still carves, with a dark-text and a light-text system theme. The glyph's
// colour is the gold of its theme, or `--toggle-tone`, at 3:1 or more against the page and
// against the plate. A tap's legs start together, leave no frame without a piece and land on
// their own clock, the colour by 200 ms; a second tap turns every leg round from where it is.
// A hover runs two, the plate's fade and its growth from four fifths; under Reduce Motion the
// fade alone. In dark, at rest, the toggle shows no fill, and More Contrast and forced colours
// draw no border on it.
//
// THE TURN. One flip is filmed frame by frame: every animation the flip starts is paused as
// it starts and stepped a 60 Hz frame at a time, and each step is a screenshot. The ground, the
// words' ink, a glass card and the glyph are read in each. A strip holds three or more frames
// between the two themes for the ground and the words, no channel moves more than two fifths
// of its travel in one frame, and no frame shows the ground turned while the words or the card
// have not. Strips run for a tap, a system scheme change under "auto", a write to `isDark` and
// an engine with no view transitions, with `disableTransitions` on and off, under Reduce Motion.
// A second tap 100 ms in turns the turn back from where it stands, and the old theme returns
// before the pictures are removed. A strip runs too on a page that names elements of its own
// and writes rules for its own transitions.
//
// THE PAGE STAYS LIVE. A mouse and a finger press in the turn: the control under them takes the
// press, the toggle's turns the turn back, and the plate under a pointer that has not moved
// holds on every frame. A press the engine takes to `<html>` while it takes the old picture
// (Chromium) reaches its control whole: a control that opens on its down opens, focus lands and
// rings as at rest, and a field's caret goes under the pointer, at full speed and slowed. What reads a token on the turn (a watcher on `isDark`,
// `installDarkModeSync`, a FourierField) reads the new theme's, for a tap, a system change and
// another tab's. A turn the engine ends early still lands on the theme last asked for.

import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { PNG } from "pngjs";
import { chromium, webkit, type Browser, type Page } from "playwright";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import type { How, Read } from "./theme-turn.fixture";

type Fixture = typeof import("./theme-turn.fixture");
type Motion = "no-preference" | "reduce";
type Scheme = "light" | "dark";
type RGB = [number, number, number];

const ENGINE = process.env.GLASS_BROWSER === "webkit" ? "webkit" : "chromium";
const engine = ENGINE === "webkit" ? webkit : chromium;
const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const FRAME = 1000 / 60;
// A strip is a screenshot a frame; a 1440 px strip in WebKit runs past the default five seconds.
vi.setConfig({ testTimeout: 30_000 });

let browser: Browser;
let bundle = "";
let sheet = "";
const readings: Record<string, unknown> = {};

beforeAll(async () => {
    const out = await build({
        configFile: false,
        logLevel: "silent",
        plugins: [tailwindcss(), vue()],
        resolve: { alias: { "@glass": at("../../../src") } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            write: false,
            minify: false,
            cssCodeSplit: false,
            lib: {
                entry: at("./theme-turn.fixture.ts"),
                formats: ["iife"],
                name: "fixture",
            },
        },
    });
    for (const output of [out].flat())
        if ("output" in output)
            for (const file of output.output) {
                if (file.type === "chunk") bundle += file.code;
                else if (file.fileName.endsWith(".css")) sheet += String(file.source);
            }
    browser = await engine.launch();
}, 180_000);

afterAll(async () => {
    await browser?.close();
    if (process.env.BM1_OUT) {
        mkdirSync(process.env.BM1_OUT, { recursive: true });
        writeFileSync(
            `${process.env.BM1_OUT}/theme-turn-${ENGINE}.json`,
            JSON.stringify(readings, null, 1),
        );
    }
});

interface Page$ extends How {
    scheme: Scheme;
    motion?: Motion;
    width?: number;
    forced?: boolean;
    contrast?: boolean;
    noViewTransitions?: boolean;
    touch?: boolean;
    /** The engine cannot say whether a view transition runs. */
    noActive?: boolean;
    /** A sheet of the page's own, outside every layer. */
    css?: string;
    /** Glass's sheet is not the document's, as for a dock in a shadow root. */
    noSheet?: boolean;
}

/** A fresh page in its own context; `body` runs on it and the context closes after. */
async function onPage(how: Page$, body: (page: Page) => Promise<void>) {
    const context = await browser.newContext({
        reducedMotion: how.motion ?? "no-preference",
        colorScheme: how.scheme,
        viewport: { width: how.width ?? 1440, height: 800 },
        ...(how.forced ? { forcedColors: "active" as const } : {}),
        ...(how.contrast ? { contrast: "more" as const } : {}),
        hasTouch: how.touch,
    });
    try {
        const page = await context.newPage();
        // Served from an origin, so the stored mode has a store.
        await page.route("**/*", (route) =>
            route.fulfill({
                contentType: "text/html",
                body: `<!doctype html><style>${how.noSheet ? "" : sheet}</style><style>${how.css ?? ""}</style>`,
            }),
        );
        await page.goto("http://glass.test/");
        if (how.noActive)
            await page.evaluate(() => {
                const supports = CSS.supports.bind(CSS) as (...a: string[]) => boolean;
                CSS.supports = (...a: string[]) =>
                    !a.join().includes(":active-view-transition") && supports(...a);
                const matches = Element.prototype.matches;
                Element.prototype.matches = function (this: Element, selector: string) {
                    if (selector.includes(":active-view-transition"))
                        throw new SyntaxError();
                    return matches.call(this, selector);
                } as typeof matches;
            });
        if (how.noViewTransitions)
            await page.evaluate(() => {
                delete (Document.prototype as { startViewTransition?: unknown })
                    .startViewTransition;
            });
        await page.addScriptTag({ content: bundle });
        await page.evaluate(
            (h) => (window as unknown as { fixture: Fixture }).fixture.mount(h),
            {
                dock: how.dock,
                disableTransitions: how.disableTransitions,
                seed: how.seed,
                named: how.named,
                reads: how.reads,
            },
        );
        await page.evaluate(INSTALL);
        await page.waitForTimeout(600);
        await body(page);
    } finally {
        await context.close();
    }
}

/* In-page helpers: catch a flip's animations as they start and pause them, step them, and
   let them go. Each animation is stepped from where it was caught, so their offsets stay. */
const INSTALL = `window.__w = {
    caught: [],
    frame: () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
    finite: () => document.getAnimations().filter((a) => {
        const t = a.effect && a.effect.getComputedTiming();
        return t && Number.isFinite(t.endTime) && a.playState !== "finished";
    }),
    async catchFlip(startDark) {
        for (let i = 0; i < 40; i++) {
            const vt = document.documentElement.matches(":active-view-transition");
            const pseudo = document.getAnimations().some((a) => a.effect && (a.effect.pseudoElement || "").startsWith("::view-transition"));
            const turned = document.documentElement.classList.contains("dark") !== startDark;
            if (pseudo || (!vt && turned)) break;
            await new Promise((r) => requestAnimationFrame(r));
        }
        const list = this.finite();
        list.forEach((a) => a.pause());
        this.caught = list.map((a) => ({ a, c0: a.currentTime || 0, end: a.effect.getComputedTiming().endTime }));
        return { count: list.length, span: Math.max(0, ...this.caught.map((x) => x.end - x.c0)),
            clock: Math.max(0, ...this.caught.filter((x) => (x.a.effect.pseudoElement || "").startsWith("::view-transition")).map((x) => x.end)) };
    },
    async seek(t) {
        for (const x of this.caught) x.a.currentTime = Math.max(0, Math.min(x.c0 + t, x.end));
        await this.frame();
    },
    release() { for (const x of this.caught) x.a.play(); this.caught = []; },
}`;

/** The centres the strips read: the ground, the words' ink, the card, and points of the large
 *  glyph given in its 24-unit box. */
async function places(page: Page) {
    return page.evaluate(() => {
        const c = (id: string) => {
            const r = document.getElementById(id)!.getBoundingClientRect();
            return [r.left + r.width / 2, r.top + r.height / 2];
        };
        const s = document.querySelector("#big svg")!.getBoundingClientRect();
        const g = (x: number, y: number) => [
            s.left + (x / 24) * s.width,
            s.top + (y / 24) * s.height,
        ];
        return {
            ground: c("ground"),
            ink: c("ink"),
            card: c("card"),
            hero: c("hero"),
            dayGold: c("day-gold"),
            nightGold: c("night-gold"),
            centre: g(12, 12),
            point: g(21.5, 12),
            bite: g(14, 10),
            crescent: g(8, 15),
            plate: g(3, 5),
        };
    });
}
type Places = Awaited<ReturnType<typeof places>>;
type Sample = Record<keyof Places, RGB>;

/** A strip named in `BM1_FILM` keeps its frames, cropped to the samples, under `BM1_OUT`. */
let filming = "";
let frameNo = 0;
async function shoot(page: Page, at: Places): Promise<Sample> {
    const raw = await page.screenshot();
    if (filming) {
        const dir = `${process.env.BM1_OUT}/film/${filming}`;
        mkdirSync(dir, { recursive: true });
        writeFileSync(
            `${dir}/${String(frameNo++).padStart(2, "0")}.png`,
            await page.screenshot({ clip: { x: 0, y: 0, width: 560, height: 400 } }),
        );
    }
    const png = PNG.sync.read(raw);
    const read = ([x, y]: number[]): RGB => {
        const sum: RGB = [0, 0, 0];
        let n = 0;
        for (let dy = -1; dy <= 1; dy++)
            for (let dx = -1; dx <= 1; dx++) {
                const i = (Math.round(y! + dy) * png.width + Math.round(x! + dx)) * 4;
                sum[0] += png.data[i]!;
                sum[1] += png.data[i + 1]!;
                sum[2] += png.data[i + 2]!;
                n++;
            }
        return sum.map((v) => v / n) as RGB;
    };
    return Object.fromEntries(
        Object.entries(at).map(([k, v]) => [k, read(v)]),
    ) as Sample;
}

const dist = (a: RGB, b: RGB) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
/** How far `c` has come from `s` toward `e`, along the line between them; a travel under
 *  `still` (squared) counts as arrived. */
function progress(c: RGB, s: RGB, e: RGB, still = 1): number {
    const d = [e[0] - s[0], e[1] - s[1], e[2] - s[2]];
    const len = d[0]! ** 2 + d[1]! ** 2 + d[2]! ** 2;
    return len < still
        ? 1
        : ((c[0] - s[0]) * d[0]! + (c[1] - s[1]) * d[1]! + (c[2] - s[2]) * d[2]!) / len;
}
const lin = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const luminance = (c: RGB) =>
    0.2126 * lin(c[0] / 255) + 0.7152 * lin(c[1] / 255) + 0.0722 * lin(c[2] / 255);
function contrast(a: RGB, b: RGB): number {
    const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
    return (x! + 0.05) / (y! + 0.05);
}

/** A computed colour as OKLab, from the forms engines print. */
function oklab(text: string): [number, number, number] {
    const n = (text.match(/-?[\d.]+(?:e-?\d+)?%?/g) ?? []).map((v) =>
        v.endsWith("%") ? parseFloat(v) / 100 : parseFloat(v),
    );
    if (text.startsWith("oklab")) return [n[0]!, n[1]!, n[2]!];
    if (text.startsWith("oklch")) {
        const h = (n[2]! * Math.PI) / 180;
        return [n[0]!, n[1]! * Math.cos(h), n[1]! * Math.sin(h)];
    }
    const rgb = text.startsWith("color(srgb")
        ? [n[0]!, n[1]!, n[2]!]
        : [n[0]! / 255, n[1]! / 255, n[2]! / 255];
    const [r, g, b] = rgb.map(lin) as [number, number, number];
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [
        0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
        1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
        0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    ];
}
const labProgress = (c: string, s: string, e: string) =>
    progress(oklab(c) as RGB, oklab(s) as RGB, oklab(e) as RGB, 1e-8);

const svgColor = (page: Page, id = "big") =>
    page.evaluate(
        (i) => getComputedStyle(document.querySelector(`#${i} svg`)!).color,
        id,
    );
/** The ground's and the words' colours as the page computes them, beside what the screenshot
 *  shows: a channel the pixels show ahead of its computed colour is the screenshot's. */
const computedInks = (page: Page) =>
    page.evaluate(() => [
        getComputedStyle(document.body).backgroundColor,
        getComputedStyle(document.getElementById("ink")!).backgroundColor,
    ]);
const isDark = (page: Page) =>
    page.evaluate(() => document.documentElement.classList.contains("dark"));
const click = (page: Page, id = "big") =>
    page.evaluate((i) => (document.getElementById(i) as HTMLElement).click(), id);

/** A tap on the large toggle, read every frame for `ms`: each leg's value, and the reach of the
 *  larger piece on the page against the smaller resting piece's (a piece always stands). With
 *  `again`, a second tap that many milliseconds after the theme lands. */
const legs = (page: Page, ms: number, again?: number) =>
    page.evaluate(
        async ([ms, again]) => {
            const svg = document.querySelector("#big svg")!;
            const of = (c: string) => getComputedStyle(svg.querySelector(`.toggle-${c}`)!);
            const size = (s: string) => (s === "none" ? 1 : parseFloat(s));
            const turn = (s: string) => (s === "none" ? 0 : parseFloat(s));
            const read = () => {
                const [star, disc, night, day, moon] = ["star", "disc", "night", "day", "crescent"].map(of) as CSSStyleDeclaration[];
                const L = /[\d.]+/.exec(getComputedStyle(svg).color)!;
                const v: Record<string, number> = {
                    starTurn: turn(star!.rotate),
                    starSize: size(star!.scale),
                    discSize: size(disc!.scale),
                    night: night!.translate === "none" ? 0 : parseFloat(night!.translate),
                    day: +day!.opacity,
                    crescent: +moon!.opacity,
                    colour: +L[0],
                };
                return {
                    t: performance.now(),
                    v,
                    reach: Math.max(v.day! * Math.max(10.18 * v.starSize!, 7.2 * v.discSize!), 7.2 * v.crescent!) / 7.2,
                    pseudo: document
                        .getAnimations()
                        .filter((a) => ((a.effect as KeyframeEffect).pseudoElement ?? "").startsWith("::view-transition-old(root)"))
                        .map((a) => (a.effect as KeyframeEffect).getTiming().duration),
                };
            };
            const frames = [read()];
            const tap = () => (document.getElementById("big") as HTMLElement).click();
            tap();
            const t0 = performance.now();
            const dark = () => document.documentElement.classList.contains("dark");
            const was = dark();
            let landed = 0;
            let second = again === undefined;
            while (performance.now() - t0 < ms!) {
                await new Promise((r) => requestAnimationFrame(r));
                if (!landed && dark() !== was) landed = performance.now();
                if (!second && landed && performance.now() - landed >= again!) {
                    second = true;
                    tap();
                }
                frames.push(read());
            }
            return frames;
        },
        [ms, again] as const,
    );

/** One flip, filmed. `turn` starts it; returns each channel's progress per frame. */
async function film(page: Page, turn: () => Promise<void>, label = "") {
    filming =
        process.env.BM1_FILM && label.includes(process.env.BM1_FILM)
            ? label.replace(/[^\w=-]+/g, "_")
            : "";
    frameNo = 0;
    const at = await places(page);
    const startDark = await isDark(page);
    const before = await shoot(page, at);
    const colourBefore = await svgColor(page);
    const inksBefore = await computedInks(page);
    await turn();
    const caught = await page.evaluate(
        (d) =>
            (
                window as unknown as {
                    __w: {
                        catchFlip: (
                            d: boolean,
                        ) => Promise<{ count: number; span: number; clock: number }>;
                    };
                }
            ).__w.catchFlip(d),
        startDark,
    );
    const frames: { s: Sample; colour: string; inks: string[] }[] = [];
    for (let t = 0; t <= caught.span + FRAME; t += FRAME) {
        await page.evaluate(
            (x) =>
                (
                    window as unknown as { __w: { seek: (t: number) => Promise<void> } }
                ).__w.seek(x),
            t,
        );
        frames.push({
            s: await shoot(page, at),
            colour: await svgColor(page),
            inks: await computedInks(page),
        });
    }
    await page.evaluate(() =>
        (window as unknown as { __w: { release: () => void } }).__w.release(),
    );
    await page.waitForTimeout(700);
    const after = await shoot(page, at);
    const colourAfter = await svgColor(page);
    const inksAfter = await computedInks(page);
    filming = "";
    const channels = ["ground", "ink", "card", "hero", "crescent"] as const;
    const p = Object.fromEntries(
        channels.map((k) => [
            k,
            [0, ...frames.map((f) => progress(f.s[k], before[k], after[k])), 1],
        ]),
    ) as Record<(typeof channels)[number], number[]>;
    const step = (xs: number[]) =>
        Math.max(...xs.slice(1).map((x, i) => Math.abs(x - xs[i]!)));
    const between = (xs: number[]) => xs.filter((x) => x > 0.05 && x < 0.95).length;
    const colour = [
        0,
        ...frames.map((f) => labProgress(f.colour, colourBefore, colourAfter)),
        1,
    ];
    const out = {
        caught,
        frames: frames.length,
        turned: (await isDark(page)) !== startDark,
        travel: Object.fromEntries(
            channels.map((k) => [k, Math.round(dist(before[k], after[k]))]),
        ),
        between: { ground: between(p.ground), ink: between(p.ink) },
        step: Object.fromEntries(channels.map((k) => [k, +step(p[k]).toFixed(3)])),
        colourStep: +step(colour).toFixed(3),
        apart: +Math.max(
            ...p.ground.map((g, i) =>
                Math.max(...[p.ink, p.card, p.hero].map((x) => Math.abs(g - x[i]!))),
            ),
        ).toFixed(3),
        apartWords: +Math.max(
            ...p.ground.map((g, i) => Math.abs(g - p.ink[i]!)),
        ).toFixed(3),
        wordsOnGround: Math.min(
            ...frames.map((f) => contrast(f.s.ink, f.s.ground)),
        ).toFixed(2),
        p: Object.fromEntries(channels.map((k) => [k, p[k].map((x) => +x.toFixed(3))])),
        computed: ([0, 1] as const).map((j) =>
            frames.map(
                (f) => +labProgress(f.inks[j]!, inksBefore[j]!, inksAfter[j]!).toFixed(3),
            ),
        ),
    };
    return out;
}

function expectCrossing(r: Awaited<ReturnType<typeof film>>, glyphColour: boolean) {
    const why = JSON.stringify(r);
    expect(r.turned, why).toBe(true);
    expect(r.travel.ground, `the ground turns: ${why}`).toBeGreaterThan(60);
    expect(
        r.between.ground,
        `three frames between for the ground: ${why}`,
    ).toBeGreaterThanOrEqual(3);
    expect(
        r.between.ink,
        `three frames between for the words: ${why}`,
    ).toBeGreaterThanOrEqual(3);
    for (const [k, v] of Object.entries(r.step))
        expect(v, `${k} moves at most two fifths a frame: ${why}`).toBeLessThanOrEqual(
            0.4,
        );
    if (glyphColour)
        expect(
            r.colourStep,
            `the glyph's colour never steps: ${why}`,
        ).toBeLessThanOrEqual(0.4);
    expect(
        r.apart,
        `the ground, the words, the card and the box turn together: ${why}`,
    ).toBeLessThanOrEqual(0.25);
}

describe.each(["light", "dark"] as const)("from %s", (scheme) => {
    describe.each(["no-preference", "reduce"] as const)("motion %s", (motion) => {
        // Under Reduce Motion the glyph rides the page's crossfade, so its picture is read and
        // not its computed colour, which changes at once beneath the crossfade.
        const glyphColour = motion === "no-preference";

        it.each([
            [1440, false],
            [390, false],
            [1440, true],
            [390, true],
        ] as const)(
            "a tap turns the page in one crossfade, at %i px, disableTransitions %s",
            async (width, disableTransitions) => {
                await onPage(
                    { scheme, motion, width, disableTransitions },
                    async (page) => {
                        const label = `strip tap ${scheme} ${motion} ${width} dt=${disableTransitions}`;
                        const r = await film(page, () => click(page), label);
                        readings[label] = r;
                        expectCrossing(r, glyphColour);
                    },
                );
            },
        );

        it("a system scheme change under auto turns the page in one crossfade", async () => {
            await onPage({ scheme, motion }, async (page) => {
                const r = await film(page, () =>
                    page.emulateMedia({
                        colorScheme: scheme === "light" ? "dark" : "light",
                    }),
                );
                readings[`strip system ${scheme} ${motion}`] = r;
                expectCrossing(r, glyphColour);
            });
        });

        it("a write to isDark turns the page in one crossfade", async () => {
            await onPage({ scheme, motion }, async (page) => {
                const r = await film(page, () =>
                    page.evaluate(() => {
                        const d = (
                            window as unknown as {
                                dark: { isDark: { value: boolean } };
                            }
                        ).dark;
                        d.isDark.value = !d.isDark.value;
                    }),
                );
                readings[`strip write ${scheme} ${motion}`] = r;
                expectCrossing(r, glyphColour);
            });
        });

        it("with no view transitions the colours turn on one clock", async () => {
            await onPage({ scheme, motion, noViewTransitions: true }, async (page) => {
                const label = `strip no-vt ${scheme} ${motion}`;
                const r = await film(page, () => click(page), label);
                readings[label] = r;
                // The ground and the words turn together; the card keeps its own clock and is
                // read, not held, and under Reduce Motion with no crossfade the glyph's shape
                // changes at once.
                const why = JSON.stringify(r);
                expect(r.turned).toBe(true);
                expect(r.between.ground, why).toBeGreaterThanOrEqual(3);
                expect(r.between.ink, why).toBeGreaterThanOrEqual(3);
                for (const k of ["ground", "ink"] as const)
                    expect(r.step[k], why).toBeLessThanOrEqual(0.4);
                expect(
                    r.apartWords,
                    `the ground and the words turn together: ${why}`,
                ).toBeLessThanOrEqual(0.25);
            });
        });
    });

    it.each(["no-preference", "reduce"] as const)(
        "a page that names its own elements and styles its own transitions turns whole, motion %s",
        async (motion) => {
            // A site's unscoped rules: a slow slide on the page, a still group and no root name, a
            // name given only while a transition runs, and one the dark theme gives.
            const css = `:root { view-transition-name: none }
                :root:active-view-transition #card { view-transition-name: card }
                .dark #ink { view-transition-name: ink }
                ::view-transition-old(root) { animation: site-leave 900ms linear both }
                ::view-transition-group(hero), ::view-transition-old(hero), ::view-transition-new(hero) { animation: none }
                @keyframes site-leave { to { opacity: 0; translate: 24px 0 } }`;
            await onPage({ scheme, motion, named: true, css }, async (page) => {
                // Two elements of one name: an engine skips a transition that would capture both.
                await page.evaluate(() => {
                    for (const id of ["words", "other"])
                        document
                            .getElementById(id)!
                            .style.setProperty("view-transition-name", "twice");
                });
                const r = await film(page, async () => {
                    await click(page);
                    await page.evaluate(() => {
                        const w = window as unknown as { __pictures: Set<string> };
                        w.__pictures = new Set();
                        const look = () => {
                            for (const a of document.getAnimations()) {
                                const of =
                                    (a.effect as KeyframeEffect).pseudoElement ?? "";
                                if (of.startsWith("::view-transition"))
                                    w.__pictures.add(of);
                            }
                            if (
                                document.documentElement.hasAttribute(
                                    "data-glass-theme-turn",
                                )
                            )
                                requestAnimationFrame(look);
                        };
                        look();
                    });
                });
                const pictures = await page.evaluate(() => [
                    ...(window as unknown as { __pictures: Set<string> }).__pictures,
                ]);
                expect(pictures, "one picture, the old page's").toEqual([
                    "::view-transition-old(root)",
                ]);
                expect(
                    await page.evaluate(() => [
                        getComputedStyle(document.getElementById("hero")!)
                            .viewTransitionName,
                        document.querySelectorAll("[data-glass-unnamed]").length,
                    ]),
                    "the names come back",
                ).toEqual(["hero", 0]);
                readings[`strip named ${scheme} ${motion}`] = r;
                expectCrossing(r, motion === "no-preference");
                expect(r.caught.clock, "on glass's clock").toBe(
                    motion === "reduce" ? 150 : 200,
                );
            });
        },
    );

    // Playwright's WebKit draws the picture off by the page's scroll; Safari on iOS 26.5 does not.
    it.runIf(ENGINE === "chromium")("on a scrolled page the old picture lies where the page was", async () => {
        const css = "main { margin-block: 600px 1500px }";
        await onPage({ scheme, css }, async (page) => {
            await page.evaluate(() => scrollTo(0, 450));
            await page.waitForTimeout(300);
            const at = await places(page);
            const before = await shoot(page, at);
            await click(page);
            await page.evaluate(`window.__w.catchFlip(${scheme === "dark"})`);
            await page.evaluate("window.__w.seek(0)");
            const held = await shoot(page, at);
            const off = Object.fromEntries((["ground", "ink", "card", "crescent"] as const).map((k) => [k, Math.round(dist(before[k], held[k]))]));
            readings[`scrolled ${scheme}`] = off;
            for (const v of Object.values(off)) expect(v, JSON.stringify(off)).toBeLessThan(8);
            await page.evaluate("window.__w.release()");
        });
    });

    // Only WebKit on iOS turns the live ground, so the engine is made to answer as it does.
    it("on an iPhone the page starts as it stood, and its live ground turns on the page's clock", async () => {
        await onPage({ scheme, dock: true }, async (page) => {
            await page.evaluate(() => {
                const supports = CSS.supports.bind(CSS) as (...a: string[]) => boolean;
                CSS.supports = (...a: string[]) =>
                    a[0] === "-webkit-touch-callout" || supports(...a);
            });
            const at = await places(page);
            const seek = (t: number) => page.evaluate(`window.__w.seek(${t})`);
            const sheets = () => page.locator("[data-glass-theme-ground]").count();
            const before = await shoot(page, at);
            const [was] = await computedInks(page);
            await click(page);
            await page.evaluate(`window.__w.catchFlip(${scheme === "dark"})`);
            await seek(1);
            const first = await shoot(page, at);
            for (const k of Object.keys(at) as (keyof Places)[])
                expect(dist(first[k], before[k]), `${k} at 1 ms`).toBeLessThan(6);
            expect(await sheets()).toBe(1);
            await seek(400);
            const end = await shoot(page, at);
            const [will] = await computedInks(page);
            expect(will).not.toBe(was);
            for (const t of [60, 100, 150]) {
                await seek(t);
                const [now] = await computedInks(page);
                const { ground } = await shoot(page, at);
                const crossed = progress(ground, before.ground, end.ground);
                const cleared = await page.evaluate(
                    () => 1 - Number(getComputedStyle(document.documentElement, "::view-transition-old(root)").opacity),
                );
                const live = progress(oklab(now!) as RGB, oklab(was!) as RGB, oklab(will!) as RGB, 1e-8);
                const why = `at ${t} ms: page ${crossed}, picture ${cleared}, live ${now} ${live}`;
                expect(Math.abs(crossed - cleared), why).toBeLessThan(0.03);
                expect(Math.abs(live - cleared), why).toBeLessThan(0.1);
            }
            // Turned back, the ground goes back with the picture, and nothing is left behind.
            await click(page);
            await page.evaluate("window.__w.release()");
            await page.waitForTimeout(700);
            expect(await sheets()).toBe(0);
            expect((await computedInks(page))[0]).toBe(was);
            expect(await isDark(page)).toBe(scheme === "dark");
        });
    });

    // A page's own picture behind it, drawn as sites draw one, must cross and not be covered.
    const stripes = (day: string, night: string, on: string) =>
        `${on}{${day}} .dark ${on}{${night}}`;
    const PICTURES = {
        "a backdrop at -1": stripes("background:#e07a5f", "background:#6d2f20", "body::before") +
            "body::before{content:'';position:fixed;inset:0;z-index:-1}",
        "a backdrop at -10": stripes("background:#e07a5f", "background:#6d2f20", "body::before") +
            "body::before{content:'';position:fixed;inset:0;z-index:-10}",
        "an image on <body>": stripes(
            "background-image:linear-gradient(#e07a5f,#e07a5f)",
            "background-image:linear-gradient(#6d2f20,#6d2f20)",
            "body",
        ),
    };
    it.each(Object.keys(PICTURES) as (keyof typeof PICTURES)[])("on an iPhone %s crosses with the page", async (kind) => {
        await onPage({ scheme, css: PICTURES[kind] }, async (page) => {
            await page.evaluate(() => {
                const supports = CSS.supports.bind(CSS) as (...a: string[]) => boolean;
                CSS.supports = (...a: string[]) =>
                    a[0] === "-webkit-touch-callout" || supports(...a);
            });
            const at = await places(page);
            const before = await shoot(page, at);
            await click(page);
            await page.evaluate(`window.__w.catchFlip(${scheme === "dark"})`);
            const seen: Record<number, RGB> = {};
            for (const t of [1, 100, 199]) {
                await page.evaluate(`window.__w.seek(${t})`);
                seen[t] = (await shoot(page, at)).ground;
            }
            const cleared = await page.evaluate(async () => {
                const w = (window as unknown as { __w: { seek: (t: number) => Promise<void> } }).__w;
                await w.seek(100);
                return 1 - Number(getComputedStyle(document.documentElement, "::view-transition-old(root)").opacity);
            });
            expect(await page.locator("[data-glass-theme-ground]").count()).toBe(kind === "an image on <body>" ? 0 : 1);
            await page.evaluate("window.__w.release()");
            await page.waitForTimeout(700);
            const after = (await shoot(page, at)).ground;
            const r = { before: before.ground, seen, after, cleared };
            readings[`picture ${kind} ${scheme}`] = r;
            const why = JSON.stringify(r);
            expect(dist(before.ground, after), why).toBeGreaterThan(60);
            expect(dist(seen[1]!, before.ground), why).toBeLessThan(6);
            expect(Math.abs(progress(seen[100]!, before.ground, after) - cleared), why).toBeLessThan(0.03);
            expect(dist(seen[199]!, after), `nothing jumps as the turn ends: ${why}`).toBeLessThan(6);
        });
    });

    it("a second tap 100 ms in turns the turn back from where it stands", async () => {
        await onPage({ scheme }, async (page) => {
            const at = await places(page);
            const before = await shoot(page, at);
            await click(page);
            await page.evaluate(
                (d) =>
                    (
                        window as unknown as {
                            __w: { catchFlip: (d: boolean) => Promise<unknown> };
                        }
                    ).__w.catchFlip(d),
                scheme === "dark",
            );
            const seek = (t: number) =>
                page.evaluate(
                    (x) =>
                        (
                            window as unknown as {
                                __w: { seek: (t: number) => Promise<void> };
                            }
                        ).__w.seek(x),
                    t,
                );
            await seek(100);
            const mid = await shoot(page, at);
            // The end the first tap was heading for: the other theme's ground, read from the
            // swatch of a fresh page would cost a page, so the turn's own last frame is read.
            await seek(400);
            const end = await shoot(page, at);
            await seek(100);
            const p100 = progress(mid.ground, before.ground, end.ground);
            await page.evaluate(() => {
                const w = window as unknown as {
                    __log: { dark: boolean; crossing: boolean }[];
                };
                w.__log = [];
                let was = document.documentElement.classList.contains("dark");
                new MutationObserver(() => {
                    const dark = document.documentElement.classList.contains("dark");
                    if (dark === was) return;
                    was = dark;
                    w.__log.push({
                        dark,
                        crossing: document.documentElement.matches(
                            ":active-view-transition",
                        ),
                    });
                }).observe(document.documentElement, { attributeFilter: ["class"] });
                (document.getElementById("big") as HTMLElement).click();
            });
            const back: number[] = [];
            for (let t = 100 - FRAME; t > 0; t -= FRAME) {
                await seek(t);
                back.push(
                    progress((await shoot(page, at)).ground, before.ground, end.ground),
                );
            }
            await seek(8);
            await page.evaluate(() =>
                (window as unknown as { __w: { release: () => void } }).__w.release(),
            );
            await page.waitForTimeout(700);
            const after = await shoot(page, at);
            const log = await page.evaluate(
                () => (window as unknown as { __log: unknown[] }).__log,
            );
            const r = {
                p100: +p100.toFixed(3),
                back: back.map((x) => +x.toFixed(3)),
                final: +progress(after.ground, before.ground, end.ground).toFixed(3),
                dark: await isDark(page),
                log,
            };
            readings[`turn back ${scheme}`] = r;
            const why = JSON.stringify(r);
            expect(p100, `100 ms in, the turn is under way: ${why}`).toBeGreaterThan(
                0.2,
            );
            expect(p100, why).toBeLessThan(0.95);
            let last = p100;
            for (const x of back) {
                expect(
                    x,
                    `no frame after the turn back goes toward the new theme: ${why}`,
                ).toBeLessThanOrEqual(last + 0.03);
                expect(
                    last - x,
                    `at most two fifths a frame: ${why}`,
                ).toBeLessThanOrEqual(0.4);
                last = x;
            }
            expect(r.final, `the page rests on the old theme: ${why}`).toBeLessThan(
                0.05,
            );
            expect(r.dark, why).toBe(scheme === "dark");
            expect(log.length, why).toBeGreaterThan(0);
            expect(
                (log as { crossing: boolean }[]).every((x) => x.crossing),
                `the old theme returns before the pictures go: ${why}`,
            ).toBe(true);
        });
    });

    it("a second tap 100 ms in, in real time, never shows the new theme once the pictures go", async () => {
        await onPage({ scheme }, async (page) => {
            const r = await page.evaluate(async (startDark) => {
                const root = document.documentElement;
                const log: { t: number; dark: boolean; crossing: boolean }[] = [];
                const t0 = performance.now();
                let on = true;
                const tick = () => {
                    log.push({
                        t: performance.now() - t0,
                        dark: root.classList.contains("dark"),
                        crossing: root.matches(":active-view-transition"),
                    });
                    if (on) requestAnimationFrame(tick);
                };
                const flips: { dark: boolean; crossing: boolean }[] = [];
                let was = root.classList.contains("dark");
                new MutationObserver(() => {
                    const dark = root.classList.contains("dark");
                    if (dark === was) return;
                    was = dark;
                    flips.push({
                        dark,
                        crossing: root.matches(":active-view-transition"),
                    });
                }).observe(root, { attributeFilter: ["class"] });
                (document.getElementById("big") as HTMLElement).click();
                requestAnimationFrame(tick);
                await new Promise((r) => setTimeout(r, 100));
                (document.getElementById("big") as HTMLElement).click();
                await new Promise((r) => setTimeout(r, 700));
                on = false;
                const settled = log.filter((x) => !x.crossing && x.t > 120);
                return {
                    startDark,
                    flips,
                    settledWrong: settled.filter((x) => x.dark !== startDark).length,
                    end: root.classList.contains("dark"),
                };
            }, scheme === "dark");
            readings[`turn back real time ${scheme}`] = r;
            const why = JSON.stringify(r);
            expect(r.end, why).toBe(r.startDark);
            expect(r.settledWrong, why).toBe(0);
            expect(r.flips.length, why).toBe(2);
            expect(
                r.flips.every((x) => x.crossing),
                `each class change lands under the pictures: ${why}`,
            ).toBe(true);
        });
    });

    it.each([1440, 390])(
        "the face: a gold star in light and a gold crescent in dark, at %i px",
        async (width) => {
            await onPage({ scheme, width }, async (page) => {
                const s = await shoot(page, await places(page));
                const near = (a: RGB, b: RGB) => dist(a, b) < 24;
                const r = { s, scheme };
                readings[`face ${scheme} ${width}`] = r;
                const why = JSON.stringify(r);
                if (scheme === "light") {
                    for (const k of ["centre", "point", "bite", "crescent"] as const)
                        expect(near(s[k], s.dayGold), `${k} is gold: ${why}`).toBe(true);
                } else {
                    expect(
                        near(s.crescent, s.nightGold),
                        `the crescent is gold: ${why}`,
                    ).toBe(true);
                    for (const k of ["centre", "point", "bite"] as const)
                        expect(
                            near(s[k], s.ground),
                            `${k} shows the page: ${why}`,
                        ).toBe(true);
                }
            });
        },
    );

    it.each(["light", "dark"] as const)(
        "under forced colours with a %s system theme the night carves",
        async (system) => {
            await onPage({ scheme: system, forced: true }, async (page) => {
                if ((await isDark(page)) !== (scheme === "dark")) {
                    await click(page);
                    await page.waitForTimeout(700);
                }
                const s = await shoot(page, await places(page));
                const r = { s, system, scheme };
                readings[`forced ${system} ${scheme}`] = r;
                const why = JSON.stringify(r);
                expect(
                    contrast(s.crescent, s.ground),
                    `the glyph stands off the page: ${why}`,
                ).toBeGreaterThanOrEqual(3);
                if (scheme === "dark") {
                    for (const k of ["bite", "point", "centre"] as const)
                        expect(
                            dist(s[k], s.ground),
                            `${k} shows the page: ${why}`,
                        ).toBeLessThan(24);
                } else {
                    for (const k of ["bite", "centre"] as const)
                        expect(
                            contrast(s[k], s.ground),
                            `${k} is the star: ${why}`,
                        ).toBeGreaterThanOrEqual(3);
                }
            });
        },
    );

    it.each([false, true])(
        "the glyph's colour is its theme's, or the tone, at 3:1 on the page and the plate (tone %s)",
        async (tone) => {
            await onPage({ scheme }, async (page) => {
                if (tone)
                    await page.evaluate(() =>
                        document
                            .querySelector("main")!
                            .style.setProperty("--toggle-tone", "var(--foreground)"),
                    );
                await page.waitForTimeout(400);
                const colours = await page.evaluate(() => ({
                    glyph: getComputedStyle(document.querySelector("#big svg")!).color,
                    day: getComputedStyle(document.getElementById("day-gold")!)
                        .backgroundColor,
                    night: getComputedStyle(document.getElementById("night-gold")!)
                        .backgroundColor,
                    ink: getComputedStyle(document.getElementById("ink")!)
                        .backgroundColor,
                }));
                const at = await places(page);
                const rest = await shoot(page, at);
                await page.mouse.move(at.plate[0]!, at.plate[1]!);
                await page.waitForTimeout(400);
                const hovered = await shoot(page, at);
                const r = {
                    colours,
                    onPage: +contrast(rest.crescent, rest.ground).toFixed(2),
                    onPlate: +contrast(hovered.crescent, hovered.plate).toFixed(2),
                };
                readings[`colour ${scheme} tone=${tone}`] = r;
                const why = JSON.stringify(r);
                const want = tone
                    ? colours.ink
                    : scheme === "light"
                      ? colours.day
                      : colours.night;
                expect(
                    Math.hypot(
                        ...oklab(colours.glyph).map((v, i) => v - oklab(want)[i]!),
                    ),
                    why,
                ).toBeLessThan(0.01);
                expect(r.onPage, why).toBeGreaterThanOrEqual(3);
                expect(r.onPlate, why).toBeGreaterThanOrEqual(3);
            });
        },
    );

    it.each([false, true])("in a dark dock the gold is paler, unless the page sets the tone (tone %s)", async (tone) => {
        const css = tone ? ":root{--toggle-tone:rgb(1, 2, 3)}" : "";
        await onPage({ scheme, dock: true, css }, async (page) => {
            const [onPaper, inDock] = await page.evaluate(() =>
                ["#big svg", ".glass-dock .dark-mode-toggle-button svg"].map(
                    (s) => getComputedStyle(document.querySelector(s)!).color,
                ),
            );
            if (tone || scheme === "light") return expect(inDock).toBe(onPaper);
            const [page$, dock] = [oklab(onPaper!), oklab(inDock!)];
            const hue = ([, a, b]: number[]) => (Math.atan2(b!, a!) * 180) / Math.PI;
            expect(dock[0] - page$[0]).toBeGreaterThan(0.1);
            expect(Math.abs(hue(dock) - hue(page$))).toBeLessThan(1);
        });
    });

    describe.each(["no-preference", "reduce"] as const)("motion %s", (motion) => {
        it("a tap's legs start together and land on their clock", async () => {
            await onPage({ scheme, motion }, async (page) => {
                const f = await legs(page, 800);
                const n = f.map((x) => x.v);
                const moved = Object.keys(n[0]!).filter((k) => Math.abs(n.at(-1)![k]! - n[0]![k]!) > 1e-3);
                const leg = Object.fromEntries(
                    moved.map((k) => {
                        const v = n.map((x) => (x[k]! - n[0]![k]!) / (n.at(-1)![k]! - n[0]![k]!));
                        const first = v.findIndex((x) => Math.abs(x) > 1e-4);
                        const landed = v.findIndex((_, i) => v.slice(i).every((y) => Math.abs(y - 1) < 0.005));
                        const step = Math.max(...v.slice(1).map((x, i) => Math.abs(x - v[i]!) / Math.max(1, (f[i + 1]!.t - f[i]!.t) / FRAME)));
                        return [k, { first, lands: Math.round(f[landed]!.t - f[first]!.t), step: +step.toFixed(3) }];
                    }),
                );
                const least = Math.min(...f.map((x) => x.reach));
                const out = { leg, least: +least.toFixed(3), crossfade: [...new Set(f.flatMap((x) => x.pseudo))], frames: f.length };
                readings[`legs ${scheme} ${motion}`] = out;
                const why = JSON.stringify(out);
                expect(out.crossfade, why).toEqual([motion === "reduce" ? 150 : 200]);
                const shapes = motion === "reduce" ? ["day", "crescent"] : ["starTurn", "starSize", "discSize", "night"];
                expect(moved.sort(), why).toEqual([...shapes, "colour"].sort());
                const firsts = shapes.map((k) => leg[k]!.first);
                expect(f[Math.max(...firsts)]!.t - f[Math.min(...firsts)]!.t, `they start together: ${why}`).toBeLessThanOrEqual(2 * FRAME);
                for (const [k, v] of Object.entries(leg)) {
                    expect(v.lands, `${k} lands on its clock: ${why}`).toBeLessThanOrEqual((motion === "reduce" ? 150 : k === "colour" ? 200 : 450) + 2 * FRAME);
                    expect(v.step, `${k} moves at most two fifths a frame: ${why}`).toBeLessThanOrEqual(0.4);
                }
                if (motion === "no-preference") expect(least, `a piece always stands: ${why}`).toBeGreaterThanOrEqual(0.55);
            });
        });

        it.runIf(motion === "no-preference").each([100, 300])("a second tap turns the glyph round from where it is, %i ms in", async (after) => {
            await onPage({ scheme, disableTransitions: true }, async (page) => {
                const f = await legs(page, 1600, after);
                const v = f.map((x) => x.v.starSize!);
                const step = Math.max(...v.slice(1).map((x, i) => Math.abs(x - v[i]!) / Math.max(1, (f[i + 1]!.t - f[i]!.t) / FRAME)));
                const out = { v: v.map((x) => +x.toFixed(3)), step: +step.toFixed(3), least: +Math.min(...f.map((x) => x.reach)).toFixed(3), dark: await isDark(page) };
                readings[`legs back ${after} ${scheme}`] = out;
                const why = JSON.stringify(out);
                expect(out.dark, why).toBe(scheme === "dark");
                expect(v.at(-1), `it rests where it began: ${why}`).toBeCloseTo(v[0]!, 3);
                expect(Math.max(...v) - Math.min(...v), `it had left: ${why}`).toBeGreaterThan(0.02);
                expect(step, `no jump: ${why}`).toBeLessThanOrEqual(0.15);
                expect(out.least, `a piece always stands: ${why}`).toBeGreaterThanOrEqual(0.5);
            });
        });

        it("a hover runs the plate's fade and, with motion, its growth from four fifths", async () => {
            await onPage({ scheme, motion }, async (page) => {
                const box = await page.evaluate(() => {
                    const r = document.getElementById("big")!.getBoundingClientRect();
                    return [r.left + r.width / 2, r.top + 8];
                });
                await page.mouse.move(5, 5);
                const read = () =>
                    page.evaluate(() => {
                        const s = getComputedStyle(
                            document.getElementById("big")!,
                            "::before",
                        );
                        return [s.opacity, s.scale, s.content];
                    });
                const rest = await read();
                // The page samples every frame from before the pointer arrives.
                const sampling = page.evaluate(async () => {
                    const el = document.getElementById("big")!;
                    const out: string[][] = [];
                    const t0 = performance.now();
                    while (performance.now() - t0 < 450) {
                        const s = getComputedStyle(el, "::before");
                        out.push([s.opacity, s.scale]);
                        await new Promise((r) => requestAnimationFrame(r));
                    }
                    return out;
                });
                await page.waitForTimeout(40);
                await page.mouse.move(box[0]!, box[1]!);
                const after = await sampling;
                const op = after.map((x) => parseFloat(x[0]!));
                const sc = after.map((x) => (x[1] === "none" ? 1 : parseFloat(x[1]!)));
                const steps = (xs: number[], span: number) =>
                    Math.max(
                        ...xs
                            .slice(1)
                            .map((x, i) => Math.abs(x - xs[i]!) / (span || 1)),
                    );
                const out = {
                    rest,
                    opacity: [op[0], op.at(-1)],
                    scale: [sc[0], sc.at(-1)],
                    between: {
                        opacity: op.filter((x) => x > 0.02 && x < 0.98).length,
                        scale: sc.filter((x) => x > 0.81 && x < 0.99).length,
                    },
                    steps: {
                        opacity: +steps(op, 1).toFixed(3),
                        scale: +steps(sc, 0.2).toFixed(3),
                    },
                };
                readings[`hover ${scheme} ${motion}`] = out;
                const why = JSON.stringify(out);
                expect(rest[2], `the plate exists: ${why}`).not.toBe("none");
                expect(out.opacity[1], why).toBeCloseTo(1, 2);
                expect(
                    out.between.opacity,
                    `the plate fades: ${why}`,
                ).toBeGreaterThanOrEqual(3);
                expect(out.steps.opacity, why).toBeLessThanOrEqual(0.4);
                if (motion === "reduce") {
                    expect(out.scale, `nothing grows: ${why}`).toEqual([1, 1]);
                } else {
                    expect(out.scale[0], `from four fifths: ${why}`).toBeCloseTo(
                        0.8,
                        2,
                    );
                    expect(out.scale[1], why).toBeCloseTo(1, 2);
                    expect(
                        out.between.scale,
                        `the plate grows: ${why}`,
                    ).toBeGreaterThanOrEqual(3);
                    expect(out.steps.scale, why).toBeLessThanOrEqual(0.4);
                }
            });
        });
    });
});

describe("the toggle at rest", () => {
    it.each(
        (
            [
                ["light", false, false],
                ["dark", false, false],
                ["dark", true, false],
                ["dark", false, true],
            ] as const
        ).flatMap((c) => [1440, 390].map((w) => [...c, w] as const)),
    )(
        "in %s (More Contrast %s, forced colours %s) shows no on fill and no border, at %i px",
        async (scheme, more, forced, width) => {
            await onPage({ scheme, contrast: more, forced, width }, async (page) => {
                const r = await page.evaluate(() => {
                    const el = document.getElementById("big")!;
                    const s = getComputedStyle(el);
                    const b = getComputedStyle(el, "::before");
                    return {
                        background: s.backgroundColor,
                        border: s.borderTopWidth,
                        plate: b.opacity,
                        shadow: s.boxShadow,
                        label: el.getAttribute("aria-label"),
                        pressed: el.getAttribute("aria-pressed"),
                        count: el.getAttribute("data-motion-count"),
                    };
                });
                readings[`rest ${scheme} more=${more} forced=${forced} ${width}`] = r;
                const why = JSON.stringify(r);
                expect(r.border, `no selection border: ${why}`).toBe("0px");
                expect(r.plate, `no on fill: ${why}`).toBe("0");
                expect(r.label, why).toBe("Dark mode");
                expect(r.pressed, why).toBe(String(scheme === "dark"));
                expect(r.count, `the motion count: ${why}`).toBe("3");
            });
        },
    );

    it("two toggles on one page turn with it, the transition running", async () => {
        await onPage({ scheme: "light" }, async (page) => {
            const r = await page.evaluate(async () => {
                (document.getElementById("big") as HTMLElement).click();
                for (let i = 0; i < 20; i++) {
                    if (
                        document
                            .getAnimations()
                            .some((a) =>
                                (
                                    (a.effect as KeyframeEffect).pseudoElement ?? ""
                                ).startsWith("::view-transition"),
                            )
                    )
                        break;
                    await new Promise((r) => requestAnimationFrame(r));
                }
                const names = [...document.querySelectorAll("svg")].map(
                    (s) => getComputedStyle(s).viewTransitionName,
                );
                const pictures = document
                    .getAnimations()
                    .map((a) => (a.effect as KeyframeEffect).pseudoElement ?? "")
                    .filter((p) => p.startsWith("::view-transition"));
                return { names, pictures: [...new Set(pictures)] };
            });
            readings["two toggles"] = r;
            const why = JSON.stringify(r);
            expect(r.names, `no name to share: ${why}`).toEqual(["none", "none"]);
            expect(r.pictures, `one picture, the old page's: ${why}`).toEqual([
                "::view-transition-old(root)",
            ]);
        });
    });

    it("a write before the first frame lands at once and crosses nothing", async () => {
        await onPage({ scheme: "light", seed: true }, async (page) => {
            const r = await page.evaluate(
                () => (window as unknown as { seeded: unknown }).seeded,
            );
            readings["seed"] = r;
            expect(r, JSON.stringify(r)).toEqual({
                was: false,
                now: true,
                crossing: false,
                mark: null,
            });
        });
    });

    it("onFlipSettled drains once per flip, after the class lands", async () => {
        await onPage({ scheme: "light" }, async (page) => {
            const r = await page.evaluate(async () => {
                const calls: { value: boolean; dark: boolean }[] = [];
                const d = (
                    window as unknown as {
                        dark: { onFlipSettled: (cb: (v: boolean) => void) => void };
                    }
                ).dark;
                d.onFlipSettled((value) =>
                    calls.push({
                        value,
                        dark: document.documentElement.classList.contains("dark"),
                    }),
                );
                (document.getElementById("big") as HTMLElement).click();
                await new Promise((r) => setTimeout(r, 600));
                return calls;
            });
            readings["settle"] = r;
            expect(r, JSON.stringify(r)).toEqual([{ value: true, dark: true }]);
        });
    });

    it.each([1440, 390])(
        "an open dock stays open through glass's own turn pressed in it, at %i px",
        async (width) => {
            await onPage({ scheme: "light", dock: true, width }, async (page) => {
                const folded = () =>
                    page.evaluate(() =>
                        document
                            .querySelector(".glass-dock")!
                            .classList.contains("collapsed"),
                    );
                const foldsWithin = async (ms: number) => {
                    const end = Date.now() + ms;
                    while (Date.now() < end) {
                        if (await folded()) return true;
                        await page.waitForTimeout(50);
                    }
                    return false;
                };
                const press = async () => {
                    await page.mouse.down();
                    await page.waitForTimeout(70);
                    await page.mouse.up();
                };
                await page.mouse.move(5, 5);
                const seat = await page.evaluate(() => {
                    const r = document.getElementById("seat")!.getBoundingClientRect();
                    return [r.left + r.width / 2, r.top + r.height / 2];
                });
                await page.mouse.move(seat[0]!, seat[1]!, { steps: 4 });
                await page.waitForTimeout(300);
                expect(await folded(), "the dock is open").toBe(false);
                await press();
                const first = await foldsWithin(1600);
                const darkAfter = await isDark(page);
                await press();
                const second = await foldsWithin(1600);
                const r = {
                    first,
                    darkAfter,
                    second,
                    lightAgain: !(await isDark(page)),
                };
                readings[`dock own turn ${width}`] = r;
                expect(r, JSON.stringify(r)).toEqual({
                    first: false,
                    darkAfter: true,
                    second: false,
                    lightAgain: true,
                });
            });
        },
    );
});

/** The page's scheme, `isDark`, and what a turn leaves on `<html>`. */
const state = (page: Page) =>
    page.evaluate(() => {
        const root = document.documentElement;
        return {
            dark: root.classList.contains("dark"),
            isDark: (window as unknown as { dark: { isDark: { value: boolean } } }).dark
                .isDark.value,
            mark: root.getAttribute("data-glass-theme-turn"),
            still: root.classList.contains("no-transition"),
        };
    });
const settled = (dark: boolean) => ({ dark, isDark: dark, mark: null, still: false });

describe("the page stays live through the turn", () => {
    const centre = (page: Page, id: string) =>
        page.evaluate((i) => {
            const r = document.getElementById(i)!.getBoundingClientRect();
            return [r.left + r.width / 2, r.top + r.height / 2] as const;
        }, id);
    const presser = (page: Page, touch: boolean) => async (id: string) => {
        const [x, y] = await centre(page, id);
        if (touch) return page.touchscreen.tap(x, y);
        await page.mouse.move(x, y);
        await page.mouse.down();
        await page.mouse.up();
    };
    const w = (page: Page, run: string) => page.evaluate(`window.__w.${run}`);

    describe.each(["mouse", "touch"] as const)("a %s", (by) => {
        const touch = by === "touch";

        it.each(["light", "dark"] as const)(
            "pressed 100 ms into a turn from %s reaches the control under it",
            async (scheme) => {
                await onPage({ scheme, touch }, async (page) => {
                    const press = presser(page, touch);
                    await page.evaluate(() => {
                        const log: unknown[] = [];
                        (window as unknown as { __clicks: unknown[] }).__clicks = log;
                        addEventListener(
                            "click",
                            (e) =>
                                log.push([
                                    (e.target as Element).closest("button")?.id ?? null,
                                    document.documentElement.matches(
                                        ":active-view-transition",
                                    ),
                                ]),
                            true,
                        );
                    });
                    await press("toggle");
                    await w(page, `catchFlip(${scheme === "dark"})`);
                    await w(page, "seek(100)");
                    await press("other");
                    await press("toggle");
                    await w(page, "release()");
                    await page.waitForTimeout(700);
                    const r = {
                        clicks: await page.evaluate(
                            () =>
                                (window as unknown as { __clicks: unknown[] }).__clicks,
                        ),
                        pressed: await page.evaluate(
                            () =>
                                (window as unknown as { pressed?: number }).pressed ??
                                0,
                        ),
                        ...(await state(page)),
                    };
                    readings[`press in the turn ${by} ${scheme}`] = r;
                    expect(r, JSON.stringify(r)).toEqual({
                        clicks: [
                            ["toggle", false],
                            ["other", true],
                            ["toggle", true],
                        ],
                        pressed: 1,
                        ...settled(scheme === "dark"),
                    });
                });
            },
        );

        it("pressed twice, at any time, turns the theme and turns it back", async () => {
            await onPage({ scheme: "light", touch }, async (page) => {
                const press = presser(page, touch);
                const out: Record<string, unknown> = {};
                for (const gap of [0, 15, 30, 60, 100, 150, 250]) {
                    await press("toggle");
                    if (gap) await page.waitForTimeout(gap);
                    await press("other");
                    await press("toggle");
                    await page.waitForTimeout(700);
                    out[gap] = {
                        ...(await state(page)),
                        pressed: await page.evaluate(() => {
                            const v = window as unknown as { pressed?: number };
                            const n = v.pressed ?? 0;
                            v.pressed = 0;
                            return n;
                        }),
                    };
                }
                readings[`two presses ${by}`] = out;
                for (const [gap, r] of Object.entries(out))
                    expect(r, `${gap} ms: ${JSON.stringify(out)}`).toEqual({
                        ...settled(false),
                        pressed: 1,
                    });
            });
        });
    });

    // In Chromium, for the frame or so the engine takes the old picture in, every press meets
    // `<html>`. On a page whose own work in the turn's task runs long (a click listener after the
    // toggle's, 120 ms), a press sent meanwhile nearly always does; now and then the engine takes
    // the picture first, and that turn is run again on a fresh page, at most three times, so the
    // cell reads a press that met `<html>`. "by key" turns the theme with Space
    // on the toggle first, after which a focus given by script would ring. Each press, quick and
    // held, is read against the same press at rest on the same page: a control that opens on its
    // down, its click, where focus lands and whether it shows a ring, and where a field's caret
    // goes.
    it.each(
        (["opens", "text"] as const).flatMap((target) => [
            [target, "at once", 1] as const,
            [target, "busy", 1] as const,
            [target, "by key, busy", 1] as const,
            ...(ENGINE === "chromium"
                ? ([
                      [target, "at once", 4],
                      [target, "busy", 4],
                  ] as const)
                : []),
        ]),
    )(
        "a press on %s sent %s after the toggle's, the engine slowed %i times, does what it does at rest",
        async (target, pace, rate) => {
            const out: Record<string, unknown> = {};
            for (const held of [false, true])
                for (let tries = 1; tries <= 3; tries++) {
                    let missed = false;
                    await onPage({ scheme: "light" }, async (page) => {
                        await page.evaluate(() => {
                            const w = window as unknown as {
                                log: string[];
                                met: boolean;
                                crossed: boolean;
                            };
                            const root = document.documentElement;
                            const opens = document.createElement("button");
                            opens.id = "opens";
                            opens.type = "button";
                            opens.textContent = "Opens on press";
                            opens.style.cssText =
                                "position:fixed;right:24px;top:24px;width:160px;height:44px";
                            const text = document.createElement("input");
                            text.id = "text";
                            text.style.cssText =
                                "position:fixed;right:24px;top:96px;width:200px;height:32px;font:16px monospace";
                            document.body.append(opens, text);
                            w.log = [];
                            w.met = false;
                            w.crossed = false;
                            opens.addEventListener("pointerdown", () => w.log.push("down"));
                            opens.addEventListener("click", () => w.log.push("click"));
                            // Before glass's own listener, which a turn adds as it starts.
                            addEventListener(
                                "pointerdown",
                                (e) => {
                                    if (e.isTrusted && e.target === root) w.met = true;
                                },
                                true,
                            );
                            new MutationObserver(() => {
                                if (root.hasAttribute("data-glass-theme-turn")) w.crossed = true;
                            }).observe(root, { attributeFilter: ["data-glass-theme-turn"] });
                        });
                        const reset = () =>
                            page.evaluate(() => {
                                (document.activeElement as HTMLElement | null)?.blur();
                                (window as unknown as { log: string[] }).log = [];
                                (document.getElementById("text") as HTMLInputElement).value =
                                    "aaaa bbbb cccc dddd";
                            });
                        const [cx, cy] = await centre(page, target);
                        const [x, y] = [target === "text" ? cx - 40 : cx, cy];
                        const pressTarget = async () => {
                            await page.mouse.move(x, y);
                            await page.mouse.down();
                            if (held) await page.waitForTimeout(300);
                            await page.mouse.up();
                        };
                        const read = async () => {
                            if (target === "text") await page.keyboard.type("ab");
                            return page.evaluate(() => ({
                                log: (window as unknown as { log: string[] }).log.join(" "),
                                focus: document.activeElement?.id || document.activeElement?.tagName,
                                ring: document.activeElement?.matches(":focus-visible") ?? false,
                                text: (document.getElementById("text") as HTMLInputElement).value,
                            }));
                        };
                        await reset();
                        await pressTarget();
                        await page.waitForTimeout(300);
                        const rest = await read();
                        await reset();
                        if (pace !== "at once")
                            await page.evaluate(() =>
                                document.getElementById("toggle")!.addEventListener("click", () => {
                                    const t = performance.now();
                                    while (performance.now() - t < 120);
                                }),
                            );
                        const cdp =
                            rate > 1 ? await page.context().newCDPSession(page) : null;
                        await cdp?.send("Emulation.setCPUThrottlingRate", { rate });
                        const [tx, ty] = await centre(page, "toggle");
                        await page.mouse.move(tx, ty);
                        await page.waitForTimeout(100);
                        if (pace === "by key, busy")
                            await page.evaluate(() => document.getElementById("toggle")!.focus());
                        const first =
                            pace === "by key, busy"
                                ? page.keyboard.press("Space")
                                : (async () => {
                                      await page.mouse.down();
                                      await page.mouse.up();
                                  })();
                        // On the busy page the press is sent while the toggle's task still runs.
                        if (pace === "at once") await first;
                        else await page.waitForTimeout(20);
                        await pressTarget();
                        await first;
                        await page.waitForTimeout(400 + 300 * rate);
                        await cdp?.send("Emulation.setCPUThrottlingRate", { rate: 1 });
                        const turn = await read();
                        const r = {
                            rest,
                            turn,
                            ...(await page.evaluate(() => {
                                const w = window as unknown as { met: boolean; crossed: boolean };
                                return { met: w.met, crossed: w.crossed };
                            })),
                            ...(await state(page)),
                            tries,
                        };
                        out[held ? "held" : "quick"] = r;
                        const why = JSON.stringify(r);
                        // Where the page crosses, the busy press is one the engine took to `<html>`.
                        missed = ENGINE === "chromium" && pace === "busy" && r.crossed && !r.met;
                        expect(r.turn, why).toEqual(r.rest);
                        expect(r.rest.log, why).toBe(target === "opens" ? "down click" : "");
                        const { dark, isDark, mark, still } = r;
                        expect({ dark, isDark, mark, still }, why).toEqual(settled(true));
                        if (missed && tries < 3) return;
                        expect(missed, `the press met <html>: ${why}`).toBe(false);
                    });
                    if (!missed) break;
                }
            readings[`press whole ${target} ${pace} x${rate}`] = out;
        },
    );

    // Only Chromium holds a press, so only there can the hand-on leave a listener behind. (In
    // WebKit the later press sent `<html>` no click after the right press, on v11.3.0 as well.)
    it.runIf(ENGINE === "chromium")(
        "a press with no click in the turn leaves the page's later presses its own",
        async () => {
            await onPage({ scheme: "light" }, async (page) => {
                await page.evaluate(() => {
                    const w = window as unknown as { onRoot: boolean[] };
                    w.onRoot = [];
                    document.documentElement.addEventListener("click", (e) => {
                        if (e.target === document.documentElement) w.onRoot.push(e.isTrusted);
                    });
                    document.getElementById("toggle")!.addEventListener("click", () => {
                        const t = performance.now();
                        while (performance.now() - t < 120);
                    });
                });
                const [tx, ty] = await centre(page, "toggle");
                const [ox, oy] = await centre(page, "other");
                // A point on the page's own ground, where nothing of the page lies.
                const [gx, gy] = await page.evaluate(() => {
                    for (const [x, y] of [
                        [1400, 790],
                        [1400, 400],
                        [700, 790],
                    ])
                        if (document.elementFromPoint(x, y) === document.documentElement)
                            return [x, y];
                    return [-1, -1];
                });
                expect(gx, "a point on the page's ground").toBeGreaterThan(0);
                await page.mouse.move(tx, ty);
                const first = (async () => {
                    await page.mouse.down();
                    await page.mouse.up();
                })();
                await page.waitForTimeout(20);
                // The other button: a press that sends no click.
                await page.mouse.move(ox, oy);
                await page.mouse.down({ button: "right" });
                await page.mouse.up({ button: "right" });
                await first;
                await page.waitForTimeout(700);
                // A press on the page's own ground, after the turn.
                await page.mouse.click(gx!, gy!);
                await page.waitForTimeout(100);
                const r = {
                    onRoot: await page.evaluate(
                        () => (window as unknown as { onRoot: boolean[] }).onRoot,
                    ),
                    ...(await state(page)),
                };
                readings["a press with no click"] = r;
                expect(r, JSON.stringify(r)).toEqual({ onRoot: [true], ...settled(true) });
            });
        },
    );

    it.each(
        (["no-preference", "reduce"] as const).flatMap((m) =>
            [false, true].map((d) => [m, d] as const),
        ),
    )(
        "the plate under a resting hand holds through a press, motion %s, disableTransitions %s",
        async (motion, disableTransitions) => {
            await onPage(
                { scheme: "light", motion, disableTransitions },
                async (page) => {
                    const [x, y] = await centre(page, "toggle");
                    // A hand is never quite still: the pointer trembles a pixel as it presses, so the
                    // engine looks for what is under it on every frame of the turn.
                    const press = async () => {
                        await page.mouse.down();
                        await page.mouse.up();
                        for (let i = 0; i < 60; i++)
                            await page.mouse.move(x + (i % 2), y);
                    };
                    await page.mouse.move(x, y);
                    await page.waitForTimeout(500);
                    const trace = page.evaluate(async () => {
                        const el = document.getElementById("toggle")!;
                        const root = document.documentElement;
                        const rows: [number, number, boolean][] = [];
                        const t0 = performance.now();
                        while (performance.now() - t0 < 1500) {
                            const s = getComputedStyle(el, "::before");
                            if (s.content === "none") return null;
                            rows.push([
                                parseFloat(s.opacity),
                                s.scale === "none" ? 1 : parseFloat(s.scale),
                                root.hasAttribute("data-glass-theme-turn"),
                            ]);
                            await new Promise((r) => requestAnimationFrame(r));
                        }
                        return rows;
                    });
                    await page.waitForTimeout(60);
                    await press();
                    await page.waitForTimeout(300);
                    await press();
                    const rows = await trace;
                    const r = rows && {
                        opacity: Math.min(...rows.map((x) => x[0])),
                        scale: Math.min(...rows.map((x) => x[1])),
                        turning: rows.filter((x) => x[2]).length,
                    };
                    readings[
                        `plate through a press ${motion} dt=${disableTransitions}`
                    ] = r;
                    const why = JSON.stringify(r);
                    expect(r, "the plate exists").not.toBeNull();
                    expect(r!.turning, why).toBeGreaterThan(5);
                    expect(r!.opacity, `the plate never dims: ${why}`).toBeGreaterThan(
                        0.99,
                    );
                    expect(r!.scale, `nor shrinks: ${why}`).toBeGreaterThan(0.999);
                },
            );
        },
    );

    it.each(
        (["tap", "system", "stored"] as const).flatMap((how) =>
            (["light", "dark"] as const).map((s) => [how, s] as const),
        ),
    )(
        "what reads a token on a %s turn from %s reads the new theme's",
        async (how, scheme) => {
            await onPage({ scheme, reads: true }, async (page) => {
                await page.evaluate(() => {
                    (window as unknown as { reads: Read[] }).reads.length = 0;
                });
                const other = scheme === "light" ? "dark" : "light";
                if (how === "tap") await click(page, "toggle");
                else if (how === "system")
                    await page.emulateMedia({ colorScheme: other });
                else
                    await page.evaluate((to) => {
                        localStorage.setItem("vueuse-color-scheme", to);
                        dispatchEvent(
                            new StorageEvent("storage", {
                                key: "vueuse-color-scheme",
                                newValue: to,
                                oldValue: "auto",
                                storageArea: localStorage,
                            }),
                        );
                    }, other);
                await page.waitForTimeout(800);
                const r = await page.evaluate(() => ({
                    reads: (window as unknown as { reads: Read[] }).reads,
                    now: getComputedStyle(document.getElementById("token")!)
                        .backgroundColor,
                }));
                readings[`reads ${how} ${scheme}`] = r;
                const why = JSON.stringify(r);
                expect([...new Set(r.reads.map((x) => x.by))].sort(), why).toEqual([
                    "field",
                    "sync",
                    "watch",
                ]);
                for (const x of r.reads)
                    expect(x, why).toEqual({
                        by: x.by,
                        colour: r.now,
                        isDark: other === "dark",
                        dark: other === "dark",
                        scheme: other,
                    });
            });
        },
    );

    it("a turn the engine ends early lands on the theme last asked for", async () => {
        const out: Record<string, unknown> = {};
        const run = async (name: string, turns: () => Promise<void>) => {
            await onPage({ scheme: "light" }, async (page) => {
                await page.evaluate(turns);
                await page.waitForTimeout(900);
                out[name] = await state(page);
            });
        };
        await run("a site's own transition ends a turn going back", async () => {
            const d = (window as unknown as { dark: { toggleDark: () => void } }).dark;
            const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
            d.toggleDark();
            await wait(80);
            d.toggleDark();
            await wait(30);
            document.startViewTransition(() => {});
        });
        await run("turned back, on, and back again", async () => {
            const d = (window as unknown as { dark: { toggleDark: () => void } }).dark;
            for (let i = 0; i < 4; i++) {
                d.toggleDark();
                await new Promise((r) => setTimeout(r, 45));
            }
        });
        await run("two turns in one task", async () => {
            const d = (window as unknown as { dark: { toggleDark: () => void } }).dark;
            d.toggleDark();
            d.toggleDark();
        });
        await run("two turns in one task, the transition skipped", async () => {
            const d = (window as unknown as { dark: { toggleDark: () => void } }).dark;
            d.toggleDark();
            d.toggleDark();
            document.startViewTransition(() => {});
        });
        readings["ended early"] = out;
        for (const [name, r] of Object.entries(out))
            expect(r, name).toEqual(settled(false));
    });

    it("a turn made as the old theme is written back crosses once the picture is gone", async () => {
        await onPage({ scheme: "light" }, async (page) => {
            await page.evaluate(async () => {
                const root = document.documentElement;
                const d = (window as unknown as { dark: { toggleDark: () => void } })
                    .dark;
                let seen = 0;
                new MutationObserver(() => {
                    const dark = root.classList.contains("dark");
                    if (dark && !seen) seen = 1;
                    else if (!dark && seen === 1) {
                        seen = 2;
                        d.toggleDark();
                    }
                }).observe(root, { attributeFilter: ["class"] });
                d.toggleDark();
                await new Promise((r) => setTimeout(r, 100));
                d.toggleDark();
                await new Promise((r) => setTimeout(r, 1200));
            });
            const r = await state(page);
            readings["a third turn as the old theme returns"] = r;
            expect(r, JSON.stringify(r)).toEqual(settled(true));
        });
    });

    it("a page that does not hold glass's sheet takes the theme at once", async () => {
        await onPage({ scheme: "light", noSheet: true }, async (page) => {
            const r = await page.evaluate(async () => {
                (
                    window as unknown as { dark: { toggleDark: () => void } }
                ).dark.toggleDark();
                // Before the next frame, once Vue has flushed.
                await new Promise((r) => setTimeout(r, 0));
                return {
                    dark: document.documentElement.classList.contains("dark"),
                    crossing: document.documentElement.matches(
                        ":active-view-transition",
                    ),
                };
            });
            readings["no sheet"] = r;
            expect(r).toEqual({ dark: true, crossing: false });
        });
    });

    it("an engine that cannot say a transition runs never ends a site's own", async () => {
        await onPage({ scheme: "light", noActive: true }, async (page) => {
            const r = await page.evaluate(async () => {
                const d = (window as unknown as { dark: { toggleDark: () => void } })
                    .dark;
                const site = document.startViewTransition(() => d.toggleDark());
                return site.ready.then(
                    () => "ran",
                    (e: Error) => e.message,
                );
            });
            await page.waitForTimeout(700);
            const s = await state(page);
            readings["no :active-view-transition"] = { r, ...s };
            expect(r).toBe("ran");
            expect(s).toEqual(settled(true));
        });
    });
});
