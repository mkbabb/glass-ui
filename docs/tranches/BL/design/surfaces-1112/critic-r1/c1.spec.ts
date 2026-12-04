// Critic, round 1. Each cell prints one READ line and asserts what the cure claims or what the
// base already does; the logs are read on the base and on the stack, both engines, both forms.
import { expect, test, type Page } from "@playwright/test";
import { PNG } from "pngjs";

const C1 = "/tests-visual/critic/c1.html";
const HA = "/tests-visual/critic/ha-sheet.html";
const SHEET = '[data-testid="s-content"]';

async function load(page: Page, query: string): Promise<void> {
    await page.goto(`${C1}?${query}`);
    await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
    await page.waitForTimeout(300);
}

test("c1 live · two roots deep with live regions beside it, the page and the card are hidden", async ({ page }, info) => {
    await load(page, "case=live");
    await page.getByTestId("open").click();
    await page.locator('[role="dialog"][data-state="open"]').waitFor();
    await page.waitForTimeout(400);
    const read = {
        dialog: await page.getByRole("dialog", { name: "People" }).count(),
        done: await page.getByRole("button", { name: "Done" }).count(),
        pageBehind: await page.getByRole("button", { name: "Page behind" }).count(),
        cardBehind: await page.getByRole("button", { name: "Card behind" }).count(),
        liveKept: await page.getByText("3 people home").count(),
    };
    const at = JSON.stringify({ project: info.project.name, read });
    console.log("READ c1-live", at);
    expect(read.dialog, `the dialog is in the tree ${at}`).toBe(1);
    expect(read.pageBehind, `the page behind is hidden ${at}`).toBe(0);
    expect(read.cardBehind, `the card beside the layer is hidden ${at}`).toBe(0);
});

test("c1 ring · a full-width button's ring and a bleeding row in a bottom sheet with no rungs", async ({ page }, info) => {
    await load(page, "case=ring");
    await page.locator(`${SHEET}[data-state="open"]`).waitFor();
    await page.waitForTimeout(1200);
    for (let i = 0; i < 8; i++) {
        const on = await page.evaluate(() => document.activeElement?.getAttribute("data-testid"));
        if (on === "act") break;
        await page.keyboard.press("Tab");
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
        const ca = getComputedStyle(act);
        const cr = getComputedStyle(region);
        return {
            focused: document.activeElement === act,
            focusVisible: act.matches(":focus-visible"),
            outline: `${ca.outlineStyle} ${ca.outlineWidth} offset ${ca.outlineOffset}`,
            region: { ...r(region), overflowX: cr.overflowX, overflowY: cr.overflowY, scrollW: region.scrollWidth, clientW: region.clientWidth },
            plate: r(plate),
            act: r(act),
            bleed: r(bleed),
        };
    }, SHEET);
    const reach = 4;
    const shot = async (x: number, y: number, w: number, hgt: number) =>
        PNG.sync.read(await page.screenshot({ clip: { x, y, width: w, height: hgt } }));
    const lum = (png: PNG) => {
        let sum = 0;
        for (let i = 0; i < png.data.length; i += 4) sum += 0.2126 * png.data[i]! + 0.7152 * png.data[i + 1]! + 0.0722 * png.data[i + 2]!;
        return Math.round((sum / (png.data.length / 4)) * 10) / 10;
    };
    const mid = (read.act.t + read.act.b) / 2;
    // The ring's band left of the button (2 to 4 px out), against the plate's pad nearer its edge.
    const ringBand = lum(await shot(read.act.l - reach, mid - 4, 2, 8));
    const padRef = lum(await shot(read.plate.l + 2, mid - 4, 2, 8));
    const at = JSON.stringify({ project: info.project.name, read, ringBand, padRef, ringContrast: Math.round(Math.abs(ringBand - padRef) * 10) / 10 });
    console.log("READ c1-ring", at);
    expect(read.focusVisible, `the button shows its ring ${at}`).toBe(true);
    expect(Math.abs(ringBand - padRef), `the ring paints left of the button ${at}`).toBeGreaterThan(8);
    expect(read.region.scrollW <= read.region.clientW || read.region.overflowX === "visible", `no sideways scroll ${at}`).toBe(true);
});

