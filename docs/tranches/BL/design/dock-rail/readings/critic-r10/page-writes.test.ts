// The round-10 critic: a page's own seek or restart of a taken animation during the fade (the harness
// is the cure's dockMorphMeasure.fade.test.ts, its cases replaced).
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ref } from "vue";
import { useDockExpandedSize } from "@glass/components/dock/composables/dockMorphMeasure";
import { mountComposable } from "../../../utils/mountComposable";

/*
 * The reduced-motion fade hands a region coming back to its place the times its copy
 * there drew. happy-dom has no Web Animations, so this file runs the fade over a small
 * model of them: one page clock, the play states, a paused animation's held time,
 * `play()` rewinding an animation at its end, `getAnimations()` leaving out one that
 * has ended with no fill forwards, and a CSS animation's `animation-play-state`, which
 * no longer reaches it once a script has called its `pause()` or `play()`, as the
 * engines do.
 */

let now = 0;
let frames: FrameRequestCallback[] = [];
const animationsOf = new WeakMap<Element, FakeAnimation[]>();

class FakeKeyframeEffect {
    constructor(
        public target: Element,
        private keyframes: Keyframe[],
        private timing: KeyframeEffectOptions,
    ) {}
    composite: CompositeOperation = "replace";
    pseudoElement: string | null = null;
    getKeyframes() {
        return this.keyframes;
    }
    getTiming() {
        return this.timing;
    }
    getComputedTiming() {
        const t = this.timing;
        return { endTime: (Number(t.delay) || 0) + Number(t.duration) * (t.iterations ?? 1) };
    }
}

class FakeAnimation {
    playbackRate = 1;
    finishes = 0;
    /** Script calls to `pause()` and `play()`. */
    calls = 0;
    private start: number | null = now;
    private hold: number | null = null;
    private gone = false;
    constructor(public effect: FakeKeyframeEffect) {}
    private get end() {
        return this.effect.getComputedTiming().endTime;
    }
    get currentTime(): number | null {
        if (this.gone) return null;
        return this.hold ?? now - (this.start ?? now);
    }
    set currentTime(time: number | null) {
        if (this.hold !== null) this.hold = Number(time);
        else this.start = now - Number(time);
    }
    get playState(): AnimationPlayState {
        if (this.gone) return "idle";
        if (this.hold !== null) return "paused";
        return Number(this.currentTime) >= this.end ? "finished" : "running";
    }
    pause() {
        this.calls++;
        this.hold = this.currentTime ?? 0;
    }
    /** `animation-play-state: paused` from a stylesheet. */
    styledPause() {
        if (this.calls === 0) this.hold = this.currentTime ?? 0;
    }
    play() {
        this.calls++;
        let time = this.hold ?? this.currentTime ?? 0;
        if (time >= this.end || time < 0) time = 0;
        this.hold = null;
        this.gone = false;
        this.start = now - time;
    }
    finish() {
        this.finishes++;
        this.hold = null;
        this.start = now - this.end;
    }
    cancel() {
        this.gone = true;
    }
}

function animate(this: Element, keyframes: Keyframe[], timing: KeyframeEffectOptions | number) {
    const options = typeof timing === "number" ? { duration: timing } : timing;
    const animation = new FakeAnimation(new FakeKeyframeEffect(this, keyframes, options));
    animationsOf.set(this, [...(animationsOf.get(this) ?? []), animation]);
    return animation as unknown as Animation;
}

function getAnimations(this: Element, options?: GetAnimationsOptions) {
    const els = [this, ...(options?.subtree ? this.querySelectorAll("*") : [])];
    const filled = (a: FakeAnimation) => ["forwards", "both"].includes(String(a.effect.getTiming().fill));
    const shown = els
        .flatMap((el) => animationsOf.get(el) ?? [])
        .filter((a) => a.playState !== "idle" && (a.playState !== "finished" || filled(a)));
    return shown as unknown as Animation[];
}

const fake = (animation: Animation) => animation as unknown as FakeAnimation;

/** Run one animation frame `ms` after the last. */
function frame(ms = 16) {
    now += ms;
    const due = frames;
    frames = [];
    for (const callback of due) callback(now);
}

