// glass-ui 10.1.2 — the engine witnesses for the declared seat marker (atlas G-4, arm
// b-ii; INBOUND O-102d). Each drives `release-10-1-2/harness.html?scene=<name>` (the real
// components from `src/` under the demo's own cascade) and reads focus and attributes,
// never pixels, at 1440 and 390. Engines: the `chromium-headless-new` project, and the
// `webkit` project on Playwright WebKit 2287 (`webkit-2287.config.ts`, under
// `guarded --exclusive webkit`). RED on a 10.1.1 tree carrying this spec and harness
// except where a test says it is a regression arm, GREEN on 10.1.2.
import { expect, test, type Page } from "@playwright/test";

async function open(page: Page, scene: string): Promise<void> {
    await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=${scene}`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.locator('[data-witness="seat-0"]').waitFor();
}

const active = (page: Page) =>
    page.evaluate(
        () =>
            document.activeElement?.getAttribute("data-witness") ??
            document.activeElement?.getAttribute("data-item") ??
            null,
    );

/**
 * Tab from the `before` stop to the `after` stop, recording each stop on the way. WebKit's
 * plain Tab skips buttons by default (Safari's "Press Tab to highlight each item" is off),
 * so there the walk presses Option-Tab, which is Safari's full sequential focus order.
 */
async function tabWalk(page: Page, browserName: string): Promise<(string | null)[]> {
    const key = browserName === "webkit" ? "Alt+Tab" : "Tab";
    await page.locator('[data-witness="before"]').focus();
    const walk: (string | null)[] = [];
    for (let i = 0; i < 16; i++) {
        await page.keyboard.press(key);
        const at = await active(page);
        walk.push(at);
        if (at === "after") break;
    }
    return walk;
}

const run = (page: Page) => page.locator(".dock-run");

for (const [label, viewport] of [
    ["1440", { width: 1440, height: 900 }],
    ["390", { width: 390, height: 844 }],
] as const) {
    test.describe(`10.1.2 · ${label}`, () => {
        test.use({ viewport });

        test("G-4 · the atlas shapes seated in a run are all Tab-reachable", async ({
            page,
            browserName,
        }) => {
            await open(page, "atlas");
            expect(await tabWalk(page, browserName)).toEqual([
                "seat-0",
                "filter",
                "gear",
                "handle",
                "year-from",
                "year-to",
                "dark",
                "after",
            ]);
        });

        test("G-4 · arrows rove only the declared seats; an undeclared control keeps its keys", async ({
            page,
        }) => {
            await open(page, "atlas");
            await page.locator('[data-witness="seat-0"]').focus();
            await page.keyboard.press("ArrowRight");
            expect(await active(page)).toBe("seat-9");
            await page.keyboard.press("ArrowLeft");
            expect(await active(page)).toBe("seat-0");
            for (const name of ["gear", "handle", "dark"]) {
                await page.locator(`[data-witness="${name}"]`).focus();
                await page.keyboard.press("ArrowRight");
                expect(await active(page), name).toBe(name);
            }
        });

        test("G-4 · a run with an undeclared child claims no toolbar role", async ({ page }) => {
            await open(page, "atlas");
            expect(await run(page).getAttribute("role")).toBeNull();
            expect(await run(page).getAttribute("aria-orientation")).toBeNull();
        });

        // RED on 10.1.1 (the splitter inferred a seat, -1, under a toolbar claim) and on
        // the first 10.1.2 cuts (any role=separator waived from the claim).
        test("G-4 · a focusable splitter is undeclared: its own stop, no toolbar role", async ({
            page,
            browserName,
        }) => {
            await open(page, "splitter");
            expect(await run(page).getAttribute("role")).toBeNull();
            expect(await tabWalk(page, browserName)).toEqual(["seat-0", "splitter", "after"]);
        });

        // Regression arm: green on 10.1.1 too, which claimed the role over every run.
        test("G-4 · an all-declared run is one toolbar stop with arrows across it", async ({
            page,
            browserName,
        }) => {
            await open(page, "declared");
            expect(await run(page).getAttribute("role")).toBe("toolbar");
            expect(await tabWalk(page, browserName)).toEqual(["seat-0", "after"]);
            await page.locator('[data-witness="seat-0"]').focus();
            await page.keyboard.press("ArrowRight");
            expect(await active(page)).toBe("seat-1");
            await page.keyboard.press("ArrowRight");
            expect(await active(page)).toBe("seat-2");
        });

        // RED on 10.1.1, which roved ArrowRight from seat-1 onto reka's hidden native
        // `<select>` (an inferred seat), and on the first three 10.1.2 cuts, which counted
        // that `<select>` as an undeclared child and claimed no role.
        test("G-4 · a DockTrigger for=select in a form keeps an all-declared run's toolbar", async ({
            page,
            browserName,
        }) => {
            await open(page, "form-select");
            expect(await page.locator('.dock-run > select[aria-hidden="true"]').count()).toBe(1);
            expect(await run(page).getAttribute("role")).toBe("toolbar");
            expect(await tabWalk(page, browserName)).toEqual(["seat-0", "after"]);
            await page.locator('[data-witness="seat-0"]').focus();
            await page.keyboard.press("ArrowRight");
            expect(await active(page)).toBe("seat-1");
            await page.keyboard.press("ArrowRight");
            expect(await active(page)).toBe("seat-3");
        });

        // The claim follows the form select's `aria-hidden` and `tabindex` changed in
        // place, both ways. RED on 10.1.1 (the role over every run) and on the fourth
        // 10.1.2 cut, which observed neither (critique-4 D-2).
        test("G-4 · the toolbar claim follows a child's aria-hidden and tabindex in place", async ({
            page,
        }) => {
            await open(page, "form-select");
            const native = page.locator('.dock-run > select[aria-hidden="true"]');
            const handle = await native.elementHandle();
            expect(await run(page).getAttribute("role")).toBe("toolbar");
            await handle!.evaluate((el) => {
                el.removeAttribute("aria-hidden");
                el.removeAttribute("tabindex");
            });
            await expect(run(page)).not.toHaveAttribute("role", "toolbar");
            await handle!.evaluate((el) => {
                el.setAttribute("aria-hidden", "true");
                el.setAttribute("tabindex", "-1");
            });
            await expect(run(page)).toHaveAttribute("role", "toolbar");
        });

        // RED on 10.1.1 (the role over every run) and on the fourth 10.1.2 cut, which
        // waived any `aria-hidden` child with a negative `tabIndex`, a wrapper included.
        test("G-4 · an aria-hidden wrapper around a Tab stop voids the toolbar claim", async ({
            page,
            browserName,
        }) => {
            await open(page, "hidden-wrapper");
            expect(await run(page).getAttribute("role")).toBeNull();
            expect(await tabWalk(page, browserName)).toEqual(["seat-0", "hid", "after"]);
        });

        // A seat that drops its marker while mounted gets back the tab stop the run took.
        // RED on 10.1.1 (an inferred seat, held at -1) and on the first 10.1.2 cut.
        test("G-4 · a child that drops its declaration is Tab-reachable again", async ({
            page,
            browserName,
        }) => {
            await open(page, "reactive");
            expect(await run(page).getAttribute("role")).toBe("toolbar");
            expect(await tabWalk(page, browserName)).toEqual(["seat-0", "after"]);
            await page.evaluate(() => (window as unknown as { __undeclare: () => void }).__undeclare());
            await expect(run(page)).not.toHaveAttribute("role", "toolbar");
            expect(await page.locator('[data-witness="middle"]').getAttribute("tabindex")).toBeNull();
            expect(await tabWalk(page, browserName)).toEqual(["seat-0", "middle", "after"]);
        });

        // critique-b3 D-1 · Q1. A declared seat stays focusable: a disabled Select's
        // DockTrigger is `aria-disabled`, so holding the stop keeps the run in the Tab
        // order. RED on 53c68dab7 (native `disabled` on the stop: the walk is `after`).
        // 10.1.1 skipped the disabled trigger (`seat-1, after`); 10.1.2 keeps it, as
        // `<DockControl disabled>` always was, a present-but-disabled stop.
        test("G-4 · a disabled DockTrigger holding the stop keeps the run in the Tab order", async ({
            page,
            browserName,
        }) => {
            await open(page, "disabled-first");
            const seat0 = page.locator('[data-witness="seat-0"]');
            expect(await seat0.getAttribute("aria-disabled")).toBe("true");
            expect(await seat0.evaluate((el) => (el as HTMLButtonElement).disabled)).toBe(false);
            expect(await tabWalk(page, browserName)).toEqual(["seat-0", "after"]);
            await seat0.focus();
            await page.keyboard.press("ArrowRight");
            expect(await active(page)).toBe("seat-1");
        });

        // critique-b3 D-1 · Q2. The arrows pass a disabled DockTrigger mid-run. RED on
        // 53c68dab7 (seat-0 -> seat-0 -> seat-0: focus() on a native-disabled seat fails).
        test("G-4 · the arrows pass a disabled DockTrigger mid-run", async ({ page, browserName }) => {
            await open(page, "disabled-mid");
            await page.locator('[data-witness="before"]').focus();
            await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
            expect(await active(page)).toBe("seat-0");
            await page.keyboard.press("ArrowRight");
            expect(await active(page)).toBe("seat-1");
            await page.keyboard.press("ArrowRight");
            expect(await active(page)).toBe("seat-2");
        });

        // Regression arm: green on 10.1.1 too (its held-control clause), kept because the
        // (b-ii) contract must hold it without that clause.
        test("G-4 · a RadioGroup and a ToggleGroup seated directly keep their arrows", async ({
            page,
        }) => {
            await open(page, "composites");
            for (const group of ["radio", "toggle"]) {
                await page.locator(`[data-item="${group}-x"]`).focus();
                await page.keyboard.press("ArrowRight");
                expect(await active(page), group).toBe(`${group}-y`);
            }
            await page.locator('[data-witness="seat-0"]').focus();
            await page.keyboard.press("ArrowRight");
            expect(await active(page)).toBe("seat-9");
        });
    });
}

// critique-b4 D-1 · a disabled DockTrigger paints disabled. Scene `disabled-paint`: a
// select, dropdown and popover DockTrigger, each disabled, then an enabled popover
// trigger. Each disabled arm computes `opacity` equal to `--opacity-disabled` and
// `cursor: not-allowed`, and a hover and a press over it leave its fill and scale at
// rest. Where the pointer can hover (`(hover: hover)`), the enabled trigger takes the
// hover fill, so the pointer is known to reach the run. Where it cannot (the
// coarse-touch project), a dock seat's hover sits under `@media (hover: hover)`, so the
// enabled trigger takes no hover fill either, and the disabled arms are read the same
// way. These cells read computed style, the one place in this spec that reads paint, in
// both schemes. RED on abd829944 (the trigger paint keyed on `:disabled`, which 2b4efe77e
// had moved to `aria-disabled`: opacity 1, cursor pointer, the enabled hover fill).
type Paint = { opacity: string; token: string; cursor: string; background: string; scale: string };

async function paintOf(page: Page, name: string): Promise<Paint> {
    return page.locator(`[data-witness="${name}"]`).evaluate(async (el) => {
        await Promise.all(el.getAnimations().map((a) => a.finished.catch(() => undefined)));
        const cs = getComputedStyle(el);
        return {
            opacity: cs.opacity,
            token: cs.getPropertyValue("--opacity-disabled").trim(),
            cursor: cs.cursor,
            background: cs.backgroundColor,
            scale: cs.scale,
        };
    });
}

for (const [label, viewport] of [
    ["1440", { width: 1440, height: 900 }],
    ["390", { width: 390, height: 844 }],
] as const) {
    for (const scheme of ["light", "dark"] as const) {
        test.describe(`10.1.2 · ${label} · ${scheme}`, () => {
            test.use({ viewport, colorScheme: scheme });

            test("D-1 · a disabled DockTrigger paints disabled and takes no hover or press fill", async ({
                page,
            }) => {
                await open(page, "disabled-paint");
                expect(
                    await page.evaluate(() => document.documentElement.classList.contains("dark")),
                    "the scheme reached the page",
                ).toBe(scheme === "dark");

                const live = page.locator('[data-witness="live"]');
                const liveRest = await paintOf(page, "live");
                const hovers = await page.evaluate(() => matchMedia("(hover: hover)").matches);
                await live.hover();
                const liveHovered = (await paintOf(page, "live")).background;
                if (hovers) {
                    expect(liveHovered, "the enabled trigger's hover fill").not.toBe(liveRest.background);
                } else {
                    expect(liveHovered, "no hover fill where the pointer cannot hover").toBe(
                        liveRest.background,
                    );
                }

                for (const arm of ["select", "dropdown", "popover"]) {
                    const seat = page.locator(`[data-witness="${arm}"]`);
                    await page.mouse.move(0, 0);
                    const rest = await paintOf(page, arm);
                    expect(await seat.getAttribute("aria-disabled"), arm).toBe("true");
                    expect(Number(rest.token), `${arm} --opacity-disabled`).toBeLessThan(1);
                    expect(Number(rest.opacity), `${arm} opacity`).toBeCloseTo(Number(rest.token), 3);
                    expect(rest.cursor, `${arm} cursor`).toBe("not-allowed");

                    await seat.hover();
                    const hovered = await paintOf(page, arm);
                    expect(hovered.background, `${arm} hover fill`).toBe(rest.background);
                    expect(hovered.opacity, `${arm} hover opacity`).toBe(rest.opacity);

                    await page.mouse.down();
                    const pressed = await paintOf(page, arm);
                    await page.mouse.up();
                    expect(pressed.background, `${arm} press fill`).toBe(rest.background);
                    expect(pressed.scale, `${arm} press scale`).toBe(rest.scale);
                    await page.keyboard.press("Escape");
                }
            });
        });
    }
}

// O-101 · DOCK-STALE-EXPANDED-ENDPOINT (value.js letter 2026-10-19; INBOUND O-101,
// O-101a). The scene's full pane is a breakpoint's (12 seats at >= 768px, 3 below), so a
// resize across 768px changes it. Every painted frame is sampled from just before the
// change.
// RED on 10.1.1, which latched the expanded endpoint only while expanded, so a morph
// reserved the old pane's span.
//
// Three sequences, each at 1440->390 and 390->1440:
// - `collapsed`: expand and collapse at the first width, change the pane while collapsed,
//   expand (`pin` expands it in the same render as the breakpoint, value.js's shape;
//   otherwise `__expand()` after the collapsed dock re-lays out). Witness:
//   `--dock-expanded-px` on the first morphing frame equals the settled size (+-1 px).
// - `reversal`: expand and collapse at the first width, then 60 ms into a collapse change
//   the pane and expand again.
// - `mid-expand`: collapsed at the first width, expand, and 60 ms in change the pane.
//   Witness for both: every morphing frame after the change reserves the settled size
//   (+-1 px), so the pane retargets the reserved box rather than leaving it.
// All three: no frame has the document scrolling on the morph axis.
//
// The horizontal dock reserves `inline-size`; the vertical one (`?axis=vertical`)
// reserves `block-size`. The vertical dock is capped at `--dock-max-block-size`, so a
// stale reservation there shows as the reserved size, not as document scroll.
interface Frame {
    morphing: boolean;
    changed: boolean;
    reserved: number;
    size: number;
    scroll: number;
    client: number;
}

type Axis = "horizontal" | "vertical";
type Sequence = "collapsed" | "pinned" | "reversal" | "mid-expand";

const viewport = (width: number) => ({ width, height: 844 });

async function driveStaleEndpoint(
    page: Page,
    axis: Axis,
    from: number,
    to: number,
    sequence: Sequence,
    scene: "stale-endpoint" | "overflow" = "stale-endpoint",
) {
    await page.setViewportSize(viewport(from));
    const pin = sequence === "pinned" ? (to < 768 ? "narrow" : "wide") : "";
    await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=${scene}&pin=${pin}&axis=${axis}`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    const settled = (posture: "expanded" | "collapsed") =>
        page.waitForFunction(
            (p) => {
                const el = document.querySelector(".glass-dock");
                return !!el && el.classList.contains(p) && !el.hasAttribute("data-morphing");
            },
            posture,
        );
    const call = (name: string) =>
        page.evaluate((n) => (window as unknown as Record<string, () => void>)[n](), name);

    await settled("collapsed");
    if (sequence !== "mid-expand") {
        // Expand and collapse at the first width, so the endpoints are the first pane's.
        await call("__expand");
        await settled("expanded");
        await page.waitForTimeout(150);
        if (sequence !== "reversal") {
            await call("__collapse");
            await settled("collapsed");
            await page.waitForTimeout(150);
        }
    }

    await page.evaluate(
        ({ vertical, to }) => {
            const w = window as unknown as { __frames: Frame[]; __stop: boolean };
            w.__frames = [];
            w.__stop = false;
            // Each frame is read in a task posted from its rAF callback, so the sample is
            // the state that frame painted: the resize step and the rAF callbacks run
            // before the ResizeObserver delivery that writes the new endpoint. The frame's
            // width is the one its rAF saw; a task that finds the viewport changed since
            // then reads a state no frame painted (WebKit can resize between a frame's paint
            // and its task), so it is not a sample, and the next frame reads that paint.
            const painted = new MessageChannel();
            painted.port1.onmessage = (e: MessageEvent<number>) => {
                if (innerWidth !== e.data) return;
                const el = document.querySelector<HTMLElement>(".glass-dock")!;
                const root = document.documentElement;
                w.__frames.push({
                    morphing: el.hasAttribute("data-morphing"),
                    changed: e.data === to,
                    reserved: Number.parseFloat(el.style.getPropertyValue("--dock-expanded-px")),
                    size: vertical ? el.offsetHeight : el.offsetWidth,
                    scroll: vertical ? root.scrollHeight : root.scrollWidth,
                    client: vertical ? root.clientHeight : root.clientWidth,
                });
            };
            const tick = () => {
                painted.port2.postMessage(innerWidth);
                if (!w.__stop) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        },
        { vertical: axis === "vertical", to },
    );

    if (sequence === "reversal") {
        await call("__collapse");
        await page.waitForTimeout(60);
        await page.setViewportSize(viewport(to));
        await call("__expand");
    } else if (sequence === "mid-expand") {
        await call("__expand");
        await page.waitForTimeout(60);
        await page.setViewportSize(viewport(to));
    } else {
        await page.setViewportSize(viewport(to));
        if (sequence === "collapsed") {
            await page.waitForTimeout(250);
            await expect(page.locator(".glass-dock")).toHaveClass(/collapsed/);
            await call("__expand");
        }
    }
    await page.waitForFunction(() =>
        (window as unknown as { __frames: Frame[] }).__frames.some((f) => f.morphing),
    );
    await settled("expanded");
    await page.waitForTimeout(200);
    await page.evaluate(() => ((window as unknown as { __stop: boolean }).__stop = true));
    return page.evaluate(() => (window as unknown as { __frames: Frame[] }).__frames);
}

for (const axis of ["horizontal", "vertical"] as const) {
    for (const [from, to] of [
        [1440, 390],
        [390, 1440],
    ] as const) {
        for (const sequence of ["pinned", "collapsed", "reversal", "mid-expand"] as const) {
            test(`O-101 · ${axis} · ${sequence} · the expanded endpoint follows the pane (${from}->${to})`, async ({
                page,
            }) => {
                const seq = await driveStaleEndpoint(page, axis, from, to, sequence);
                const rest = seq[seq.length - 1];
                expect(rest.morphing).toBe(false);
                if (sequence === "pinned" || sequence === "collapsed") {
                    const start = seq.find((f) => f.morphing)!;
                    expect.soft(
                        Math.abs(start.reserved - rest.size),
                        `reserved ${start.reserved}px at morph start, settled at ${rest.size}px`,
                    ).toBeLessThanOrEqual(1);
                } else {
                    expect(
                        seq.some((f) => f.morphing && f.changed),
                        "the pane changed while the morph ran",
                    ).toBe(true);
                    const stale = seq.filter(
                        (f) => f.morphing && f.changed && !(Math.abs(f.reserved - rest.size) <= 1),
                    );
                    expect.soft(
                        stale.length,
                        `morphing frames after the change reserving other than the settled ${rest.size}px (${[...new Set(stale.map((f) => f.reserved))].join(", ")})`,
                    ).toBe(0);
                }
                const over = seq.filter((f) => f.scroll > f.client);
                expect
                    .soft(
                        over.length,
                        `frames with the document scrolling on the ${axis} axis, of ${seq.length} (max ${Math.max(0, ...over.map((f) => f.scroll))}, client ${rest.client})`,
                    )
                    .toBe(0);
            });
        }
    }
}

// O-101a, 10.1.2 critique b2 D-2. A constant pane wider than the narrow host (scene
// `overflow`: 20 seats, natural span 960, so the run scrolls at 390 and fits at 1440),
// with the HOST changing during the morph rather than the pane. No observed box but the
// host moves while the root is held at its reservation. Same sequences and assertions
// as the O-101 cells above. RED on 10.1.1 and on the round-1 cure, whose per-posture
// frame (root less natural span) encoded the old host: 976 reserved for 390 with the
// document at `scrollWidth` 683, and 390 reserved for 976, then a 586 px snap at settle.
for (const [from, to] of [
    [1440, 390],
    [390, 1440],
] as const) {
    for (const sequence of ["collapsed", "reversal", "mid-expand"] as const) {
        test(`O-101a · a host change during the morph · ${sequence} (${from}->${to})`, async ({ page }) => {
            const seq = await driveStaleEndpoint(page, "horizontal", from, to, sequence, "overflow");
            const rest = seq[seq.length - 1];
            expect(rest.morphing).toBe(false);
            const stale = seq.filter(
                (f) =>
                    f.morphing &&
                    f.changed &&
                    (sequence !== "collapsed" || f === seq.find((g) => g.morphing)) &&
                    !(Math.abs(f.reserved - rest.size) <= 1),
            );
            expect.soft(
                stale.length,
                `morphing frames after the change reserving other than the settled ${rest.size}px (${[...new Set(stale.map((f) => f.reserved))].join(", ")})`,
            ).toBe(0);
            const over = seq.filter((f) => f.scroll > f.client);
            expect
                .soft(
                    over.length,
                    `frames with the document scrolling, of ${seq.length} (max ${Math.max(0, ...over.map((f) => f.scroll))}, client ${rest.client})`,
                )
                .toBe(0);
        });
    }
}

// 10.1.2 critique b2 D-1. A capture lays panes out to read an endpoint; it must leave a
// scrolled run where it is. Scene `scroll`: an always-open dock whose run scrolls, scrolled
// to an interior rest, then one seat's text changes (a MutationObserver capture) and one
// seat widens (a ResizeObserver capture). The text change leaves the offset; the resize
// moves it only forward, never to the leading edge. RED on the round-1 cure in WebKit
// (312 -> 24 at 390, 312 -> 0 at 1440); GREEN on 10.1.1. At 393 the port is 377 px wide,
// so each seat's snap position falls on a half pixel, which WebKit's whole-pixel offset
// cannot meet exactly. RED on 11.4.0 in WebKit 2287, which re-snapped the run by place,
// a seat back (317 -> 309 at 390, 316 -> 308 at 393); GREEN once the run holds its seat.
for (const [width, n] of [
    [390, 20],
    [393, 20],
    [1440, 60],
] as const) {
    test(`O-101 · a capture keeps a scrolled run's scroll position (${width})`, async ({ page }) => {
        await page.setViewportSize(viewport(width));
        await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=${n}`);
        await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
        await page.locator('[data-witness="seat-0"]').waitFor();
        await page.waitForTimeout(600);
        const frames2 = () =>
            page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        const offset = () => run(page).evaluate((el) => el.scrollLeft);
        await run(page).evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
        await page.waitForTimeout(400);
        const at = await offset();
        expect(at, "the run scrolled to an interior rest").toBeGreaterThan(0);

        await page.evaluate(() => (window as unknown as { __tick: () => void }).__tick());
        await frames2();
        await page.waitForTimeout(200);
        expect(await offset(), "after a seat's text changed").toBe(at);

        await page.evaluate(() => (window as unknown as { __grow: () => void }).__grow());
        await frames2();
        await page.waitForTimeout(200);
        expect(await offset(), "after a seat resized").toBeGreaterThanOrEqual(at);
    });
}

// The same resize under a run that rests on its current seat, and under one that rests at
// its end. The current seat stays centred, and the end stays the end. RED on 11.4.0 in
// WebKit 2287, which re-snaps by place and not by seat: the current seat's run came to
// rest a seat back (seat 10 -> 9 at 390), and the end's run off its end (1456 -> 1464 at
// 1440); GREEN in Chromium and WebKit 2370. Then the last seat widens under the run at its
// end, where the last seats share the end's snap position: the run stays at the new end,
// its last seat whole. RED on 11.4.0 in Chromium and WebKit, which kept the first seat
// of that group and left the run short of the end (586 -> 605 against 626 at 390). Each
// frame after the resize shows the run where it rests: a hold that waited for the
// engine's scroll would come a frame late, and that frame would show the engine's re-snap.
async function scrollScene(page: Page, width: number, n: number, query = ""): Promise<void> {
    await page.setViewportSize(viewport(width));
    await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=${n}${query}`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.locator('[data-witness="seat-0"]').waitFor();
    await page.waitForTimeout(900);
}

/** The run's offset, its end, and the seat nearest its centre. */
const restOf = (page: Page) =>
    run(page).evaluate((el) => {
        const port = el.getBoundingClientRect();
        const centre = port.left + port.width / 2;
        const seats = [...el.querySelectorAll('[data-witness^="seat-"]')];
        const gaps = seats.map((s) => {
            const r = s.getBoundingClientRect();
            return r.width > 0 ? Math.abs((r.left + r.right) / 2 - centre) : Infinity;
        });
        return { offset: el.scrollLeft, max: el.scrollWidth - el.clientWidth, centred: gaps.indexOf(Math.min(...gaps)) };
    });

/** Widen (or narrow again) or hide a seat of the scene, then read the run's offset in each
 *  of the next `count` frames, after the frame's paint. */
const framesAfter = (page: Page, act: { grow: number } | { hide: number }, count = 12) =>
    page.evaluate(
        ({ act, count }) =>
            new Promise<number[]>((resolve) => {
                const el = document.querySelector<HTMLElement>(".dock-run")!;
                if ("grow" in act) (window as unknown as { __grow: (i: number) => void }).__grow(act.grow);
                else document.querySelector<HTMLElement>(`[data-witness="seat-${act.hide}"]`)!.style.display = "none";
                const out: number[] = [];
                const tick = () =>
                    requestAnimationFrame(() =>
                        setTimeout(() => {
                            out.push(el.scrollLeft);
                            if (out.length < count) tick();
                            else resolve(out);
                        }, 0),
                    );
                tick();
            }),
        { act, count },
    );

const awayFrom = (frames: number[], offset: number) => frames.filter((f) => Math.abs(f - offset) > 0.5);

for (const [width, n, current] of [
    [390, 20, 10],
    [1440, 60, 21],
] as const) {
    for (const [rest, grow] of [
        ["its current seat", 2],
        ["its end", 2],
        ["its end as its last seat widens", n - 1],
    ] as const) {
        test(`O-101 · a resize keeps a run resting on ${rest} (${width})`, async ({ page }) => {
            await scrollScene(page, width, n, rest === "its current seat" ? `&current=${current}` : "");
            if (rest !== "its current seat") {
                await run(page).evaluate((el) => el.scrollTo({ left: el.scrollWidth, behavior: "instant" }));
                await page.waitForTimeout(400);
            }
            const before = await restOf(page);
            if (rest === "its current seat") expect(before.centred, "the run rests on its current seat").toBe(current);
            else expect(before.offset, "the run rests at its end").toBe(before.max);
            const frames = await framesAfter(page, { grow });
            await page.waitForTimeout(200);
            const after = await restOf(page);
            if (rest === "its current seat") expect(after.centred, "after a seat resized").toBe(current);
            else expect(after.offset, "after a seat resized").toBe(after.max);
            expect(awayFrom(frames, after.offset), "frames that showed the run elsewhere").toEqual([]);
        });
    }
}

// Two resizes a beat apart under an interior rest with no current seat: seat 2 widens,
// which lifts seat 3 off the run's start, and three frames later narrows again, which
// puts it back. The hold's own scroll after the first leaves the run on the seat it rests
// on, so the second is held too. A hold that read its own scroll as travel forgot the
// seat, and WebKit 2287 then moved the run a seat on, by place.
test("O-101 · a run keeps its seat through two resizes a beat apart (390)", async ({ page }) => {
    await scrollScene(page, 390, 20);
    await run(page).evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
    await page.waitForTimeout(400);
    const before = await restOf(page);
    await framesAfter(page, { grow: 2 }, 3);
    const frames = await framesAfter(page, { grow: 2 });
    await page.waitForTimeout(200);
    const after = await restOf(page);
    expect(after.centred, "after the second resize").toBe(before.centred);
    expect(awayFrom(frames, after.offset), "frames that showed the run elsewhere").toEqual([]);
});

// The page hides the seat the run rests on. The run can no longer rest there and keeps its
// offset, as each engine does, rather than reading the hidden seat's empty box (which put
// the run at its start). GREEN on 11.4.0.
test("O-101 · a run keeps its offset when the seat it rests on is hidden (390)", async ({ page }) => {
    await scrollScene(page, 390, 20);
    await run(page).evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
    await page.waitForTimeout(400);
    const before = await restOf(page);
    expect(before.offset, "the run rests inside its range").toBeGreaterThan(0);
    const frames = await framesAfter(page, { hide: before.centred });
    await page.waitForTimeout(200);
    const after = await restOf(page);
    expect(after.offset, "after the seat was hidden").toBe(before.offset);
    expect(awayFrom(frames, after.offset), "frames that showed the run elsewhere").toEqual([]);
});

// The run comes to rest by its own glide, then seat 2 widens: one arrow key on from the
// seat it rests on, two, or a press on the seat the port cuts. An engine that keeps the
// offset in whole pixels fires no scroll in the glide's last frames, so the rest is read
// once the glide has landed. RED on 11.4.0 in WebKit 2287, and on a hold that read the rest
// only a beat after a scroll: the run moved a seat back in one frame (365 -> 357 after one
// key, 413 -> 405 after two, 173 -> 165 after the press).
for (const how of ["one key", "two keys", "a press"] as const) {
    test(`O-101 · a resize keeps a run resting where ${how} glided it (390)`, async ({ page }) => {
        await scrollScene(page, 390, 20);
        let to: number;
        if (how === "a press") {
            const cut = await run(page).evaluate((el) => {
                const port = el.getBoundingClientRect();
                const seats = [...el.querySelectorAll('[data-witness^="seat-"]')];
                const i = seats.findIndex((s) => s.getBoundingClientRect().right > port.right + 1);
                return { i, x: port.right - 6, y: (port.top + port.bottom) / 2 };
            });
            to = cut.i;
            await page.mouse.click(cut.x, cut.y);
        } else {
            await run(page).evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
            await page.waitForTimeout(500);
            const from = (await restOf(page)).centred;
            await page.locator(`[data-witness="seat-${from}"]`).focus();
            await page.waitForTimeout(600);
            await page.keyboard.press("ArrowRight");
            if (how === "two keys") {
                await page.waitForTimeout(80);
                await page.keyboard.press("ArrowRight");
            }
            to = from + (how === "two keys" ? 2 : 1);
        }
        await page.waitForTimeout(1500);
        expect((await restOf(page)).centred, `${how} glided the run to seat ${to}`).toBe(to);
        const frames = await framesAfter(page, { grow: 2 });
        await page.waitForTimeout(200);
        const after = await restOf(page);
        expect(after.centred, "after a seat resized").toBe(to);
        expect(awayFrom(frames, after.offset), "frames that showed the run elsewhere").toEqual([]);
    });
}

// The run is let go with no glide and no scroll after it, then seat 2 widens. A press on a
// seat the port shows begins just after the run's last scroll and is held past the beat in
// which the rest is read; its lift moves nothing. Or a wheel stops a key's glide in its
// tail and its travel ends on a seat, so the settle finds the run there. The rest is read
// once the run is free. RED on 11.4.0 in WebKit 2287, and on a hold that read the rest only
// after a scroll or a glide's landing: the run moved a seat back in one frame (365 -> 357
// after the press at 390, 364 -> 356 at 393, 413 -> 405 after the wheel).
for (const width of [390, 393]) {
    test(`O-101 · a resize keeps a run resting where a held press let it go (${width})`, async ({ page }) => {
        await scrollScene(page, width, 20);
        await run(page).evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
        await page.waitForTimeout(500);
        const from = (await restOf(page)).centred;
        const seat = (await page.locator(`[data-witness="seat-${from}"]`).boundingBox())!;
        await page.mouse.move(seat.x + seat.width / 2, seat.y + seat.height / 2);
        await run(page).evaluate((el) => el.scrollBy({ left: 48, behavior: "instant" }));
        await page.mouse.down();
        await page.waitForTimeout(400);
        await page.mouse.up();
        await page.waitForTimeout(600);
        const before = await restOf(page);
        expect(before.centred, "the run rests a seat on").toBe(from + 1);
        const frames = await framesAfter(page, { grow: 2 });
        await page.waitForTimeout(200);
        const after = await restOf(page);
        expect(after.centred, "after a seat resized").toBe(before.centred);
        expect(awayFrom(frames, after.offset), "frames that showed the run elsewhere").toEqual([]);
    });
}

test("O-101 · a resize keeps a run resting where a wheel in a glide's tail left it (390)", async ({ page }) => {
    await scrollScene(page, 390, 20);
    await run(page).evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
    await page.waitForTimeout(500);
    const from = (await restOf(page)).centred;
    const at = await run(page).evaluate((el, from) => {
        const port = el.getBoundingClientRect();
        const rest = (i: number) => {
            const r = el.querySelector(`[data-witness="seat-${i}"]`)!.getBoundingClientRect();
            return el.scrollLeft + (r.left + r.right) / 2 - (port.left + port.width / 2);
        };
        return { one: rest(from + 1), two: rest(from + 2), x: port.left + 20, y: (port.top + port.bottom) / 2 };
    }, from);
    await page.mouse.move(at.x, at.y);
    await page.locator(`[data-witness="seat-${from}"]`).focus();
    await page.waitForTimeout(600);
    await page.keyboard.press("ArrowRight");
    // The glide's tail: the offset is at its target and the glide still holds the snap. Under
    // Reduce Motion the glide is 150 ms and can land in the frame that reaches the target.
    const held = await page.waitForFunction(
        (one) => {
            const el = document.querySelector<HTMLElement>(".dock-run")!;
            if (Math.abs(el.scrollLeft - one) >= 1) return null;
            return el.style.scrollSnapType === "none" ? "the glide" : "nothing";
        },
        at.one,
        { polling: "raf" },
    );
    const reduced = await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (!reduced) expect(await held.jsonValue(), "what held the run as the wheel came").toBe("the glide");
    await page.mouse.wheel(Math.round(at.two - at.one), 0);
    await page.waitForTimeout(1200);
    const before = await restOf(page);
    // A wheel that reached a landed run is taken by the engine's own snap, and the run still
    // rests on a seat.
    expect(before.centred, "the wheel took the run on").toBeGreaterThan(from + 1);
    const frames = await framesAfter(page, { grow: 2 });
    await page.waitForTimeout(200);
    const after = await restOf(page);
    expect(after.centred, "after a seat resized").toBe(before.centred);
    expect(awayFrom(frames, after.offset), "frames that showed the run elsewhere").toEqual([]);
});

// A phone turns upright under a run whose current seat shares the run's start or its end with
// the seats before or after it: too near that end to be centred at 844, it can be at 390, and
// comes to the centre. RED on a hold that kept the first seat of the shared start, or the last
// of the shared end; GREEN on 11.4.0. The same where the mark moved from seat 3 to seat 5,
// which moves nothing at 844, so no travel says the rest changed: RED on a hold that read the
// rest only after travel, GREEN on 11.4.0.
/** The run's offset, its end, and how far the seat's centre is from the port's. */
const offCentre = (page: Page, i: number) =>
    run(page).evaluate((el, i) => {
        const port = el.getBoundingClientRect();
        const r = el.querySelector(`[data-witness="seat-${i}"]`)!.getBoundingClientRect();
        return {
            offset: el.scrollLeft,
            max: el.scrollWidth - el.clientWidth,
            off: (r.left + r.right) / 2 - (port.left + port.width / 2),
            whole: r.left >= port.left - 0.5 && r.right <= port.right + 0.5,
        };
    }, i);

for (const [where, opens, current] of [
    ["the run's start", 5, 5],
    ["the run's end", 34, 34],
    ["the run's start, once the mark moves to it", 3, 5],
] as const) {
    test(`O-101 · a rotation centres a current seat that shares ${where} (844 to 390)`, async ({ page }) => {
        await scrollScene(page, 844, 40, `&current=${opens}`);
        if (opens !== current) {
            await page.evaluate((i) => (window as unknown as { __current: (i: number) => void }).__current(i), current);
            await page.waitForTimeout(600);
        }
        const before = await offCentre(page, current);
        expect(before.offset, `the run rests at ${where}`).toBe(current === 34 ? before.max : 0);
        expect(Math.abs(before.off), "the seat cannot be centred there").toBeGreaterThan(5);
        await page.setViewportSize(viewport(390));
        await page.waitForTimeout(600);
        const after = await offCentre(page, current);
        expect(Math.abs(after.off), "the current seat's distance from the centre").toBeLessThanOrEqual(1);
    });
}

// The reader's key takes the run from its middle to its start, where the current seat shares
// the start too. The run rests where the reader left it, and a rotation keeps it there, with
// the focused seat in view. RED on a hold that takes the current seat of a shared start
// whoever moved the run; GREEN on 11.4.0.
test("O-101 · a rotation keeps a run a key took to its start, with its current seat there too (844 to 390)", async ({ page }) => {
    await scrollScene(page, 844, 40, "&current=5");
    await page.locator('[data-witness="seat-20"]').focus();
    await page.waitForTimeout(900);
    expect((await offCentre(page, 20)).offset, "the focus took the run off its start").toBeGreaterThan(0);
    await page.keyboard.press("Home");
    await page.waitForTimeout(1200);
    expect((await offCentre(page, 0)).offset, "the key took the run to its start").toBe(0);
    await page.setViewportSize(viewport(390));
    await page.waitForTimeout(600);
    const after = await offCentre(page, 0);
    expect(after.offset, "after the rotation").toBe(0);
    expect(after.whole, "the focused seat is in view").toBe(true);
});

// A phone turns upright under a run whose focused seat shares the run's start or its end with
// other seats, where the run is not on its current seat or has none. The focused seat comes to
// the centre with its ring, whether the reader's keys took the run there or the focus moved
// nothing. RED on a hold that asked only for the current seat and then kept the first seat of
// the shared start or the last of the shared end, which cut the focused seat. At the start that
// red is not steady: the engine's own re-snap can bring the seat back first, in some Chromium
// runs and in Playwright WebKit 2370. GREEN on 11.4.0, except the start in Playwright WebKit
// 2287, whose re-snap cuts the seat there.
for (const [how, query, from, key, focused] of [
    ["keys took to the run's end", "", 28, "ArrowRight", 33],
    ["keys took to the run's end, away from its current seat", "&current=20", 28, "ArrowRight", 33],
    ["a focus reached with no travel at the run's end", "", 33, null, 33],
    ["keys took back to the run's start", "", 12, "ArrowLeft", 6],
    ["keys took back to the run's start, away from its current seat", "&current=20", 12, "ArrowLeft", 6],
] as const) {
    test(`O-101 · a rotation centres a focused seat ${how} (844 to 390)`, async ({ page }) => {
        await scrollScene(page, 844, 40, query);
        if (key === null) {
            await run(page).evaluate((el) => el.scrollTo({ left: el.scrollWidth, behavior: "instant" }));
            await page.waitForTimeout(500);
        }
        await page.locator(`[data-witness="seat-${from}"]`).focus();
        await page.waitForTimeout(800);
        for (let i = from; key !== null && i !== focused; i += key === "ArrowRight" ? 1 : -1) {
            await page.keyboard.press(key);
            await page.waitForTimeout(350);
        }
        await page.waitForTimeout(900);
        expect(await active(page), "the focused seat").toBe(`seat-${focused}`);
        const before = await offCentre(page, focused);
        expect(before.offset, "the run rests at that end").toBe(focused === 33 ? before.max : 0);
        expect(Math.abs(before.off), "the seat cannot be centred there").toBeGreaterThan(5);
        await page.setViewportSize(viewport(390));
        await page.waitForTimeout(600);
        const after = await offCentre(page, focused);
        expect(Math.abs(after.off), "the focused seat's distance from the centre").toBeLessThanOrEqual(1);
        expect(after.whole, "the focused seat is in view").toBe(true);
    });
}
