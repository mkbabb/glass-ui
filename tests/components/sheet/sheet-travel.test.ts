// The detented sheet's open and close are a slide the compositor runs (`detents/travel.ts`):
// the box holds the size it rests at and slides whole from past its edge and back, by an
// `Element.animate` transform, with the scrim fading on the same keyframes' clock. The
// close no longer shrinks the box before it slides, it goes on the frame after the one
// that shows it wholly past the edge, and a reopen during the close turns from where the
// box stands, on the next frame. A release toward the edge asks the host to close: closed in
// its answer, the sheet leaves from where the finger let it go; kept open, it springs back to
// its rung at once, and a close that comes later leaves from there. A close while the box
// still grows takes the size its path peaks at. The scrim's floor rides the slide's
// keyframes and goes on in the script after it, so a rung written while the sheet comes in
// and a finger that catches it leave the dim where it was; a press that is not a drag holds
// the slide where it stands until it ends, a rung written under it included. A close that
// has landed lifts its fade from a scrim the root keeps.
//
// happy-dom has no Web Animations, so `animate` is recorded here: every call keeps its
// keyframes and timing, and a test finishes it or moves its clock.

import { mount } from "@vue/test-utils";
import { defineComponent, effectScope, nextTick, ref, watch } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Dialog, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { useSheetDetents, useSheetSlide } from "@glass/components/sheet/detents/use";
import { peakOf, playTravel } from "@glass/components/sheet/detents/travel";

type Played = {
    el: Element;
    frames: Keyframe[];
    timing: KeyframeAnimationOptions;
    finish: () => void;
    cancelled: boolean;
    currentTime: number;
    paused: boolean;
    startTime: number | null;
};

let played: Played[] = [];
const VIEW_H = 800;
const REST_TOP = 380; // the box at rest: its top 380 px down, so its travel is 420 px

beforeEach(() => {
    played = [];
    (HTMLElement.prototype as unknown as { animate: unknown }).animate = function (
        this: Element,
        frames: Keyframe[],
        timing: KeyframeAnimationOptions,
    ) {
        let resolve!: () => void;
        const finished = new Promise<void>((r) => (resolve = r));
        const rec: Played = {
            el: this,
            frames,
            timing,
            finish: () => {
                rec.currentTime = Number(timing.duration);
                resolve();
            },
            cancelled: false,
            currentTime: 0,
            paused: false,
            startTime: null,
        };
        played.push(rec);
        return {
            finished,
            get currentTime() {
                return rec.currentTime;
            },
            set currentTime(at: number) {
                rec.currentTime = at;
            },
            get startTime() {
                return rec.startTime;
            },
            set startTime(at: number | null) {
                // A start time set on a paused animation runs it from there.
                rec.startTime = at;
                if (at !== null) rec.paused = false;
            },
            cancel: () => (rec.cancelled = true),
            pause: () => (rec.paused = true),
            play: () => (rec.paused = false),
        } as unknown as Animation;
    };
    vi.spyOn(window, "innerHeight", "get").mockReturnValue(VIEW_H);
});

afterEach(() => {
    delete (HTMLElement.prototype as unknown as { animate?: unknown }).animate;
    vi.restoreAllMocks();
});

const plate = () => document.querySelector<HTMLElement>("[data-sheet-test]");
const slides = () => played.filter((p) => p.el === plate() && "transform" in p.frames[0]!);
const scrims = () => played.filter((p) => "opacity" in p.frames[0]!);
const px = (frame: Keyframe) => Number(/translateY\((-?[\d.]+(?:e-?\d+)?)px\)/.exec(String(frame.transform))![1]);
const STEP = 1000 / 120;
const LAW = (t: number) => 0.28 + 0.44 * t;
const shownDim = () => Number(document.querySelector<HTMLElement>(".bg-overlay-scrim")?.style.opacity ?? NaN);
/** The largest change between two neighbouring samples of a keyframed opacity. */
const steepest = (frames: Keyframe[]) =>
    Math.max(...frames.slice(1).map((f, i) => Math.abs(Number(f.opacity) - Number(frames[i]!.opacity))));
const flush = async () => {
    await nextTick();
    await nextTick();
    await new Promise((r) => setTimeout(r, 0));
};

async function mountSheet() {
    const open = ref(false);
    const Harness = defineComponent({
        components: { Dialog, SheetContent, DialogTitle },
        setup: () => ({ open }),
        template: `
            <Dialog v-model:open="open">
                <SheetContent side="bottom" :detents="[0.5, 1]" :detent="1" data-sheet-test>
                    <DialogTitle>Slide</DialogTitle>
                </SheetContent>
            </Dialog>
        `,
    });
    const wrapper = mount(Harness, { attachTo: document.body, global: { stubs: { teleport: false } } });
    const rest = () => {
        const el = plate();
        if (el)
            el.getBoundingClientRect = () =>
                ({ top: REST_TOP, bottom: VIEW_H, left: 0, right: 390, width: 390, height: VIEW_H - REST_TOP }) as DOMRect;
    };
    return { open, wrapper, rest };
}

