/**
 * GROWTH: what a press opens is the glass that was pressed. The plate is drawn first as the
 * box its trigger stands in (the lender: a dock that holds that one seat, else the trigger
 * itself), travels to its own box as one piece, and goes back into it as it closes.
 *
 * Nothing is scaled. The plate is laid out once, where it rests, and only a cut travels over
 * it: one `clip-path` on each part, the same box and the same round corners in fill, blur and
 * edge. It is a style and a clip a frame on the page's thread. (Nested windows that move by
 * `translate` stay off it, but a window's corner cannot change as it travels.)
 *
 * The box keeps the shape of what was pressed: a round seat stays round while it is small,
 * and its corner comes down to the plate's own as the plate opens.
 *
 * This is a plate laid over its trigger. One that rests elsewhere (a Dialog, a Sheet, an
 * enlarged card) is `grow-away.ts`, on the same curves and the same cut.
 *
 * One number drives it all: the px left of the longest leg, on the `dock` spring. Each part
 * writes its cut or its `opacity` from it (`playSpring`), so no script runs in a frame
 * and a turn in flight goes on from what is drawn, at its speed. The inline edges run ahead,
 * so a row has room end to end before the foot reaches it.
 */
import { inject, provide, type InjectionKey } from "vue";
import { playSpring, type SpringPlayback, type SpringPlayProperty } from "../../../composables/motion/spring/playSpring";
import { restingAnchor } from "./anchor";
import { FADE_STEP, paceOf } from "./grow-clock";
import { readOrigin, type OriginBox, type OriginSource } from "./origin";

const GROW_KEY: InjectionKey<() => boolean | undefined> = Symbol("glass-grow");
const ORIGIN_KEY: InjectionKey<() => OriginSource | undefined> = Symbol("glass-grow-origin");
/** Each root says whether its own plate grows, so a menu inside a grown panel keeps its own. */
export function provideGrow(asked: () => boolean | undefined, origin: () => OriginSource | undefined = () => undefined): void {
    provide(GROW_KEY, asked);
    provide(ORIGIN_KEY, origin);
}
/** What its site says it grows from, in place of its trigger. */
export const useGrowOrigin = (): (() => OriginSource | undefined) => inject(ORIGIN_KEY, () => undefined);
/** Whether the plate a trigger opens grows: as its root was told, and where it was told nothing,
 *  if the trigger stands in a dock. */
export const useGrows = (): ((trigger: Element | null | undefined) => boolean) => {
    const asked = inject(GROW_KEY, () => false);
    return (trigger) => !!trigger && (asked() ?? trigger.closest(".glass-dock") !== null);
};

/** What a plate grows from: its trigger; or, where the site places it against a box of its own, that
 *  box while it stands in the trigger's dock. Undefined where it stands elsewhere: nothing grows. */
export function pressedOf(trigger: HTMLElement | null | undefined, reference: unknown): HTMLElement | undefined {
    if (!reference) return trigger ?? undefined;
    const dock = trigger?.closest(".glass-dock");
    return dock && reference instanceof HTMLElement && reference !== dock && dock.contains(reference) ? reference : undefined;
}

/** The glass a plate is drawn as first. */
export interface Lender {
    readonly el: HTMLElement;
    /** The dock's own plate, where a dock lends its glass; null where the trigger is laid over. */
    readonly glass: HTMLElement | null;
    readonly box: DOMRect;
    /** Its own corner, px, and the one the plate rests with. */
    readonly own: number;
    readonly corner: number;
    /** How the trigger looked under the mouse that pressed it, if one rests on it. */
    readonly held?: Look | null;
}

/** A trigger's fills and inks: its own, its `::before`'s, and its marks'. */
type Look = readonly string[];
const MARKS = "svg, img";
function lookOf(trigger: HTMLElement): Look {
    const [own, before] = [getComputedStyle(trigger), getComputedStyle(trigger, "::before")];
    const marks = Array.from(trigger.querySelectorAll(MARKS), (mark) => getComputedStyle(mark).color);
    return [own.backgroundColor, own.color, before.backgroundColor, before.opacity, ...marks];
}
const under = (trigger: HTMLElement) => typeof matchMedia === "function" && matchMedia("(hover: hover)").matches && trigger.matches(":hover");

