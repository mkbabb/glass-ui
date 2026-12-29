// v-latch: the two-way scroll reveal on an element.
//
//   v-latch            rise: 6 px of travel (`--scroll-reveal-rise`) from the edge it
//                      comes in by, with a fade, over 120 ms; siblings that come in
//                      together follow in reading order 40 ms apart, the sixth and
//                      later together
//   v-latch="'fade'"   opacity alone over 200 ms, for a large frame or a block
//   v-latch="{ kind: 'fade', held: pinned }"
//                      either, held in while `held` is true (a boolean, a ref or a
//                      getter), as a unit that holds the focus is
//
// The element is a unit of `useScrollLatch` (the nearest root a site set up, else the
// viewport). The directive writes its state as `data-latch="in" | "out"`, and
// `data-latch-from` names the edge it came in by or left by, each once a flip.
// `scroll-choreography.css` hides a unit that is out.
//
// The way in runs on the present spring's curve (`--spring-present`). The way out fades
// where the unit is, on the exit curve (`--exit-curve`) over the present row's exit
// clock, and moves nothing. Each starts from the opacity and translate on screen and
// ends on the state's own, so a unit turned mid-way goes back from where it is. A unit
// the hidden state does not reach (an opacity of the site's own, an entrance that holds
// its opacity) is on screen while it is out, so it is never blanked and never moved. The
// clocks follow `--motion-tempo`. They are Web Animations of `opacity` and `translate` on
// the element, not a transition: a `transition` list is one per element, and the unit's
// own (a Card's hover, a surface's theme change) stays whole. They leave no style behind.
//
// Nothing moves at the first reading: a unit in view stays as it is painted, and one out
// of view is hidden. Under Reduce Motion, in print and in forced colours no unit is
// hidden and nothing moves; the state is still written.
import { shallowRef, toValue, type DirectiveBinding, type MaybeRefOrGetter, type ObjectDirective, type ShallowRef } from "vue";
import { motionStagger } from "../../../styles/tokens";
import { latchFor, reportLatchError, type ScrollLatchFlip } from "./useScrollLatch";

/** A unit's motion. */
export type ScrollLatchKind = "rise" | "fade";

/** `--duration-control` and `--duration-fast`, at the default tempo. */
const RISE_MS = 120;
const FADE_MS = 200;
/** The present row's exit clock (`--spring-present-exit-duration`), at the default tempo. */
const OUT_MS = 120;
/** The sixth sibling and those after it come in together. */
const STEP_CAP = 5;
/** Where a unit is hidden and moved: the media `scroll-choreography.css` hides it under. */
const MOVING = "screen and (prefers-reduced-motion: no-preference) and (forced-colors: none)";

type Binding = ScrollLatchKind | { kind?: ScrollLatchKind; held?: MaybeRefOrGetter<boolean> } | undefined;

interface Unit {
    kind: ScrollLatchKind;
    /** The binding's hold, set again at each update. */
    held: ShallowRef<MaybeRefOrGetter<boolean> | undefined>;
    stop: (() => void) | null;
    motion: Animation | null;
    attached: boolean;
}

const units = new WeakMap<HTMLElement, Unit>();
let pending: Array<[HTMLElement, ScrollLatchFlip]> = [];
let moving: MediaQueryList | null = null;

function kindOf(binding: DirectiveBinding<Binding>): ScrollLatchKind {
    const value = binding.value;
    return (value && typeof value === "object" ? value.kind : value) === "fade" ? "fade" : "rise";
}

function heldOf(binding: DirectiveBinding<Binding>): MaybeRefOrGetter<boolean> | undefined {
    const value = binding.value;
    return value && typeof value === "object" ? value.held : undefined;
}

function write(el: HTMLElement, name: string, value: string): void {
    if (el.getAttribute(name) !== value) el.setAttribute(name, value);
}