describe("the detented sheet slides whole on the compositor", () => {
    it("opens from wholly past its edge to rest at the size it rests at", async () => {
        const { open, wrapper, rest } = await mountSheet();
        open.value = true;
        await nextTick();
        rest();
        await flush();
        const [slide] = slides();
        expect(slide).toBeDefined();
        expect(px(slide!.frames[0]!)).toBe(VIEW_H - REST_TOP);
        expect(px(slide!.frames[slide!.frames.length - 1]!)).toBe(0);
        // It ends where the spring first reaches rest, not after it rings there.
        expect(px(slide!.frames[slide!.frames.length - 2]!)).toBeGreaterThan(0);
        expect(slide!.timing.fill).toBe("backwards");
        // The box takes its resting size on its first frame and keeps it through the slide.
        expect(plate()!.style.getPropertyValue("--_detent-size")).toBe("1");
        expect(plate()!.style.getPropertyValue("--detent-t")).toBe("1");
        // The scrim fades in on the same clock, from nothing.
        const [dim] = scrims();
        expect(Number(dim!.frames[0]!.opacity)).toBe(0);
        expect(dim!.timing.duration).toBe(slide!.timing.duration);
        slide!.finish();
        await flush();
        expect(slide!.cancelled).toBe(true);
        expect(plate()!.style.getPropertyValue("--detent-t")).toBe("1");
        wrapper.unmount();
    });

    it("closes at the size it stands at, wholly past the edge on its last frame, then goes", async () => {
        const { open, wrapper, rest } = await mountSheet();
        open.value = true;
        await nextTick();
        rest();
        await flush();
        slides()[0]!.finish();
        await flush();
        open.value = false;
        await flush();
        const close = slides()[1]!;
        expect(px(close.frames[0]!)).toBe(0);
        expect(px(close.frames[close.frames.length - 1]!)).toBe(VIEW_H - REST_TOP);
        // The box goes once it is past the edge, not after the spring rings there.
        expect(px(close.frames[close.frames.length - 2]!)).toBeLessThan(VIEW_H - REST_TOP);
        expect(close.timing.fill).toBe("both");
        // The close does not shrink the box before it slides.
        expect(plate()!.style.getPropertyValue("--_detent-size")).toBe("1");
        const last = scrims().at(-1)!;
        expect(Number(last.frames[last.frames.length - 1]!.opacity)).toBe(0);
        close.finish();
        await nextTick();
        // The end is painted first: the box is still there on the frame that shows it gone.
        expect(plate()).not.toBeNull();
        await new Promise((r) => setTimeout(r, 40));
        await flush();
        expect(plate()).toBeNull();
        wrapper.unmount();
    });

    it("aims an open at a rung written while it slides in, from where the box stands", async () => {
        const open = ref(false);
        const detent = ref<number | null>(0.5);
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogTitle },
            setup: () => ({ open, detent }),
            template: `
                <Dialog v-model:open="open">
                    <SheetContent side="bottom" :detents="[0.5, 1]" v-model:detent="detent" data-sheet-test>
                        <DialogTitle>Fit</DialogTitle>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, { attachTo: document.body, global: { stubs: { teleport: false } } });
        open.value = true;
        await nextTick();
        // The box rests at the foot, as tall as the size it holds.
        const el = plate()!;
        el.getBoundingClientRect = () => {
            const size = Number(el.style.getPropertyValue("--_detent-size") || 0);
            const top = VIEW_H * (1 - size);
            return { top, bottom: VIEW_H, left: 0, right: 390, width: 390, height: VIEW_H - top } as DOMRect;
        };
        await flush();
        const first = slides()[0]!;
        expect(px(first.frames[0]!)).toBe(VIEW_H * 0.5);
        const step = Math.floor((first.frames.length - 1) / 3);
        first.currentTime = step * (1000 / 120);
        const shown = VIEW_H * 0.5 - px(first.frames[step]!);
        detent.value = 1;
        await flush();
        const aimed = slides()[1]!;
        expect(first.cancelled).toBe(true);
        expect(el.style.getPropertyValue("--_detent-size")).toBe("1");
        // The part on screen holds; the box took its new size past the edge.
        expect(Math.abs(VIEW_H - px(aimed.frames[0]!) - shown)).toBeLessThan(0.5);
        expect(px(aimed.frames[aimed.frames.length - 1]!)).toBe(0);
        aimed.finish();
        await flush();
        wrapper.unmount();
    });

    it("leaves a sheet without detents to its own slide", async () => {
        const open = ref(false);
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogTitle },
            setup: () => ({ open }),
            template: `
                <Dialog v-model:open="open">
                    <SheetContent side="right" data-sheet-test><DialogTitle>Plain</DialogTitle></SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, { attachTo: document.body, global: { stubs: { teleport: false } } });
        open.value = true;
        await flush();
        open.value = false;
        await flush();
        expect(played).toHaveLength(0);
        wrapper.unmount();
    });

    it("turns a reopen during the close from where the box stands", async () => {
        const { open, wrapper, rest } = await mountSheet();
        open.value = true;
        await nextTick();
        rest();
        await flush();
        slides()[0]!.finish();
        await flush();
        open.value = false;
        await flush();
        const close = slides()[1]!;
        // A quarter of the way out, on a sample of the path.
        const step = Math.floor((close.frames.length - 1) / 4);
        close.currentTime = step * (1000 / 120);
        const standing = px(close.frames[step]!);
        open.value = true;
        await flush();
        const back = slides()[2]!;
        expect(close.cancelled).toBe(true);
        expect(standing).toBeGreaterThan(0);
        expect(Math.abs(px(back.frames[0]!) - standing)).toBeLessThan(0.5);
        expect(px(back.frames[back.frames.length - 1]!)).toBe(0);
        back.finish();
        await flush();
        wrapper.unmount();
    });

    it("starts a leg from a box on screen at once, and one from past the edge on the next frame, a 60 Hz frame in", () => {
        Object.defineProperty(document, "timeline", { configurable: true, value: { currentTime: 1234 } });
        try {
            const box = document.createElement("div");
            box.getBoundingClientRect = () =>
                ({ top: REST_TOP, bottom: VIEW_H, left: 0, right: 390, width: 390, height: VIEW_H - REST_TOP }) as DOMRect;
            const halo = document.createElement("div");
            const leg = { side: "bottom" as const, velocity: 0, response: 0.42, dampingFraction: 0.9, scrim: () => 0 };
            const parts = { plate: box, halo, scrim: null };
            // An open from wholly past the edge waits for the next frame.
            let kick: FrameRequestCallback | null = null;
            const raf = vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
                kick = cb;
                return 1;
            });
            const open = playTravel(parts, { ...leg, from: 0, to: 1 }, () => {});
            expect(played.slice(-2).map((p) => [p.paused, p.startTime])).toEqual([
                [true, null],
                [true, null],
            ]);
            // That frame shows the path a sixtieth of a second in: the clock starts that long before.
            (document.timeline as { currentTime: number }).currentTime = 1250;
            kick!(1250);
            for (const p of played.slice(-2)) {
                expect(p.paused).toBe(false);
                expect(p.startTime).toBeCloseTo(1250 - 1000 / 60, 6);
            }
            open.stop();
            raf.mockRestore();
            (document.timeline as { currentTime: number }).currentTime = 1234;
            // A turn, a re-aim and a close start from a painted box: their clocks start now.
            for (const [from, to] of [[0.4, 0], [0.4, 1], [1, 0]] as const) {
                playTravel(parts, { ...leg, from, to }, () => {}).stop();
                expect(played.slice(-2).map((p) => [p.paused, p.startTime])).toEqual([
                    [false, 1234],
                    [false, 1234],
                ]);
            }
        } finally {
            delete (document as unknown as { timeline?: unknown }).timeline;
        }
    });
});

