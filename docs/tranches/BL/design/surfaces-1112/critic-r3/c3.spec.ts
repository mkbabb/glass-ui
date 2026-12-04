// The round 3 critic's cells. Each prints its readings as one JSON line ("READ <cell> {...}").
//   c3 rise          a detented bottom sheet set in 80 px from its edge (keyframes' phone sheet),
//                    filmed on every frame of its open: `data-flush`, its bottom corner, its end
//                    padding, its floor and where its footer sits in it
//   c3 rise reduced  the same under Reduce Motion
//   c3 drag          the same sheet at rest, dragged down 4 px a move past the screen's edge and
//                    back, read after each move's frame: its top and bottom edges
import { expect, test, type Page } from "@playwright/test";

const SHEET = '[data-slot="sheet-content"]';
const INSET = 34;
const LIFT = 80;
const url = `/tests-visual/critic3/c3.html?case=inset&lift=${LIFT}`;

async function homeBar(page: Page, project: string): Promise<number> {
    if (!project.startsWith("chromium")) return 0;
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setSafeAreaInsetsOverride", {
        insets: { top: 47, topMax: 47, bottom: INSET, bottomMax: INSET, left: 0, leftMax: 0, right: 0, rightMax: 0 },
    } as never);
    return INSET;
}

type Frame = {
    i: number;
    flush: boolean;
    rbl: number;
    padEnd: number;
    minH: number;
    top: number;
    bottom: number;
    footer: number;
    opacity: number;
};

function readFrame(sel: string, i: number): Frame | null {
    const el = document.querySelector(sel) as HTMLElement | null;
    if (!el) return null;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const foot = el.querySelector('[data-slot="dialog-footer"]') ?? el.querySelector('[data-testid="act"]');
    const f = foot ? foot.getBoundingClientRect() : r;
    const round = (v: number) => Math.round(v * 10) / 10;
    return {
        i,
        flush: el.hasAttribute("data-flush"),
        rbl: parseFloat(cs.borderBottomLeftRadius),
        padEnd: round(parseFloat(cs.paddingBottom)),
        minH: round(parseFloat(cs.minHeight) || 0),
        top: round(r.top),
        bottom: round(r.bottom),
        footer: round(f.top - r.top),
        opacity: round(parseFloat(cs.opacity)),
    };
}

/** Opens the sheet and films it on each of the next `n` frames, read after the frame's other
 *  callbacks have run. */
async function filmOpen(page: Page, n: number): Promise<Frame[]> {
    return page.evaluate(
        ({ sel, n, fn }) =>
            new Promise<Frame[]>((done) => {
                const read = new Function(`return (${fn})`)() as (s: string, i: number) => Frame | null;
                const frames: Frame[] = [];
                let i = 0;
                const tick = () => {
                    setTimeout(() => {
                        const f = read(sel, i++);
                        if (f) frames.push(f);
                        if (i < n) requestAnimationFrame(tick);
                        else done(frames);
                    }, 0);
                };
                (window as unknown as { __open: () => void }).__open();
                requestAnimationFrame(tick);
            }),
        { sel: SHEET, n, fn: readFrame.toString() },
    );
}

async function readNow(page: Page): Promise<Frame> {
    return (await page.evaluate(
        ({ sel, fn }) =>
            new Promise((done) =>
                requestAnimationFrame(() =>
                    setTimeout(() => done((new Function(`return (${fn})`)() as (s: string, i: number) => Frame)(sel, 0)), 0),
                ),
            ),
        { sel: SHEET, fn: readFrame.toString() },
    )) as Frame;
}

for (const reduced of [false, true]) {
    test(`c3 rise${reduced ? " reduced" : ""}: a sheet set in from its edge never reads flush on its way in`, async ({ page }, info) => {
        const inset = await homeBar(page, info.project.name);
        if (reduced) await page.emulateMedia({ reducedMotion: "reduce" });
        await page.goto(url);
        await page.waitForTimeout(400);
        const frames = await filmOpen(page, 70);
        await page.waitForTimeout(1200);
        const rest = await readNow(page);
        const vh = await page.evaluate(() => innerHeight);
        const flushFrames = frames.filter((f) => f.flush).map((f) => f.i);
        let maxFooterStep = 0;
        let at = -1;
        for (let k = 1; k < frames.length; k++) {
            const d = Math.abs(frames[k]!.footer - frames[k - 1]!.footer);
            if (d > maxFooterStep) (maxFooterStep = d), (at = frames[k]!.i);
        }
        const flips = frames
            .filter((f, k) => k > 0 && f.flush !== frames[k - 1]!.flush)
            .map((f) => ({ i: f.i, flush: f.flush, bottomBelowEdge: Math.round((f.bottom - vh) * 10) / 10, padEnd: f.padEnd, rbl: f.rbl, opacity: f.opacity }));
        console.log(
            `READ c3 rise${reduced ? " reduced" : ""} ${info.project.name} ` +
                JSON.stringify({ inset, frames: frames.length, travel: frames.length ? { first: frames[0]!.bottom, f5: frames[Math.min(5, frames.length - 1)]!.bottom, f15: frames[Math.min(15, frames.length - 1)]!.bottom, firstOpacity: frames[0]!.opacity } : null, flushFrames: flushFrames.length, firstFlush: frames.find((f) => f.flush) ?? null, flips, maxFooterStep, at, rest: { ...rest, gap: Math.round((vh - rest.bottom) * 10) / 10 } }),
        );
        expect(rest.flush, "at rest, set in 80 px: not flush").toBe(false);
        expect(Math.round(vh - rest.bottom), "at rest the plate stands 80 px up").toBe(LIFT);
        expect(flushFrames, "no frame of the open reads flush").toEqual([]);
        expect(maxFooterStep, "the footer never steps inside the plate").toBeLessThanOrEqual(1);
    });
}

