// Round 2's cells, one READ line each: row 85 beside live regions, row 71's ring and bleeding
// row, row 68 on flush and set-in sheets, row 203 under Reduce Motion, and the frost of a
// glass sheet with and without anchor positioning (row 64c with LF-9).
import { expect, test, type Page } from "@playwright/test";
import { PNG } from "pngjs";

const R2 = "/tests-visual/surfaces/r2.html";
const HA = "/tests-visual/surfaces/ha-sheet.html";
const SHEET = '[data-testid="s-content"]';

async function load(page: Page, query: string): Promise<void> {
    await page.goto(`${R2}?${query}`);
    await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
    await page.waitForTimeout(300);
}

test("r2 live · two roots deep beside live regions: the buttons beside them hidden, the regions kept", async ({ page }, info) => {
    await load(page, "case=live");
    const rounds: Record<string, number>[] = [];
    for (let round = 1; round <= 2; round++) {
        await page.getByTestId("open").click();
        await page.locator('[role="dialog"][data-state="open"]').waitFor();
        await page.waitForTimeout(400);
        const open = {
            dialog: await page.getByRole("dialog", { name: "People" }).count(),
            done: await page.getByRole("button", { name: "Done" }).count(),
            pageBehind: await page.getByRole("button", { name: "Page behind" }).count(),
            cardBehind: await page.getByRole("button", { name: "Card behind" }).count(),
            live: await page.getByRole("status").count(),
        };
        await page.keyboard.press("Escape");
        await page.locator('[role="dialog"]').waitFor({ state: "detached" });
        await page.waitForTimeout(150);
        rounds.push({
            ...open,
            pageAfter: await page.getByRole("button", { name: "Page behind" }).count(),
            cardAfter: await page.getByRole("button", { name: "Card behind" }).count(),
            liveAfter: await page.getByRole("status").count(),
        });
    }
    const at = JSON.stringify({ project: info.project.name, rounds });
    console.log("READ r2-live", at);
    for (const r of rounds) {
        expect(r.dialog, `the dialog is in the tree ${at}`).toBe(1);
        expect(r.done, `its button too ${at}`).toBe(1);
        expect(r.pageBehind, `the page's button is hidden ${at}`).toBe(0);
        expect(r.cardBehind, `the card's button is hidden ${at}`).toBe(0);
        expect(r.live, `both live regions are kept ${at}`).toBe(2);
        expect(r.pageAfter + r.cardAfter + r.liveAfter, `after the close all four are back ${at}`).toBe(4);
    }
});

