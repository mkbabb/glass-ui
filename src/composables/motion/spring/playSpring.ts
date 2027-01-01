// The settle player: a body that carries a speed (a release, a settle, a mark retargeted
// mid-glide) plays its spring as keyframes keyframes.js samples from the row's closed form,
// from the body's own position and speed, and the browser plays them with `element.animate()`.
// No script runs per frame and no `linear()` easing is needed, so the settle rides the
// compositor in every Safari glass supports. A retarget samples again from where the body is
// drawn, at the speed it has, so nothing restarts from still. glass samples nothing itself:
// keyframes.js computes, the browser plays.
//
// A state change that can turn round and starts from still is a CSS transition on its row's
// token, not this.

import { springKeyframes, type SpringKeyframes } from "@mkbabb/keyframes.js";
import { motionTempo } from "../core/motionTempo";
import { springPreset, type SpringPresetName } from "./springPresets";

/** The properties a played settle moves: the ones every engine's compositor takes, and
 *  `clip-path`, which is a style and a clip a frame on the page's thread. */
export type SpringPlayProperty = "translate" | "scale" | "opacity" | "clip-path";

export interface PlaySpringOptions {
    /** The property the body moves on. */
    readonly property: SpringPlayProperty;
    /** Writes one value of the property, such as `(x) => `${x}px 0`` for a horizontal translate. */
    readonly format: (value: number) => string;
    /** The `SPRING_PRESETS` row the settle rides. */
    readonly row: SpringPresetName;
    /** How many times the row's own time it takes, its curve the same. Default 1. */
    readonly pace?: number;
    /** Where the body is drawn now. */
    readonly from: number;
    /** The rest it travels to. */
    readonly to: number;
    /** The body's own speed as it sets out, in the property's units per second. */
    readonly velocity?: number;
    /** A control's settle: no frame passes the rest. */
    readonly clamp?: boolean;
    /** How far the played curve may stand off the spring, in the property's units, when the
     *  value written bends the position it is given. Half the rest by default. */
    readonly tolerance?: number;
}

export interface SpringPlayback {
    readonly animation: Animation;
    /**
     * The body's position and speed now, from the spring its keyframes were sampled from.
     * Once the playback has ended it reads where the body was left, at speed 0: the rest it
     * landed on, or the place `stop()` held it.
     */
    state(): { value: number; velocity: number };
    /** Send the body to a new rest from where it is drawn now, at the speed it has. */
    retarget(to: number): SpringPlayback;
    /** Hold the body where it is drawn now (a press that starts a follow): write it and end. */
    stop(): void;
}

/** A played `translate` ends within half a pixel of its rest, sampled to a quarter. */
const PIXEL_REST = 0.5;
/** Reduce Motion: a fade of an opacity change, and each half of the dip. */
const REDUCED_FADE_MS = 150;
const REDUCED_HALF_MS = 100;