describe("a close that has landed leaves nothing on a scrim the root keeps", () => {
    // A Dialog root with `unmount-on-hide` false keeps its scrim mounted, hidden, across a
    // close. The close's fade holds its last frame (`fill: "both"`) until it is lifted; left
    // on that scrim, it would write its 0 over the dim of every later open once that open's
    // own fade is lifted at rest.
    it("lifts the close's fade once the sheet has gone, and a later open rests at its dim", async () => {
        const open = ref(false);
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogTitle },
            setup: () => ({ open }),
            template: `
                <Dialog v-model:open="open" :unmount-on-hide="false">
                    <SheetContent side="bottom" :detents="[0.5, 1]" :detent="1" data-sheet-test>
                        <DialogTitle>Slide</DialogTitle>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, { attachTo: document.body, global: { stubs: { teleport: false } } });
        const rest = () => {
            const el = plate();
            if (el)
                el.getBoundingClientRect = () =>
                    ({ top: REST_TOP, bottom: VIEW_H, left: 0, right: 390, width: 390, height: VIEW_H - REST_TOP }) as DOMRect;
        };
        const scrim = () => document.querySelector<HTMLElement>(".bg-overlay-scrim");
        try {
            open.value = true;
            await nextTick();
            rest();
            await flush();
            slides()[0]!.finish();
            await flush();
            open.value = false;
            await flush();
            const fade = scrims().at(-1)!;
            expect(fade.timing.fill).toBe("both");
            slides().at(-1)!.finish();
            await new Promise((r) => setTimeout(r, 40));
            await flush();
            expect(plate(), "the sheet has gone").toBeNull();
            expect(scrim(), "the root keeps its scrim").not.toBeNull();
            expect(fade.el).toBe(scrim());
            expect(fade.cancelled, "the close's fade is lifted once the sheet has gone").toBe(true);
            expect(shownDim(), "the scrim's own opacity with the sheet gone").toBe(0);
            // The next open rests at its dim, with no fade left over it.
            open.value = true;
            await nextTick();
            rest();
            await flush();
            slides().at(-1)!.finish();
            await flush();
            expect(played.filter((p) => p.el === scrim() && !p.cancelled)).toHaveLength(0);
            expect(shownDim()).toBeCloseTo(LAW(1), 5);
        } finally {
            wrapper.unmount();
        }
    });
});

describe("the scrim's floor rides the slide and the script after it", () => {
    async function mountFit(detents: number[], detent: number, head = false) {
        const open = ref(false);
        const ladder = ref(detents);
        const rung = ref<number | null>(detent);
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogTitle, DialogHeader },
            setup: () => ({ open, ladder, rung, head }),
            template: `
                <Dialog v-model:open="open">
                    <SheetContent side="bottom" :detents="ladder" v-model:detent="rung" data-sheet-test>
                        <DialogHeader v-if="head"><DialogTitle data-test-title>Fit</DialogTitle></DialogHeader>
                        <DialogTitle v-else>Fit</DialogTitle>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, { attachTo: document.body, global: { stubs: { teleport: false } } });
        open.value = true;
        await nextTick();
        const el = plate()!;
        el.getBoundingClientRect = () => {
            const size = Number(el.style.getPropertyValue("--_detent-size") || 0);
            const top = VIEW_H * (1 - size);
            return { top, bottom: VIEW_H, left: 0, right: 390, width: 390, height: VIEW_H - top } as DOMRect;
        };
        await flush();
        // The first frame has passed: the open runs.
        await new Promise((r) => setTimeout(r, 40));
        return { open, ladder, rung, wrapper, el };
    }

    it("lowers the floor to a lower rung written while the sheet slides in, with no step in the dim", async () => {
        // Home Assistant's phone sheet: [0.55, 1] at 0.55, fitted to [0.3, 1] and 0.3 as its
        // body lays out, while the box is still below 0.3.
        const { ladder, rung, wrapper } = await mountFit([0.55, 1], 0.55);
        const first = slides()[0]!;
        const firstDim = scrims()[0]!;
        const step = Math.floor((first.frames.length - 1) / 5);
        first.currentTime = step * STEP;
        const shown = Number(firstDim.frames[step]!.opacity);
        expect(VIEW_H * 0.55 - px(first.frames[step]!)).toBeLessThan(VIEW_H * 0.3);
        ladder.value = [0.3, 1];
        rung.value = 0.3;
        await flush();
        const dim = scrims().at(-1)!;
        expect(dim).not.toBe(firstDim);
        // The dim the re-aimed slide starts at is the one the first slide showed, and it
        // climbs to the law at the new rung with no sample steeper than the first slide's.
        expect(Math.abs(Number(dim.frames[0]!.opacity) - shown)).toBeLessThan(0.005);
        expect(steepest(dim.frames)).toBeLessThanOrEqual(steepest(firstDim.frames) + 1e-6);
        slides().at(-1)!.finish();
        await flush();
        await new Promise((r) => setTimeout(r, 700));
        await flush();
        expect(shownDim()).toBeCloseTo(LAW(0.3), 3);
        wrapper.unmount();
    });

    it("turns a box already past a lower rung written while it slides in back to it, with the dim where it was", async () => {
        const { ladder, rung, wrapper, el } = await mountFit([0.55, 1], 0.55);
        const first = slides()[0]!;
        const firstDim = scrims()[0]!;
        const step = Math.floor(((first.frames.length - 1) * 3) / 4);
        first.currentTime = step * STEP;
        const shown = Number(firstDim.frames[step]!.opacity);
        const stood = VIEW_H * 0.55 - px(first.frames[step]!);
        expect(stood).toBeGreaterThan(VIEW_H * 0.3);
        ladder.value = [0.3, 1];
        rung.value = 0.3;
        await nextTick();
        await nextTick();
        try {
            // No slide is aimed past the box: the script takes it where it stands, at the
            // size it shows, and the dim it showed.
            expect(slides()).toHaveLength(1);
            expect(first.cancelled).toBe(true);
            const t = Number(el.style.getPropertyValue("--detent-t"));
            expect(Math.abs(VIEW_H * t - stood)).toBeLessThan(1);
            expect(el.style.getPropertyValue("--_detent-size")).toBe(String(t));
            expect(Math.abs(shownDim() - shown)).toBeLessThan(0.01);
            await new Promise((r) => setTimeout(r, 900));
            await flush();
            expect(Number(el.style.getPropertyValue("--detent-t"))).toBeCloseTo(0.3, 2);
            expect(shownDim()).toBeCloseTo(LAW(0.3), 2);
        } finally {
            wrapper.unmount();
        }
    });

    it("keeps the dim a finger catches the sheet at while it slides in", async () => {
        const { wrapper, el } = await mountFit([0.3, 0.6, 0.9], 0.6, true);
        const first = slides()[0]!;
        const firstDim = scrims()[0]!;
        const step = Math.floor((first.frames.length - 1) / 8);
        first.currentTime = step * STEP;
        const shown = Number(firstDim.frames[step]!.opacity);
        expect(shown).toBeLessThan(0.2);
        const title = el.querySelector("[data-test-title]")!;
        title.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 3, button: 0, clientY: 700, bubbles: true }));
        // The press holds the slide; the move past the slop makes it the drag.
        expect(first.paused).toBe(true);
        title.dispatchEvent(new PointerEvent("pointermove", { pointerId: 3, button: 0, clientY: 690, bubbles: true }));
        title.dispatchEvent(new PointerEvent("pointermove", { pointerId: 3, button: 0, clientY: 700, bubbles: true }));
        await flush();
        expect(first.cancelled).toBe(true);
        expect(el.hasAttribute("data-dragging")).toBe(true);
        // The script's dim is the slide's, not the law's floor.
        expect(Math.abs(shownDim() - shown)).toBeLessThan(0.01);
        el.dispatchEvent(new PointerEvent("pointerup", { pointerId: 3, button: 0, clientY: 700, bubbles: true }));
        await flush();
        wrapper.unmount();
    });
});

