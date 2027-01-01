// glass-ui 11.1.1 witnesses: reduced motion is a fade. Every cell runs with
// `prefers-reduced-motion: reduce`, in the four projects of `release-11-1-1.config.ts`.
//
//   site     a site's own `transition: opacity 144ms`, unlayered and without
//            `!important`, keeps its clock and fades over more than two frames
//   fade     every surface in the exits table appears and leaves on an opacity fade:
//            the fade spans at least two painted frames, its opacity only rises on the
//            way in and only falls on the way out, its box (place and size) never takes
//            a step between its two ends, and the fade is over within 200 ms (one
//            frame of slack for the sampling); a surface that says when its leave has
//            finished says so once, at or after the fade's last seen frame; a glass
//            Sheet's frost layer fades with its plate: it appears and leaves on a fade
//            as the plate does, it enters from 0.02 or less, on every frame it is
//            mounted its opacity is within 0.02 of the plate's, and on the way out it
//            is mounted on every frame the plate is, so it leaves at the plate's last
//            painted value, neither before the plate nor after it; the rows of a menu a
//            dock opened are read against its plate the same way; a Select's field shows its
//            words whole on every frame, and no copy of them is laid over the page
//   fold     a collapsible dock unfolds and folds by cross-fading its two faces, the
//            box landing at once
//   mark     a navigation run's selected plate moves to a new seat by a cross-fade:
//            no painted plate travels, and the new seat's plate fades in
//   press    a pressed control shows its press by colour, not by size: a Button, a dock's
//            icon seat, a dock's tab seat, a SortableList handle, a menu
//            row and the plate of a Dialog's close button, each held pressed by a finger at
//            the phone form (Chromium, through CDP) and by the mouse at the desktop form,
//            keep scale 1 and their width on every frame of the hold, and the held
//            control's fill differs from its fill at rest, a quarter of its crop or more
//            changing colour
//   still    a Slider changes nothing in one frame and nothing past the short clock: each
//            leg of its root, track, fill, the fill's press plate and thumb runs 150 ms
//            or less, and with the mouse its fill takes no transform through a held
//            press and its release, and its press plate's ink fades from rest to the
//            press and back, through values between
import { expect, test, type CDPSession, type Page } from "@playwright/test";
import { PNG } from "pngjs";
import { firstFrame, gotoReady, isPhone, lastBefore, markFilm, press, pressOn, startFilm, stopFilm, type Film, type Frame } from "./release-11-1-1/film";

const EXITS = "/tests-visual/release-11-1-1/exits-harness.html";
const REDUCE = "/tests-visual/release-11-1-1/reduce-harness.html";
const CLOCK = 200;
const SLACK = 1000 / 60 + 4;
const FROST = '[data-slot="glass-graded-halo"]';

async function open(page: Page, path: string): Promise<void> {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await gotoReady(page, path);
    await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
    await page.waitForTimeout(400);
}

type Leg = {
    fading: number;
    rises: boolean;
    falls: boolean;
    span: number;
    boxSteps: number;
    /** The frames that held a box between the ends: [ms from the mark, opacity, x, y, w, h]. */
    stepped: number[][];
    from: number;
    to: number;
};

/** One leg of a fade, from the film's mark: how many frames sit between its two ends,
 *  whether its opacity is monotone, how long it ran and how many painted frames hold a
 *  box that is neither end's. */
function judgeLeg(film: Film, dir: "in" | "out", channel: (f: Frame) => number, box: (f: Frame) => number[] | null): Leg {
    const start = lastBefore(film);
    const after = film.frames.filter((f) => f.t >= film.mark);
    const values = after.map((f) => channel(f));
    const from = channel(start);
    const to = values[values.length - 1];
    const lo = Math.min(from, to);
    const hi = Math.max(from, to);
    // A frame counts as between the ends when it is 2 % of the way from either; the
    // span runs from the first frame that has left the start to the first that has
    // reached the end, each read at half a percent, so an eased tail is counted whole.
    const band = (hi - lo) * 0.02;
    const near = (hi - lo) * 0.005;
    const moving = after.filter((f) => channel(f) > lo + band && channel(f) < hi - band);
    const changed = after.findIndex((f) => Math.abs(channel(f) - from) > near);
    const settled = values.findIndex((v, i) => i >= changed && Math.abs(v - to) <= near);
    const span = changed < 0 ? 0 : (after[settled < 0 ? after.length - 1 : settled].t - after[changed].t);
    let rises = true;
    let falls = true;
    for (let i = 1; i < values.length; i++) {
        if (values[i] < values[i - 1] - 0.02) rises = false;
        if (values[i] > values[i - 1] + 0.02) falls = false;
    }
    // The box at each end: the rest box for the exit, the final box for the entrance.
    const ends = [box(start), box(after[after.length - 1])].filter((b): b is number[] => b !== null);
    const same = (a: number[], b: number[]) => a.every((v, i) => Math.abs(v - b[i]) <= 1.5);
    const stepped = after.filter((f) => channel(f) > 0.01 && box(f) && !ends.some((e) => same(box(f)!, e)));
    return {
        fading: moving.length,
        rises: dir === "in" ? rises : true,
        falls: dir === "out" ? falls : true,
        span: Math.round(span),
        boxSteps: stepped.length,
        stepped: stepped.slice(0, 4).map((f) => [Math.round(f.t - film.mark), +channel(f).toFixed(3), ...box(f)!.map((v) => Math.round(v))]),
        from: +from.toFixed(3),
        to: +to.toFixed(3),
    };
}

