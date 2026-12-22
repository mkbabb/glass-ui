// Untracked build-seat readings for the 11.4.1 rows, round 3 (the round-2 critic's cells,
// relabelled, and two more). Prints B lines; asserts only its own set-up.
import { expect, test, type Page } from "@playwright/test";

type Box = { left: number; right: number; top: number; bottom: number };
const rect = async (page: Page, sel: string): Promise<Box> => {
    const b = (await page.locator(sel).boundingBox())!;
    return { left: b.x, right: b.x + b.width, top: b.y, bottom: b.y + b.height };
};
const mid = (b: Box) => ({ x: (b.left + b.right) / 2, y: (b.top + b.bottom) / 2 });
const EDIT = '[data-witness="Edit contour"]';
const SUMMARY = '[data-witness="summary"]';

async function openEdge(page: Page, query = ""): Promise<void> {
    await page.goto(`/tests-visual/release-10-1-3/harness.html?scene=edge-anchor&anchor=right&seat=anchored${query}`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.locator(EDIT).waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.mouse.move(4, 700);
    await page.waitForTimeout(300);
    await expect(page.locator(".glass-dock")).toHaveClass(/collapsed/);
}

const state = (page: Page) =>
    page.evaluate(() => {
        const d = document.querySelector(".glass-dock")!;
        const a = document.activeElement as HTMLElement | null;
        const run = d.querySelector<HTMLElement>(".dock-run");
        return {
            posture: d.classList.contains("expanded") ? "expanded" : d.classList.contains("collapsed") ? "collapsed" : "?",
            active: a ? (a.getAttribute("aria-label") ?? a.getAttribute("data-witness") ?? a.className ?? a.tagName) : "null",
            visible: !!a?.matches(":focus-visible"),
            inRun: !!run?.contains(a),
            offset: run ? Math.round(run.scrollLeft * 100) / 100 : null,
            media: `hover:${matchMedia("(hover: hover)").matches} dark:${matchMedia("(prefers-color-scheme: dark)").matches} reduce:${matchMedia("(prefers-reduced-motion: reduce)").matches}`,
        };
    });

/** Open by a hover (mouse screen) or a tap on the summary (touch screen), focus a seat,
 *  Escape, and move the pointer away: the dock rests folded with focus on its face. */
async function escapeToFace(page: Page, ctx: "mouse" | "touch", seatLabel = "Equation"): Promise<void> {
    const dock = page.locator(".glass-dock");
    const s = mid(await rect(page, SUMMARY));
    if (ctx === "touch") await page.touchscreen.tap(s.x, s.y);
    else await page.mouse.move(s.x, s.y, { steps: 3 });
    await page.waitForTimeout(1300);
    await expect(dock).toHaveClass(/expanded/);
    await page.locator(`[data-witness="${seatLabel}"]`).focus();
    await page.keyboard.press("Escape");
    await page.mouse.move(4, 700);
    await page.waitForTimeout(1300);
    await expect(dock).toHaveClass(/collapsed/);
}

// b3a: after Escape a hover opens the dock; then the pointer leaves. Does the dock fold,
// and where does focus stand?
for (const ctx of ["mouse", "touch"] as const) {
    test.describe(`b3a · escape, hover, leave · ${ctx}`, () => {
        test.use({ viewport: { width: 390, height: 844 }, hasTouch: ctx === "touch" });
        test(`b3a · escape, hover, leave (${ctx})`, async ({ page }, info) => {
            await openEdge(page);
            await escapeToFace(page, ctx);
            const s0 = await state(page);
            const h = mid(await rect(page, SUMMARY));
            await page.mouse.move(h.x, h.y, { steps: 3 });
            await page.waitForTimeout(1000);
            const s1 = await state(page);
            await page.mouse.move(4, 700, { steps: 3 });
            await page.waitForTimeout(1500);
            const s2 = await state(page);
            console.log(`B3A ${info.project.name} ${ctx} | escape ${JSON.stringify(s0)} | hover+1000 ${JSON.stringify(s1)} | leave+1500 ${JSON.stringify(s2)}`);
        });
    });
}

// b3b: after Escape, a click (mouse) or a tap (touch) on the folded face, which holds the
// focus Escape handed it. Does the press move focus into the run?
for (const ctx of ["mouse", "touch"] as const) {
    test.describe(`b3b · escape, then press the face · ${ctx}`, () => {
        test.use({ viewport: { width: 390, height: 844 }, hasTouch: ctx === "touch" });
        test(`b3b · escape, then press the face (${ctx})`, async ({ page }, info) => {
            await openEdge(page);
            await escapeToFace(page, ctx);
            const s0 = await state(page);
            const h = mid(await rect(page, SUMMARY));
            if (ctx === "touch") await page.touchscreen.tap(h.x, h.y);
            else await page.mouse.click(h.x, h.y);
            await page.waitForTimeout(1300);
            const s1 = await state(page);
            console.log(`B3B ${info.project.name} ${ctx} | escape ${JSON.stringify(s0)} | press+1300 ${JSON.stringify(s1)}`);
        });
    });
}

// b3c: a run whose roving stop stands far from its start. The reader arrows to the last
// seat, Escape folds, and a hover reopens. Does the run travel, and where?
test.describe("b3c · far stop, escape, hover", () => {
    test.use({ viewport: { width: 390, height: 844 } });
    test("b3c · far stop, escape, hover", async ({ page }, info) => {
        await openEdge(page, "&seats=8");
        const dock = page.locator(".glass-dock");
        const s = mid(await rect(page, SUMMARY));
        await page.mouse.move(s.x, s.y, { steps: 3 });
        await page.waitForTimeout(1300);
        await expect(dock).toHaveClass(/expanded/);
        await page.locator('[data-witness="View layers"]').focus();
        for (let i = 0; i < 12; i++) await page.keyboard.press("ArrowRight");
        await page.waitForTimeout(900);
        const arrowed = await state(page);
        await page.keyboard.press("Escape");
        await page.mouse.move(4, 700);
        await page.waitForTimeout(1300);
        await expect(dock).toHaveClass(/collapsed/);
        const s0 = await state(page);
        const h = mid(await rect(page, SUMMARY));
        await page.mouse.move(h.x, h.y, { steps: 3 });
        const frames = await page.evaluate(
            () =>
                new Promise<number[]>((resolve) => {
                    const out: number[] = [];
                    const t0 = performance.now();
                    const tick = () =>
                        requestAnimationFrame(() => {
                            const run = document.querySelector<HTMLElement>(".glass-dock .dock-run");
                            out.push(run ? Math.round(run.scrollLeft) : -1);
                            if (performance.now() - t0 < 1000) tick();
                            else resolve(out);
                        });
                    tick();
                }),
        );
        const s1 = await state(page);
        const distinct = frames.filter((v, i) => i === 0 || v !== frames[i - 1]);
        console.log(`B3C ${info.project.name} | arrowed ${JSON.stringify(arrowed)} | escape ${JSON.stringify(s0)} | hover+1000 ${JSON.stringify(s1)} | offsets ${distinct.join(",")}`);
    });
});

// b3d: a dock with a current seat that is not its first. Escape, then Enter on the face:
// where focus lands.
test.describe("b3d · current seat, escape, Enter", () => {
    test.use({ viewport: { width: 390, height: 844 } });
    test("b3d · current seat, escape, Enter", async ({ page }, info) => {
        await openEdge(page);
        const dock = page.locator(".glass-dock");
        const s = mid(await rect(page, SUMMARY));
        await page.mouse.move(s.x, s.y, { steps: 3 });
        await page.waitForTimeout(1300);
        await page.evaluate(() => document.querySelector('[data-witness="Export frame"]')!.setAttribute("aria-current", "page"));
        await page.waitForTimeout(600);
        await page.locator('[data-witness="Equation"]').focus();
        await page.keyboard.press("Escape");
        await page.mouse.move(4, 700);
        await page.waitForTimeout(1300);
        await expect(dock).toHaveClass(/collapsed/);
        const s0 = await state(page);
        await page.keyboard.press("Enter");
        await page.waitForTimeout(1300);
        const s1 = await state(page);
        console.log(`B3D ${info.project.name} | escape ${JSON.stringify(s0)} | enter+1300 ${JSON.stringify(s1)}`);
    });
});

// The scroll scene's readings.
const read = (page: Page) =>
    page.locator(".dock-run").evaluate((el) => {
        const port = el.getBoundingClientRect();
        const centre = port.left + port.width / 2;
        const seats = [...el.querySelectorAll('[data-witness^="seat-"]')].map((s) => s.getBoundingClientRect());
        const d = seats.map((r) => Math.abs((r.left + r.right) / 2 - centre));
        const off = Math.min(...d);
        const last = seats[seats.length - 1];
        return {
            offset: el.scrollLeft,
            max: el.scrollWidth - el.clientWidth,
            centred: d.indexOf(off),
            off: Math.round(off * 100) / 100,
            w2: Math.round(seats[2].width * 100) / 100,
            lastCut: Math.round((last.right - port.right) * 100) / 100,
        };
    });

async function scene(page: Page, width: number, n: number, query = "", style = ""): Promise<void> {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=${n}${query}`);
    await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
    await page.locator('[data-witness="seat-0"]').waitFor();
    if (style) await page.addStyleTag({ content: style });
    await page.waitForTimeout(900);
}

const framesAfter = (page: Page, act: string) =>
    page.evaluate(
        (a) =>
            new Promise<number[]>((resolve) => {
                const el = document.querySelector<HTMLElement>(".dock-run")!;
                const out: number[] = [];
                new Function(a)();
                const tick = () =>
                    requestAnimationFrame(() =>
                        setTimeout(() => {
                            out.push(Math.round(el.scrollLeft * 100) / 100);
                            if (out.length < 30) tick();
                            else resolve(out);
                        }, 0),
                    );
                tick();
            }),
        act,
    );

const GROW = "window.__grow()";
const compact = (xs: number[]) => xs.filter((v, i) => i === 0 || v !== xs[i - 1]).join(",");

// b3e: seats whose centres fall off the whole pixel. An interior rest, then seat 2 widens.
for (const [w, dpr] of [
    [45, 1],
    [44.3, 1],
    [45, 2],
    [44.3, 2],
] as const) {
    test.describe(`b3e · seats ${w}px · dpr ${dpr}`, () => {
        test.use({ deviceScaleFactor: dpr });
        test(`b3e · fractional seats ${w}px at dpr ${dpr}`, async ({ page }, info) => {
            await scene(page, 390, 20, "", `.dock-run > [data-witness^="seat-"]{inline-size:${w}px !important;flex:none !important}`);
            await page.locator(".dock-run").evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
            await page.waitForTimeout(500);
            const before = await read(page);
            const frames = await framesAfter(page, GROW);
            await page.waitForTimeout(300);
            const after = await read(page);
            console.log(`B3E ${info.project.name} w${w} dpr${dpr} | before ${JSON.stringify(before)} | after ${JSON.stringify(after)} | frames ${compact(frames)} | kept ${after.centred === before.centred}`);
        });
    });
}

// b3f: a run at its end; a seat in its end group widens (the last, or the third from last).
for (const which of [19, 17] as const) {
    test(`b3f · at its end, seat ${which} widens`, async ({ page }, info) => {
        await scene(page, 390, 20);
        await page.locator(".dock-run").evaluate((el) => el.scrollTo({ left: el.scrollWidth, behavior: "instant" }));
        await page.waitForTimeout(500);
        const before = await read(page);
        const frames = await framesAfter(
            page,
            `document.querySelector('[data-witness="seat-${which}"]').style.minInlineSize = "80px"`,
        );
        await page.waitForTimeout(300);
        const after = await read(page);
        console.log(`B3F ${info.project.name} seat${which} | before ${JSON.stringify(before)} | after ${JSON.stringify(after)} | frames ${compact(frames)} | atEnd ${after.offset === after.max}`);
    });
}

// b3g: a current seat, the run scrolled away by the page (no hand on it), then the run's
// port resizes, or seat 2 widens.
for (const act of ["port", "seat"] as const) {
    test(`b3g · page scrolled off its current seat, then the ${act} changes`, async ({ page }, info) => {
        await scene(page, 390, 20, "&current=10");
        await page.locator(".dock-run").evaluate((el) => el.scrollTo({ left: 150, behavior: "instant" }));
        await page.waitForTimeout(500);
        const before = await read(page);
        if (act === "port") await page.setViewportSize({ width: 420, height: 844 });
        else await page.evaluate(() => (window as unknown as { __grow: () => void }).__grow());
        await page.waitForTimeout(600);
        const after = await read(page);
        console.log(`B3G ${info.project.name} ${act} | before ${JSON.stringify(before)} | after ${JSON.stringify(after)}`);
    });
}

// b3h: seat 2's width eases over 300 ms (a label that glides in), under an interior rest
// with no current seat.
test("b3h · seat 2 eases wider under an interior rest", async ({ page }, info) => {
    await scene(page, 390, 20, "", '[data-witness="seat-2"]{transition:min-inline-size 300ms linear}');
    await page.locator(".dock-run").evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
    await page.waitForTimeout(500);
    const before = await read(page);
    const frames = await framesAfter(page, GROW);
    await page.waitForTimeout(300);
    const after = await read(page);
    console.log(`B3H ${info.project.name} | before ${JSON.stringify(before)} | after ${JSON.stringify(after)} | frames ${compact(frames)} | kept ${after.centred === before.centred}`);
});

// b3i: the scene's own seats at viewport widths that give the port an odd or an even
// width. An interior rest with no current seat, then seat 2 widens.
for (const width of [390, 391, 393, 375, 414] as const) {
    test(`b3i · the scene's seats at ${width}`, async ({ page }, info) => {
        await scene(page, width, 20);
        await page.locator(".dock-run").evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
        await page.waitForTimeout(500);
        const port = await page.locator(".dock-run").evaluate((el) => el.getBoundingClientRect().width);
        const before = await read(page);
        const frames = await framesAfter(page, GROW);
        await page.waitForTimeout(300);
        const after = await read(page);
        console.log(`B3I ${info.project.name} ${width} port ${port} | before ${JSON.stringify(before)} | after ${JSON.stringify(after)} | frames ${compact(frames)} | kept ${after.centred === before.centred}`);
    });
}