describe("a press on the sheet that is not a drag holds the slide", () => {
    it("holds the open under a press on a control, and runs it on from there, from rest", async () => {
        const open = ref(false);
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogTitle },
            setup: () => ({ open }),
            template: `
                <Dialog v-model:open="open">
                    <SheetContent side="bottom" :detents="[0.5, 1]" :detent="1" data-sheet-test>
                        <DialogTitle>Hold</DialogTitle>
                        <button type="button" data-test-clear>Clear</button>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, { attachTo: document.body, global: { stubs: { teleport: false } } });
        open.value = true;
        await nextTick();
        const el = plate()!;
        el.getBoundingClientRect = () =>
            ({ top: REST_TOP, bottom: VIEW_H, left: 0, right: 390, width: 390, height: VIEW_H - REST_TOP }) as DOMRect;
        await flush();
        await new Promise((r) => setTimeout(r, 40));
        const first = slides()[0]!;
        const step = Math.floor((first.frames.length - 1) / 3);
        first.currentTime = step * STEP;
        const stood = px(first.frames[step]!);
        el.querySelector("[data-test-clear]")!.dispatchEvent(
            new PointerEvent("pointerdown", { pointerId: 5, button: 0, bubbles: true }),
        );
        // Held where it stands, every part, and no drag.
        const legs = played.filter((p) => !p.cancelled);
        expect(legs.length).toBeGreaterThan(0);
        for (const p of legs) expect([p.paused, Math.abs(p.currentTime - step * STEP) < 1]).toEqual([true, true]);
        expect(el.hasAttribute("data-dragging")).toBe(false);
        await new Promise((r) => setTimeout(r, 60));
        expect(slides()).toHaveLength(1);
        // The press ends: on the next frame the open goes on from where it held, from rest.
        window.dispatchEvent(new PointerEvent("pointerup", { pointerId: 5, button: 0, bubbles: true }));
        await new Promise((r) => setTimeout(r, 40));
        await flush();
        const on = slides()[1]!;
        expect(first.cancelled).toBe(true);
        expect(Math.abs(px(on.frames[0]!) - stood)).toBeLessThan(0.5);
        expect(stood - px(on.frames[1]!)).toBeLessThan(first.frames.length > step + 1 ? stood - px(first.frames[step + 1]!) : 1);
        expect(px(on.frames[on.frames.length - 1]!)).toBe(0);
        on.finish();
        await flush();
        wrapper.unmount();
    });

    it("closes from where it holds when the press is the close's", async () => {
        const { open, wrapper, rest } = await mountSheet();
        open.value = true;
        await nextTick();
        rest();
        await flush();
        await new Promise((r) => setTimeout(r, 40));
        const first = slides()[0]!;
        const step = Math.floor((first.frames.length - 1) / 3);
        first.currentTime = step * STEP;
        const stood = px(first.frames[step]!);
        const close = plate()!.querySelector<HTMLElement>('[data-slot="dialog-close"]')!;
        close.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 6, button: 0, bubbles: true }));
        expect(first.paused).toBe(true);
        close.dispatchEvent(new PointerEvent("pointerup", { pointerId: 6, button: 0, bubbles: true }));
        close.click();
        await flush();
        expect(open.value).toBe(false);
        const out = slides()[1]!;
        expect(out.timing.fill).toBe("both");
        expect(Math.abs(px(out.frames[0]!) - stood)).toBeLessThan(0.5);
        out.finish();
        await new Promise((r) => setTimeout(r, 40));
        await flush();
        wrapper.unmount();
    });
});

/** The sheet opened, its open slide moved a third of its path, and controls to press: two
 *  buttons and a native select. */
async function heldOpen() {
    const open = ref(false);
    const Harness = defineComponent({
        components: { Dialog, SheetContent, DialogTitle },
        setup: () => ({ open }),
        template: `
            <Dialog v-model:open="open">
                <SheetContent side="bottom" :detents="[0.5, 1]" :detent="1" data-sheet-test>
                    <DialogTitle>Hold</DialogTitle>
                    <button type="button" data-test-clear>Clear</button>
                    <button type="button" data-test-act>Act</button>
                    <select data-test-pick><option>One</option><option>Two</option></select>
                </SheetContent>
            </Dialog>
        `,
    });
    const wrapper = mount(Harness, { attachTo: document.body, global: { stubs: { teleport: false } } });
    open.value = true;
    await nextTick();
    const el = plate()!;
    el.getBoundingClientRect = () =>
        ({ top: REST_TOP, bottom: VIEW_H, left: 0, right: 390, width: 390, height: VIEW_H - REST_TOP }) as DOMRect;
    await flush();
    await new Promise((r) => setTimeout(r, 40));
    const first = slides()[0]!;
    const step = Math.floor((first.frames.length - 1) / 3);
    first.currentTime = step * STEP;
    const down = (sel: string, id: number, pointerType = "mouse") =>
        el
            .querySelector(sel)!
            .dispatchEvent(new PointerEvent("pointerdown", { pointerId: id, pointerType, button: 0, bubbles: true }));
    const up = (id: number) => window.dispatchEvent(new PointerEvent("pointerup", { pointerId: id, button: 0, bubbles: true }));
    const frame = async () => {
        await new Promise((r) => setTimeout(r, 60));
        await flush();
    };
    return { wrapper, el, first, down, up, frame };
}

describe("a second press while a press holds the open joins the hold", () => {
    it("runs the open on once both presses of two pointers have ended", async () => {
        const { wrapper, first, down, up, frame } = await heldOpen();
        try {
            down("[data-test-clear]", 5);
            expect(first.paused).toBe(true);
            down("[data-test-act]", 6);
            up(6);
            // One finger is still down: the slide holds.
            await frame();
            expect([first.paused, slides().length]).toEqual([true, 1]);
            up(5);
            await frame();
            // The open runs on: a second slide from where the box held.
            expect([first.paused, first.cancelled, slides().length]).toEqual([true, true, 2]);
            const on = slides()[1]!;
            expect(px(on.frames[on.frames.length - 1]!)).toBe(0);
        } finally {
            wrapper.unmount();
        }
    });

    it("runs the open on after one pointer's press, its end and a second press, all before a frame", async () => {
        const { wrapper, first, down, up, frame } = await heldOpen();
        try {
            down("[data-test-clear]", 5);
            up(5);
            down("[data-test-clear]", 5);
            expect(first.paused).toBe(true);
            // The second press cancelled the first one's frame: the slide holds while it is down.
            await frame();
            expect([first.paused, slides().length]).toEqual([true, 1]);
            up(5);
            await frame();
            expect([first.cancelled, slides().length]).toEqual([true, 2]);
            const on = slides()[1]!;
            expect(px(on.frames[on.frames.length - 1]!)).toBe(0);
        } finally {
            wrapper.unmount();
        }
    });
});

describe("a press that holds the open ends on its release, its click, a context menu or a native drag", () => {
    it("does not hold the open under a mouse's or a pen's press on a native select", async () => {
        const { wrapper, first, down, frame } = await heldOpen();
        try {
            // Its menu opens on the press and keeps the release, so nothing would end a hold.
            down("[data-test-pick]", 7, "mouse");
            expect(first.paused).toBe(false);
            down("[data-test-pick]", 8, "pen");
            expect(first.paused).toBe(false);
            await frame();
            expect([first.paused, first.cancelled, slides().length]).toEqual([false, false, 1]);
        } finally {
            wrapper.unmount();
        }
    });

    it("holds it under a touch on a native select until the touch ends", async () => {
        const { wrapper, first, down, up, frame } = await heldOpen();
        try {
            down("[data-test-pick]", 9, "touch");
            expect(first.paused).toBe(true);
            await frame();
            expect([first.paused, slides().length]).toEqual([true, 1]);
            up(9);
            await frame();
            expect([first.cancelled, slides().length]).toEqual([true, 2]);
        } finally {
            wrapper.unmount();
        }
    });

    it("ends a press on its click when its release does not reach the page", async () => {
        const { wrapper, el, first, down, frame } = await heldOpen();
        try {
            down("[data-test-clear]", 5);
            expect(first.paused).toBe(true);
            const clear = el.querySelector("[data-test-clear]")!;
            // A click that names another pointer, or none, ends nothing.
            clear.dispatchEvent(new PointerEvent("click", { pointerId: 6, bubbles: true }));
            clear.dispatchEvent(new MouseEvent("click", { bubbles: true }));
            await frame();
            expect([first.paused, slides().length]).toEqual([true, 1]);
            // The press's own click ends it: the open runs on from where it held.
            clear.dispatchEvent(new PointerEvent("click", { pointerId: 5, bubbles: true }));
            await frame();
            expect([first.cancelled, slides().length]).toEqual([true, 2]);
            const on = slides()[1]!;
            expect(px(on.frames[on.frames.length - 1]!)).toBe(0);
        } finally {
            wrapper.unmount();
        }
    });

    // A context menu (a Control-click on macOS) or a native drag keeps both the release and
    // the click from the page, so nothing else would end the hold.
    it("ends every press of the hold on a context menu, whatever pointer it names", async () => {
        const { wrapper, el, first, down, up, frame } = await heldOpen();
        try {
            down("[data-test-clear]", 5);
            down("[data-test-act]", 6);
            expect(first.paused).toBe(true);
            // Chromium names the mouse's pointer on it, here one that holds nothing.
            el.querySelector("[data-test-clear]")!.dispatchEvent(
                new PointerEvent("contextmenu", { pointerId: 1, button: 0, bubbles: true }),
            );
            await frame();
            expect([first.cancelled, slides().length]).toEqual([true, 2]);
            const on = slides()[1]!;
            expect(px(on.frames[on.frames.length - 1]!)).toBe(0);
            // A release that reaches the page later starts nothing.
            up(5);
            up(6);
            await frame();
            expect(slides()).toHaveLength(2);
        } finally {
            wrapper.unmount();
        }
    });

    it("ends every press of the hold on a native drag, which names no pointer", async () => {
        const { wrapper, el, first, down, frame } = await heldOpen();
        try {
            down("[data-test-clear]", 5);
            expect(first.paused).toBe(true);
            el.querySelector("[data-test-clear]")!.dispatchEvent(new DragEvent("dragstart", { bubbles: true }));
            await frame();
            expect([first.cancelled, slides().length]).toEqual([true, 2]);
            const on = slides()[1]!;
            expect(px(on.frames[on.frames.length - 1]!)).toBe(0);
        } finally {
            wrapper.unmount();
        }
    });

    // A page that cancels the drag or the menu keeps the pointer stream, so the press's
    // release and its click still come to the page, and the hold waits for them.
    for (const [kind, make] of [
        ["native drag", () => new DragEvent("dragstart", { bubbles: true, cancelable: true })],
        ["context menu", () => new MouseEvent("contextmenu", { bubbles: true, cancelable: true })],
    ] as const) {
        it(`keeps the hold under a ${kind} the page cancels, until the press's release`, async () => {
            const { wrapper, el, first, down, up, frame } = await heldOpen();
            const cancel = (e: Event) => e.preventDefault();
            document.addEventListener(make().type, cancel);
            try {
                down("[data-test-clear]", 5);
                expect(first.paused).toBe(true);
                el.querySelector("[data-test-clear]")!.dispatchEvent(make());
                await frame();
                expect([first.paused, first.cancelled, slides().length]).toEqual([true, false, 1]);
                up(5);
                await frame();
                expect([first.cancelled, slides().length]).toEqual([true, 2]);
            } finally {
                document.removeEventListener(make().type, cancel);
                wrapper.unmount();
            }
        });
    }
});