function expectFade(leg: Leg, dir: "in" | "out", at: string): void {
    expect(leg.fading, `${dir}: the fade spans at least two frames ${at}`).toBeGreaterThanOrEqual(2);
    expect(dir === "in" ? leg.rises : leg.falls, `${dir}: its opacity is monotone ${at}`).toBe(true);
    expect(leg.boxSteps, `${dir}: no painted frame holds a box between its two ends ${at}`).toBe(0);
    expect(leg.span, `${dir}: the fade is over within ${CLOCK} ms ${at}`).toBeLessThanOrEqual(CLOCK + SLACK);
}

const opacity = (f: Frame) => (f.present ? (f.op ?? 0) : 0);
const boxOf = (f: Frame) => (f.present && f.x !== undefined ? [f.x!, f.y!, f.w!, f.h!] : null);

/** A Sheet's frost layer over one leg from the film's mark, read against its plate: the
 *  frames it is mounted, the frames that hold the plate without it, the most its opacity
 *  differs from the plate's on any frame it is mounted (the plate read as 0 on a frame it
 *  is gone), its first and last opacity, the plate's last opacity, and the frost layer's
 *  own fade. */
function judgeFrost(film: Film, dir: "in" | "out") {
    const after = film.frames.filter((f) => f.t >= film.mark);
    const seen = after.filter((f) => f.alsoOp !== undefined);
    const plate = after.filter((f) => f.present);
    return {
        frames: seen.length,
        bare: plate.filter((f) => f.alsoOp === undefined).length,
        gap: +Math.max(0, ...seen.map((f) => Math.abs(f.alsoOp! - opacity(f)))).toFixed(3),
        first: seen.length ? +seen[0].alsoOp!.toFixed(3) : null,
        last: seen.length ? +seen[seen.length - 1].alsoOp!.toFixed(3) : null,
        plateLast: plate.length ? +opacity(plate[plate.length - 1]).toFixed(3) : null,
        leg: judgeLeg(film, dir, (f) => f.alsoOp ?? 0, () => null),
    };
}

test("site · a site's own opacity fade keeps its clock under reduced motion", async ({ page }, info) => {
    const project = info.project.name;
    await open(page, REDUCE);
    const duration = await page.locator('[data-testid="r-site"]').evaluate((el) => getComputedStyle(el).transitionDuration);
    await startFilm(page, '[data-testid="r-site"]');
    await markFilm(page);
    await pressOn(page, project, '[data-testid="r-site-toggle"]');
    const film = await stopFilm(page, 600);
    const leg = judgeLeg(film, "out", opacity, boxOf);
    const at = JSON.stringify({ duration, ...leg });
    await info.attach("site", { body: at, contentType: "application/json" });
    expect(duration, `its computed clock ${at}`).toBe("0.144s");
    expect(leg.fading, `it fades over more than two frames ${at}`).toBeGreaterThan(2);
});

type Surface = {
    name: string;
    content: string;
    film?: string;
    enter: (page: Page, project: string) => Promise<void>;
    leave: (page: Page, project: string) => Promise<void>;
    desktopOnly?: boolean;
    /** The surface says when its leave has finished (README, "leave-finished"). */
    says?: boolean;
    /** A layer filmed with the plate that fades as it does: a glass Sheet's frost, and the
     *  rows of a menu a dock opened, whose glass is a plate of its own. */
    with?: { layer: string; name: string };
    /** A Select's field: its words stand in it throughout. */
    field?: string;
};

const tap = (sel: string) => (page: Page, project: string) => pressOn(page, project, sel);
const escape = async (page: Page) => page.keyboard.press("Escape");

