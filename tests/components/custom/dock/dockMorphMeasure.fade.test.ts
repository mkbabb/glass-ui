import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ref } from "vue";
import { ownAnimation } from "@glass/composables/motion/core/ownAnimation";
import { useDockExpandedSize } from "@glass/components/dock/composables/dockMorphMeasure";
import { mountComposable } from "../../../utils/mountComposable";

/*
 * A region's copy runs the page's running animations on, on the page's clock, and holds
 * glass's own. On a change back the reduced-motion fade hands a region coming back to its
 * place the times its copy there drew of glass's own animations (a rim's glide), and never
 * writes to the page's own. happy-dom has no Web Animations, so this file runs the fade
 * over a small model of them: one page clock, the play states, a paused animation's held
 * time, the start time and the playback rate, `play()` rewinding an animation at its end,
 * `cancel()` dropping its hold, and `getAnimations()` leaving out one that has ended with
 * no fill forwards, as the engines do. Each animation counts the script writes made to it.
 * A copy goes with every animation set on it, and the fade leaves the opacity of the plate
 * and of each seat to the host. Each plate copy keeps the veil's tier it was cut at, and
 * the overlap's eases on the fade's clock. The fade goes through a `display: contents`
 * wrapper to what it holds, and gives each face its own filter back on its second frame,
 * or, on a change before it, with its style read before its fade is cancelled.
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
    finishes = 0;
    /** Script writes: a time set, `pause()`, `play()`, `finish()`, `cancel()`, `reverse()`. */
    writes = 0;
    private rate = 1;
    private start: number | null = now;
    private hold: number | null = null;
    private gone = false;
    constructor(public effect: FakeKeyframeEffect) {}
    private get end() {
        return this.effect.getComputedTiming().endTime;
    }
    get playbackRate() {
        return this.rate;
    }
    set playbackRate(rate: number) {
        this.writes++;
        const time = this.currentTime;
        this.rate = rate;
        if (time !== null && this.hold === null) this.start = now - time / rate;
    }
    get startTime(): number | null {
        return this.gone || this.hold !== null ? null : this.start;
    }
    set startTime(time: number | null) {
        this.writes++;
        this.gone = false;
        this.hold = null;
        this.start = time;
    }
    get currentTime(): number | null {
        if (this.gone) return null;
        return this.hold ?? (now - (this.start ?? now)) * this.rate;
    }
    set currentTime(time: number | null) {
        this.writes++;
        this.gone = false;
        if (this.hold !== null) this.hold = Number(time);
        else this.start = now - Number(time) / this.rate;
    }
    get playState(): AnimationPlayState {
        if (this.gone) return "idle";
        if (this.hold !== null) return "paused";
        const time = Number(this.currentTime);
        return (this.rate > 0 ? time >= this.end : time <= 0) ? "finished" : "running";
    }
    pause() {
        this.writes++;
        this.hold = this.currentTime ?? 0;
    }
    play() {
        this.writes++;
        let time = this.hold ?? this.currentTime ?? 0;
        if (time >= this.end || time < 0) time = 0;
        this.hold = null;
        this.gone = false;
        this.start = now - time / this.rate;
    }
    finish() {
        this.writes++;
        this.finishes++;
        this.hold = null;
        this.start = now - this.end;
    }
    cancel() {
        this.writes++;
        this.gone = true;
        this.hold = null;
    }
    reverse() {
        this.writes++;
        const time = Number(this.currentTime);
        this.rate = -this.rate;
        this.start = now - time / this.rate;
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
const filtersOf = (animation?: Animation) =>
    animation?.effect instanceof FakeKeyframeEffect && animation.effect.getKeyframes().map((k) => k.filter);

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
    const at = (to: "open" | "folded", size = to === "open" ? OPEN : FOLDED) => {
        box = size;
        rects.set(root, box);
        rects.set(plate, { ...box, left: 0, top: 0 });
        plate.style.setProperty("--dock-expand-t", to === "open" ? "1" : "0");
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
        const change = (to: "open" | "folded", size?: Box) => {
            sized.first();
            d.at(to, size);
            sized.fade();
        };
        return { ...d, change };
    }

    const copies = (root: HTMLElement) => root.querySelectorAll("[data-copy]").length;

    it("never writes to the page's own animations, whatever their state", () => {
        const d = fold();
        const paused = d.icon.animate({ opacity: [1, 0.2] }, { duration: 1000, fill: "both" });
        paused.pause();
        paused.currentTime = 300;
        const long = d.seat.animate({ translate: ["0px", "6px"] }, { duration: 1000 });
        const loop = d.icon.animate({ opacity: [1, 0.6] }, { duration: 500, iterations: Infinity });
        const short = d.seat.animate({ translate: ["0px", "6px"] }, { duration: 40 });
        frame();
        d.change("folded");
        frame();
        const since = d.seat.animate({ translate: ["6px", "0px"] }, { duration: 400 });
        frame();
        expect(short.playState).toBe("finished");
        d.change("open");
        let frameCount = 0;
        while (copies(d.root) > 0 && frameCount < 60) {
            frame();
            frameCount++;
        }
        // 140 ms in 16 ms frames, from the change's first frame, which carries none.
        expect(frameCount).toBeLessThanOrEqual(11);
        // Each keeps the page's clock: its time is what the page's clock gives it.
        expect(paused.playState).toBe("paused");
        expect(paused.currentTime).toBe(300);
        expect(long.currentTime).toBe(now);
        expect(loop.currentTime).toBe(now);
        expect(since.currentTime).toBe(now - 32);
        expect(short.playState).toBe("finished");
        // The page's two writes to the paused one, and none by the fade.
        expect(fake(paused).writes).toBe(2);
        for (const animation of [long, loop, short, since]) expect(fake(animation).writes).toBe(0);
    });

    it("runs the page's running animations on in a copy, on the page's clock, and holds the rest", () => {
        const d = fold();
        const run = (to: string, timing: KeyframeEffectOptions) =>
            d.seat.animate({ translate: ["0px", to] }, timing);
        const long = run("1px", { duration: 3000 });
        const back = run("2px", { duration: 3000 });
        const paused = run("3px", { duration: 3000 });
        const ended = run("4px", { duration: 40, fill: "forwards" });
        const glide = ownAnimation(run("5px", { duration: 1000 }));
        for (let i = 0; i < 10; i++) frame();
        back.reverse();
        paused.pause();
        frame();
        d.change("folded");
        const [glideAt, endedAt] = [glide.currentTime, ended.currentTime];
        expect(ended.playState).toBe("finished");
        const copy = d.root.querySelector<HTMLElement>('[data-copy="region"]');
        const frames = (a: Animation) => (a.effect as KeyframeEffect | null)?.getKeyframes();
        const twin = (a: Animation) =>
            copy?.getAnimations({ subtree: true }).find((t) => frames(t) === frames(a));
        for (let i = 0; i < 4; i++) {
            // The copy shows the page's running ones at the page's time, each frame.
            expect(twin(long)?.playState).toBe("running");
            expect(twin(long)?.currentTime).toBe(long.currentTime);
            expect(twin(back)?.playbackRate).toBe(-1);
            expect(twin(back)?.currentTime).toBe(back.currentTime);
            // A paused one, an ended one and glass's own hold where they stood.
            expect(twin(paused)?.playState).toBe("paused");
            expect(twin(paused)?.currentTime).toBe(paused.currentTime);
            expect(twin(ended)?.playState).toBe("paused");
            expect(twin(ended)?.currentTime).toBe(endedAt);
            expect(twin(glide)?.playState).toBe("paused");
            expect(twin(glide)?.currentTime).toBe(glideAt);
            frame();
        }
        // On a change back the seat takes up the page's time where its copy showed it.
        const shown = twin(long)?.currentTime;
        d.change("open");
        expect(long.currentTime).toBe(shown);
        // The page's own writes (the reverse, the pause), and none by the fade.
        expect([long, back, paused, ended].map((a) => fake(a).writes)).toEqual([0, 1, 1, 0]);
    });

    it("leaves the page's own pause, seek, restart and reverse during the fade as it made them", () => {
        const d = fold();
        const timing = { duration: 3000 };
        const [paused, sought, restarted, reversed] = [0, 1, 2, 3].map(() =>
            d.seat.animate({ translate: ["0px", "6px"] }, timing),
        );
        for (let i = 0; i < 50; i++) frame();
        d.change("folded");
        frame();
        frame();
        d.change("open");
        frame();
        frame();
        paused.pause();
        const pausedAt = paused.currentTime;
        sought.currentTime = 0;
        restarted.cancel();
        restarted.play();
        const turned = Number(reversed.currentTime);
        reversed.reverse();
        for (let i = 0; i < 20; i++) frame();
        expect(copies(d.root)).toBe(0);
        expect(paused.currentTime).toBe(pausedAt);
        // 20 frames of 16 ms on from where the page put each, on the page's clock.
        expect(sought.currentTime).toBe(320);
        expect(restarted.currentTime).toBe(320);
        expect(reversed.currentTime).toBe(turned - 320);
        // The page's own writes, and none by the fade.
        expect([paused, sought, restarted, reversed].map((a) => fake(a).writes)).toEqual([1, 1, 2, 1]);
    });

    it("hands glass's own glide back from what its copy drew, on the fade's clock", () => {
        const d = fold();
        const glide = ownAnimation(d.seat.animate({ translate: ["0px", "6px"] }, { duration: 1000 }));
        frame();
        d.change("folded");
        const held = Number(glide.currentTime);
        frame();
        frame();
        d.change("open");
        // The seat goes on from what its copy at this place drew.
        expect(glide.currentTime).toBe(held);
        // The change's first frame carries none of the fade, a long frame a 30-a-second one.
        frame();
        expect(glide.currentTime).toBe(held);
        frame(40);
        expect(glide.currentTime).toBeCloseTo(held + 1000 / 30);
        let frameCount = 0;
        while (copies(d.root) > 0 && frameCount < 60) {
            frame();
            frameCount++;
        }
        expect(frameCount).toBeLessThanOrEqual(11);
        // Then on its own, on the page's clock.
        expect(glide.playState).toBe("running");
        const after = Number(glide.currentTime);
        frame();
        expect(glide.currentTime).toBe(after + 16);
        expect(fake(glide).finishes).toBe(0);
    });

    it("hands glass's own glide back though it has ended since", () => {
        const d = fold();
        const glide = ownAnimation(d.seat.animate({ translate: ["0px", "6px"] }, { duration: 40 }));
        frame();
        d.change("folded");
        frame();
        frame();
        expect(glide.playState).toBe("finished");
        d.change("open");
        expect(glide.playState).toBe("running");
        expect(glide.currentTime).toBe(16);
        for (let i = 0; i < 4; i++) frame();
        expect(glide.playState).toBe("finished");
        expect(fake(glide).finishes).toBe(0);
    });

    it("starts glass's own glide begun since the copy from its start, in step with a held one", () => {
        const d = fold();
        const first = ownAnimation(d.seat.animate({ translate: ["0px", "6px"] }, { duration: 400 }));
        d.change("folded");
        frame();
        const second = ownAnimation(d.seat.animate({ translate: ["6px", "0px"] }, { duration: 400 }));
        frame();
        d.change("open");
        expect(first.currentTime).toBe(0);
        expect(second.currentTime).toBe(0);
        frame();
        frame(40);
        expect(first.currentTime).toBe(second.currentTime);
        expect(first.currentTime).toBeCloseTo(1000 / 30);
    });

    it("starts one begun since from its start though it has ended, in step with a held one", () => {
        const d = fold();
        const first = ownAnimation(d.seat.animate({ translate: ["0px", "6px"] }, { duration: 60 }));
        d.change("folded");
        frame();
        const second = ownAnimation(d.seat.animate({ translate: ["6px", "0px"] }, { duration: 40 }));
        for (let i = 0; i < 3; i++) frame();
        // Both have ended on the page's clock while the copy still shows.
        expect(first.playState).toBe("finished");
        expect(second.playState).toBe("finished");
        expect(copies(d.root)).toBeGreaterThan(0);
        d.change("open");
        expect(first.currentTime).toBe(0);
        expect(second.currentTime).toBe(0);
        frame();
        frame();
        expect(first.currentTime).toBe(second.currentTime);
    });

    it("takes a copy away with every animation set on it, on a change back and at the end", () => {
        const d = fold();
        d.seat.animate({ translate: ["0px", "4px"] }, { duration: 1000, iterations: Infinity });
        frame();
        d.change("folded");
        frame();
        const left = d.root.querySelector<HTMLElement>('[data-copy="region"]');
        const set = left?.getAnimations({ subtree: true }) ?? [];
        expect(set.some((a) => a.playState === "running")).toBe(true);
        d.change("open");
        expect(left?.isConnected).toBe(false);
        for (const animation of set) expect(animation.playState).toBe("idle");
        const made = [...d.root.querySelectorAll<HTMLElement>("[data-copy]")].flatMap((el) =>
            el.getAnimations({ subtree: true }),
        );
        expect(made.length).toBeGreaterThan(0);
        let frameCount = 0;
        while (copies(d.root) > 0 && frameCount < 60) {
            frame();
            frameCount++;
        }
        for (const animation of made) expect(animation.playState).toBe("idle");
    });

    it("leaves the plate's and a seat's opacity to the host, the plate's copies following it", () => {
        const d = fold();
        const plate = d.root.querySelector<HTMLElement>(".dock-plate:not([data-copy])");
        frame();
        d.change("folded");
        frame();
        // The host fades the dock while the fade runs (a veil).
        plate?.style.setProperty("opacity", "0.4");
        d.seat.style.setProperty("opacity", "0.4");
        frame();
        const plates = d.root.querySelectorAll<HTMLElement>(".dock-plate[data-copy]");
        expect(plates.length).toBeGreaterThan(0);
        for (const el of plates) expect(el.style.getPropertyValue("opacity")).toBe("0.4");
        // The fade's own strength is a filter on what the seat holds.
        expect(filtersOf(d.icon.getAnimations()[0])).toEqual(["opacity(0)", "opacity(1)"]);
        let frameCount = 0;
        while (copies(d.root) > 0 && frameCount < 60) {
            frame();
            frameCount++;
        }
        expect(plate?.style.getPropertyValue("opacity")).toBe("0.4");
        expect(d.seat.style.getPropertyValue("opacity")).toBe("0.4");
        expect(d.icon.style.getPropertyValue("filter")).toBe("");
    });

    it("fades what a contents wrapper in a seat holds, its own filter back from the fade's second frame", () => {
        const d = fold();
        const wrapper = document.createElement("div");
        wrapper.style.setProperty("display", "contents");
        const play = document.createElement("button");
        play.style.setProperty("filter", "brightness(0.9)");
        wrapper.append(play);
        d.seat.append(wrapper);
        frame();
        d.change("folded");
        // The fade is on the box the wrapper's child makes; the change's first frame paints
        // its start from the element's own style.
        expect(wrapper.getAnimations()).toHaveLength(0);
        const [rise] = play.getAnimations();
        expect(filtersOf(rise)).toEqual(["brightness(0.9) opacity(0)", "brightness(0.9) opacity(1)"]);
        frame();
        expect(play.style.getPropertyValue("filter")).toBe("brightness(0.9) opacity(0)");
        // From the second frame the fade's animation paints it, and its style is its own.
        frame();
        expect(play.style.getPropertyValue("filter")).toBe("brightness(0.9)");
        expect(d.icon.style.getPropertyValue("filter")).toBe("");
        expect(rise?.playState).toBe("paused");
        expect(Number(rise?.currentTime)).toBe(16);
    });

    it("gives a face its own filter back and reads its style before a change in the fade's first frame cancels its fade", () => {
        const d = fold();
        d.icon.style.setProperty("filter", "brightness(0.9)");
        frame();
        d.change("folded");
        frame();
        const [rise] = d.icon.getAnimations();
        expect(d.icon.style.getPropertyValue("filter")).toBe("brightness(0.9) opacity(0)");
        // Each read of the face's style and the cancel of its fade, with its own filter then.
        const seen: string[] = [];
        const own = () => d.icon.style.getPropertyValue("filter");
        const real = window.getComputedStyle.bind(window);
        vi.spyOn(window, "getComputedStyle").mockImplementation((el: Element, pseudo?: string | null) => {
            if (el === d.icon) seen.push(`read ${own()}, the fade ${rise?.playState}`);
            return real(el, pseudo);
        });
        const cancel = FakeAnimation.prototype.cancel;
        vi.spyOn(fake(rise as Animation), "cancel").mockImplementation(function (this: FakeAnimation) {
            seen.push(`cancel ${own()}`);
            cancel.call(this);
        });
        // The dock opens again before the fade's second frame.
        d.change("open");
        const at = seen.indexOf("cancel brightness(0.9)");
        expect(at).toBeGreaterThan(0);
        expect(seen[at - 1]).toBe("read brightness(0.9), the fade paused");
        const [again] = d.icon.getAnimations();
        expect(filtersOf(again)?.[1]).toBe("brightness(0.9) opacity(1)");
    });

    for (const at of [1, 4]) {
        it(`leaves a filter the page writes into a seat's style in the fade's frame ${at}`, () => {
            const d = fold();
            frame();
            d.change("folded");
            for (let k = 0; k < at; k++) frame();
            // The page writes the seat's filter, as a `:style` binding does.
            d.icon.style.setProperty("filter", "grayscale(1)");
            let frameCount = 0;
            while (copies(d.root) > 0 && frameCount < 60) {
                frame();
                frameCount++;
            }
            frame();
            expect(d.icon.style.getPropertyValue("filter")).toBe("grayscale(1)");
        });
    }

    it("leaves a box-shadow in the dock root's own style, set before the change or during the fade", () => {
        const d = fold();
        d.root.style.setProperty("box-shadow", "0 0 0 3px rgb(0, 160, 0)");
        frame();
        d.change("folded");
        let frameCount = 0;
        while (copies(d.root) > 0 && frameCount < 60) {
            frame();
            frameCount++;
        }
        frame();
        expect(d.root.style.getPropertyValue("box-shadow")).toBe("0 0 0 3px rgb(0, 160, 0)");
        d.change("open");
        frame();
        frame();
        d.root.style.setProperty("box-shadow", "none");
        d.root.style.setProperty("box-shadow", "0 0 0 1px rgb(0, 0, 160)");
        frameCount = 0;
        while (copies(d.root) > 0 && frameCount < 60) {
            frame();
            frameCount++;
        }
        frame();
        expect(d.root.style.getPropertyValue("box-shadow")).toBe("0 0 0 1px rgb(0, 0, 160)");
    });

    it("never writes the dock root's own style: the shadow stands down by an attribute", () => {
        const d = fold();
        d.root.style.setProperty("box-shadow", "0 0 0 3px rgb(0, 160, 0)");
        frame();
        d.change("folded");
        expect(d.root.hasAttribute("data-fading")).toBe(true);
        expect(d.root.style.getPropertyValue("box-shadow")).toBe("0 0 0 3px rgb(0, 160, 0)");
        let frameCount = 0;
        while (copies(d.root) > 0 && frameCount < 60) {
            expect(d.root.style.getPropertyPriority("box-shadow")).toBe("");
            frame();
            frameCount++;
        }
        frame();
        expect(d.root.hasAttribute("data-fading")).toBe(false);
    });

    it("keeps the priority of a box-shadow the root's own style gives with !important", () => {
        const d = fold();
        d.root.style.setProperty("box-shadow", "0 0 0 3px rgb(0, 160, 0)", "important");
        frame();
        d.change("folded");
        let frameCount = 0;
        while (copies(d.root) > 0 && frameCount < 60) {
            frame();
            frameCount++;
        }
        frame();
        expect(`${d.root.style.getPropertyValue("box-shadow")} ${d.root.style.getPropertyPriority("box-shadow")}`).toBe("0 0 0 3px rgb(0, 160, 0) important");
    });

    it("keeps the priority of a filter a seat's own style gives with !important", () => {
        const d = fold();
        d.icon.style.setProperty("filter", "brightness(0.9)", "important");
        frame();
        d.change("folded");
        let frameCount = 0;
        while (copies(d.root) > 0 && frameCount < 60) {
            frame();
            frameCount++;
        }
        frame();
        expect(`${d.icon.style.getPropertyValue("filter")} ${d.icon.style.getPropertyPriority("filter")}`).toBe("brightness(0.9) important");
    });

    it("keeps the overlap's look as its ease showed it when a change that is not a change back lets it go", () => {
        const d = fold();
        frame();
        d.change("folded");
        const hold = d.root.querySelector<HTMLElement>('[data-copy="hold"]');
        frame();
        frame();
        // The engine's computed look of the hold, part of the way through its ease.
        const real = window.getComputedStyle.bind(window);
        vi.spyOn(window, "getComputedStyle").mockImplementation((el: Element, pseudo?: string | null) => {
            const style = real(el, pseudo);
            if (el !== hold) return style;
            const eased: Record<string, string> = { backgroundColor: "rgb(1, 2, 3)", backdropFilter: "blur(7px)", "--dock-t": "0.5" };
            return new Proxy(style, {
                get: (target, key) =>
                    key === "getPropertyValue"
                        ? (name: string) => eased[name] ?? target.getPropertyValue(name)
                        : typeof key === "string" && key in eased ? eased[key] : Reflect.get(target, key),
            });
        });
        // The dock changes again, to a box no copy painted: every copy fades out where it stands.
        d.change("open", { left: 0, top: 0, width: 200, height: 50 });
        expect(hold?.isConnected).toBe(true);
        expect(hold?.style.getPropertyValue("background-color")).toBe("rgb(1, 2, 3)");
        expect(hold?.style.getPropertyValue("backdrop-filter")).toBe("blur(7px)");
        expect(hold?.style.getPropertyValue("--dock-t")).toBe("0.5");
        expect(filtersOf(hold?.getAnimations()[0])).toEqual(["opacity(1)", "opacity(0)"]);
    });

    it("cross-fades a ring the plate's own style gives with its edges", () => {
        const d = fold();
        const live = d.root.querySelector<HTMLElement>(".dock-plate:not([data-copy])");
        live?.style.setProperty("box-shadow", "rgba(0, 0, 0, 0.2) 0px 2px 8px 0px, rgb(200, 0, 0) 0px 0px 0px 3px inset");
        frame();
        d.change("folded");
        const edges = [...d.root.querySelectorAll<HTMLElement>('[data-copy="edge"]')];
        // Both edges, the one that leaves and the one that comes, carry the ring and only the
        // ring: the plate's own clip cuts the outer layer, so no copy draws it.
        expect(edges).toHaveLength(2);
        for (const edge of edges) expect(edge.style.getPropertyValue("box-shadow")).toBe("rgb(200, 0, 0) 0px 0px 0px 3px inset");
        expect(filtersOf(edges[0]?.getAnimations()[0])).toEqual(["opacity(1)", "opacity(0)"]);
        expect(filtersOf(edges[1]?.getAnimations()[0])).toEqual(["opacity(0)", "opacity(1)"]);
    });

    it("keeps the veil's tier each plate copy was cut at, and eases the overlap's", () => {
        const d = fold();
        frame();
        d.change("folded");
        const plate = (kind: string, left: number, width: number) =>
            [...d.root.querySelectorAll<HTMLElement>(`[data-copy="${kind}"]`)].find(
                (el) => el.style.getPropertyValue("left") === `${left}px` && el.style.getPropertyValue("width") === `${width}px`,
            );
        // The glass that leaves keeps the open tier, the glass that comes the folded one.
        expect(plate("glass", OPEN.left, OPEN.width)?.style.getPropertyValue("--dock-expand-t")).toBe("1");
        expect(plate("glass", FOLDED.left, FOLDED.width)?.style.getPropertyValue("--dock-expand-t")).toBe("0");
        // The overlap's tier rides `--dock-t`, from the open tier to the folded one.
        const hold = d.root.querySelector<HTMLElement>('[data-copy="hold"]');
        expect(hold?.style.getPropertyValue("--dock-expand-t")).toBe("var(--dock-t)");
        expect(hold?.style.getPropertyValue("--dock-t")).toBe("1");
        const [ease] = hold?.getAnimations() ?? [];
        expect(ease?.effect instanceof FakeKeyframeEffect && ease.effect.getKeyframes().map((k) => k["--dock-t"])).toEqual(["1", "0"]);
        frame();
        frame();
        expect(Number(ease?.currentTime)).toBe(16);
        expect(ease?.playState).toBe("paused");
    });
});