test("c1 lift · a bottom sheet off the screen's edge, and a side sheet set in from its edge", async ({ page }, info) => {
    const reads: unknown[] = [];
    for (const side of ["bottom", "right"]) {
        await load(page, `case=lift&side=${side}`);
        await page.locator(`${SHEET}[data-state="open"]`).waitFor();
        await page.waitForTimeout(1200);
        reads.push(
            await page.evaluate((sel) => {
                const el = document.querySelector(sel) as HTMLElement;
                const cs = getComputedStyle(el);
                const b = el.getBoundingClientRect();
                return {
                    side: el.dataset.side,
                    gapToEdge: { bottom: Math.round(innerHeight - b.bottom), right: Math.round(innerWidth - b.right) },
                    corners: [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].join(" "),
                    padBottom: cs.paddingBottom,
                };
            }, SHEET),
        );
    }
    console.log("READ c1-lift", JSON.stringify({ project: info.project.name, reads }));
});

test("c1 nested · an Alert and a resting Surface inside a Dialog", async ({ page }, info) => {
    await load(page, "case=nested");
    await page.locator('[data-testid="plate"][data-state="open"]').waitFor();
    await page.waitForTimeout(800);
    const read = await page.evaluate(() =>
        Object.fromEntries(
            ["plate", "alert", "surface"].map((id) => {
                const el = document.querySelector(`[data-testid="${id}"]`) as HTMLElement | null;
                return [id, el ? getComputedStyle(el).borderTopLeftRadius : null];
            }),
        ),
    );
    console.log("READ c1-nested", JSON.stringify({ project: info.project.name, read }));
});

type Frame = { t: number; y: number | null; x: number | null; o: number | null; state: string | null };