const frost = { layer: FROST, name: "frost layer" };
const surfaces: Surface[] = [
    { name: "Popover", says: true, content: '[data-testid="x-popover-content"]', enter: tap('[data-testid="x-popover"]'), leave: escape },
    {
        name: "DropdownMenu",
        says: true,
        content: '[data-testid="x-menu-content"]',
        film: '[data-testid="x-menu-content"] .grow-glass',
        with: { layer: '[data-testid="x-menu-content"] .grow-held', name: "rows" },
        enter: tap('[data-testid="x-menu"]'),
        leave: escape,
    },
    { name: "dock Select", says: true, field: '[data-testid="x-select"]', content: '[data-testid="x-select-content"]', enter: tap('[data-testid="x-select"]'), leave: escape },
    { name: "dock Select picked from", says: true, field: '[data-testid="x-select"]', content: '[data-testid="x-select-content"]', enter: tap('[data-testid="x-select"]'), leave: tap('[data-testid="x-opt-Gradient"]') },
    { name: "plain Select", says: true, field: '[data-testid="x-plain-select"]', content: '[data-testid="x-plain-select-content"]', enter: tap('[data-testid="x-plain-select"]'), leave: escape },
    {
        name: "Tooltip",
        content: '[data-testid="x-tooltip-content"]',
        enter: async (page) => page.locator('[data-testid="x-tooltip"]').hover(),
        leave: async (page) => page.mouse.move(8, 880),
        desktopOnly: true,
        says: true,
    },
    { name: "Dialog", says: true, content: '[data-testid="x-dialog-content"]', enter: tap('[data-testid="x-dialog"]'), leave: escape },
    { name: "Sheet right", says: true, with: frost, content: '[data-testid="x-sheet-end-content"]', enter: tap('[data-testid="x-sheet-end"]'), leave: escape },
    { name: "Sheet bottom", says: true, with: frost, content: '[data-testid="x-sheet-bottom-content"]', enter: tap('[data-testid="x-sheet-bottom"]'), leave: escape },
    { name: "detented Sheet", says: true, with: frost, content: '[data-testid="x-detent-content"]', enter: tap('[data-testid="x-detent"]'), leave: escape },
    {
        name: "Toast",
        content: '[data-slot="toast"]',
        film: '[data-slot="toast"] > div',
        enter: tap('[data-testid="x-toast"]'),
        leave: tap('[data-slot="toast"] button[aria-label="Dismiss"]'),
        says: true,
    },
    { name: "Collapsible", content: '[data-testid="x-collapsible-content"]', enter: tap('[data-testid="x-collapsible"]'), leave: tap('[data-testid="x-collapsible"]') },
    { name: "Accordion", content: '[data-testid="x-accordion-content"]', enter: tap('[data-testid="x-accordion"]'), leave: tap('[data-testid="x-accordion"]') },
    {
        name: "ExpandableContainer",
        content: '[data-testid="x-expand"][data-state="expanded"] > [data-part="panel"]',
        enter: tap('[data-testid="x-expand"] [data-mode="expand"]'),
        leave: escape,
    },
];