type Box = { left: number; top: number; width: number; height: number };
const rects = new Map<Element, Box>();

/** An element's painted box: one the test sets, or a copy's from the place the fade gave it. */
function rectOf(el: Element): DOMRect {
    const px = (name: string) => Number.parseFloat((el as HTMLElement).style.getPropertyValue(name)) || 0;
    const box = rects.get(el) ?? (el.hasAttribute("data-copy")
        ? { left: px("left"), top: px("top"), width: px("width"), height: px("height") }
        : { left: 0, top: 0, width: 0, height: 0 });
    const { left, top, width, height } = box;
    return { left, top, width, height, x: left, y: top, right: left + width, bottom: top + height, toJSON() {} } as DOMRect;
}

const OPEN: Box = { left: 0, top: 0, width: 300, height: 50 };
const FOLDED: Box = { left: 0, top: 0, width: 100, height: 50 };
const SEAT_OPEN: Box = { left: 250, top: 10, width: 40, height: 30 };
const SEAT_FOLDED: Box = { left: 50, top: 10, width: 40, height: 30 };

/** A dock with its plate and a trailing persistent seat, at a posture's boxes. */
function dock() {
    const root = document.createElement("div");
    const plate = document.createElement("div");
    plate.className = "dock-plate";
    const controls = document.createElement("div");
    controls.className = "dock-controls";
    const seat = document.createElement("div");
    seat.className = "dock-persistent";
    const icon = document.createElement("span");
    seat.append(icon);
    controls.append(seat);
    root.append(plate, controls);
    document.body.append(root);
    let box = OPEN;
    Object.defineProperty(plate, "offsetWidth", { get: () => box.width });
    const at = (to: "open" | "folded") => {
        box = to === "open" ? OPEN : FOLDED;
        rects.set(root, box);
        rects.set(plate, { ...box, left: 0, top: 0 });
        rects.set(seat, to === "open" ? SEAT_OPEN : SEAT_FOLDED);
    };
    at("open");
    return { root, seat, icon, at };
}

describe("the reduced-motion fade on a change back", () => {
    beforeEach(() => {
        now = 0;
        frames = [];
        rects.clear();
        vi.stubGlobal("KeyframeEffect", FakeKeyframeEffect);
        vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => frames.push(callback));
        vi.spyOn(HTMLElement.prototype, "animate").mockImplementation(animate as never);
        vi.spyOn(HTMLElement.prototype, "getAnimations").mockImplementation(getAnimations as never);
        vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
            return rectOf(this);
        });
    });
    afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
        document.body.innerHTML = "";
    });

    function fold() {
        const d = dock();
        const { result: sized } = mountComposable(() =>
            useDockExpandedSize({
                rootEl: ref(d.root),
                contentEl: ref(null),
                expandedEl: ref(null),
                collapsedEl: ref(null),
                axis: ref("horizontal"),
            }),
        );
        const change = (to: "open" | "folded") => {
            sized.first();
            d.at(to);
            sized.fade();
        };
        return { ...d, change };
    }

    const copies = (root: HTMLElement) => root.querySelectorAll("[data-copy]").length;

    it("leaves an animation the page seeks during the fade where the page put it", () => {
        const d = fold();
        const long = d.seat.animate({ translate: ["0px", "6px"] }, { duration: 3000 });
        for (let i = 0; i < 50; i++) frame();
        d.change("folded");
        frame();
        frame();
        d.change("open");
        frame();
        frame();
        long.currentTime = 0;
        for (let i = 0; i < 20; i++) frame();
        // The page restarted it: 20 frames of 16 ms on from 0.
        expect(Number(long.currentTime)).toBe(320);
    });

    it("leaves an animation the page restarts by cancel() and play() during the fade where the page put it", () => {
        const d = fold();
        const long = d.seat.animate({ translate: ["0px", "6px"] }, { duration: 3000 });
        for (let i = 0; i < 50; i++) frame();
        d.change("folded");
        frame();
        frame();
        d.change("open");
        frame();
        frame();
        long.cancel();
        long.play();
        for (let i = 0; i < 20; i++) frame();
        expect(Number(long.currentTime)).toBe(320);
    });
});