test("r2 ring · a bottom sheet with no rungs: the last button's ring whole, the bleeding row to the plate's edge", async ({ page }, info) => {
    await load(page, "case=ring");
    await page.locator(`${SHEET}[data-state="open"]`).waitFor();
    await page.waitForTimeout(1200);
    for (let i = 0; i < 8; i++) {
        const on = await page.evaluate(() => document.activeElement?.getAttribute("data-testid"));
        if (on === "act") break;
        // WebKit on a Mac skips buttons on Tab, as Safari does; Option+Tab reaches them.
        await page.keyboard.press(info.project.name.startsWith("webkit") ? "Alt+Tab" : "Tab");
    }
    await page.waitForTimeout(300);
    const read = await page.evaluate((sel) => {
        const plate = document.querySelector(sel) as HTMLElement;
        const region = plate.querySelector('[data-slot="sheet-content-region"]') as HTMLElement;
        const act = plate.querySelector('[data-testid="act"]') as HTMLElement;
        const bleed = plate.querySelector('[data-testid="bleed"]') as HTMLElement;
        const r = (e: Element) => {
            const b = e.getBoundingClientRect();
            return { l: Math.round(b.left * 10) / 10, r: Math.round(b.right * 10) / 10, t: Math.round(b.top * 10) / 10, b: Math.round(b.bottom * 10) / 10 };
        };
        const cr = getComputedStyle(region);
        return {
            focusVisible: act.matches(":focus-visible"),
            region: { ...r(region), overflowX: cr.overflowX, overflowY: cr.overflowY, scrollW: region.scrollWidth, clientW: region.clientWidth, scrollH: region.scrollHeight, clientH: region.clientHeight },
            plate: r(plate),
            act: r(act),
            bleed: r(bleed),
        };
    }, SHEET);
    const shot = async (x: number, y: number, w: number, hgt: number) =>
        PNG.sync.read(await page.screenshot({ clip: { x, y, width: w, height: hgt } }));
    const lum = (png: PNG) => {
        let sum = 0;
        for (let i = 0; i < png.data.length; i += 4) sum += 0.2126 * png.data[i]! + 0.7152 * png.data[i + 1]! + 0.0722 * png.data[i + 2]!;
        return Math.round((sum / (png.data.length / 4)) * 10) / 10;
    };
    const mid = (read.act.t + read.act.b) / 2;
    const cx = (read.act.l + read.act.r) / 2;
    // The ring's band 2 to 4 px out, left of the button and under it, against the plate's pad.
    const inline = { ring: lum(await shot(read.act.l - 4, mid - 4, 2, 8)), pad: lum(await shot(read.plate.l + 2, mid - 4, 2, 8)) };
    const end = { ring: lum(await shot(cx - 4, read.act.b + 2, 8, 2)), pad: lum(await shot(cx - 4, read.plate.b - 3, 8, 2)) };
    const at = JSON.stringify({ project: info.project.name, read, inline, end });
    console.log("READ r2-ring", at);
    expect(read.focusVisible, `the button shows its ring ${at}`).toBe(true);
    expect(Math.abs(inline.ring - inline.pad), `the ring paints left of the button ${at}`).toBeGreaterThan(8);
    expect(Math.abs(end.ring - end.pad), `and under it ${at}`).toBeGreaterThan(8);
    // The base's region is no scroller (its overflow paints); a scroller has nothing to scroll.
    const scrolls = read.region.overflowX !== "visible";
    expect(!scrolls || read.region.scrollW <= read.region.clientW, `no sideways scroll ${at}`).toBe(true);
    expect(!scrolls || read.region.scrollH <= read.region.clientH, `nothing to scroll in a sheet that fits ${at}`).toBe(true);
    expect(Math.abs(read.bleed.l - read.plate.l), `the row reaches the plate's left edge ${at}`).toBeLessThanOrEqual(1.5);
    expect(Math.abs(read.bleed.r - read.plate.r), `and its right edge ${at}`).toBeLessThanOrEqual(1.5);
});

const LIFTS = [
    { side: "bottom", at: 0, det: false },
    { side: "bottom", at: 80, det: false },
    { side: "bottom", at: 0, det: true },
    { side: "bottom", at: 64, det: true },
    { side: "top", at: 0, det: false },
    { side: "right", at: 0, det: false },
    { side: "right", at: 12, det: false },
    { side: "left", at: 12, det: false },
];
const ANCHORED: Record<string, number[]> = { bottom: [2, 3], top: [0, 1], right: [1, 2], left: [0, 3] };

test("r2 lift · square corners and the home-bar pad on a flush plate only", async ({ page }, info) => {
    const reads: { side: string; at: number; det: boolean; corners: string[]; pad: string[]; flush: boolean; gap: number }[] = [];
    for (const l of LIFTS) {
        await load(page, `case=lift&side=${l.side}&at=${l.at}${l.det ? "&det=1" : ""}`);
        await page.locator(`${SHEET}[data-state="open"]`).waitFor();
        await page.waitForTimeout(1200);
        reads.push({
            ...l,
            ...(await page.evaluate(
                ({ sel, side }) => {
                    const el = document.querySelector(sel) as HTMLElement;
                    const cs = getComputedStyle(el);
                    const b = el.getBoundingClientRect();
                    const gap = { bottom: innerHeight - b.bottom, top: b.top, right: innerWidth - b.right, left: b.left }[side]!;
                    return {
                        corners: [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius],
                        pad: [cs.paddingTop, cs.paddingBottom],
                        flush: el.hasAttribute("data-flush"),
                        gap: Math.round(gap * 10) / 10,
                    };
                },
                { sel: SHEET, side: l.side },
            )),
        });
    }
    const at = JSON.stringify({ project: info.project.name, reads });
    console.log("READ r2-lift", at);
    for (const r of reads) {
        const square = r.at === 0 ? ANCHORED[r.side]! : [];
        r.corners.forEach((c, i) =>
            expect(c, `${r.side} at ${r.at}${r.det ? " detented" : ""}: corner ${i} ${at}`).toBe(square.includes(i) ? "0px" : "24px"),
        );
        expect(r.pad[1], `${r.side} at ${r.at}: no inset here, so the pad is the plate's own ${at}`).toBe(r.pad[0]);
    }
});

