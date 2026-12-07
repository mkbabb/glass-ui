// A touch or pen press on a slider waits to show its axis before it takes a value: a
// move across the track is the page's scroll, a move along it is a slide, and a
// release before either is a tap that sets the value once and commits once. A mouse
// press, and a press made by script, are unchanged. The browser half (the page's pan, a
// tap whose capture fails at the release) is read in the engines; this file holds the
// component's half. The browser's own events are trusted, so the helper marks its
// events so; an event made by script is not.
import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Slider } from "@glass/components/slider";
import {
    provideDockContext,
    type DockContext,
    type DockHoldKind,
} from "@glass/components/dock/composables/dockContext";

const RECT = { x: 0, y: 0, left: 0, top: 0, right: 200, bottom: 20, width: 200, height: 20 };

/** Two frames, so the coalesced stream delivers. */
const frame = async () => {
    for (let i = 0; i < 2; i++) await new Promise((r) => requestAnimationFrame(r));
    await nextTick();
};

/** One pointer per test. */
let pointerId = 0;

function pointer(
    el: EventTarget,
    type: string,
    x: number,
    y: number,
    pointerType = "touch",
    id = pointerId,
): void {
    const event = new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        pointerId: id,
        pointerType,
        clientX: x,
        clientY: y,
        button: 0,
        buttons: type === "pointerup" ? 0 : 1,
    });
    Object.defineProperty(event, "isTrusted", { value: true });
    el.dispatchEvent(event);
}