function reduced(): boolean {
    return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function sample(options: PlaySpringOptions): SpringKeyframes {
    const { row, from, to, property, velocity = 0 } = options;
    const preset = springPreset(row);
    const response = preset.response * (options.pace ?? 1) * motionTempo();
    // A length rests within half a pixel; a scale or an opacity within its row's band of
    // the motion's size (its travel, or the distance its speed alone would carry it).
    const size = Math.max(Math.abs(to - from), (Math.abs(velocity) * response) / (2 * Math.PI), 1e-3);
    const settleThreshold = property === "translate" || property === "clip-path" ? PIXEL_REST : preset.settleBand * size;
    return springKeyframes({
        response,
        dampingFraction: preset.dampingFraction,
        initial: from,
        initialVelocity: velocity,
        target: to,
        tolerance: options.tolerance ?? settleThreshold / 2,
        settleThreshold,
        velocitySettleThreshold: Number.POSITIVE_INFINITY,
    });
}

/**
 * End a playback where it left the body: the value is written to the node's own style, so
 * it holds whether or not the node is rendered (`display: none`, a page a `KeepAlive` has
 * put away), and then the animation is dropped. Writing the value starts the node's own
 * transition on that property, if its sheet has one, from the style under the animation,
 * which is where the playback began; that transition is ended in the same task, so the
 * body does not travel again.
 */
function keep(el: HTMLElement, property: SpringPlayProperty, value: string, animation: Animation): void {
    el.style.setProperty(property, value);
    animation.cancel();
    for (const own of el.getAnimations?.() ?? [])
        if ((own as CSSTransition).transitionProperty === property) own.cancel();
}

/** Cancelled after its end was queued, a playback writes nothing: whoever cancelled it has the property now. */
const dropped = (animation: Animation): boolean => animation.playState === "idle";

/**
 * Play `row`'s spring on `el` from `from` to `to`, leaving at `velocity`. The animation
 * starts in this frame; when it finishes, its end value is written to the node's own style
 * and the animation is dropped, so it holds nothing and hides no later transition.
 * Under Reduce Motion the movement is dropped and a fade kept: an opacity change fades over
 * 150 ms, and a `translate` or `scale` change dips, fading out where it is, landing while
 * hidden and fading back in, 100 ms each way.
 */
export function playSpring(el: HTMLElement, options: PlaySpringOptions): SpringPlayback {
    if (reduced()) return playReduced(el, options);
    const { property, format, to, from, clamp } = options;
    const kf = sample(options);
    const held = (value: number): number =>
        !clamp ? value : to >= from ? Math.min(value, to) : Math.max(value, to);
    const frames = kf.offsets.map((offset, i) => ({
        offset,
        [property === "clip-path" ? "clipPath" : property]: format(held(kf.values[i]!)),
    }));
    const animation = el.animate(frames, {
        duration: kf.duration * 1000,
        easing: "linear",
        fill: "forwards",
    });
    // Start in this frame, so `currentTime` reads the body's own time from the first call.
    if (document.timeline) animation.startTime = document.timeline.currentTime;
    // The animation is dropped once its value is written, so from then on its clock reads
    // nothing. The handle keeps where it left the body, still, and reads that instead.
    let left: number | null = null;
    const end = (value: number): void => {
        left = value;
        keep(el, property, format(value), animation);
    };
    void animation.finished.then(
        () => {
            const value = held(kf.values[kf.values.length - 1]!);
            if (dropped(animation)) left ??= value;
            else end(value);
        },
        () => {},
    );
    // A control held at its rest is still: its speed reads zero there, so a retarget sets
    // out from still and not at the speed of the spring the clamp is hiding.
    const state = (): { value: number; velocity: number } => {
        if (left !== null) return { value: left, velocity: 0 };
        const at = kf.at(Number(animation.currentTime ?? 0) / 1000);
        const value = held(at.value);
        return { value, velocity: value === at.value ? at.velocity : 0 };
    };
    return {
        animation,
        state,
        retarget(next: number) {
            const now = state();
            animation.cancel();
            return playSpring(el, { ...options, from: now.value, to: next, velocity: now.velocity });
        },
        stop() {
            if (left === null) end(state().value);
        },
    };
}

function playReduced(el: HTMLElement, options: PlaySpringOptions): SpringPlayback {
    return options.property === "opacity" ? fadeReduced(el, options) : dipReduced(el, options);
}

/**
 * An opacity change fades over 150 ms; a retarget fades on from the opacity drawn now. Once it
 * lands, or `stop()` holds it, the handle keeps where it left the body, as the spring's does.
 */
function fadeReduced(el: HTMLElement, options: PlaySpringOptions): SpringPlayback {
    const { format, from, to } = options;
    const animation = el.animate([{ opacity: format(from) }, { opacity: format(to) }], {
        duration: REDUCED_FADE_MS,
        easing: "ease-out",
        fill: "forwards",
    });
    // Where the fade left the body once it has ended. Until then its opacity is read off the
    // fade's own clock: the page's style of a node it does not render reads nothing (off the
    // page) or the fade's end (WebKit, under `display: none`).
    let left: number | null = null;
    const end = (value: number): void => {
        left = value;
        keep(el, "opacity", format(value), animation);
    };
    void animation.finished.then(
        () => {
            if (dropped(animation)) left ??= to;
            else end(to);
        },
        () => {},
    );
    const drawn = (): number =>
        left ?? from + (to - from) * (animation.effect?.getComputedTiming().progress ?? 0);
    return {
        animation,
        state: () => ({ value: drawn(), velocity: 0 }),
        retarget(next: number) {
            const now = drawn();
            animation.cancel();
            return fadeReduced(el, { ...options, from: now, to: next });
        },
        stop() {
            if (left === null) end(drawn());
        },
    };
}

/**
 * A move dips: the body fades out where it is, lands while hidden and fades back in, 100 ms
 * each way. The node's own opacity is never written: the dip fades out from the opacity
 * drawn as it starts and back in to the node's own, whatever a class has made it by then,
 * and its end writes the moved property alone. A dip that takes over mid-dip fades out
 * from where the last one is drawn, at the place it is drawn, over the share of a half that
 * is left.
 */
function dipReduced(
    el: HTMLElement,
    options: PlaySpringOptions,
    shown = getComputedStyle(el).opacity || "1",
    out = REDUCED_HALF_MS,
): SpringPlayback {
    const { property, format, from, to } = options;
    const total = out + REDUCED_HALF_MS;
    const swap = out / total;
    const animation = el.animate(
        [
            { offset: 0, opacity: shown, [property]: format(from), easing: "ease-in-out" },
            { offset: swap, opacity: 0, [property]: format(from) },
            { offset: swap, opacity: 0, [property]: format(to), easing: "ease-in-out" },
            { offset: 1, [property]: format(to) },
        ],
        { duration: total, fill: "forwards" },
    );
    // Where the dip left the body once it has ended: its rest, or where `stop()` held it.
    let left: number | null = null;
    // The fade back in that `stop()` plays where the body was held.
    let back: Animation | null = null;
    const place = (): number => left ?? (Number(animation.currentTime ?? total) < out ? from : to);
    void animation.finished.then(
        () => {
            if (dropped(animation)) return;
            left = to;
            keep(el, property, format(to), animation);
        },
        () => {},
    );
    // Where the body is drawn now, how visible, and how visible the node is on its own.
    const now = (): { at: number; drawn: number; own: number } => {
        const at = place();
        const drawn = Number(getComputedStyle(el).opacity);
        animation.cancel();
        back?.cancel();
        const own = Number(getComputedStyle(el).opacity);
        return { at, drawn, own };
    };
    return {
        animation,
        state: () => ({ value: place(), velocity: 0 }),
        retarget(next: number) {
            const { at, drawn, own } = now();
            const share = own > 0 ? Math.min(1, drawn / own) : 0;
            return dipReduced(el, { ...options, from: at, to: next }, String(drawn), REDUCED_HALF_MS * share);
        },
        stop() {
            if (left !== null) return;
            const { at, drawn, own } = now();
            left = at;
            keep(el, property, format(at), animation);
            if (own > 0 && drawn < own)
                back = el.animate([{ offset: 0, opacity: String(drawn), easing: "ease-in-out" }], {
                    duration: REDUCED_HALF_MS * (1 - drawn / own),
                });
        },
    };
}