type Frame = { t: number; y: number | null; o: number | null; state: string | null };

async function film(page: Page): Promise<void> {
    await page.evaluate((sel) => {
        const w = window as unknown as { __film: { stop: boolean; frames: Frame[]; t0: number } };
        w.__film = { stop: false, frames: [], t0: performance.now() };
        const tick = (now: number) => {
            const el = document.querySelector(sel) as HTMLElement | null;
            const r = el?.getBoundingClientRect();
            w.__film.frames.push({
                t: Math.round(now - w.__film.t0),
                y: r ? Math.round(r.top * 10) / 10 : null,
                o: el ? Math.round(Number(getComputedStyle(el).opacity) * 1000) / 1000 : null,
                state: el?.getAttribute("data-state") ?? null,
            });
            if (!w.__film.stop) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, SHEET);
}

async function fling(page: Page, project: string, dy: number): Promise<void> {
    const grip = (await page.locator(`${SHEET} [data-slot="sheet-detent-handle"]`).boundingBox())!;
    const x = grip.x + grip.width / 2;
    const y0 = grip.y + grip.height / 2;
    if (project.startsWith("chromium")) {
        const cdp = await page.context().newCDPSession(page);
        const touch = (type: string, y?: number) =>
            cdp.send("Input.dispatchTouchEvent", { type, touchPoints: y === undefined ? [] : [{ x, y, id: 1 }] } as never);
        await touch("touchStart", y0);
        for (let i = 1; i <= 6; i++) {
            await touch("touchMove", y0 + (i * dy) / 6);
            await page.waitForTimeout(16);
        }
        await touch("touchEnd");
        await cdp.detach();
    } else {
        await page.mouse.move(x, y0);
        await page.mouse.down();
        for (let i = 1; i <= 6; i++) {
            await page.mouse.move(x, y0 + (i * dy) / 6);
            await page.waitForTimeout(16);
        }
        await page.mouse.up();
    }
}

test("r2 reduced refused · under Reduce Motion a refused fling never moves the sheet while it shows", async ({ page }, info) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`${HA}?held=1`);
    await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
    await page.waitForTimeout(300);
    await page.locator('[data-testid="s-open"]').click();
    await page.locator(`${SHEET}[data-state="open"]`).waitFor();
    await page.waitForTimeout(1200);
    const rest = (await page.locator(SHEET).boundingBox())!.y;
    await film(page);
    await fling(page, info.project.name, 360);
    const released = await page.evaluate(() => performance.now() - (window as unknown as { __film: { t0: number } }).__film.t0);
    await page.waitForTimeout(1200);
    const frames = await page.evaluate(() => {
        const f = (window as unknown as { __film: { stop: boolean; frames: Frame[] } }).__film;
        f.stop = true;
        return f.frames;
    });
    // From the frame where the finger left it (its lowest point), every later move counts.
    const seen = frames.filter((f) => f.y !== null);
    const low = Math.max(...seen.filter((f) => f.t <= released).map((f) => f.y!));
    const after = seen.slice(seen.findIndex((f) => f.y === low));
    let shownStep = 0;
    let minO = 1;
    for (let i = 1; i < after.length; i++) {
        const a = after[i - 1]!;
        const b = after[i]!;
        minO = Math.min(minO, b.o ?? 1);
        if ((a.o ?? 1) > 0.02 && (b.o ?? 1) > 0.02) shownStep = Math.max(shownStep, Math.abs(b.y! - a.y!));
    }
    const last = after[after.length - 1] ?? null;
    const asks = await page.evaluate(() => (window as unknown as { __asks: boolean[] }).__asks);
    const at = JSON.stringify({ project: info.project.name, rest, released: Math.round(released), last, shownStep, minO, asks, frames: after.slice(0, 40) });
    console.log("READ r2-reduced-refused", at);
    expect(asks.filter((a) => !a).length, `asked once ${at}`).toBe(1);
    expect(last?.state, `still open ${at}`).toBe("open");
    expect(Math.abs((last?.y ?? 0) - rest), `back on its rung ${at}`).toBeLessThanOrEqual(2);
    expect(last?.o ?? 0, `shown ${at}`).toBeGreaterThanOrEqual(0.99);
    expect(shownStep, `no frame moves it while it shows ${at}`).toBeLessThanOrEqual(2);
});