async function mountSlider(orientation: "horizontal" | "vertical" = "horizontal") {
    const log = { update: [] as number[][], commit: [] as number[][], grab: 0, release: 0 };
    const value = ref([50]);
    const Host = defineComponent({
        setup() {
            return () =>
                h(Slider, {
                    modelValue: value.value,
                    orientation,
                    "aria-label": "Volume",
                    "onUpdate:modelValue": (v: number[] | undefined) => {
                        if (!v) return;
                        value.value = v;
                        log.update.push([...v]);
                    },
                    onValueCommit: (v: number[]) => log.commit.push([...v]),
                    onGrab: () => log.grab++,
                    onRelease: () => log.release++,
                });
        },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    const root = wrapper.element.matches?.('[data-slot="slider"]')
        ? (wrapper.element as HTMLElement)
        : (wrapper.element.querySelector('[data-slot="slider"]') as HTMLElement);
    // Vue skips an event stamped in the millisecond its listener was attached in.
    await frame();
    return { wrapper, root, log };
}


/** Gives the thumb a box (its left edge and width) in place of the track's, since reka
 *  reads the thumb's box for the grab. */
function placeThumb(root: HTMLElement, left: number, width: number): void {
    const thumb = root.querySelector(".slider-thumb") as HTMLElement;
    Object.defineProperty(thumb, "clientWidth", { value: width, configurable: true });
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (
        this: Element,
    ) {
        return (
            this === thumb
                ? { ...RECT, x: left, left, right: left + width, width }
                : RECT
        ) as DOMRect;
    });
}

describe("a touch press on a slider shows its axis first", () => {
    beforeEach(() => {
        pointerId++;
        vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(
            RECT as DOMRect,
        );
    });
    afterEach(() => {
        vi.restoreAllMocks();
        document.body.innerHTML = "";
    });

    it("takes nothing from a press that moves across the track, the page's scroll", async () => {
        const { wrapper, root, log } = await mountSlider();
        pointer(root, "pointerdown", 150, 10);
        pointer(window, "pointermove", 152, 22);
        pointer(window, "pointermove", 153, 40);
        pointer(window, "pointercancel", 153, 40);
        await frame();
        expect(log).toEqual({ update: [], commit: [], grab: 0, release: 0 });
        wrapper.unmount();
    });

    it("keeps a held press's moves from reka, though its target holds the pointer", async () => {
        const { wrapper, root, log } = await mountSlider();
        pointer(root, "pointerdown", 150, 10);
        // A touch's target holds its pointer from the press on.
        root.setPointerCapture(pointerId);
        pointer(root, "pointermove", 156, 10);
        pointer(root, "pointermove", 152, 30);
        pointer(root, "pointerup", 152, 30);
        await frame();
        expect(log).toEqual({ update: [], commit: [], grab: 0, release: 0 });
        wrapper.unmount();
    });

    it("prevents the default of the press it holds, as reka does of a press it takes", async () => {
        // The default is the mouse events a touch sends after it, and the hover they bring.
        const { wrapper, root, log } = await mountSlider();
        const press = (id: number, x: number, pointerType = "touch") => {
            const event = new PointerEvent("pointerdown", {
                bubbles: true,
                cancelable: true,
                pointerId: id,
                pointerType,
                clientX: x,
                clientY: 10,
                button: 0,
                buttons: 1,
            });
            Object.defineProperty(event, "isTrusted", { value: true });
            root.dispatchEvent(event);
            return event.defaultPrevented;
        };
        expect(press(pointerId, 150)).toBe(true);
        // A second finger, left to the page with the press it lands beside.
        expect(press(pointerId + 1000, 40)).toBe(true);
        pointer(window, "pointercancel", 150, 10);
        pointerId++;
        expect(press(pointerId, 150, "pen")).toBe(true);
        pointer(window, "pointercancel", 150, 10, "pen");
        await frame();
        expect(log).toEqual({ update: [], commit: [], grab: 0, release: 0 });
        wrapper.unmount();
    });

    it("takes nothing from a press that moves less than the threshold either way", async () => {
        const { wrapper, root, log } = await mountSlider();
        pointer(root, "pointerdown", 150, 10);
        pointer(window, "pointermove", 158, 10);
        await frame();
        expect(log.update).toEqual([]);
        expect(log.grab).toBe(0);
        wrapper.unmount();
    });

    it("starts the slide from where the press landed once it moves along the track", async () => {
        const { wrapper, root, log } = await mountSlider();
        pointer(root, "pointerdown", 150, 10);
        pointer(window, "pointermove", 162, 11);
        await frame();
        expect(log.grab).toBe(1);
        expect(log.update.length).toBeGreaterThan(0);
        pointer(root, "pointerup", 162, 11);
        await frame();
        expect(log.release).toBe(1);
        wrapper.unmount();
    });

    it("reads the axis of a vertical slider the other way", async () => {
        const { wrapper, root, log } = await mountSlider("vertical");
        pointer(root, "pointerdown", 10, 100);
        pointer(window, "pointermove", 24, 101);
        pointer(window, "pointercancel", 24, 101);
        await frame();
        expect(log.grab).toBe(0);
        pointer(root, "pointerdown", 10, 100);
        pointer(window, "pointermove", 11, 88);
        await frame();
        expect(log.grab).toBe(1);
        wrapper.unmount();
    });

    it("sets the value of a tap once and commits it once", async () => {
        // A pointer that is up takes no capture: the press handed over at the release
        // holds none, as in the engines.
        const capture = new Set<number>();
        const set = vi.spyOn(Element.prototype, "setPointerCapture").mockImplementation(function (
            this: Element,
            id: number,
        ) {
            if (!released) capture.add(id);
        });
        const has = vi.spyOn(Element.prototype, "hasPointerCapture").mockImplementation((id: number) =>
            capture.has(id),
        );
        let released = false;
        window.addEventListener("pointerup", () => (released = true), { capture: true, once: true });
        const { wrapper, root, log } = await mountSlider();
        try {
            pointer(root, "pointerdown", 150, 10);
            await frame();
            expect(log.update).toEqual([]);
            pointer(root, "pointerup", 151, 10);
            await frame();
            await nextTick();
            expect(log.update.length).toBe(1);
            expect(log.commit.length).toBe(1);
            expect(log.commit[0]).toEqual(log.update[0]);
            expect(log.update[0]![0]).not.toBe(50);
            expect([log.grab, log.release]).toEqual([1, 1]);
        } finally {
            set.mockRestore();
            has.mockRestore();
            wrapper.unmount();
        }
    });

    it("ends a tap whose release goes to an element above the slider that holds the pointer", async () => {
        // A site's wrapper takes the pointer in the press's capture phase, so the browser
        // sends the release to the wrapper, and it never passes the slider. A pointer
        // that is up takes no capture, as in the engines.
        const capture = new Map<number, Element>();
        let released = false;
        const set = vi
            .spyOn(Element.prototype, "setPointerCapture")
            .mockImplementation(function (this: Element, id: number) {
                if (!released) capture.set(id, this);
            });
        const has = vi
            .spyOn(Element.prototype, "hasPointerCapture")
            .mockImplementation(function (this: Element, id: number) {
                return capture.get(id) === this;
            });
        const log = {
            update: [] as number[][],
            commit: [] as number[][],
            grab: 0,
            release: 0,
        };
        const value = ref([50]);
        const Host = defineComponent({
            setup() {
                return () =>
                    h(
                        "div",
                        {
                            onPointerdownCapture: (e: PointerEvent) =>
                                (e.currentTarget as Element).setPointerCapture(
                                    e.pointerId,
                                ),
                        },
                        [
                            h(Slider, {
                                modelValue: value.value,
                                "aria-label": "Time",
                                "onUpdate:modelValue": (v: number[] | undefined) => {
                                    if (!v) return;
                                    value.value = v;
                                    log.update.push([...v]);
                                },
                                onValueCommit: (v: number[]) => log.commit.push([...v]),
                                onGrab: () => log.grab++,
                                onRelease: () => log.release++,
                            }),
                        ],
                    );
            },
        });
        const wrapper = mount(Host, { attachTo: document.body });
        const rail = wrapper.element as HTMLElement;
        const root = rail.querySelector('[data-slot="slider"]') as HTMLElement;
        const thumbNow = () =>
            root.querySelector('[role="slider"]')?.getAttribute("aria-valuenow");
        await frame();
        const tap = async (x: number) => {
            released = false;
            window.addEventListener("pointerup", () => (released = true), {
                capture: true,
                once: true,
            });
            pointer(root, "pointerdown", x, 10);
            expect(capture.get(pointerId), "the wrapper holds the pointer").toBe(rail);
            pointer(rail, "pointerup", x, 10);
            await frame();
            pointerId++;
        };
        try {
            await tap(150);
            expect(log).toEqual({
                update: [[75]],
                commit: [[75]],
                grab: 1,
                release: 1,
            });
            // Outside a grab the thumb follows the model, as a playback clock moves it.
            value.value = [60];
            await frame();
            expect(thumbNow()).toBe("60");
            // The next tap is the slider's as well.
            await tap(50);
            expect(log).toEqual({
                update: [[75], [25]],
                commit: [[75], [25]],
                grab: 2,
                release: 2,
            });
        } finally {
            set.mockRestore();
            has.mockRestore();
            wrapper.unmount();
        }
    });

    it("takes a press a page's own lock hands on in a release, and leaves no hold", async () => {
        // A page's own touch lock on the document holds the browser's press and, for a
        // tap, hands on one of its own from inside the release's capture phase.
        const replayed = new WeakSet<Event>();
        const heldByPage = new Map<number, { target: EventTarget; x: number; y: number }>();
        const onDown = (e: PointerEvent) => {
            if (replayed.has(e) || e.pointerType !== "touch") return;
            heldByPage.set(e.pointerId, { target: e.target!, x: e.clientX, y: e.clientY });
            e.stopPropagation();
        };
        const onUp = (e: PointerEvent) => {
            const press = heldByPage.get(e.pointerId);
            if (!press) return;
            heldByPage.delete(e.pointerId);
            const down = new PointerEvent("pointerdown", {
                bubbles: true,
                cancelable: true,
                pointerId: e.pointerId,
                pointerType: e.pointerType,
                clientX: press.x,
                clientY: press.y,
                button: 0,
                buttons: 1,
            });
            Object.defineProperty(down, "isTrusted", { value: false });
            replayed.add(down);
            press.target.dispatchEvent(down);
        };
        document.addEventListener("pointerdown", onDown, true);
        document.addEventListener("pointerup", onUp, true);
        const { wrapper, root, log } = await mountSlider();
        try {
            pointer(root, "pointerdown", 50, 10);
            pointer(root, "pointerup", 50, 10);
            await frame();
            expect(log.update).toEqual([[25]]);
            expect([log.grab, log.release]).toEqual([1, 1]);
            // The page's lock goes; the next tap is the slider's own, and nothing holds it.
            document.removeEventListener("pointerdown", onDown, true);
            document.removeEventListener("pointerup", onUp, true);
            pointerId++;
            pointer(root, "pointerdown", 150, 10);
            await frame();
            expect(log.update).toEqual([[25]]);
            pointer(root, "pointerup", 150, 10);
            await frame();
            expect(log.update).toEqual([[25], [75]]);
            expect([log.grab, log.release]).toEqual([2, 2]);
        } finally {
            document.removeEventListener("pointerdown", onDown, true);
            document.removeEventListener("pointerup", onUp, true);
            wrapper.unmount();
        }
    });

    it("leaves a second finger to the page, with the press it lands beside", async () => {
        const { wrapper, root, log } = await mountSlider();
        const second = pointerId + 1000;
        pointer(root, "pointerdown", 150, 10);
        pointer(root, "pointerdown", 40, 10, "touch", second);
        // The second finger's touchstart reaches the hold, whose release would never come.
        root.dispatchEvent(new Event("touchstart", { bubbles: true }));
        await nextTick();
        expect(root.hasAttribute("data-held")).toBe(false);
        // A touch's target holds its pointer, so reka would act on the second finger's moves.
        root.setPointerCapture(second);
        pointer(root, "pointermove", 60, 10, "touch", second);
        pointer(root, "pointermove", 90, 10, "touch", second);
        await frame();
        pointer(root, "pointerup", 90, 10, "touch", second);
        pointer(root, "lostpointercapture", 90, 10, "touch", second);
        // The first finger's lift is no tap, and its later moves start no slide.
        pointer(root, "pointermove", 170, 10);
        pointer(root, "pointerup", 170, 10);
        await frame();
        expect(log).toEqual({ update: [], commit: [], grab: 0, release: 0 });
        wrapper.unmount();
    });

    it("keeps a slide under way when a second finger lands on it", async () => {
        const { wrapper, root, log } = await mountSlider();
        // The slide's first move takes the grab from the thumb, which then sits at 81.
        placeThumb(root, 162, 0);
        const second = pointerId + 1000;
        pointer(root, "pointerdown", 150, 10);
        pointer(window, "pointermove", 162, 11);
        await frame();
        expect([log.grab, log.update]).toEqual([1, [[81]]]);
        expect(root.hasAttribute("data-held")).toBe(true);
        pointer(root, "pointerdown", 40, 10, "touch", second);
        root.setPointerCapture(second);
        pointer(root, "pointermove", 60, 10, "touch", second);
        await frame();
        pointer(root, "pointerup", 60, 10, "touch", second);
        // Its capture's loss would end the slide under way.
        pointer(root, "lostpointercapture", 60, 10, "touch", second);
        await frame();
        expect([log.update, log.commit, log.release]).toEqual([[[81]], [], 0]);
        // Its release reached the window, and the hand's hold is still the first finger's.
        expect(root.hasAttribute("data-held")).toBe(true);
        pointer(root, "pointermove", 170, 11);
        pointer(root, "pointermove", 178, 11);
        await frame();
        pointer(root, "pointerup", 178, 11);
        await frame();
        expect(log).toEqual({ update: [[81], [85]], commit: [[85]], grab: 1, release: 1 });
        expect(root.hasAttribute("data-held")).toBe(false);
        wrapper.unmount();
    });

    describe("the end of a press left to the page reaches the page", () => {
        // A site that takes a press in the capture phase and waits for its end on the
        // window, as a page that holds its own clock under the hand does.
        async function mountWithSite() {
            const mounted = await mountSlider();
            const heard: string[] = [];
            const onEnd = (e: Event) => heard.push(e.type);
            window.addEventListener("pointerup", onEnd);
            window.addEventListener("pointercancel", onEnd);
            const done = () => {
                window.removeEventListener("pointerup", onEnd);
                window.removeEventListener("pointercancel", onEnd);
                mounted.wrapper.unmount();
            };
            return { ...mounted, heard, done };
        }

        it("a swipe across, which the browser ends with a cancel", async () => {
            const { root, log, heard, done } = await mountWithSite();
            pointer(root, "pointerdown", 150, 10);
            pointer(window, "pointermove", 152, 22);
            pointer(window, "pointermove", 153, 40);
            pointer(root, "pointercancel", 153, 40);
            await frame();
            expect(heard).toEqual(["pointercancel"]);
            expect(log).toEqual({ update: [], commit: [], grab: 0, release: 0 });
            done();
        });

        it("a press that wanders, whose target still holds the pointer at its release", async () => {
            const { root, log, heard, done } = await mountWithSite();
            pointer(root, "pointerdown", 150, 10);
            // A touch's target holds its pointer, and reka ends a slide on a release there.
            root.setPointerCapture(pointerId);
            pointer(window, "pointermove", 162, 15);
            pointer(root, "pointerup", 162, 15);
            await frame();
            expect(heard).toEqual(["pointerup"]);
            expect(root.hasPointerCapture(pointerId)).toBe(false);
            expect(log).toEqual({ update: [], commit: [], grab: 0, release: 0 });
            done();
        });

        it("a second finger and the press it lands beside, each lifting", async () => {
            const { root, log, heard, done } = await mountWithSite();
            const second = pointerId + 1000;
            pointer(root, "pointerdown", 150, 10);
            pointer(root, "pointerdown", 40, 10, "touch", second);
            pointer(root, "pointerup", 40, 10, "touch", second);
            pointer(root, "pointerup", 150, 10);
            await frame();
            expect(heard).toEqual(["pointerup", "pointerup"]);
            expect(log).toEqual({ update: [], commit: [], grab: 0, release: 0 });
            done();
        });

        it("a tap and a slide, as before", async () => {
            const { root, log, heard, done } = await mountWithSite();
            pointer(root, "pointerdown", 150, 10);
            pointer(root, "pointerup", 150, 10);
            await frame();
            pointerId++;
            pointer(root, "pointerdown", 100, 10);
            pointer(window, "pointermove", 115, 10);
            pointer(root, "pointerup", 115, 10);
            await frame();
            expect(heard).toEqual(["pointerup", "pointerup"]);
            expect([log.grab, log.release]).toEqual([2, 2]);
            done();
        });
    });

    describe("a held press keeps the slider's dock open, and shows the hand at the slide", () => {
        /** A slider under a dock context that logs each hold it is given and given back. */
        async function mountInDock() {
            const holds: string[] = [];
            const ctx = {
                id: "spy-dock",
                orientation: ref("horizontal"),
                keepOpen: (kind?: DockHoldKind) => holds.push(`+${kind ?? "posture"}`),
                release: (kind?: DockHoldKind) => holds.push(`-${kind ?? "posture"}`),
                held: ref(false),
            } as unknown as DockContext;
            const Host = defineComponent({
                setup() {
                    provideDockContext(ctx);
                    return () =>
                        h(Slider, { modelValue: [50], "aria-label": "Volume" });
                },
            });
            const wrapper = mount(Host, { attachTo: document.body });
            await frame();
            const root = wrapper.element as HTMLElement;
            return { wrapper, root, holds };
        }

        it("holds the dock from the press, and hands it to the hand as the slide starts", async () => {
            const { wrapper, root, holds } = await mountInDock();
            pointer(root, "pointerdown", 150, 10);
            root.dispatchEvent(new Event("touchstart", { bubbles: true }));
            await nextTick();
            expect(holds).toEqual(["+posture"]);
            expect(root.hasAttribute("data-held")).toBe(false);
            pointer(window, "pointermove", 162, 11);
            await nextTick();
            expect(holds).toEqual(["+posture", "+grasp", "-posture"]);
            expect(root.hasAttribute("data-held")).toBe(true);
            pointer(root, "pointerup", 162, 11);
            await nextTick();
            expect(holds).toEqual(["+posture", "+grasp", "-posture", "-grasp"]);
            wrapper.unmount();
        });

        it("gives the dock back when the press goes to the page, as two resting fingers lift, or as a tap ends", async () => {
            const { wrapper, root, holds } = await mountInDock();
            pointer(root, "pointerdown", 150, 10);
            pointer(window, "pointermove", 152, 30);
            pointer(root, "pointercancel", 152, 30);
            expect(holds).toEqual(["+posture", "-posture"]);
            pointerId++;
            pointer(root, "pointerdown", 150, 10);
            pointer(root, "pointerdown", 40, 10, "touch", pointerId + 1000);
            // Both fingers rest on the dock, which stays held until the last of them lifts.
            pointer(root, "pointerup", 40, 10, "touch", pointerId + 1000);
            expect(holds.slice(2)).toEqual(["+posture"]);
            pointer(root, "pointerup", 150, 10);
            expect(holds.slice(2)).toEqual(["+posture", "-posture"]);
            pointerId++;
            pointer(root, "pointerdown", 150, 10);
            pointer(root, "pointerup", 150, 10);
            await nextTick();
            expect(holds.slice(4)).toEqual([
                "+posture",
                "+grasp",
                "-posture",
                "-grasp",
            ]);
            expect(root.hasAttribute("data-held")).toBe(false);
            wrapper.unmount();
        });
    });

    describe("a thumb glides to the finger when its slide starts", () => {
        /** A slider at 50 whose 20 px thumb spans 90 to 110 on the 200 px track, so a
         *  point x past the grab maps to (x − 10) / 180 of the range; on the fast clock. */
        async function mountAtFifty() {
            const mounted = await mountSlider();
            placeThumb(mounted.root, 90, 20);
            mounted.root.style.setProperty("--duration-fast", "0.2s");
            const thumb = mounted.root.querySelector(".slider-thumb") as HTMLElement;
            return { ...mounted, thumb };
        }

        /** Frames until `ms` have passed. */
        async function framesFor(ms: number): Promise<void> {
            const end = performance.now() + ms;
            while (performance.now() < end) await frame();
        }

        it("moves the thumb over frames, never the whole gap in one, and ends on the finger", async () => {
            const { wrapper, thumb, log } = await mountAtFifty();
            pointer(thumb, "pointerdown", 100, 10);
            pointer(thumb, "pointermove", 106, 10);
            pointer(thumb, "pointermove", 112, 10);
            expect([log.grab, log.update]).toEqual([1, []]);
            await framesFor(400);
            const values = log.update.map(([v]) => v!);
            // The finger is at 112: (112 − 10) / 180 of the range is 56.7, on a step of 1.
            expect(values.at(-1)).toBe(57);
            expect(values.length).toBeGreaterThan(2);
            const steps = values.map((v, i) => v - (values[i - 1] ?? 50));
            expect(Math.max(...steps)).toBeLessThanOrEqual(2);
            pointer(thumb, "pointerup", 112, 10);
            await frame();
            expect([log.commit, log.release]).toEqual([[[57]], 1]);
            wrapper.unmount();
        });

        it("ends a slide released mid-glide where the thumb is", async () => {
            const { wrapper, thumb, log } = await mountAtFifty();
            pointer(thumb, "pointerdown", 100, 10);
            pointer(thumb, "pointermove", 112, 10);
            pointer(thumb, "pointerup", 112, 10);
            await framesFor(300);
            expect(log).toEqual({ update: [], commit: [], grab: 1, release: 1 });
            wrapper.unmount();
        });
    });

    it("leaves a mouse press as it was: the slide starts at the press", async () => {
        const { wrapper, root, log } = await mountSlider();
        pointer(root, "pointerdown", 150, 10, "mouse");
        await frame();
        expect(log.grab).toBe(1);
        expect(log.update.length).toBe(1);
        pointer(root, "pointerup", 150, 10, "mouse");
        wrapper.unmount();
    });
});