for (const s of surfaces) {
    test(`fade · a ${s.name} appears and leaves on a fade`, async ({ page }, info) => {
        const project = info.project.name;
        test.skip(Boolean(s.desktopOnly) && isPhone(project), "a Tooltip does not open on touch");
        await open(page, EXITS);
        const sel = s.film ?? s.content;
        const companion = s.with?.layer ?? "";
        await startFilm(page, sel, companion, s.field);
        await markFilm(page);
        await s.enter(page, project);
        const inFilm = await stopFilm(page, 700);
        await page.locator(s.content).first().waitFor();
        await page.waitForTimeout(300);
        await page.evaluate(() => {
            const w = window as unknown as { __said: number[] };
            w.__said = [];
            window.addEventListener("leave-finished", () => w.__said.push(performance.now()));
        });
        await startFilm(page, sel, companion, s.field);
        await markFilm(page);
        await s.leave(page, project);
        const outFilm = await stopFilm(page, 900);
        const said = await page.evaluate(() => (window as unknown as { __said: number[] }).__said);
        const legIn = judgeLeg(inFilm, "in", opacity, boxOf);
        const legOut = judgeLeg(outFilm, "out", opacity, boxOf);
        const lastSeen = Math.max(...outFilm.frames.filter((f) => f.t >= outFilm.mark && opacity(f) > 0.01).map((f) => f.t), outFilm.mark);
        const leave = said.map((t) => Math.round(t - outFilm.t0 - lastSeen));
        const layer = s.with ? { in: judgeFrost(inFilm, "in"), out: judgeFrost(outFilm, "out") } : undefined;
        const at = JSON.stringify({ in: legIn, out: legOut, leave, layer });
        await info.attach("fade", { body: at, contentType: "application/json" });
        expectFade(legIn, "in", at);
        expectFade(legOut, "out", at);
        if (layer) {
            for (const dir of ["in", "out"] as const) {
                expect(layer[dir].frames, `${dir}: the ${s.with!.name} is filmed ${at}`).toBeGreaterThan(0);
                expect(layer[dir].gap, `${dir}: on every frame the ${s.with!.name} is mounted, its opacity is within 0.02 of the plate's ${at}`).toBeLessThanOrEqual(0.02);
                expectFade(layer[dir].leg, dir, `${s.with!.name} ${at}`);
            }
            expect(layer.in.first, `in: the ${s.with!.name} enters from 0.02 or less ${at}`).toBeLessThanOrEqual(0.02);
            expect(layer.out.bare, `out: the ${s.with!.name} is mounted on every frame its plate is, so it leaves at the plate's last painted value ${at}`).toBe(0);
        }
        if (s.field)
            for (const [dir, film] of [["in", inFilm], ["out", outFilm]] as const) {
                const words = film.frames.map((f) => [Math.round(f.t - film.mark), +(f.pressed?.said ?? 0).toFixed(3), f.words ? 1 : 0]);
                const seen = JSON.stringify(words);
                expect(Math.min(...words.map((w) => w[1])), `${dir}: the field shows its words on every frame ${seen}`).toBeGreaterThanOrEqual(0.98);
                expect(words.some((w) => w[2]), `${dir}: no copy of them stands over the page ${seen}`).toBe(false);
            }
        if (s.says) {
            expect(leave.length, `one leave-finished event ${at}`).toBe(1);
            expect(leave[0], `it comes at or after the last seen frame ${at}`).toBeGreaterThanOrEqual(0);
        }
    });
}