test("c3 drag: a sheet set in from its edge, dragged past the edge and back, never jumps", async ({ page }, info) => {
    const inset = await homeBar(page, info.project.name);
    await page.goto(url);
    await page.waitForTimeout(400);
    await page.evaluate(() => (window as unknown as { __open: () => void }).__open());
    await page.locator(`${SHEET}[data-state="open"]`).waitFor();
    await page.waitForTimeout(1500);
    const grip = page.locator('[data-slot="sheet-detent-grip"]');
    const box = (await grip.count()) ? await grip.boundingBox() : await page.locator(SHEET).boundingBox();
    const x = box!.x + box!.width / 2;
    const y0 = box!.y + box!.height / 2;
    const vh = await page.evaluate(() => innerHeight);
    const STEP = 4;
    await page.mouse.move(x, y0);
    await page.mouse.down();
    const reads: (Frame & { dy: number })[] = [];
    const path = [
        ...Array.from({ length: 75 }, (_, k) => (k + 1) * STEP),
        ...Array.from({ length: 75 }, (_, k) => (74 - k) * STEP),
    ];
    for (const dy of path) {
        await page.mouse.move(x, y0 + dy);
        reads.push({ ...(await readNow(page)), dy });
    }
    await page.mouse.up();
    let worst = { at: -1, top: 0, bottom: 0 };
    for (let k = 4; k < reads.length; k++) {
        const dt = Math.abs(reads[k]!.top - reads[k - 1]!.top);
        const db = Math.abs(reads[k]!.bottom - reads[k - 1]!.bottom);
        if (Math.max(dt, db) > Math.max(worst.top, worst.bottom)) worst = { at: reads[k]!.dy, top: dt, bottom: db };
    }
    const flips = reads
        .filter((r, k) => k > 0 && r.flush !== reads[k - 1]!.flush)
        .map((r, k) => ({ dy: r.dy, flush: r.flush, bottomBelowEdge: Math.round((r.bottom - vh) * 10) / 10, padEnd: r.padEnd, minH: r.minH }));
    const around = worst.at >= 0 ? reads.filter((r) => Math.abs(r.dy - worst.at) <= 8).map((r) => ({ dy: r.dy, top: r.top, bottom: r.bottom, flush: r.flush, padEnd: r.padEnd, minH: r.minH })) : [];
    console.log(`READ c3 drag ${info.project.name} ` + JSON.stringify({ inset, steps: reads.length, deepest: Math.max(...reads.map((r) => r.bottom - vh)), flips, worst, around }));
    expect(Math.max(worst.top, worst.bottom), "no edge steps more than the pointer's move").toBeLessThanOrEqual(STEP + 2);
});

// c3 wc: a light-DOM Dialog or Sheet holding a web component, focus inside its shadow root, then
// Escape. Filmed on every frame of the close: where focus is, and whether the content still shows.
for (const kind of ["dialog", "sheet"] as const) {
    test(`c3 wc ${kind}: focus inside a web component in the content goes to the opener as the close starts`, async ({ page }, info) => {
        await page.goto(`/tests-visual/critic3/c3.html?case=wc&kind=${kind}`);
        const content = kind === "sheet" ? '[data-testid="s-content"]' : '[data-testid="d-content"]';
        await page.getByTestId("trigger").click();
        await page.locator(`${content}[data-state="open"]`).waitFor();
        await page.waitForTimeout(900);
        await page.locator("x-field input").click();
        const before = await page.evaluate(() => {
            let a: Element | null = document.activeElement;
            while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement;
            return a?.tagName ?? null;
        });
        await page.evaluate((sel) => {
            const film: { f: number; focus: string; state: string | null }[] = [];
            (window as unknown as { __film: typeof film }).__film = film;
            let f = 0;
            const tick = () => {
                let a: Element | null = document.activeElement;
                while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement;
                const focus =
                    a?.getAttribute("data-testid") === "trigger" ? "trigger" : a?.tagName === "INPUT" ? "input" : (a?.tagName ?? "null").toLowerCase();
                film.push({ f: f++, focus, state: document.querySelector(sel)?.getAttribute("data-state") ?? null });
                if (f < 60) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        }, content);
        await page.keyboard.press("Escape");
        await page.waitForTimeout(1500);
        const film = (await page.evaluate(() => (window as unknown as { __film: unknown[] }).__film)) as { f: number; focus: string; state: string | null }[];
        const leaving = film.filter((r) => r.state === "closed");
        const heldInLeaving = leaving.filter((r) => r.focus !== "trigger");
        const end = film[film.length - 1]!;
        console.log(
            `READ c3 wc ${kind} ${info.project.name} ` +
                JSON.stringify({ before, leavingFrames: leaving.length, heldInLeaving: heldInLeaving.length, firstTrigger: film.find((r) => r.focus === "trigger")?.f ?? null, firstLeaving: leaving[0]?.f ?? null, end, sample: film.slice(0, 12) }),
        );
        expect(before, "the inner input took focus").toBe("INPUT");
        expect(end.focus, "focus ends on the opener").toBe("trigger");
        expect(heldInLeaving.length, "no frame of the exit holds focus inside the leaving content").toBe(0);
    });
}