/** What else a dock may hold: with any of these in it, the trigger grows alone. */
const OTHERS = 'button, a[href], input, select, textarea, [tabindex="0"], img';
const INSET = 16;
/** How much rounder than at rest a plate is while it is small, px. */
const SWELL = 44;

/** A dock whose one control is the trigger lends its glass; any other trigger stands for itself. */
export function lenderOf(trigger: HTMLElement): Lender {
    const dock = trigger.closest<HTMLElement>(".glass-dock");
    const alone =
        !!dock &&
        ![...dock.querySelectorAll(OTHERS)].some(
            (c) => c !== trigger && !trigger.contains(c) && !c.closest("[inert]") && c.getClientRects().length > 0,
        );
    const glass = alone ? ([...dock.children].find((c) => c.matches(".dock-glass")) as HTMLElement | undefined) ?? null : null;
    const el = glass ? dock! : trigger;
    const box = restingAnchor(el)!.getBoundingClientRect();
    const end = Math.min(box.width, box.height) / 2;
    // A dock's glass that is cut to an outline has no `border-radius` to read; a dock's ends are round.
    const own = Math.min(end, Number.parseFloat(getComputedStyle(glass ?? el).borderTopLeftRadius) || (glass ? end : 0));
    // Read before the plate is there to take the mouse.
    return { el, glass, box, own, corner: Math.min(32, Math.max(16, own)), held: under(trigger) ? lookOf(trigger) : null };
}

/** The popper's own terms for a plate laid over its lender, corner on corner. `side` is the way
 *  it grows and `align` the corner it shares. It keeps the lender's own distance from the
 *  window's edge, up to 16 px. */
export function growPlacement(lender: Lender, side: string) {
    const { box } = lender;
    const near = (gap: number) => Math.max(0, Math.min(INSET, gap));
    return {
        sideOffset: -(side === "top" || side === "bottom" ? box.height : box.width),
        alignOffset: 0,
        collisionPadding: {
            top: near(box.top),
            left: near(box.left),
            right: near(document.documentElement.clientWidth - box.right),
            bottom: near(window.innerHeight - box.bottom),
        },
    };
}

/** The parts of a grown plate (`GrowPlate.vue`). */
export interface GrowParts {
    readonly plate: HTMLElement;
    readonly glass: HTMLElement;
    /** Wears the plate's own sheet and nothing else: what that says now, and when it changes. */
    readonly tell: HTMLElement;
    readonly wash: HTMLElement;
    readonly body: HTMLElement;
    readonly edge: HTMLElement;
}

export type Point = readonly [number, number];
export const smooth = (x: number): number => {
    const c = Math.min(1, Math.max(0, x));
    return c * c * (3 - 2 * c);
};
/** Of the way gone: what the plate holds, and the pressed thing's picture. */
const holds = (q: number) => smooth((q - 0.12) / 0.58);
const leaves = (q: number) => 1 - smooth(q / 0.56);
export const FADE = 150;

/** A box's outline, one fixed run of commands, so one can become another. */
function outline(l: number, t: number, r: number, b: number, q: number): string {
    const k = q * 0.4477;
    const n = (...x: number[]) => x.map((v) => v.toFixed(2)).join(" ");
    return `M${n(l + q, t)}L${n(r - q, t)}C${n(r - k, t, r, t + k, r, t + q)}L${n(r, b - q)}C${n(r, b - k, r - k, b, r - q, b)}L${n(l + q, b)}C${n(l + k, b, l, b - k, l, b - q)}L${n(l, t + q)}C${n(l, t + k, l + k, t, l + q, t)}Z`;
}