/** Films the two faces of the fold dock and the dock's own box, frame by frame. */
async function filmFold(page: Page, act: () => Promise<void>): Promise<{ mark: number; frames: { t: number; full: number; summary: number; box: number[] }[] }> {
    await page.evaluate(() => {
        const w = window as unknown as { __fold: { mark: number; frames: unknown[]; stop: boolean } };
        const dock = document.querySelector<HTMLElement>(".r-fold")!;
        const face = (cls: string) => dock.querySelector<HTMLElement>(`.dock-layer--${cls}`)!;
        const seen = (el: HTMLElement) => {
            const cs = getComputedStyle(el);
            return cs.visibility === "hidden" || cs.display === "none" ? 0 : parseFloat(cs.opacity);
        };
        const fold = { t0: performance.now(), mark: -1, frames: [] as unknown[], stop: false };
        w.__fold = fold;
        const tick = (now: number) => {
            const r = dock.getBoundingClientRect();
            fold.frames.push({ t: now - fold.t0, full: seen(face("full")), summary: seen(face("summary")), box: [r.left, r.top, r.width, r.height] });
            if (!fold.stop) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        (window as unknown as { __foldMark: () => void }).__foldMark = () => (fold.mark = performance.now() - fold.t0);
    });
    await firstFrame(page, "__fold");
    await page.evaluate(() => (window as unknown as { __foldMark: () => void }).__foldMark());
    await act();
    await page.waitForTimeout(800);
    return page.evaluate(() => {
        const f = (window as unknown as { __fold: { mark: number; frames: { t: number; full: number; summary: number; box: number[] }[]; stop: boolean } }).__fold;
        f.stop = true;
        return { mark: f.mark, frames: f.frames };
    });
}

function foldLegs(film: Awaited<ReturnType<typeof filmFold>>, entering: "full" | "summary") {
    const leaving = entering === "full" ? "summary" : "full";
    const frames: Frame[] = film.frames.map((f) => ({ t: f.t, present: true, op: f[entering], x: f.box[0], y: f.box[1], w: f.box[2], h: f.box[3] }));
    const gone: Frame[] = film.frames.map((f) => ({ t: f.t, present: true, op: f[leaving], x: f.box[0], y: f.box[1], w: f.box[2], h: f.box[3] }));
    const asFilm = (fr: Frame[]): Film => ({ mark: film.mark, turn: -1, t0: 0, frames: fr });
    return { in: judgeLeg(asFilm(frames), "in", opacity, boxOf), out: judgeLeg(asFilm(gone), "out", opacity, () => null) };
}

test("fold · a dock unfolds and folds by cross-fading its faces, its box landing at once", async ({ page }, info) => {
    const project = info.project.name;
    await open(page, REDUCE);
    const unfold = await filmFold(page, () => pressOn(page, project, ".r-fold .dock-layer--summary"));
    await page.waitForTimeout(300);
    await page.locator(".r-fold .dock-layer--full.is-active").waitFor();
    // A press outside folds a dock that a press unfolded.
    const fold = await filmFold(page, () => press(page, project, 4, 4));
    const legs = { unfold: foldLegs(unfold, "full"), fold: foldLegs(fold, "summary") };
    const at = JSON.stringify(legs);
    await info.attach("fold", { body: at, contentType: "application/json" });
    expect(legs.unfold.in.to, `it unfolded ${at}`).toBeGreaterThan(0.99);
    expect(legs.fold.in.to, `it folded ${at}`).toBeGreaterThan(0.99);
    for (const [name, leg] of Object.entries(legs)) {
        expectFade(leg.in, "in", `${name} ${at}`);
        expectFade(leg.out, "out", `${name} ${at}`);
    }
});

test("mark · a run's selected plate moves to a new seat by a cross-fade", async ({ page }, info) => {
    const project = info.project.name;
    await open(page, REDUCE);
    await page.locator('.r-run [data-testid="r-seat-0"][aria-current="page"]').waitFor();
    await page.waitForTimeout(300);
    await page.evaluate(() => {
        const w = window as unknown as { __run: { mark: number; frames: unknown[]; stop: boolean } };
        const run = document.querySelector<HTMLElement>(".r-run .dock-run")!;
        // A computed colour's alpha, in any of the forms an engine returns: rgb(a), or a
        // colour function (oklab, color()) with a slash alpha.
        const alpha = (c: string) => {
            if (c === "transparent") return 0;
            const slash = /\/\s*([\d.]+)(%?)\s*\)$/.exec(c);
            if (slash) return parseFloat(slash[1]) / (slash[2] ? 100 : 1);
            const m = /^rgba\(([^)]+)\)$/.exec(c);
            return m ? parseFloat(m[1].split(",")[3]) : 1;
        };
        const seat = (i: number) => document.querySelector<HTMLElement>(`[data-testid="r-seat-${i}"]`)!;
        const film = { t0: performance.now(), mark: -1, frames: [] as unknown[], stop: false };
        w.__run = film;
        const tick = (now: number) => {
            const mark = run.querySelector<HTMLElement>(".dock-run-mark");
            const cs = mark ? getComputedStyle(mark) : null;
            // The mark is in the page only while it crosses; its fill is its `::before`.
            const fill = mark ? getComputedStyle(mark, "::before").backgroundColor : "transparent";
            const r = mark?.getBoundingClientRect();
            film.frames.push({
                t: now - film.t0,
                mark: mark && cs!.display !== "none" && cs!.visibility !== "hidden" ? parseFloat(cs!.opacity) * alpha(fill) : 0,
                x: r ? r.left : 0,
                old: alpha(getComputedStyle(seat(0)).backgroundColor),
                next: alpha(getComputedStyle(seat(3)).backgroundColor),
                held: seat(3).matches(":active, [data-glass-press]"),
            });
            if (!film.stop) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        (window as unknown as { __runMark: () => void }).__runMark = () => (film.mark = performance.now() - film.t0);
    });
    await firstFrame(page, "__run");
    await page.evaluate(() => (window as unknown as { __runMark: () => void }).__runMark());
    await pressOn(page, project, '[data-testid="r-seat-3"]');
    await page.waitForTimeout(800);
    const film = await page.evaluate(() => {
        const f = (window as unknown as { __run: { mark: number; frames: { t: number; mark: number; x: number; old: number; next: number; held: boolean }[]; stop: boolean } }).__run;
        f.stop = true;
        return { mark: f.mark, frames: f.frames };
    });
    // A painted plate that travels: the mark, seen, at a place more than 2 px from where
    // it stood the frame before.
    let travel = 0;
    for (let i = 1; i < film.frames.length; i++) {
        const [a, b] = [film.frames[i - 1], film.frames[i]];
        if (a.mark > 0.05 && b.mark > 0.05 && Math.abs(b.x - a.x) > 2) travel = Math.max(travel, Math.abs(b.x - a.x));
    }
    // The plate on each seat: the seat's own fill (the mark, while it is drawn, paints
    // over seats that then fill nothing, and it is judged by its travel above).
    const seatFilm = (key: "old" | "next"): Film => ({ mark: film.mark, turn: -1, t0: 0, frames: film.frames.map((f) => ({ t: f.t, present: true, op: f[key] })) });
    // A seat that is chosen is still pressed for a moment, and its mark is deeper in the hand:
    // it fades in to that, and from there to the mark at rest once it is let go. Each is a fade.
    const held = film.frames.filter((f) => f.t >= film.mark && f.held);
    const release = held.length ? held[held.length - 1].t : film.mark;
    const next = seatFilm("next");
    const press = { ...next, frames: next.frames.filter((f) => f.t <= release + 1000 / 60) };
    const rest = { ...next, mark: release + 0.01 };
    const settles = opacity(next.frames[next.frames.length - 1]) >= opacity(lastBefore(rest)) ? "in" : "out";
    const legs = {
        press: judgeLeg(press, "in", opacity, () => null),
        rest: judgeLeg(rest, settles, opacity, () => null),
        out: judgeLeg(seatFilm("old"), "out", opacity, () => null),
        travel: Math.round(travel),
    };
    const seen = film.frames.filter((f) => f.t >= film.mark).map((f) => [Math.round(f.t - film.mark), +f.old.toFixed(3), +f.next.toFixed(3), f.held ? 1 : 0]);
    const at = JSON.stringify({ release: Math.round(release - film.mark), ...legs, seen: seen.slice(0, 60) });
    await info.attach("mark", { body: at, contentType: "application/json" });
    expect(legs.travel, `no painted plate travels ${at}`).toBe(0);
    expect(opacity(next.frames[next.frames.length - 1]), `the new seat holds the plate ${at}`).toBeGreaterThan(0.1);
    if (legs.press.to > 0.01) expectFade(legs.press, "in", `new seat, pressed ${at}`);
    if (Math.abs(legs.rest.to - legs.rest.from) > 0.01) expectFade(legs.rest, settles, `new seat, let go ${at}`);
    expectFade(legs.out, "out", `old seat ${at}`);
    // Every leg of a seat runs 150 ms or less.
    for (const leg of [legs.press, legs.rest, legs.out]) expect(leg.span, `a seat's fade is 150 ms ${at}`).toBeLessThanOrEqual(150 + SLACK);
});

