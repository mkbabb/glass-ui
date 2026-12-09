import { readonly, ref, shallowRef, type Ref } from "vue";
import type { BackingSize } from "../../../composables/glass/webgpu/useGpuSubstrate";
import { usePointerVelocityField } from "../../../composables/motion/pointer/usePointerVelocityField";
import { cssToOklch, oklchToGammaRgb, type OklchStop } from "../../../composables/color";
import { frameStep } from "../../../composables/motion/spring/exitClock";
import { PALETTE_EASE_MS } from "../constants";
import { CONFIG_EASE_MS, CONFIG_EASE_REDUCED_MS } from "../../../composables/glass/configEase";
import type { BlobConfig, MoodParams } from "../types";
import type { BlobMoodSystem } from "./useBlobMood";
import type { BlobPointer } from "./useBlobPointer";
import type { BlobSatelliteSystem } from "./useBlobSatellites";

type Rgb = [number, number, number];

/**
 * Per-frame state shared by the WebGPU and WebGL2 upload legs. The colours are the ones
 * this frame paints, gamma sRGB: each eases from what the last frame painted toward its
 * resolved value, so a new colour or palette never lands in one frame.
 */
export interface BlobFrameState {
    params: MoodParams;
    /** The base colour. */
    rgb: Rgb;
    simTimeMs: number;
    timeSec: number;
    /** The Fresnel rim colour. */
    rim: Rgb;
    /** The palette stops; empty falls back to the base colour. */
    stops: Rgb[];
    /** The explicit per-satellite shades, index-aligned; `null` keeps the derived shade. */
    satColors: (Rgb | null)[];
}

// One colour slot: the colour it eases toward, and where it is now, in OKLCh.
interface ColorSlot {
    css: string;
    lch: OklchStop;
    settled: boolean;
}

// Below this chroma a colour's hue is too weak to ease along, so the ease runs in OKLab.
const NEAR_GREY_C = 0.02;
// A stop whose turn falls within this many degrees of the base colour's, round the
// wheel, turns with the base. A hex ramp swung half the wheel sits within about 6.
const RAMP_TURN_DEG = 20;
// A slot this close to its colour on each OKLab axis lands on it: about a tenth of a
// just-noticeable step, so the last frame's snap does not show.
const SETTLE_OKLAB = 0.002;
const RAD = Math.PI / 180;
const abOf = (c: OklchStop): [number, number] => [
    c.C * Math.cos(c.h * RAD),
    c.C * Math.sin(c.h * RAD),
];
// The signed turn from one hue to another along the shorter arc, in degrees.
const hueTurn = (from: number, to: number): number => ((to - from + 540) % 360) - 180;

/** The exact terminal frame last drawn while the Blob engine was quiescent. */
export interface BlobSettledFrame {
    readonly timeSec: number;
    readonly simulationTimeMs: number;
    readonly buffer: {
        readonly width: number;
        readonly height: number;
        readonly dpr: number;
    };
    readonly simulationOrigin: { readonly x: 0.5; readonly y: 0.5 };
}

export function resolveBlobSettledFrame(
    frame: BlobFrameState | null,
    size: BackingSize | null,
): BlobSettledFrame | null {
    return frame && size
        ? {
              timeSec: frame.timeSec,
              simulationTimeMs: frame.simTimeMs,
              buffer: { width: size.w, height: size.h, dpr: size.dpr },
              simulationOrigin: { x: 0.5, y: 0.5 },
          }
        : null;
}

interface BlobSimulationDeps {
    color: Ref<string>;
    rimColor: Ref<string>;
    paletteStops: Ref<string[]>;
    satelliteColors?: Ref<string[]>;
    mood: BlobMoodSystem;
    pointer: BlobPointer;
    satellites: BlobSatelliteSystem;
    config: BlobConfig;
    /**
     * Step the config the frame reads toward the live one by the wall clock, at the
     * given time constant; returns whether it has landed (`createConfigEase`).
     */
    easeConfig?: (nowMs: number, easeMs: number) => boolean;
    getReducedMotion: () => boolean;
    wake: () => void;
}