export const alphaOf = (color: string): number => {
    if (color === "transparent") return 0;
    const m = /\/\s*([\d.e-]+)(%?)\s*\)$/.exec(color) ?? /^rgba\([^,]+,[^,]+,[^,]+,\s*([\d.e-]+)()\)$/.exec(color);
    return m ? Number(m[1]) / (m[2] ? 100 : 1) : 1;
};
export const solid = (color: string): string =>
    color.replace(/\s*\/\s*[\d.e-]+%?\s*\)$/, ")").replace(/^rgba\(([^,]+,[^,]+,[^,]+),[^)]+\)$/, "rgb($1)");

/** The pressed thing's picture, and what gives it another look. */
interface Picture {
    readonly layer: HTMLElement;
    wear(look: Look): void;
}

/** The picture is laid where the thing stands: its words and its glyph, and the ground it is
 *  drawn on under a hand; all of its ground when no dock lends it one. */
function picture(trigger: HTMLElement, rest: OriginBox, ground: boolean): Picture {
    const box = restingAnchor(trigger)!.getBoundingClientRect();
    const from = getComputedStyle(trigger);
    // A layer the plate's size, so the plate's cut takes it too.
    const layer = document.createElement("span");
    layer.className = "grow-ghost";
    layer.setAttribute("aria-hidden", "true");
    const ghost = layer.appendChild(document.createElement("span"));
    const copy = ["display", "flex-direction", "align-items", "justify-content", "gap", "padding", "font", "letter-spacing", "line-height", "white-space", "color", "border-radius", "background-color", "background-clip", "scale"];
    if (ground) copy.push("background-image", "border", "box-shadow");
    for (const name of copy) ghost.style.setProperty(name, from.getPropertyValue(name));
    Object.assign(ghost.style, { left: `${box.x - rest.x}px`, top: `${box.y - rest.y}px`, width: `${box.width}px`, height: `${box.height}px` });
    // A seat may draw its fill on a pseudo-element.
    const fill = getComputedStyle(trigger, "::before");
    const base = fill.content === "none" ? null : document.createElement("span");
    if (base) {
        for (const name of ["position", "top", "left", "width", "height", "border-radius", "background-color", "opacity", "scale"])
            base.style.setProperty(name, fill.getPropertyValue(name));
        base.style.zIndex = "-1";
        ghost.append(base);
    }
    for (const child of trigger.childNodes) ghost.append(child.cloneNode(true));
    const [was, now] = [trigger.querySelectorAll<HTMLElement>(MARKS), ghost.querySelectorAll<HTMLElement>(MARKS)];
    was.forEach((mark, i) => {
        const style = getComputedStyle(mark);
        for (const name of ["width", "height", "color", "stroke-width", "flex-shrink"])
            now[i]!.style.setProperty(name, style.getPropertyValue(name));
    });
    // What the thing's own place keeps hidden, as a dock does a menu's arrow, no rule hides here.
    const [parts, drawn] = [trigger, ghost].map((el) => el.querySelectorAll<HTMLElement>(":not(svg *)"));
    parts!.forEach((part, i) => getComputedStyle(part).display === "none" && (drawn![base ? i + 1 : i]!.style.display = "none"));
    for (const el of ghost.querySelectorAll("[id]")) el.removeAttribute("id");
    const wear = ([ground, ink, deep, depth, ...inks]: Look) => {
        Object.assign(ghost.style, { backgroundColor: ground, color: ink });
        if (base) Object.assign(base.style, { backgroundColor: deep, opacity: depth });
        now.forEach((mark, i) => (mark.style.color = inks[i]!));
    };
    return { layer, wear };
}

/** Take what was pressed away while its plate is out, and put it back. */
export function lendGlass(el: Element | null | undefined, on: boolean): void {
    if (!(el instanceof HTMLElement || el instanceof SVGElement) || el.hasAttribute("data-grow-lent") === on) return;
    el.toggleAttribute("data-grow-lent", on);
    if (on) return;
    // It is there again in one frame: its own fade on `opacity` would leave the page with no glass.
    const own = el.style.transition;
    el.style.transition = "none";
    void getComputedStyle(el).opacity;
    el.style.transition = own;
}