async function film(page: Page, ms: number, act: () => Promise<void>): Promise<Frame[]> {
    await page.evaluate((sel) => {
        const w = window as unknown as { __film: { stop: boolean; frames: Frame[]; t0: number } };
        w.__film = { stop: false, frames: [], t0: performance.now() };
        const tick = (now: number) => {
            const el = document.querySelector(sel) as HTMLElement | null;
            const r = el?.getBoundingClientRect();
            w.__film.frames.push({
                t: Math.round(now - w.__film.t0),
                y: r ? Math.round(r.top * 10) / 10 : null,
                x: r ? Math.round(r.left * 10) / 10 : null,
                o: el ? Math.round(Number(getComputedStyle(el).opacity) * 1000) / 1000 : null,
                state: el?.getAttribute("data-state") ?? null,
            });
            if (!w.__film.stop) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, SHEET);
    await act();
    await page.waitForTimeout(ms);
    return page.evaluate(() => {
        const f = (window as unknown as { __film: { stop: boolean; frames: Frame[] } }).__film;
        f.stop = true;
        return f.frames;
    });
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

const summary = (frames: Frame[], from: number) => {
    const seen = frames.filter((f) => f.y !== null && f.t >= from);
    let up = 0;
    let stall = 0;
    let run = 0;
    let step = 0;
    for (let i = 1; i < seen.length; i++) {
        const d = seen[i]!.y! - seen[i - 1]!.y!;
        if (d < -1) up = Math.max(up, -d);
        step = Math.max(step, Math.abs(d));
        if (Math.abs(d) < 0.05 && seen[i]!.y! < 840) run++;
        else run = 0;
        stall = Math.max(stall, run);
    }
    return { up, stall, step, unmounted: frames[frames.length - 1]!.y === null };
};

test("c1 kept fling · a fling to 0 the host keeps leaves at the finger's speed and unmounts", async ({ page }, info) => {
    await page.goto(HA);
    await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
    await page.waitForTimeout(300);
    await page.locator('[data-testid="s-open"]').click();
    await page.locator(`${SHEET}[data-state="open"]`).waitFor();
    await page.waitForTimeout(1200);
    const rest = (await page.locator(SHEET).boundingBox())!.y;
    const frames = await film(page, 1500, () => fling(page, info.project.name, 360));
    const asks = await page.evaluate(() => (window as unknown as { __asks: boolean[] }).__asks);
    const s = summary(frames, 0);
    const at = JSON.stringify({ project: info.project.name, rest, asks, ...s, frames: frames.slice(0, 60) });
    console.log("READ c1-kept", at);
    expect(asks.includes(false), `asked to close ${at}`).toBe(true);
    expect(s.unmounted, `it left ${at}`).toBe(true);
    expect(s.up, `it never moves back up on its way out ${at}`).toBeLessThanOrEqual(1);
});

test("c1 reduced refused · under Reduce Motion, a refused fling to 0", async ({ page }, info) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`${HA}?held=1`);
    await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
    await page.waitForTimeout(300);
    await page.locator('[data-testid="s-open"]').click();
    await page.locator(`${SHEET}[data-state="open"]`).waitFor();
    await page.waitForTimeout(1200);
    const rest = (await page.locator(SHEET).boundingBox())!.y;
    const frames = await film(page, 1500, () => fling(page, info.project.name, 360));
    const last = frames.filter((f) => f.y !== null).slice(-1)[0] ?? null;
    const s = summary(frames, 0);
    const at = JSON.stringify({ project: info.project.name, rest, last, ...s, frames: frames.slice(0, 70) });
    console.log("READ c1-reduced-refused", at);
    expect(last?.state, `still open ${at}`).toBe("open");
    expect(Math.abs((last?.y ?? 0) - rest), `back on its rung ${at}`).toBeLessThanOrEqual(2);
    expect(last?.o ?? 0, `visible ${at}`).toBeGreaterThanOrEqual(0.99);
});

// The standing exits cell, for the sliding sheet whose exit row 65 moves: no exit completes in
// under two frames, and no frame moves it more than a fifth of its travel, Reduce Motion off and on.
for (const reduced of [false, true])
    for (const side of ["right", "bottom"])
        test(`c1 exits · the ${side} slide's close${reduced ? " under Reduce Motion" : ""}`, async ({ page }, info) => {
            if (reduced) await page.emulateMedia({ reducedMotion: "reduce" });
            await page.goto(`/tests-visual/surfaces/reads.html?case=slide&side=${side}`);
            await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
            await page.waitForTimeout(300);
            await page.locator('[data-testid="s-open"]').click();
            await page.locator(`${SHEET}[data-state="open"]`).waitFor();
            await page.waitForTimeout(1200);
            const box = (await page.locator(SHEET).boundingBox())!;
            const travel = side === "right" ? box.width : box.height;
            const frames = await film(page, 900, () => page.keyboard.press("Escape"));
            const key = side === "right" ? "x" : "y";
            const seen = frames.filter((f) => f.y !== null);
            const at0 = (f: Frame) => (key === "x" ? f.x! : f.y!);
            const moving = seen.filter((f, i) => i > 0 && (f.o !== seen[i - 1]!.o || at0(f) !== at0(seen[i - 1]!)));
            let step = 0;
            for (let i = 1; i < seen.length; i++) step = Math.max(step, Math.abs(at0(seen[i]!) - at0(seen[i - 1]!)));
            let fade = 0;
            for (let i = 1; i < seen.length; i++) fade = Math.max(fade, Math.abs((seen[i]!.o ?? 0) - (seen[i - 1]!.o ?? 0)));
            const at = JSON.stringify({ project: info.project.name, side, reduced, key, travel, movingFrames: moving.length, stepPx: step, stepOfTravel: Math.round((step / travel) * 1000) / 1000, fadeStep: Math.round(fade * 1000) / 1000, frames: seen.slice(0, 40) });
            console.log("READ c1-exits", at);
            expect(moving.length, `the exit runs over two frames or more ${at}`).toBeGreaterThanOrEqual(2);
            expect(step / travel, `no frame takes more than a fifth of the travel ${at}`).toBeLessThanOrEqual(0.2);
        });