export function createBlobSimulation(deps: BlobSimulationDeps) {
    const pointerField = usePointerVelocityField();
    const settled = ref(false);
    const settledFrame = shallowRef<BlobSettledFrame | null>(null);
    const colorCache = new Map<string, [number, number, number]>();
    let lastTimeSec = 0;
    let lastWallMs = 0;
    let simTimeMs = 0;
    let paused = false;
    let lastDrawnFrame: BlobFrameState | null = null;
    let backingSize: BackingSize | null = null;
    let wakeTimer: ReturnType<typeof setTimeout> | null = null;
    let wasDecelerating = false;
    let configSettled = true;

    deps.satellites.onPinch((impulse) => deps.pointer.click(impulse));

    const resolveColor = (css: string): [number, number, number] => {
        const cached = colorCache.get(css);
        if (cached) return cached;
        const rgb = oklchToGammaRgb(cssToOklch(css));
        if (colorCache.size > 256) colorCache.clear();
        colorCache.set(css, rgb);
        return rgb;
    };

    // ── The palette's ease. Every colour the frame paints eases from where the last
    // frame left it toward its resolved value, settling in about three PALETTE_EASE_MS.
    // It is a tween of its own, on the wall clock, so it keeps its pace while a pause or
    // a play eases the motion's clock. It eases in OKLCh, lightness and chroma straight and the
    // hue along the shorter arc, so a colour across the wheel keeps its chroma on the
    // way rather than passing through grey. Where either end is near grey, whose hue
    // is undefined, it eases in OKLab. A stop turning with the base colour takes the
    // base's way, so a swing of half the wheel moves the ramp as one; any other stop
    // takes its own shorter arc. A paused Blob's held frames ease it too. A
    // reduced-motion Blob paints the new colour at once. A settled slot paints its
    // resolved colour exactly.
    const lchCache = new Map<string, OklchStop>();
    const lchOf = (css: string): OklchStop => {
        const cached = lchCache.get(css);
        if (cached) return cached;
        const lch = cssToOklch(css);
        if (lchCache.size > 256) lchCache.clear();
        lchCache.set(css, lch);
        return lch;
    };
    const slot = (css: string): ColorSlot => ({ css, lch: { ...lchOf(css) }, settled: true });
    // The base colour's turn toward its target; null near grey.
    function leadTurn(s: ColorSlot, css: string): number | null {
        const to = lchOf(css);
        return Math.min(s.lch.C, to.C) < NEAR_GREY_C ? null : hueTurn(s.lch.h, to.h);
    }
    function easeSlot(s: ColorSlot, css: string, k: number, lead: number | null = null): void {
        if (s.settled && s.css === css) return;
        s.css = css;
        const to = lchOf(css);
        const at = s.lch;
        at.L += (to.L - at.L) * k;
        if (Math.min(at.C, to.C) < NEAR_GREY_C) {
            const [a, b] = abOf(at);
            const [ta, tb] = abOf(to);
            const na = a + (ta - a) * k;
            const nb = b + (tb - b) * k;
            at.C = Math.hypot(na, nb);
            if (at.C > 1e-9) at.h = (Math.atan2(nb, na) / RAD + 360) % 360;
        } else {
            at.C += (to.C - at.C) * k;
            let turn = hueTurn(at.h, to.h);
            // Near the tie a stop's shorter arc can run against the base's and split the
            // ramp. Taking the base's way differs from the shorter arc only there.
            if (lead !== null) {
                const off = hueTurn(lead, turn);
                if (Math.abs(off) < RAMP_TURN_DEG) turn = lead + off;
            }
            at.h = (((at.h + turn * k) % 360) + 360) % 360;
        }
        const [a, b] = abOf(at);
        const [ta, tb] = abOf(to);
        s.settled =
            Math.max(Math.abs(to.L - at.L), Math.abs(ta - a), Math.abs(tb - b)) <
            SETTLE_OKLAB;
        if (s.settled) s.lch = { ...to };
    }
    const paint = (s: ColorSlot): Rgb =>
        s.settled ? resolveColor(s.css) : oklchToGammaRgb(s.lch);
    let base: ColorSlot | null = null;
    let rim: ColorSlot | null = null;
    const stops: ColorSlot[] = [];
    const sats: (ColorSlot | null)[] = [];
    function easePalette(stepMs: number, snap: boolean): void {
        // The first frame paints the palette as resolved.
        const k = snap || !base ? 1 : 1 - Math.exp(-stepMs / PALETTE_EASE_MS);
        const lead = base ? leadTurn(base, deps.color.value) : null;
        if (!base) base = slot(deps.color.value);
        else easeSlot(base, deps.color.value, k);
        if (!rim) rim = slot(deps.rimColor.value);
        else easeSlot(rim, deps.rimColor.value, k);
        const stopCss = deps.paletteStops.value;
        stops.length = Math.min(stops.length, stopCss.length);
        stopCss.forEach((css, i) => {
            // A stop added to the palette starts from the stop before it.
            const from = stops[i] ?? stops[i - 1] ?? base!;
            if (!stops[i]) stops[i] = { css, lch: { ...from.lch }, settled: false };
            easeSlot(stops[i]!, css, k, lead);
        });
        const satCss = deps.satelliteColors?.value ?? [];
        sats.length = Math.min(sats.length, satCss.length);
        satCss.forEach((css, i) => {
            if (!css) sats[i] = null;
            else if (!sats[i]) sats[i] = slot(css);
            else easeSlot(sats[i]!, css, k);
        });
    }
    const paletteSettled = (): boolean =>
        !!base?.settled &&
        !!rim?.settled &&
        stops.every((s) => s.settled) &&
        sats.every((s) => !s || s.settled);

    // The palette and the config both still on their way.
    const easesLanded = (): boolean =>
        paletteSettled() && configSettled && !deps.satellites.fading();

    const isQuiescent = (): boolean =>
        easesLanded() &&
        deps.mood.isSettled() &&
        deps.pointer.isAtRest() &&
        deps.satellites.isQuiescent();

    const syncSettled = (): boolean => {
        const next = isQuiescent();
        settled.value = next;
        if (next) {
            settledFrame.value = resolveBlobSettledFrame(lastDrawnFrame, backingSize);
        }
        return next;
    };
    const clearWake = (): void => {
        if (wakeTimer === null) return;
        clearTimeout(wakeTimer);
        wakeTimer = null;
    };
    const scheduleWake = (nextEventMs: number): void => {
        clearWake();
        if (typeof setTimeout === "undefined") return;
        const delayMs = Math.min(Math.max(nextEventMs - simTimeMs, 16), 30_000);
        wakeTimer = setTimeout(() => {
            wakeTimer = null;
            deps.wake();
        }, delayMs);
    };

    const resolveFrame = (timeSec: number): BlobFrameState => {
        const rawDtMs = lastTimeSec ? (timeSec - lastTimeSec) * 1000 : 16;
        // The palette steps by the frame's wall interval, held to one 30 Hz frame.
        const wallMs = performance.now();
        const paletteMs = frameStep(wallMs, lastWallMs);
        lastWallMs = wallMs;
        lastTimeSec = timeSec;
        const dtMs = Math.max(0, Math.min(rawDtMs, 50));
        const reduced = deps.getReducedMotion();
        // The config this frame reads, eased toward the live one (shorter under reduced
        // motion, where the body's size eases as a box does).
        configSettled =
            deps.easeConfig?.(wallMs, reduced ? CONFIG_EASE_REDUCED_MS : CONFIG_EASE_MS) ?? true;
        // A pause reaches the motion through the canvas clock, which eases to a stop
        // before the loop parks, so the motion slows to rest rather than stopping dead.
        const tempo = reduced ? 0 : deps.config.tempo;
        const stepMs = tempo * dtMs;
        simTimeMs += stepMs;

        pointerField.setActive(deps.pointer.active.value);
        if (tempo > 0 && deps.pointer.active.value) {
            const raw = deps.pointer.rawPointer();
            pointerField.setPointer(raw.x * 0.5 + 0.5, raw.y * 0.5 + 0.5);
        }
        pointerField.tick(tempo === 0 ? 0 : dtMs);
        const acceleration = pointerField.acceleration.value;
        const velocity = pointerField.velocity.value;
        const deceleration = -(
            acceleration.x * velocity.x +
            acceleration.y * velocity.y
        );
        // One kick per deceleration episode, on its first frame: a kick on every
        // decelerating frame stacks the pulse until the body fills its box.
        const decelerating = deceleration > 0 && tempo > 0;
        if (decelerating && !wasDecelerating) {
            deps.pointer.click(
                Math.min(0.5, deceleration * 4 + pointerField.burst.value * 0.2),
            );
        }
        wasDecelerating = decelerating;

        if (!reduced) {
            deps.mood.update({
                pointerActive: deps.pointer.active.value,
                clicked: deps.pointer.consumeClick(),
                idleMs: deps.pointer.idleMs(),
            });
        }
        deps.mood.tick(stepMs);
        if (reduced) deps.pointer.rest();
        else deps.pointer.tick(stepMs);
        deps.satellites.tick(simTimeMs, deps.mood.params.value, tempo === 0, paletteMs);
        easePalette(paletteMs, reduced);
        // A paused Blob's colour still on its way asks for the next frame, one at a time:
        // a held frame at the time its clock stopped, so the body stays still. While a
        // pause still eases the motion, each of its frames pushes the wake back.
        if (paused && !easesLanded()) scheduleWake(simTimeMs);

        return {
            params: deps.mood.params.value,
            rgb: paint(base!),
            simTimeMs,
            timeSec,
            rim: paint(rim!),
            stops: stops.map(paint),
            satColors: sats.map((s) => (s ? paint(s) : null)),
        };
    };

    const shouldContinue = (): boolean => {
        const quiescent = syncSettled();
        if (paused) return false;
        if (!quiescent) {
            clearWake();
            return true;
        }
        const satelliteHorizon = deps.satellites.nextEventMs(simTimeMs);
        const moodDelay = deps.mood.nextAutoMoodMs();
        const moodHorizon = Number.isFinite(moodDelay)
            ? simTimeMs + moodDelay
            : Infinity;
        scheduleWake(Math.min(satelliteHorizon, moodHorizon));
        return false;
    };

    return {
        resolveFrame,
        shouldContinue,
        /** A config still easing in: the loop draws on under reduced motion until it lands. */
        settling: (): boolean => !configSettled || deps.satellites.fading(),
        recordBackingSize: (size: BackingSize) => {
            backingSize = size;
        },
        recordDraw: (frame: BlobFrameState) => {
            lastDrawnFrame = frame;
            syncSettled();
        },
        pause: () => {
            paused = true;
            // A colour still on its way goes on over held frames. A pause that parks the
            // loop at once (a slow loop, a hidden tab, a field already at rest) draws no
            // frame of its own to ask for the next, so the pause asks for it.
            if (base && !easesLanded()) scheduleWake(simTimeMs);
            else clearWake();
        },
        resume: () => {
            paused = false;
        },
        dispose: clearWake,
        settled: readonly(settled),
        settledFrame: readonly(settledFrame),
    };
}