test("r2 frost · a glass sheet frosts once where the band stands, and by its plate where it cannot", async ({ page }, info) => {
    await load(page, "case=frost");
    await page.locator(`${SHEET}[data-state="open"]`).waitFor();
    await page.waitForTimeout(1200);
    const read = await page.evaluate((sel) => {
        const plate = document.querySelector(sel) as HTMLElement;
        const band = document.querySelector('[data-slot="glass-graded-halo"]') as HTMLElement | null;
        const box = (e: Element) => {
            const b = e.getBoundingClientRect();
            return [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)];
        };
        return {
            anchors: CSS.supports("anchor-name: --a"),
            plate: getComputedStyle(plate).backdropFilter,
            plateBox: box(plate),
            band: band ? getComputedStyle(band).backdropFilter : null,
            bandBox: band ? box(band) : null,
        };
    }, SHEET);
    // The stripes' luminance range along a 48 px line 200 px inside the plate: a frosted plate
    // smooths them, a bare one shows them whole (Chromium paints backdrop filters in its shots).
    const [x, , w, hgt] = read.plateBox;
    const png = PNG.sync.read(await page.screenshot({ clip: { x: x! + Math.min(200, w! / 2), y: Math.round(hgt! / 2), width: 48, height: 1 } }));
    const lums: number[] = [];
    for (let i = 0; i < png.data.length; i += 4) lums.push(0.2126 * png.data[i]! + 0.7152 * png.data[i + 1]! + 0.0722 * png.data[i + 2]!);
    const range = Math.round((Math.max(...lums) - Math.min(...lums)) * 10) / 10;
    const at = JSON.stringify({ project: info.project.name, read, range });
    console.log("READ r2-frost", at);
    if (info.project.name.startsWith("chromium")) expect(range, `the stripes are frosted ${at}`).toBeLessThan(40);
    if (read.anchors) {
        expect(read.bandBox, `the band takes the plate's box ${at}`).toEqual(read.plateBox);
        expect(read.plate, `and the plate samples nothing ${at}`).toBe("none");
    } else {
        expect(read.plate, `with no band, the plate frosts ${at}`).not.toBe("none");
    }
});

test("r2 touch · a tapped sheet keeps its look, with no light left on it", async ({ page }, info) => {
    test.skip(!info.project.use.hasTouch, "a touch project only");
    await load(page, "case=lift&det=1");
    const plate = page.locator(`${SHEET}[data-state="open"]`);
    await plate.waitFor();
    await page.waitForTimeout(1200);
    const look = () =>
        page.evaluate((sel) => {
            const el = document.querySelector(sel) as HTMLElement;
            const cs = getComputedStyle(el);
            const light = getComputedStyle(el, "::before");
            return {
                hover: el.matches(":hover"),
                hoverMedia: matchMedia("(hover: hover)").matches,
                light: light.opacity,
                bg: cs.backgroundColor,
                shadow: cs.boxShadow,
                border: cs.borderTopColor,
            };
        }, SHEET);
    const rest = await look();
    const box = (await plate.boundingBox())!;
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height - 40);
    await page.waitForTimeout(700);
    const tapped = await look();
    const at = JSON.stringify({ project: info.project.name, rest, tapped });
    console.log("READ r2-touch", at);
    expect(tapped.light, `no light on the tapped plate ${at}`).toBe("0");
    expect({ ...tapped, hover: rest.hover }, `the tapped plate looks as it did ${at}`).toEqual(rest);
});