/** When a trip's cuts are where they are going. A clamped spring stands at its rest while the curve
 *  it follows swings past: the trip is over when the box is there, not when that swing has died away. */
export function arrival(plate: HTMLElement, cuts: readonly SpringPlayback[]): Promise<unknown> {
    const there = cuts.map(({ animation }) => {
        const effect = animation.effect as KeyframeEffect;
        const keys = effect.getKeyframes();
        const says = (key: ComputedKeyframe) => `${key.clipPath} ${key.translate}`;
        return keys.find((key) => says(key) === says(keys.at(-1)!))!.computedOffset * Number(effect.getTiming().duration);
    });
    return plate.animate(null, { duration: Math.max(...there) }).finished;
}

/** reka keeps a closing plate while its hold runs (`grow.css`); the trip's end is the hold's. A
 *  document with no Web Animations (a test's) holds nothing. */
export function endHold(plate: Element | null | undefined): void {
    for (const a of plate?.getAnimations?.() ?? [])
        if ((a as CSSAnimation).animationName === "glass-reveal-hold") a.finish();
}

export interface Growth {
    /** Grow, or go on growing from where a close was turned round. */
    open(): void;
    /** Go back into the lender; `done` once it is there. */
    close(done: () => void): void;
    /** Whether the plate is on its way, out or back. */
    moving(): boolean;
    /** The plate leaves the page: the lender is itself again. */
    end(): void;
}