/** The share of a crop's pixels whose colour moved by more than 12 (the sum of the three
 *  channels' changes, out of 765) between two screenshots of the same box. */
function changedShare(a: Buffer, b: Buffer): number {
    const [pa, pb] = [PNG.sync.read(a), PNG.sync.read(b)];
    if (pa.width !== pb.width || pa.height !== pb.height) return -1;
    let moved = 0;
    for (let i = 0; i < pa.data.length; i += 4) {
        const d = Math.abs(pa.data[i] - pb.data[i]) + Math.abs(pa.data[i + 1] - pb.data[i + 1]) + Math.abs(pa.data[i + 2] - pb.data[i + 2]);
        if (d > 12) moved++;
    }
    return +(moved / (pa.width * pa.height)).toFixed(3);
}

type PressRead = { rest: number; active: number; scales: string[]; transforms: string[]; widths: number[]; fill: [string, string]; painted: number };

/** Holds a press on `sel` for 300 ms, filming every frame of the hold, and screenshots
 *  the control at rest and held. With the mouse the pointer rests on the control first,
 *  so the held crop differs from a hovered one by the press alone. A control whose plate
 *  is its `::before` is read there (`pseudo`): its scale, transform and fill. The fill is
 *  the background colour and image, since a plate may paint its state as a gradient, and
 *  the opacity of a layer laid over the control's own. */