test("r2 chip · a pill Chip is round-ended at every size; a cell keeps the card's corner", async ({ page }, info) => {
    await load(page, "case=chip");
    const read = await page.evaluate(() =>
        ["xs", "sm", "md", "lg", "cell", "icon"].map((k) => {
            const el = document.querySelector(`[data-testid="chip-${k}"]`) as HTMLElement;
            const b = el.getBoundingClientRect();
            const r = getComputedStyle(el).borderTopLeftRadius;
            // A stadium's corner computes past half the box; the engine clamps what it draws.
            const px = r.endsWith("%") ? (parseFloat(r) / 100) * Math.min(b.width, b.height) : parseFloat(r);
            return { k, h: Math.round(b.height * 10) / 10, w: Math.round(b.width * 10) / 10, r, drawn: Math.round(Math.min(px, b.height / 2, b.width / 2) * 10) / 10 };
        }),
    );
    const at = JSON.stringify({ project: info.project.name, read });
    console.log("READ r2-chip", at);
    for (const c of read.slice(0, 4)) expect(c.drawn, `the ${c.k} pill's corner is half its height ${at}`).toBeCloseTo(c.h / 2, 0);
    expect(parseFloat(read[4]!.r), `the cell keeps the card's corner, not a stadium ${at}`).toBeLessThan(read[4]!.h);
    expect(read[5]!.drawn, `the icon is a circle ${at}`).toBeCloseTo(read[5]!.h / 2, 0);
});

test("r2 pool · a light Dialog over the plain ground: the ground beside it against the far corner", async ({ page }, info) => {
    await load(page, "case=pool");
    const plate = page.locator('[data-testid="d-content"][data-state="open"]');
    await plate.waitFor();
    await page.waitForTimeout(1200);
    const box = (await plate.boundingBox())!;
    const vp = page.viewportSize()!;
    const lum = async (x: number, y: number) => {
        const png = PNG.sync.read(await page.screenshot({ clip: { x: Math.max(0, x - 2), y: Math.max(0, y - 2), width: 4, height: 4 } }));
        let sum = 0;
        for (let i = 0; i < png.data.length; i += 4) sum += 0.2126 * png.data[i]! + 0.7152 * png.data[i + 1]! + 0.0722 * png.data[i + 2]!;
        return Math.round((sum / (png.data.length / 4)) * 10) / 10;
    };
    const cx = box.x + box.width / 2;
    const read = {
        plate: [Math.round(box.x), Math.round(box.y), Math.round(box.width), Math.round(box.height)],
        corner: await lum(6, 6),
        above: await lum(cx, box.y - 24),
        below: await lum(cx, Math.min(vp.height - 6, box.y + box.height + 24)),
        aboveFar: await lum(cx, Math.max(6, box.y - 160)),
        side: box.x > 40 ? await lum(box.x - 24, box.y + box.height / 2) : null,
        veil: await page.evaluate(() => {
            const v = document.querySelector(".glass-focus-veil") as HTMLElement | null;
            if (!v) return null;
            const cs = getComputedStyle(v);
            return { bg: cs.backgroundColor, image: cs.backgroundImage.slice(0, 160), filter: cs.backdropFilter, mask: cs.maskImage.slice(0, 160), opacity: cs.opacity };
        }),
    };
    const at = JSON.stringify({ project: info.project.name, read });
    console.log("READ r2-pool", at);
});