export function useGrowth(o: { parts: () => GrowParts; trigger: () => HTMLElement | null | undefined; lender: () => Lender | null }): Growth {
    let lender: Lender | null = null;
    let ghost: Picture | null = null;
    /** How the button looked under the mouse that pressed it, while that is still its look. */
    let held: Look | null = null;
    /** Whether a mouse rests on the button's place. */
    let hand = false;
    let playing: SpringPlayback[] = [];
    let fades: Animation[] = [];
    /** The legs of this trip: how far each edge of the resting plate stands past the lender; and its clock. */
    let legs: { left: number; right: number; top: number; bottom: number; shift: Point; long: number; pace: number } | null = null;
    let edges: readonly [number, number] = [1, 1];
    let run = 0;
    let back = false;
    /** Play the trip under way again from what is drawn; null at rest. */
    let again: (() => void) | null = null;
    /** The colours the plate is dressed in, as one string. */
    let dressed = "";
    /** The look the picture was last given on its way back. */
    let worn: Look | null = null;

    const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lend = (on: boolean): void => lendGlass(lender?.el, on);

    /** Dress the plate as the lender's glass, with a wash that takes it to the plate's own strength.
     *  Both are read from their own sheets, so it is asked again whenever either says something
     *  new (`turned`) and before the way back. False where nothing has changed. */
    function dress(): boolean {
        const { glass, tell, wash, edge, plate } = o.parts();
        const own = getComputedStyle(tell);
        const lent = lender?.glass ? getComputedStyle(lender.glass) : null;
        const [ground, line] = [own.backgroundColor, own.borderTopColor];
        const key = [ground, line, lent?.backgroundColor, lent?.backgroundImage, lent?.backdropFilter, lent?.borderTopColor].join();
        if (key === dressed) return false;
        if (dressed) {
            // The look the button had under the mouse was the old theme's.
            held = null;
            // The glass turns with the words, in one frame: were either eased, they would pass
            // through one grey. So do the fills and inks in the plate that ease by themselves.
            for (const a of plate.getAnimations?.({ subtree: true }) ?? []) if (/color$|^fill$|^stroke$/.test((a as CSSTransition).transitionProperty ?? "")) a.finish();
        }
        dressed = key;
        let first = 0;
        let up = 0;
        if (lender?.glass && lent) {
            const [low, high] = [alphaOf(lent.backgroundColor), alphaOf(ground)];
            up = low < 1 ? Math.max(0, 1 - (1 - high) / (1 - low)) : 0;
            const drawn = Number.parseFloat(lent.borderTopWidth) > 0;
            first = alphaOf(drawn ? lent.borderTopColor : getComputedStyle(lender.glass, "::before").backgroundColor);
            wash.style.backgroundColor = solid(ground);
            Object.assign(glass.style, { backgroundColor: lent.backgroundColor, backgroundImage: lent.backgroundImage, backdropFilter: lent.backdropFilter });
        }
        wash.style.setProperty("--grow-wash", String(up));
        edges = [first, alphaOf(line)];
        edge.style.setProperty("--grow-edge", String(edges[1]));
        edge.style.color = solid(line);
        plate.style.setProperty("--grow-corner", `${lender!.corner}px`);
        return true;
    }
    /** The theme turned while the plate was up: its glass is the new one's, and a trip in flight
     *  goes on from what is drawn, in the new colours. */
    function turned(): void {
        if (!dress()) return;
        const trigger = o.trigger();
        if (back) follow();
        else if (ghost && trigger) ghost.wear(lookOf(trigger));
        again?.();
    }
    const told = ({ target }: Event): void => void ((target === o.parts().tell || target === lender?.glass) && turned());
    /** A theme is written on the root or on `body`: read there, the glass turns in the words' own
     *  frame. Any other turn (the system's, a box's own) is told by the sheets, a frame later. */
    const roots = typeof MutationObserver === "undefined" ? null : new MutationObserver(turned);
    const heed = (on: boolean): void => {
        for (const el of [o.parts()?.plate, lender?.el])
            el?.[on ? "addEventListener" : "removeEventListener"]("transitionrun", told);
        if (on) for (const el of [document.documentElement, document.body]) roots?.observe(el, { attributes: true });
        else roots?.disconnect();
    };

    function measure(): boolean {
        const { plate } = o.parts();
        const from = lender && readOrigin(restingAnchor(lender.el)!.getBoundingClientRect());
        if (!from || !lender!.el.isConnected) return false;
        const rest = plate.getBoundingClientRect();
        const [w, h] = [document.documentElement.clientWidth, window.innerHeight];
        if (from.x + from.width <= 0 || from.y + from.height <= 0 || from.x >= w || from.y >= h) return false;
        // A lender that stands past the plate's box (the page moved) carries the whole plate.
        const slide = (a: number, b: number) => (a < 0 ? a : b < 0 ? -b : 0);
        const [l, r] = [from.x - rest.x, rest.right - from.x - from.width];
        const [t, b] = [from.y - rest.y, rest.bottom - from.y - from.height];
        const shift: Point = [slide(l, r), slide(t, b)];
        const trim = (n: number) => (n < 0.5 ? 0 : n);
        const own = { left: trim(l - shift[0]), right: trim(r + shift[0]), top: trim(t - shift[1]), bottom: trim(b + shift[1]) };
        legs = { ...own, shift, long: Math.max(...Object.values(own), ...shift.map(Math.abs), 1), pace: paceOf(l, r, t, b) };
        unpicture();
        const trigger = o.trigger();
        if (!trigger?.isConnected) return true;
        ghost = picture(trigger, rest, !lender!.glass);
        plate.append(ghost.layer);
        return true;
    }
    /** The picture on its way back wears what the button will: the look it had under a hand, if one
     *  still rests there. The button itself says so too late, or only once the plate has gone. */
    function follow(): void {
        const trigger = o.trigger();
        if (!ghost || !trigger) return;
        worn = hand && held && !under(trigger) ? held : lookOf(trigger);
        ghost.wear(worn);
    }
    /** The button is back as its picture was drawn, and goes on from there to how it is now: a
     *  mouse that came or went on the way, or a press that was still fading, is no step. */
    function greet(): void {
        const trigger = o.trigger();
        if (!worn || !trigger?.isConnected) return;
        const [ground, ink, deep, depth] = worn;
        worn = null;
        const time = { duration: 120, easing: "linear" };
        trigger.animate([{ backgroundColor: ground, color: ink }, {}], time);
        if (getComputedStyle(trigger, "::before").content !== "none")
            trigger.animate([{ backgroundColor: deep, opacity: depth }, {}], { ...time, pseudoElement: "::before" });
    }
    function track({ clientX: x, clientY: y, pointerType }: PointerEvent): void {
        const box = o.trigger()?.getBoundingClientRect();
        const on = !!box && pointerType === "mouse" && x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
        if (on === hand) return;
        hand = on;
        if (back) follow();
    }
    function unpicture(): void {
        ghost?.layer.remove();
        ghost = null;
    }

    /** Take every style of a trip off: the plate as it is laid. */
    function strip(): void {
        for (const p of playing) p.animation.cancel();
        for (const f of fades) f.cancel();
        playing = [];
        fades = [];
        const { plate, glass, wash, body, edge } = o.parts();
        for (const el of [plate, glass, wash, body, edge])
            for (const name of ["translate", "opacity", "clip-path"]) el.style.removeProperty(name);
        edge.removeAttribute("data-cut");
        unpicture();
    }

    function travel(from: number, to: number, velocity: number, done: () => void): void {
        const { plate, glass, wash, body, edge } = o.parts();
        const { left, right, top, bottom, shift, long, pace } = legs!;
        const mine = ++run;
        const was = playing;
        again = () => {
            const { value, velocity } = playing[0]!.state();
            travel(value, to, velocity, done);
        };
        playing = [];
        const play = (el: HTMLElement, property: SpringPlayProperty, format: (n: number) => string) =>
            playing.push(playSpring(el, { property, format, row: "dock", pace, from, to, velocity, clamp: true, tolerance: property === "opacity" ? FADE_STEP : 0.05 }));
        const share = (n: number) => Math.min(1, Math.max(0, n / long));
        if (shift.some((x) => Math.abs(x) > 0.01))
            play(plate, "translate", (n) => shift.map((x) => `${(x * share(n)).toFixed(3)}px`).join(" "));
        const [w, h] = [plate.offsetWidth, plate.offsetHeight];
        const { own, corner } = lender!;
        const capsule = own > Math.min(w - left - right, h - top - bottom) / 2 - 1;
        /** The box that is seen, as insets of the plate, and its corner. The inline edges run ahead. */
        const cut = (n: number) => {
            const u = share(n);
            const at = [top * u, right * u ** 3, bottom * u, left * u ** 3] as const;
            const round = Math.min((w - at[1] - at[3]) / 2, (h - at[0] - at[2]) / 2, corner + SWELL * u ** 1.5);
            return { at, r: capsule ? round : own + (round - own) * smooth((1 - u) / 0.2) };
        };
        const cutting = playing.length;
        for (const el of ghost ? [glass, wash, body, ghost.layer] : [glass, wash, body])
            play(el, "clip-path", (n) => {
                const { at, r } = cut(n);
                return `inset(${at.map((x) => `${x.toFixed(2)}px`).join(" ")} round ${r.toFixed(2)}px)`;
            });
        edge.setAttribute("data-cut", "");
        play(edge, "clip-path", (n) => {
            const { at: [t, e, b, l], r } = cut(n);
            return `path(evenodd, "${outline(l, t, w - e, h - b, r)}${outline(l + 1, t + 1, w - e - 1, h - b - 1, r - 1)}")`;
        });
        const q = (n: number) => 1 - n / long;
        // The glass is the plate's own from the first px of the way to the last: whole once the cut
        // stands one lender past the lender, and most of it sooner. Glass at the lender's strength
        // over a longer stretch lights up whatever strong colour lies beside it.
        const reach = Math.min(lender!.box.width, lender!.box.height, long * 0.4);
        const whole = (n: number) => 1 - (1 - Math.min(1, Math.max(0, (long - n) / reach))) ** 3;
        const come = (n: number) => (lender!.glass ? 1 : whole(n));
        play(body, "opacity", (n) => holds(q(n)).toFixed(4));
        play(wash, "opacity", (n) => (whole(n) * Number(wash.style.getPropertyValue("--grow-wash"))).toFixed(4));
        play(edge, "opacity", (n) => (come(n) * (edges[0] + (edges[1] - edges[0]) * (lender!.glass ? holds(q(n)) : 1))).toFixed(4));
        if (!lender!.glass) play(glass, "opacity", (n) => come(n).toFixed(4));
        if (ghost) play(ghost.layer, "opacity", (n) => leaves(q(n)).toFixed(4));
        for (const p of was) p.animation.cancel();
        void arrival(plate, [playing[cutting]!]).then(
            () => mine === run && done(),
            () => {},
        );
    }

    /** In place, for Reduce Motion and for a lender that has gone: 150 ms, from what is drawn. */
    function fade(on: boolean, done: () => void): void {
        const { glass, wash, body, edge } = o.parts();
        const full = new Map<HTMLElement, number>([[glass, 1], [body, 1], [wash, Number(wash.style.getPropertyValue("--grow-wash"))], [edge, edges[1]]]);
        const mine = ++run;
        again = () => fade(on, done);
        const from = new Map([...full.keys()].map((el) => [el, fades.length || !on ? getComputedStyle(el).opacity : "0"]));
        const back = lender?.el.isConnected ? lender.el : null;
        const shown = back && (fades.length ? getComputedStyle(back).opacity : on ? "1" : "0");
        for (const f of fades) f.cancel();
        const time = { duration: FADE, easing: "ease-in-out", fill: "forwards" } as const;
        fades = [...full].map(([el, to]) => el.animate([{ opacity: from.get(el) }, { opacity: on ? to : 0 }], time));
        if (back) {
            lend(false);
            fades.push(back.animate([{ opacity: shown! }, { opacity: on ? 0 : 1 }], time));
        }
        void Promise.all(fades.map((f) => f.finished)).then(
            () => mine === run && done(),
            () => {},
        );
    }

    function open(): void {
        o.parts().plate.style.removeProperty("visibility");
        back = false;
        worn = null;
        if (playing.length > 0 && legs) {
            // Turned round in flight, or caught where it landed.
            const { value, velocity } = playing[0]!.state();
            lend(true);
            travel(value, 0, velocity, land);
            return;
        }
        if (!lender) {
            lender = o.lender();
            if (!lender) return;
            held = lender.held ?? null;
            dress();
            heed(true);
        }
        // A document that plays no animation (a test's) has the plate where it lands.
        if (!document.timeline) lend(true);
        else if (reduced()) fade(true, land);
        else if (measure()) {
            hand = !!held;
            document.addEventListener("pointermove", track, { passive: true });
            lend(true);
            travel(legs!.long, 0, 0, land);
        } else fade(true, land);
    }
    function land(): void {
        lend(true);
        strip();
        again = null;
    }
    function close(done: () => void): void {
        if (!lender) return done();
        if (!document.timeline) {
            lend(false);
            return done();
        }
        back = true;
        const gone = () => {
            o.parts().plate.style.visibility = "hidden";
            lend(false);
            greet();
            for (const f of fades) f.cancel();
            again = null;
            done();
        };
        // What was pressed in the plate may have turned the theme in this same task.
        dress();
        if (playing.length > 0 && legs) {
            const { value, velocity } = playing[0]!.state();
            follow();
            travel(value, legs.long, velocity, gone);
        } else if (!reduced() && fades.length === 0 && measure()) {
            follow();
            travel(0, legs!.long, 0, gone);
        }
        else fade(false, gone);
    }
    function end(): void {
        run++;
        document.removeEventListener("pointermove", track);
        for (const p of playing) p.animation.cancel();
        for (const f of fades) f.cancel();
        again = null;
        heed(false);
        lend(false);
        // A plate taken away on its way back leaves the button as its picture was drawn.
        greet();
        lender = null;
    }
    return { open, close, moving: () => playing.length > 0 || fades.some((f) => f.playState === "running"), end };
}