// b3j: a run resting on an interior seat, which is then hidden (display: none), or taken
// out of the run. Where does the run go?
for (const act of ["hide", "remove"] as const) {
    test(`b3j · the seat the run rests on is ${act}d`, async ({ page }, info) => {
        await scene(page, 390, 20);
        await page.locator(".dock-run").evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
        await page.waitForTimeout(500);
        const before = await read(page);
        const seat = `[data-witness="seat-${before.centred}"]`;
        const frames = await framesAfter(
            page,
            act === "hide"
                ? `document.querySelector('${seat}').style.display = "none"`
                : `document.querySelector('${seat}').remove()`,
        );
        await page.waitForTimeout(300);
        const after = await read(page);
        console.log(`B3J ${info.project.name} ${act} | before ${JSON.stringify(before)} | after ${JSON.stringify(after)} | frames ${compact(frames)}`);
    });
}

// b3k: a run resting on its current seat at an odd port (393), then seat 2 widens.
test("b3k · current seat at an odd port", async ({ page }, info) => {
    await scene(page, 393, 20, "&current=10");
    const before = await read(page);
    const frames = await framesAfter(page, GROW);
    await page.waitForTimeout(300);
    const after = await read(page);
    console.log(`B3K ${info.project.name} | before ${JSON.stringify(before)} | after ${JSON.stringify(after)} | frames ${compact(frames)} | kept ${after.centred === before.centred}`);
});

// b3l: two resizes a beat apart under an interior rest with no current seat: seat 2
// widens, then three frames later seat 1 widens, or seat 2 narrows again.
for (const [first, second] of [
    [2, 1],
    [2, 2],
] as const) {
    test(`b3l · seat ${first} then seat ${second}, a beat apart`, async ({ page }, info) => {
        await scene(page, 390, 20);
        await page.locator(".dock-run").evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
        await page.waitForTimeout(500);
        const before = await read(page);
        const one = await framesAfter(page, `window.__grow(${first})`);
        const two = await framesAfter(page, `window.__grow(${second})`);
        await page.waitForTimeout(300);
        const after = await read(page);
        console.log(`B3L ${info.project.name} ${first},${second} | before ${JSON.stringify(before)} | after ${JSON.stringify(after)} | frames ${compact(one)} | ${compact(two)} | kept ${after.centred === before.centred}`);
    });
}