/** One observer callback's flips, played together: every read first, then every write. */
function play(): void {
    const batch = pending;
    pending = [];
    moving ??= typeof matchMedia === "function" ? matchMedia(MOVING) : null;
    const move = moving?.matches ?? false;
    const reads = batch.map(([el, flip]) => {
        const unit = units.get(el);
        if (!unit || flip.first || !move) return null;
        const cs = getComputedStyle(el);
        const curve = cs.getPropertyValue(flip.state === "in" ? "--spring-present" : "--exit-curve").trim();
        // Without glass's tokens nothing hides a unit, so nothing moves.
        if (!curve) return null;
        const tempo = Number.parseFloat(cs.getPropertyValue("--motion-tempo"));
        return {
            curve,
            tempo: tempo > 0 ? tempo : 1,
            turning: unit.motion?.playState === "running",
            drawn: { opacity: cs.opacity, translate: cs.translate },
            rise: cs.getPropertyValue("--scroll-reveal-rise").trim(),
        };
    });
    batch.forEach(([el, flip], i) => {
        const unit = units.get(el);
        if (!unit) return;
        unit.motion?.cancel();
        unit.motion = null;
        write(el, "data-latch-from", flip.from);
        write(el, "data-latch", flip.state);
        const read = reads[i];
        if (!read) return;
        // A curve the page set wrong throws here; it is reported, and the units after this
        // one still move.
        try {
            // The last keyframe leaves opacity out, so it ends on the state's own: hidden, or
            // what the site keeps.
            const motion =
                flip.state === "out"
                    ? el.animate([read.drawn, { translate: read.drawn.translate }], { duration: OUT_MS * read.tempo, easing: read.curve })
                    : el.animate([{ offset: 0, ...(read.turning ? read.drawn : arrival(unit.kind, flip, read.rise, read.drawn)) }], {
                          duration: (unit.kind === "fade" ? FADE_MS : RISE_MS) * read.tempo,
                          // A unit turned mid-way goes back at once; one at rest takes its place.
                          delay: read.turning || unit.kind === "fade" ? 0 : Math.min(flip.step, STEP_CAP) * motionStagger.tight * read.tempo,
                          easing: read.curve,
                          fill: "backwards",
                      });
            unit.motion = motion;
            void motion.finished.then(
                () => {
                    if (unit.motion === motion) unit.motion = null;
                },
                () => {},
            );
        } catch (error) {
            reportLatchError(error);
        }
    });
}

/** The words of a computed value, split at its top-level spaces. */
function words(value: string): string[] {
    const out: string[] = [];
    let depth = 0;
    let at = 0;
    for (let i = 0; i <= value.length; i++) {
        const c = value[i];
        if (c === "(") depth++;
        else if (c === ")") depth--;
        else if (depth === 0 && (c === " " || c === undefined)) {
            if (i > at) out.push(value.slice(at, i));
            at = i + 1;
        }
    }
    return out;
}

/** Where a unit at rest comes in from: the opacity it is drawn at, and for a rise of a
 *  hidden unit, its own translate moved toward the edge it comes in by. A unit drawn at
 *  rest (an opacity of the site's own, an entrance that holds it) is on screen already,
 *  so it moves nowhere. The rise is held a pixel inside the room the unit has, so a small
 *  unit that has just come in is never moved back out of view by its own motion. */
function arrival(kind: ScrollLatchKind, flip: ScrollLatchFlip, rise: string, drawn: { opacity: string; translate: string }): Keyframe {
    if (kind === "fade" || Number(drawn.opacity) > 0) return { opacity: drawn.opacity };
    const travel = `min(${rise || "0px"}, ${Math.max(0, flip.room - 1)}px)`;
    const [x = "0px", y = "0px", z] = drawn.translate === "none" ? [] : words(drawn.translate);
    const to = `calc(${y} ${flip.from === "start" ? "-" : "+"} ${travel})`;
    return { opacity: drawn.opacity, translate: z ? `${x} ${to} ${z}` : `${x} ${to}` };
}

function flip(el: HTMLElement, f: ScrollLatchFlip): void {
    if (pending.length === 0) queueMicrotask(play);
    pending.push([el, f]);
}

export const vLatch: ObjectDirective<HTMLElement, Binding> = {
    mounted(el, binding) {
        // The hold goes into an empty shallow ref: given a ref, `shallowRef` hands that ref
        // back, and each update would then write the site's own ref.
        const unit: Unit = { kind: kindOf(binding), held: shallowRef(), stop: null, motion: null, attached: true };
        unit.held.value = heldOf(binding);
        units.set(el, unit);
        // A root the page sets up in this same render is registered by the time the
        // render's work is done.
        queueMicrotask(() => {
            if (units.get(el) !== unit || !unit.attached) return;
            unit.stop = latchFor(el).observe(el, (f) => flip(el, f), { held: () => toValue(unit.held.value) === true });
        });
    },
    updated(el, binding) {
        const unit = units.get(el);
        if (!unit) return;
        unit.kind = kindOf(binding);
        unit.held.value = heldOf(binding);
    },
    beforeUnmount(el) {
        const unit = units.get(el);
        if (!unit) return;
        unit.attached = false;
        unit.stop?.();
        unit.motion?.cancel();
        units.delete(el);
    },
};