describe("a rung written under a press that holds the open waits for the press to end", () => {
    /** Home Assistant's phone sheet, [0.55, 1] at 0.55 with Clear in it, opened, its open
     *  slide moved to `share` of its path, and Clear pressed there. */
    async function pressedAt(share: number) {
        const open = ref(false);
        const ladder = ref([0.55, 1]);
        const rung = ref<number | null>(0.55);
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogTitle },
            setup: () => ({ open, ladder, rung }),
            template: `
                <Dialog v-model:open="open">
                    <SheetContent side="bottom" :detents="ladder" v-model:detent="rung" data-sheet-test>
                        <DialogTitle>Fit</DialogTitle>
                        <button type="button" data-test-clear>Clear</button>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, { attachTo: document.body, global: { stubs: { teleport: false } } });
        open.value = true;
        await nextTick();
        const el = plate()!;
        el.getBoundingClientRect = () => {
            const size = Number(el.style.getPropertyValue("--_detent-size") || 0);
            const top = VIEW_H * (1 - size);
            return { top, bottom: VIEW_H, left: 0, right: 390, width: 390, height: VIEW_H - top } as DOMRect;
        };
        await flush();
        await new Promise((r) => setTimeout(r, 40));
        const first = slides()[0]!;
        const step = Math.floor((first.frames.length - 1) * share);
        first.currentTime = step * STEP;
        // What shows of the box: its size less the part past the edge.
        const shown = VIEW_H * 0.55 - px(first.frames[step]!);
        el.querySelector("[data-test-clear]")!.dispatchEvent(
            new PointerEvent("pointerdown", { pointerId: 7, button: 0, bubbles: true }),
        );
        const write = async () => {
            ladder.value = [0.3, 1];
            rung.value = 0.3;
            await flush();
        };
        const up = async () => {
            window.dispatchEvent(new PointerEvent("pointerup", { pointerId: 7, button: 0, bubbles: true }));
            await new Promise((r) => setTimeout(r, 40));
            await flush();
        };
        return { el, first, step, shown, write, up, wrapper };
    }

    it("keeps the box where the press found it, then slides it on to the new rung's size from there", async () => {
        const { el, first, step, shown, write, up, wrapper } = await pressedAt(1 / 5);
        try {
            expect(shown).toBeLessThan(VIEW_H * 0.3);
            await write();
            // Nothing moves under the press: no new leg, every leg still paused where it was.
            expect(slides()).toHaveLength(1);
            for (const p of played.filter((x) => !x.cancelled))
                expect([p.paused, Math.abs(p.currentTime - step * STEP) < 1]).toEqual([true, true]);
            expect(el.style.getPropertyValue("--_detent-size")).toBe("0.55");
            await up();
            // The press ends: the open goes on at the new rung's size, from what showed.
            const on = slides()[1]!;
            expect(first.cancelled).toBe(true);
            expect(el.style.getPropertyValue("--_detent-size")).toBe("0.3");
            expect(Math.abs(VIEW_H * 0.3 - px(on.frames[0]!) - shown)).toBeLessThan(0.5);
            expect(px(on.frames[on.frames.length - 1]!)).toBe(0);
            on.finish();
            await flush();
        } finally {
            wrapper.unmount();
        }
    });

    it("turns a box the press holds past the new rung back to it once the press ends", async () => {
        const { el, first, write, up, shown, wrapper } = await pressedAt(3 / 4);
        try {
            expect(shown).toBeGreaterThan(VIEW_H * 0.3);
            await write();
            expect(slides()).toHaveLength(1);
            expect(first.cancelled).toBe(false);
            expect(first.paused).toBe(true);
            // Every size the script writes from the release on.
            const sizes: number[] = [];
            const seen = new MutationObserver(() => sizes.push(VIEW_H * Number(el.style.getPropertyValue("--detent-t"))));
            seen.observe(el, { attributes: true, attributeFilter: ["style"] });
            await up();
            // No slide is aimed past the box: the script takes it where it held, then settles
            // it to the rung from there.
            expect(slides()).toHaveLength(1);
            expect(first.cancelled).toBe(true);
            expect(sizes.length).toBeGreaterThan(0);
            expect(Math.abs(sizes[0]! - shown)).toBeLessThan(1);
            expect(sizes.at(-1)!).toBeLessThan(shown);
            seen.disconnect();
            await new Promise((r) => setTimeout(r, 900));
            await flush();
            expect(Number(el.style.getPropertyValue("--detent-t"))).toBeCloseTo(0.3, 2);
        } finally {
            wrapper.unmount();
        }
    });
});

describe("a release toward the edge closes when the host does, and springs back when it does not", () => {
    /** The engine on a plate at the foot, rung 0.5 of an 800 px view, dragged by its
     *  header from rest to the edge and let go. */
    function dragged(answer: (open: { value: boolean }) => void) {
        const open = ref(true);
        const detent = ref<number | null>(0.5);
        const box = document.createElement("div");
        const head = document.createElement("div");
        head.dataset.slot = "dialog-header";
        box.append(head);
        document.body.append(box);
        box.getBoundingClientRect = () =>
            ({ top: VIEW_H / 2, bottom: VIEW_H, left: 0, right: 390, width: 390, height: VIEW_H / 2 }) as DOMRect;
        const asks = vi.fn(() => answer(open));
        const scope = effectScope();
        const api = scope.run(() =>
            useSheetSlide(
                { open, side: () => "bottom", ladder: () => [0.5, 1], detent, requestClose: asks },
                { parts: () => ({ plate: box, halo: null, scrim: null }), scrim: () => 0 },
            ),
        )!;
        box.addEventListener("pointerdown", (e) => api.onPointerdown(e as PointerEvent));
        const at = (type: string, y: number, on: Element) =>
            on.dispatchEvent(new PointerEvent(type, { pointerId: 1, button: 0, clientY: y, bubbles: true }));
        const beat = () => new Promise((r) => setTimeout(r, 16));
        return {
            api,
            asks,
            // The open lands, then the header is dragged from 10 px below its top to 2 px
            // above the foot.
            release: async () => {
                played.at(-1)!.finish();
                await flush();
                at("pointerdown", VIEW_H / 2 + 10, head);
                await beat();
                at("pointermove", VIEW_H / 2 + 200, box);
                await beat();
                at("pointermove", VIEW_H - 2, box);
                at("pointerup", VIEW_H - 2, box);
            },
            done: () => {
                scope.stop();
                box.remove();
            },
        };
    }
    const closes = () => played.filter((p) => p.timing.fill === "both");

    it("springs back to the rung it left, at once, when the host keeps the sheet open", async () => {
        const { api, asks, release, done } = dragged(() => {});
        await flush();
        expect(api.present.value).toBe(true);
        await release();
        await flush();
        expect(asks).toHaveBeenCalledTimes(1);
        // No close runs: the box goes back on the rung leg from where it was let go (12 px
        // of 800), moving at once, and rests on its rung, still mounted.
        await new Promise((r) => setTimeout(r, 120));
        expect(closes()).toHaveLength(0);
        expect(Math.abs(api.t.value - 12 / VIEW_H)).toBeGreaterThan(0.05);
        await new Promise((r) => setTimeout(r, 900));
        expect(closes()).toHaveLength(0);
        expect(api.present.value).toBe(true);
        expect(api.t.value).toBeCloseTo(0.5, 2);
        done();
    });

    it("leaves from its rung when the host closes later", async () => {
        const open = { ref: null as { value: boolean } | null };
        const { api, release, done } = dragged((o) => (open.ref = o));
        await flush();
        await release();
        await flush();
        // The host answers once the sheet is back on its rung.
        await new Promise((r) => setTimeout(r, 1000));
        expect(closes()).toHaveLength(0);
        expect(api.t.value).toBeCloseTo(0.5, 2);
        open.ref!.value = false;
        await flush();
        const [close] = closes();
        expect(close).toBeDefined();
        expect(api.size.value).toBeCloseTo(0.5, 2);
        // It starts where it stood and moves toward the edge from its first frame on.
        expect(px(close!.frames[0]!)).toBeLessThan(1);
        for (let i = 1; i < close!.frames.length; i += 1)
            expect(px(close!.frames[i]!)).toBeGreaterThan(px(close!.frames[i - 1]!));
        close!.finish();
        await new Promise((r) => setTimeout(r, 40));
        await flush();
        expect(api.present.value).toBe(false);
        done();
    });

    it("leaves from where the finger let go when the host closes in its answer", async () => {
        const { api, asks, release, done } = dragged((open) => (open.value = false));
        await flush();
        await release();
        await flush();
        expect(asks).toHaveBeenCalledTimes(1);
        const [close] = closes();
        expect(close).toBeDefined();
        // The close slides the box at the size the finger left it (pressed 10 px below its
        // top and let go 2 px above the foot: 12 px of 800), from where it stands, moving
        // toward the edge as the finger was.
        expect(api.size.value).toBeCloseTo(12 / VIEW_H, 4);
        expect(px(close!.frames[0]!)).toBe(0);
        expect(px(close!.frames[1]!)).toBeGreaterThan(0);
        close!.finish();
        await new Promise((r) => setTimeout(r, 40));
        await flush();
        expect(api.present.value).toBe(false);
        done();
    });
});

describe("the engine on its own runs its open and close through the scalar", () => {
    it("rises and leaves over frames at the rung's size, and lets the mount go at the end", async () => {
        const open = ref(false);
        const detent = ref<number | null>(0.5);
        const scope = effectScope();
        const api = scope.run(() =>
            useSheetDetents({ open, side: () => "bottom", ladder: () => [0.5, 1], detent, requestClose: () => {} }),
        )!;
        const seen: number[] = [];
        scope.run(() => watch(api.t, (v) => seen.push(v), { flush: "sync" }));
        const between = () => seen.filter((v) => v > 1e-3 && v < 0.5 - 1e-3);
        try {
            open.value = true;
            await flush();
            // Not at once: the box holds the rung's size and the scalar comes in under it.
            expect(api.size.value).toBe(0.5);
            expect(api.t.value).toBeLessThan(0.5);
            await new Promise((r) => setTimeout(r, 900));
            expect(api.t.value).toBe(0.5);
            expect(between().length).toBeGreaterThan(3);
            for (let i = 1; i < seen.length; i += 1) expect(seen[i]!).toBeGreaterThanOrEqual(seen[i - 1]!);
            seen.length = 0;
            open.value = false;
            await flush();
            expect(api.present.value).toBe(true);
            expect(api.size.value).toBe(0.5);
            await new Promise((r) => setTimeout(r, 900));
            expect(api.present.value).toBe(false);
            expect(between().length).toBeGreaterThan(3);
        } finally {
            scope.stop();
        }
    });
});

describe("a close while the box still grows", () => {
    it("peaks where the spring turns, and only when it is growing", () => {
        expect(peakOf(0.6, -1, 0.42, 0.9)).toBe(0.6);
        expect(peakOf(0.6, 0, 0.42, 0.9)).toBe(0.6);
        const peak = peakOf(0.6, 2, 0.42, 0.9);
        expect(peak).toBeGreaterThan(0.6);
        expect(peak).toBeLessThan(1);
    });

    it("takes the size its path peaks at and rises to it with no frame held at rest", async () => {
        const open = ref(false);
        const detent = ref<number | null>(0.5);
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogTitle },
            setup: () => ({ open, detent }),
            template: `
                <Dialog v-model:open="open">
                    <SheetContent side="bottom" :detents="[0.5, 1]" v-model:detent="detent" data-sheet-test>
                        <DialogTitle>Grow</DialogTitle>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, { attachTo: document.body, global: { stubs: { teleport: false } } });
        open.value = true;
        await nextTick();
        const el = plate()!;
        el.getBoundingClientRect = () => {
            const size = Number(el.style.getPropertyValue("--_detent-size") || 0);
            const top = VIEW_H * (1 - size);
            return { top, bottom: VIEW_H, left: 0, right: 390, width: 390, height: VIEW_H - top } as DOMRect;
        };
        await flush();
        slides()[0]!.finish();
        await flush();
        // The rung goes up, and the close comes while the box is on its way there.
        detent.value = 1;
        await flush();
        await new Promise((r) => setTimeout(r, 60));
        const grown = Number(el.style.getPropertyValue("--detent-t"));
        expect(grown).toBeGreaterThan(0.5);
        expect(grown).toBeLessThan(1);
        open.value = false;
        await flush();
        const close = slides()[1]!;
        const size = Number(el.style.getPropertyValue("--_detent-size"));
        expect(size).toBeGreaterThan(grown);
        // The part on screen is where the box stood; the path rises to rest and turns
        // there, within half a pixel of rest for no more than the two samples about its
        // turn (a path held at rest stands there for every sample it would rise past it),
        // and then leaves.
        const travel = VIEW_H * size;
        expect(Math.abs(travel - px(close.frames[0]!) - VIEW_H * grown)).toBeLessThan(VIEW_H * 0.02);
        const shown = close.frames.map((f) => travel - px(f));
        const top = shown.indexOf(Math.max(...shown));
        expect(top).toBeGreaterThan(0);
        expect(travel - shown[top]!).toBeLessThan(0.5);
        expect(shown.filter((v) => travel - v < 0.5).length).toBeLessThanOrEqual(2);
        for (let i = 1; i <= top; i += 1) expect(shown[i]!).toBeGreaterThanOrEqual(shown[i - 1]!);
        close.finish();
        await flush();
        wrapper.unmount();
    });
});