async function holdPress(page: Page, sel: string, cdp: CDPSession | null, pseudo = ""): Promise<PressRead> {
    await page.locator(sel).first().scrollIntoViewIfNeeded();
    const box = (await page.locator(sel).first().boundingBox())!;
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    const clip = { x: box.x - 2, y: box.y - 2, width: box.width + 4, height: box.height + 4 };
    if (!cdp) await page.mouse.move(x, y);
    await page.waitForTimeout(300);
    const restShot = await page.screenshot({ clip });
    const fillOf = (el: Element, pseudo: string) => {
        const cs = getComputedStyle(el, pseudo || null);
        return `${cs.backgroundColor} ${cs.backgroundImage} ${pseudo ? cs.opacity : ""}`;
    };
    const restFill = await page.locator(sel).first().evaluate(fillOf, pseudo);
    // Every frame of the hold: the computed scale and transform, the painted width,
    // and whether the control is pressed (`:active`), so a press that never landed
    // cannot read as one that kept its size.
    await page.evaluate(({ sel, pseudo }) => {
        const el = document.querySelector(sel)!;
        const film = { t0: performance.now(), frames: [] as { t: number; read: [string, string, number, boolean] }[], stop: false };
        (window as unknown as { __hold: typeof film }).__hold = film;
        const tick = (now: number) => {
            const cs = getComputedStyle(el, pseudo || null);
            const own = pseudo ? getComputedStyle(el) : null;
            film.frames.push({ t: now - film.t0, read: [own && own.scale !== "none" ? own.scale : cs.scale, own && own.transform !== "none" ? own.transform : cs.transform, el.getBoundingClientRect().width, el.matches(":active")] });
            if (!film.stop) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, { sel, pseudo });
    await firstFrame(page, "__hold");
    // A finger held through Chromium's gesture pipeline, which presses the control
    // (`:active`) as a touch screen does; raw touch events do not.
    const hold = cdp ? cdp.send("Input.synthesizeTapGesture", { x, y, duration: 900, gestureSourceType: "touch" }) : null;
    if (!hold) await page.mouse.down();
    await page.waitForTimeout(300);
    const frames = await page.evaluate(() => {
        const film = (window as unknown as { __hold: { frames: { read: [string, string, number, boolean] }[]; stop: boolean } }).__hold;
        film.stop = true;
        return film.frames.map((f) => f.read);
    });
    const heldShot = await page.screenshot({ clip });
    const heldFill = await page.locator(sel).first().evaluate(fillOf, pseudo);
    if (hold) await hold;
    else await page.mouse.up();
    await page.waitForTimeout(300);
    return {
        rest: +box.width.toFixed(2),
        active: frames.filter((f) => f[3]).length,
        scales: [...new Set(frames.map((f) => f[0]))],
        transforms: [...new Set(frames.map((f) => f[1]))],
        widths: [...new Set(frames.map((f) => +f[2].toFixed(2)))],
        fill: [restFill, heldFill],
        painted: changedShare(restShot, heldShot),
    };
}

test("press · a pressed control shows its press by colour, not by size, under reduced motion", async ({ page }, info) => {
    const project = info.project.name;
    test.skip(project === "webkit-phone", "Playwright WebKit's touchscreen taps but cannot hold a press; the press is read at 1440");
    await open(page, REDUCE);
    const cdp = isPhone(project) ? await page.context().newCDPSession(page) : null;
    const reads: Record<string, PressRead> = {};
    // A Button, a dock's seats and a menu's rows answer a press by a layer of tone, their
    // `::before`; the control's own box is read with it.
    const controls: Record<string, [string, string?]> = {
        Button: ['[data-testid="r-button"]', "::before"],
        "icon seat": ['[data-testid="r-press-icon"]', "::before"],
        "tab seat": ['[data-testid="r-press-tab"]', "::before"],
        "SortableList handle": ['[data-testid="r-handle"]'],
    };
    for (const [name, [sel, pseudo]] of Object.entries(controls)) reads[name] = await holdPress(page, sel, cdp, pseudo);
    // A menu row, in the dock's DropdownMenu.
    await open(page, EXITS);
    await pressOn(page, project, '[data-testid="x-menu"]');
    await page.locator('[data-testid="x-menu-content"][data-state="open"]').waitFor();
    await page.waitForTimeout(500);
    reads["menu row"] = await holdPress(page, '[data-testid="x-item-Share"]', cdp, "::before");
    // The Dialog's close button, whose plate is its `::before`, on the same quiet ground.
    await open(page, REDUCE);
    await pressOn(page, project, '[data-testid="r-dialog"]');
    await page.locator('[data-testid="r-dialog-content"][data-state="open"]').waitFor();
    await page.waitForTimeout(500);
    reads["Dialog close plate"] = await holdPress(page, '[data-testid="r-dialog-content"] [data-slot="dialog-close"]', cdp, "::before");
    const at = JSON.stringify(reads);
    await info.attach("press", { body: at, contentType: "application/json" });
    const identity = (s: string) => s === "none" || s.split(" ").every((v) => parseFloat(v) === 1);
    for (const [name, r] of Object.entries(reads)) {
        expect(r.active, `the ${name} was held pressed ${at}`).toBeGreaterThan(0);
        expect(r.scales.every(identity), `the ${name} keeps scale 1 on every frame ${at}`).toBe(true);
        expect(r.transforms, `the ${name} takes no transform ${at}`).toEqual(["none"]);
        expect(Math.max(...r.widths.map((w) => Math.abs(w - r.rest))), `the ${name} keeps its width ${at}`).toBeLessThanOrEqual(0.5);
        expect(r.fill[1], `the ${name}'s fill steps while it is held ${at}`).not.toBe(r.fill[0]);
        expect(r.painted, `the ${name}'s press is painted: a quarter of its crop changes colour ${at}`).toBeGreaterThanOrEqual(0.25);
    }
});

test("still · a Slider changes nothing in one frame under reduced motion", async ({ page }, info) => {
    const project = info.project.name;
    await open(page, REDUCE);
    const root = '[data-testid="r-slider"] .glass-slider';
    // Each part's clock as its legs, property and duration. Under reduced motion every leg
    // runs 150 ms or less: a colour fades, a step's travel is the value's own length on the
    // short clock, and a value the hand or a clock writes lands with it (a zero clock).
    const clocks = await page.locator(root).evaluate((el) => {
        const read = (part: Element | null, pseudo?: string) => {
            if (!part) return "absent";
            const style = getComputedStyle(part, pseudo);
            const durations = style.transitionDuration.split(",").map((v) => v.trim());
            return style.transitionProperty
                .split(",")
                .map((property, i) => `${property.trim()} ${durations[i % durations.length]}`)
                .join(", ");
        };
        const fill = el.querySelector(".slider-range");
        return { root: read(el), track: read(el.querySelector(".slider-track")), fill: read(fill), plate: read(fill, "::before"), thumb: read(el.querySelector(".slider-thumb")) };
    });
    const short = (d: string) =>
        d !== "absent" &&
        d.split(",").every((leg) => {
            const duration = leg.trim().split(" ")[1] ?? "";
            return parseFloat(duration) * (duration.endsWith("ms") ? 0.001 : 1) <= 0.15;
        });
    // A held press and its release, filmed on the fill from rest to rest. The fill keeps
    // its shape, so its transform is none on every frame, and the press shows in its ink:
    // the plate laid over it, its `::before`'s background colour. The ink is judged by the
    // order of the values it holds, with no mark on the input: the frames fall into runs
    // of one value each, from rest to the press through values between, held, and back to
    // rest. A held press needs a mouse; at the phone form the clocks are the read.
    let runs: { value: string; frames: number }[] | null = null;
    let transforms: string[] | null = null;
    if (!isPhone(project)) {
        const box = (await page.locator(root).boundingBox())!;
        await page.mouse.move(box.x + box.width * 0.4, box.y + box.height / 2);
        await page.waitForTimeout(80);
        await page.evaluate(() => {
            const w = window as unknown as { __fill: { t0: number; frames: { t: number; value: string; transform: string }[]; stop: boolean } };
            const fill = document.querySelector('[data-testid="r-slider"] .slider-range')!;
            const film = { t0: performance.now(), frames: [] as { t: number; value: string; transform: string }[], stop: false };
            w.__fill = film;
            const tick = (now: number) => {
                const plate = getComputedStyle(fill, "::before").backgroundColor;
                film.frames.push({ t: now - film.t0, value: plate, transform: getComputedStyle(fill).transform });
                if (!film.stop) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        });
        await firstFrame(page, "__fill");
        await page.mouse.down();
        await page.waitForTimeout(500);
        await page.mouse.up();
        await page.waitForTimeout(600);
        const film = await page.evaluate(() => {
            const f = (window as unknown as { __fill: { frames: { value: string; transform: string }[]; stop: boolean } }).__fill;
            f.stop = true;
            return f.frames;
        });
        transforms = [...new Set(film.map((x) => x.transform))];
        runs = [];
        for (const { value } of film) {
            const last = runs[runs.length - 1];
            if (last && last.value === value) last.frames++;
            else runs.push({ value, frames: 1 });
        }
    }
    const at = JSON.stringify({ clocks, transforms, runs });
    await info.attach("still", { body: at, contentType: "application/json" });
    for (const [part, d] of Object.entries(clocks)) expect(short(d), `the ${part} runs 150 ms or less ${at}`).toBe(true);
    if (runs) {
        expect(transforms, `the fill takes no transform on any frame ${at}`).toEqual(["none"]);
        const rest = runs[0].value;
        const held = runs.reduce((a, b) => (b.value !== rest && b.frames > a.frames ? b : a), runs[0]);
        const heldAt = runs.indexOf(held);
        expect(runs.length, `the fill's ink passes through values between ${at}`).toBeGreaterThan(3);
        expect(held.value, `the press reached the fill's ink and held there ${at}`).not.toBe(rest);
        expect(heldAt, `the ink fades in before it holds ${at}`).toBeGreaterThan(1);
        expect(runs.length - 1 - heldAt, `the ink fades out after it holds ${at}`).toBeGreaterThan(1);
        expect(runs[runs.length - 1].value, `the release returned the fill's ink to rest ${at}`).toBe(rest);
    }
});
