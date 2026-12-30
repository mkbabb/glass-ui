/**
 * The dock's one carrier, and its content window. One requestAnimationFrame loop per dock steps every
 * moving quantity on `springPreset("dock")` and writes; it parks on the frame its last
 * quantity lands and leaves nothing scheduled or written at rest.
 *
 * The model, in document px:
 *   - the row's painted box (the plate, or the plate plus the fission seat): four edges,
 *     each a delta from its layout edge, carried to 0 with its velocity;
 *   - each region (persistent, layers, persistent-end): the delta of the edge it is
 *     carried by;
 *   - the posture coordinate `e` and the exchange coordinate `f` (R-1, R-3).
 *
 * The spec splits this into useDockBody / useDockScene / useDockContent; the prototype
 * keeps it in one file.
 */
import { inject, onBeforeUnmount, onMounted, provide, type InjectionKey, type Ref } from "vue";
import { DOCK_SPRING } from "../constants";
import { frameStep, readExitClock, type ExitClock } from "../../../composables/motion/spring/exitClock";
import { isMarkRecord, isRunSeat } from "./useDockRunMark";

const OMEGA = (2 * Math.PI) / DOCK_SPRING.response;
const ZETA = DOCK_SPRING.dampingFraction;
const WD = OMEGA * Math.sqrt(Math.max(1e-6, 1 - ZETA * ZETA));
const MAX_DT = 0.033;
/** The hold build's trace marks (`dock:read`, `dock:reread`, `dock:write`), the frames G-11's trace
 *  reads: a build constant, so every mark is dropped from the published bundle, and
 *  G-12 scans the built script for them. */
const MARKS = import.meta.env.VITE_DOCK_HOLD === "1";
/** A reach asked mid-glide runs one leg of at least law 7's page-thread floor (10
 *  frames at 60 Hz), from the current place and velocity. */
const LEG_FLOOR_S = 0.167;
/** The velocity a leg from displacement `d` may carry toward its rest and still land, within
 *  half a pixel of it, no sooner than `LEG_FLOOR_S`: x(T) = ±0.5 on the underdamped step
 *  solved for v at T. */
function legFloor(d: number, v: number): number {
    if (Math.abs(d) <= 0.5) return v;
    const c = Math.cos(WD * LEG_FLOOR_S);
    const sn = Math.sin(WD * LEG_FLOOR_S);
    if (sn <= 0) return v;
    const band = Math.sign(d) * 0.5 * Math.exp(ZETA * OMEGA * LEG_FLOOR_S);
    const vMax = WD * ((band - d * c) / sn) - ZETA * OMEGA * d;
    // Toward the rest is against the sign of d: a velocity past vMax that way lands sooner.
    return d > 0 ? Math.max(v, vMax) : Math.min(v, vMax);
}

/** R-3's one window: 1 at 0, 0 from 0.55 on. Content of two sizes goes out, then
 *  in (P0a rule 4): at the middle each face reads 0.09. 0.7 was built and read (C2-5): it
 *  closes the dip (each face 0.29 at the middle) and prints the two faces over each
 *  other for about three 60 Hz frames, which is v11.0.1's look and the fault the owner
 *  named (`fold-2.md`, the crop). 0.55 stands. */
const W_END = 0.55;
const w = (x: number) => (x <= 0 ? 1 : x >= W_END ? 0 : 1 - x / W_END);
/** The entering face's travel along the dock's axis. */
const ENTER_PX = 8;

/** Closed-form step of the dock spring toward 0 (mass 1). */
function step(x: number, v: number, dt: number): [number, number] {
    if (dt <= 0) return [x, v];
    const e = Math.exp(-ZETA * OMEGA * dt);
    const c = Math.cos(WD * dt);
    const s = Math.sin(WD * dt);
    const B = (v + ZETA * OMEGA * x) / WD;
    const nx = e * (x * c + B * s);
    const nv = e * (-ZETA * OMEGA * (x * c + B * s) + (-x * WD * s + B * WD * c));
    return [nx, nv];
}

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

interface Box {
    l: number;
    t: number;
    r: number;
    b: number;
}
interface Q {
    d: number;
    v: number;
}
interface FitPlan {
    run: HTMLElement;
    fits: boolean;
    whole: boolean;
    room: string;
    /** The seats' span and count, so a change of room can be told from a change of seats. */
    span: number;
    n: number;
    /** The whole-seat window's content length, written on the run, so the run (and the
     *  plate with it) is as long as what it shows. */
    window: string;
    /** The leftover at each outer end, which the glass sheds, and the seats the window leaves out. */
    shed: number;
    hidden: number;
}
interface RegionTrack {
    el: HTMLElement;
    key: string;
    cx: number;
    cy: number;
    w: number;
    h: number;
    x: Q;
    y: Q;
    tx: number;
    ty: number;
    clipped: boolean;
    fresh: boolean;
}
interface FaceTrack {
    el: HTMLElement;
    from: number;
    role: "enter" | "leave";
    placed: boolean;
    /** The side an entering face arrives from on the dock's axis (+1 trailing, −1 leading). */
    dir?: number;
    /** A placed leaving face: its region and that region's carried delta at placement, so
     *  it is held where it painted while the region rides its edge (R-4, C-1). One inside a
     *  seat is carried by the seat too, and the delta counts both. */
    region?: string;
    seat?: { x: Q; y: Q };
    d0x?: number;
    d0y?: number;
    /** A face returned to (R-3): where it painted before the return, its region, and the
     *  carry that takes it from there to its place in the new layout with no step. */
    ret?: Box;
    home?: string;
    q?: { x: Q; y: Q };
    /** An entering face that starts its rise at once: no other face of its group was
     *  above half strength when it entered (a third change on weak faces). */
    early?: boolean;
    /** A control the host removed from the open run: glass holds it where it painted,
     *  inert, and it fades on the leaving window; it leaves the DOM at the landing (R-3). */
    ghost?: boolean;
}
interface PendingLeave {
    el: HTMLElement;
    region: string;
    rect: Box;
    regionCx: number;
    regionCy: number;
}

export interface DockBody {
    /** Names the open face, the collapsed face and the fission seat for a posture travel:
     * their opacities are functions of the posture coordinate, never of a second clock. */
    postureFaces(open: HTMLElement | null | undefined, closed: HTMLElement | null | undefined): void;
    /** Called pre-flush, before the DOM changes which faces show. */
    exchange(leave: HTMLElement | null | undefined, enter: HTMLElement | null | undefined, region?: string, place?: boolean): void;
    /** Reads layout and retargets every quantity. */
    sync(reason: string): void;
    /** Subscribes to the end of the current travel (or now, at rest). */
    onSettle(cb: () => void): void;
    readonly moving: Ref<boolean>;
    /** The run's offset has one writer, the carrier. `aimScroll` carries it
     *  from where it paints to `to` (a retarget keeps its velocity; under reduced
     *  motion at rest it eases on the dock's reduced clock), then calls `land`;
     *  `haltScroll` stops it where it paints; `seatScroll` puts it at `to` now, with no travel. */
    aimScroll(to: number, land?: () => void): void;
    haltScroll(): void;
    seatScroll(to: number): void;
    /** The loop carries the offset now. */
    scrollTravels(): boolean;
}

const DOCK_BODY_KEY: InjectionKey<DockBody> = Symbol("glass-dock-body");
export function useOptionalDockBody(): DockBody | undefined {
    return inject(DOCK_BODY_KEY, undefined);
}

export interface UseDockBodyOptions {
    root: Ref<HTMLElement | null>;
    plate: Ref<HTMLElement | null>;
    regions: () => Array<{ key: string; el: HTMLElement | null }>;
    /** The run: the box whose children are the seats (R-5, the open seat). */
    run?: Ref<HTMLElement | null>;
    expanded: () => boolean;
    vertical: () => boolean;
    reducedMotion: () => boolean;
    /** `shape="pill"`: the corner is half the painted cross extent. */
    pill: () => boolean;
    moving: Ref<boolean>;
    /** R-5: the run's scroll offset as one more quantity (the run composable's reads). */
    runScroll?: { resting: (from: number) => number | null; halt: () => number };
}

/** The dock's effective CSS zoom (an ancestor's `zoom`): boxes are read in the viewport's
 *  px and written in the dock's own, so every read is divided by it (10.1.3 critique-7). */
let Z = 1;
/** The page's scroll, which a dock in a fixed layer does not move with: its boxes are read in the
 *  viewport's coordinates, so a page scrolling under it is no change of its place. Set with Z at each sync. */
let FIXED = false;
const pageX = () => (FIXED ? 0 : scrollX / Z);
const pageY = () => (FIXED ? 0 : scrollY / Z);
function bcr(el: Element): { left: number; top: number; right: number; bottom: number; width: number; height: number } {
    const r = el.getBoundingClientRect();
    if (Z === 1) return r;
    return { left: r.left / Z, top: r.top / Z, right: r.right / Z, bottom: r.bottom / Z, width: r.width / Z, height: r.height / Z };
}
function rectOf(el: Element): Box {
    const r = bcr(el);
    const sx = pageX();
    const sy = pageY();
    return { l: r.left + sx, t: r.top + sy, r: r.right + sx, b: r.bottom + sy };
}
function pxOf(v: string, basis: number): number {
    if (v.endsWith("%")) return (Number.parseFloat(v) / 100) * basis;
    return Number.parseFloat(v) || 0;
}

export function useDockBody(o: UseDockBodyOptions): DockBody {
    // Layout of the row (the root's border box less the shed at each end) and its painted deltas.
    let layout: Box | null = null;
    let layoutShed = 0;
    const edge: Record<"l" | "t" | "r" | "b", Q> = {
        l: { d: 0, v: 0 },
        t: { d: 0, v: 0 },
        r: { d: 0, v: 0 },
        b: { d: 0, v: 0 },
    };
    let rFrom = 0;
    let rTo = 0;
    // The rest corner of each posture, each capped at half its cross extent.
    const restR: [number, number] = [0, 0];
    const regions = new Map<string, RegionTrack>();
    // Each seat of the run, by its layout offset in the run; a seat whose place
    // changes carries a translate from where it painted to 0.
    // Each seat's layout box relative to the run's border box at scroll (sx, sy), so a
    // seat the host removes can be held where it painted (R-3, a control that leaves).
    // `lw` is the seat's layout extent on the dock's axis and `cw` its painted minus layout extent, held
    // under 0 while a seat that grew is cut to the extent it painted.
    const seats = new Map<HTMLElement, { lx: number; ly: number; x: Q; y: Q; rx: number; ry: number; sx: number; sy: number; w: number; h: number; ox: number; oy: number; lw: number; cw: Q }>();
    // What a seat holds beside two faces that change places in it (a Back button, a toggle): its
    // place in the seat, and its way there from where it painted.
    const kept = new Map<HTMLElement, { seat: HTMLElement; lx: number; ly: number; x: Q; y: Q }>();
    // Controls the host removed from the open run, held by glass until the landing.
    const ghosts = new Set<HTMLElement>();
    let faces: FaceTrack[] = [];
    const pendingLeaves: PendingLeave[] = [];
    // Content windows and the posture coordinate.
    let u = 0; // 1 - f
    let uv = 0;
    let travelling = false;
    let postureTravel = false;
    /** A removed seat paints where the kept seats come to rest: they wait until it fades. */
    let crossing = false;
    let lastPosture = o.expanded();
    // The posture coordinate (R-1, C-3): a quantity of its own on the same spring, 0
    // collapsed and 1 open, moved by a posture change and by nothing else.
    let e = lastPosture ? 1 : 0;
    const eq: Q = { d: 0, v: 0 };
    let openFace: HTMLElement | null = null;
    // R-5: the run's scroll offset, a quantity of the loop: it rests at `scrollRest` and
    // paints at `scrollRest + scrollQ.d`. `savedScroll` is the offset the open face had
    // when it folded, restored when it opens (a face with no box loses its offset).
    const scrollQ: Q = { d: 0, v: 0 };
    let scrollRest: number | null = null;
    /* Under reduced motion the run's offset at rest and the plate's edges in
       every change ease on the dock's reduced clock, stepped by the loop in place of the
       spring: per quantity its displacement at the start, its clock and the time run. */
    const eases = new Map<Q, { d0: number; clock: ExitClock; ms: number; last: number | null }>();
    let scrollLand: (() => void) | null = null;
    let clockMissing = false;
    function reducedClock(at: HTMLElement): ExitClock | null {
        const clock = readExitClock("dock", true, 1, at);
        if (!clock && !clockMissing) {
            clockMissing = true;
            console.warn(
                "[GlassDock] Reduce Motion: `--spring-dock-exit-duration` and `--exit-curve` " +
                    "do not resolve where the dock is mounted, so its glass and its run move in one frame. " +
                    "Load glass-ui's stylesheet in the dock's document or shadow root.",
            );
        }
        return clock;
    }
    /* THE DIP. Under reduced motion every seat a seat-set change moves fades out
       where it painted, lands while hidden and fades in, 100 ms each way (choice 8 A), so no
       two inks cross in one frame. The seats, their held displacements and the time run. */
    let dip: { seats: Map<HTMLElement, { x: Q; y: Q }>; ms: number } | null = null;
    /* The capsule's plate, its length K and the gap G (read at a sync). */
    let capPlate: HTMLElement | null = null;
    let capK = 0;
    let capG = 8;
    // The capsule's painted length less K: a seat that joins or leaves it moves the seam on the spring.
    const capQ: Q = { d: 0, v: 0 };
    let savedScroll: number | null = null;
    let closedFace: HTMLElement | null = null;
    // O-268: whether the root or an ancestor is `position: fixed`, read once and again on a resize.
    let fixedLayer: boolean | null = null;
    function readLayer(el: HTMLElement, again: boolean): void {
        Z = (el as HTMLElement & { currentCSSZoom?: number }).currentCSSZoom ?? 1;
        if (fixedLayer === null || again) {
            fixedLayer = false;
            for (let a: Element | null = el; a && !fixedLayer; a = a.parentElement) fixedLayer = getComputedStyle(a).position === "fixed";
        }
        FIXED = fixedLayer;
    }
    // Loop state.
    let raf: number | null = null;
    let last: number | null = null;
    let inFlow = false;
    let wroteMargin = false;
    const settleCbs: Array<() => void> = [];
    let ro: ResizeObserver | null = null;
    let mo: MutationObserver | null = null;

    const root = () => o.root.value;
    // A horizontal dock in a right-to-left page: the regions' physical order is reversed,
    // so the edge each is carried by and its lane are read from where it paints, not from
    // its name (C2-8). Read once per sync.
    let flip = false;
    // The root edge a change of layout keeps in place (an edge-anchored dock), per axis:
    // -1 the start, +1 the end, 0 neither or both. Read once per sync.
    let anchorX = 0;
    let anchorY = 0;

    function runEl(): HTMLElement | null {
        const r = o.run?.value;
        return r && r.isConnected ? r : null;
    }
    function readScroll(r: HTMLElement): number {
        return o.vertical() ? r.scrollTop : r.scrollLeft;
    }
    function writeScroll(r: HTMLElement, v: number): void {
        if (o.vertical()) r.scrollTop = v;
        else r.scrollLeft = v;
    }

    function painted(): Box | null {
        if (!layout) return null;
        return {
            l: layout.l + edge.l.d,
            t: layout.t + edge.t.d,
            r: layout.r + edge.r.d,
            b: layout.b + edge.b.d,
        };
    }

    // The root's own corner (a pill's is `--dock-cap-rest`, half one row's cross extent, run.css).
    // A dock with a capsule rests its plates on the shape's corner (capsule.css), which a host's
    // `border-radius` on the root never reaches: read from its own plate where no write of the
    // carrier's stands, and kept through the travel.
    let cap = Infinity;
    let capsuleR = "";
    function restRadius(el: HTMLElement, w: number, h: number): number {
        const plate = o.plate.value;
        if (el.hasAttribute("data-capsule") && plate && !plate.style.borderRadius) capsuleR = getComputedStyle(plate).borderTopLeftRadius;
        const r = (el.hasAttribute("data-capsule") && capsuleR) || getComputedStyle(el).borderTopLeftRadius;
        cap = Number.isNaN(Number.parseFloat(r)) ? Infinity : pxOf(r, Math.min(w, h));
        // A one-line pill's corner is half the cross this sync writes later; read through
        // the cross written before, its rest is the half of the box this sync holds.
        if (el.matches(".shape-pill:not([data-dock-lines])") && Math.abs(cap - Number.parseFloat(outputs["--dock-plate-cross-px"] ?? "NaN") / 2) < 0.01) cap = Infinity;
        return Math.min(Math.min(w, h) / 2, cap);
    }

    /** A kept thing's layout place in its seat, from the edge the seat is carried by, without the translate the loop wrote. */
    function placeInSeat(el: HTMLElement, t: { seat: HTMLElement; x: Q; y: Q }): [number, number] {
        const a = bcr(el);
        const b = bcr(t.seat);
        return [(flip ? a.right - b.right : a.left - b.left) - t.x.d, a.top - b.top - t.y.d];
    }
    /** All that stands beside `face` in its seat, read before the change. */
    function readKept(face: HTMLElement): void {
        const seat = [...seats.keys()].find((s) => s !== face && s.contains(face));
        if (!seat) return;
        for (let n = face; n !== seat; n = n.parentElement!) {
            for (const c of n.parentElement!.children) {
                if (c === n || !(c instanceof HTMLElement) || !c.offsetWidth || c.matches(".dock-face")) continue;
                const t = kept.get(c) ?? { seat, lx: 0, ly: 0, x: { d: 0, v: 0 }, y: { d: 0, v: 0 } };
                [t.lx, t.ly] = placeInSeat(c, t);
                kept.set(c, t);
            }
        }
    }

    /** Pre-flush: remember where the leaving content paints. */
    function exchange(
        leave: HTMLElement | null | undefined,
        enter: HTMLElement | null | undefined,
        region = "layers",
        place = true,
    ): void {
        readStale();
        const g = regions.get(region);
        const host = root();
        if (host) readLayer(host, false);
        if (leave && place) {
            const r = rectOf(leave);
            const gr = g ? { cx: g.cx + g.tx, cy: g.cy + g.ty } : { cx: (r.l + r.r) / 2, cy: (r.t + r.b) / 2 };
            pendingLeaves.push({ el: leave, region, rect: r, regionCx: gr.cx, regionCy: gr.cy });
            readKept(leave);
        }
        const opOf = (el: HTMLElement) => {
            const inline = el.style.opacity;
            const v = Number.parseFloat(inline !== "" ? inline : getComputedStyle(el).opacity);
            // An element with no computed opacity (no style sheet applies) paints at 1.
            return Number.isFinite(v) ? v : 1;
        };
        const next: FaceTrack[] = [];
        // The open face's run offset, kept for the unfold (its box goes at rest).
        if (leave && leave === openFace) {
            const r = runEl();
            if (r) savedScroll = scrollRest !== null ? scrollRest + scrollQ.d : readScroll(r);
        }
        // Every face still showing leaves from its painted opacity (R-5). The opacities
        // are read before any face's style is touched: a tracked face's painted value is
        // its inline one, and the class it still carries pre-flush says nothing of it.
        const paintedOp = new Map<HTMLElement, number>();
        for (const f of faces) paintedOp.set(f.el, opOf(f.el));
        const group = (enter ?? leave)?.parentElement ?? null;
        // R-3: a return to a face still tracked inverts the exchange where it is. The two
        // roles trade, the coordinate becomes 1 − f with its velocity negated, and nothing
        // restarts: the face returned to takes no entering offset and keeps its painted
        // place (it is carried from there to its layout place like any other quantity),
        // and each opacity continues from the value on screen.
        const back = enter ? faces.find((f) => f.el === enter) : undefined;
        const fwd = leave ? faces.find((f) => f.el === leave) : undefined;
        const posture = (el: HTMLElement | null | undefined) => !!el && (el === openFace || el === closedFace);
        if (
            travelling && back && fwd && enter && leave &&
            back.role === "leave" && fwd.role === "enter" &&
            !posture(enter) && !posture(leave) &&
            faces.filter((f) => f.el.parentElement === group).length === 2
        ) {
            const f0 = clamp01(1 - u);
            const a = paintedOp.get(enter) ?? 0;
            const b = paintedOp.get(leave) ?? 0;
            const win = o.reducedMotion() ? (x: number) => clamp01(1 - x) : w;
            const k = win(f0); // the returned-to face's window after the inversion
            const m = win(1 - f0); // the other's
            if ((k < 0.999 || a > 0.999) && (m > 0.001 || b < 0.001)) {
                const ret = place ? rectOf(enter) : undefined;
                if (place) for (const p of ["inset", "inset-inline-start", "left", "top", "width", "height", "translate"]) enter.style.removeProperty(p);
                faces = faces.map((f) =>
                    f.el === enter
                        ? { el: f.el, from: k < 0.999 ? (a - k) / (1 - k) : 0, role: "enter" as const, placed: true, ret, home: region }
                        : f.el === leave
                          ? { el: f.el, from: m > 0.001 ? b / m : 0, role: "leave" as const, placed: false }
                          : f,
                );
                u = 1 - u;
                uv = -uv;
                return;
            }
        }
        for (const f of faces) {
            if (f.el === enter) continue;
            const op = paintedOp.get(f.el) ?? 0;
            if (f.el.parentElement !== group) {
                // Another group's faces keep their direction from where they paint.
                next.push({ el: f.el, from: op, role: f.role, placed: f.placed });
                continue;
            }
            if (op > 0.001 || f.el === leave) next.push({ el: f.el, from: op, role: "leave", placed: f.placed });
            else clearFace(f);
        }
        if (leave && !next.some((f) => f.el === leave)) next.push({ el: leave, from: paintedOp.get(leave) ?? opOf(leave), role: "leave", placed: false });
        if (enter) {
            // A face that was leaving and is now entering (a posture travel turned: collapse()
            // mid-unfold) gives back the hold translate it was placed with, or it paints that
            // far from its place for the whole travel (10.1.3 critique-3: 183 px outside the plate).
            // One that paints gives it back from where it paints: carried from there to its place
            // on the spring, as a face returned to is (R-3), never in one frame.
            const known = faces.find((f) => f.el === enter);
            const from = known ? opOf(enter) : 0;
            const ret = place && from > 0 && posture(enter) && known?.role === "leave" && known.placed ? rectOf(enter) : undefined;
            if (place) for (const p of ["inset", "inset-inline-start", "left", "top", "width", "height", "translate"]) enter.style.removeProperty(p);
            // A later layer (later in the tree) arrives from the trailing side, an
            // earlier one from the leading side. A posture exchange has no direction.
            let dir: number | undefined;
            if (leave && enter !== openFace && enter !== closedFace) {
                const later = !!(leave.compareDocumentPosition(enter) & Node.DOCUMENT_POSITION_FOLLOWING);
                const rtl = getComputedStyle(enter).direction === "rtl" && !o.vertical();
                dir = (later ? 1 : -1) * (rtl ? -1 : 1);
            }
            // A retarget onto weak faces: when nothing else in the group is above half
            // strength the entering face rises from the first frame, so the plate is not
            // left with nothing readable while a fresh window runs (C2-4).
            const early = travelling && !next.some((f) => f.el.parentElement === group && f.from > 0.5);
            next.push({ el: enter, from, role: "enter", placed: true, dir, early, ret, home: region });
            enter.style.opacity = String(from);
        }
        for (const f of next) if (f.role === "leave") f.el.style.opacity = String(f.from);
        faces = next;
        u = 1;
        uv = 0;
        travelling = true;
    }

    /** A face that leaves the travel keeps none of the styles the loop wrote on it. */
    function clearFace(f: FaceTrack): void {
        if (f.ghost) {
            ghosts.delete(f.el);
            f.el.remove();
            return;
        }
        f.el.style.removeProperty("opacity");
        f.el.style.removeProperty("translate");
        if (f.el.style.transition === "none") f.el.style.removeProperty("transition");
        if (f.placed || f.role === "leave") for (const p of ["inset", "inset-inline-start", "left", "top", "width", "height"]) f.el.style.removeProperty(p);
    }

    function readRegions(): void {
        regionsHeld = true;
        const seen = new Set<string>();
        for (const { key, el } of o.regions()) {
            if (!el || !el.isConnected) continue;
            seen.add(key);
            ro?.observe(el);
            const r = rectOf(el);
            let t = regions.get(key);
            if (!t || t.el !== el) {
                // The size too: the edge carry reads the old box's edges, so a region first
                // read with no size was carried by its centre on its first change.
                t = { el, key, cx: (r.l + r.r) / 2, cy: (r.t + r.b) / 2, w: r.r - r.l, h: r.b - r.t, x: { d: 0, v: 0 }, y: { d: 0, v: 0 }, tx: 0, ty: 0, clipped: false, fresh: !!layout };
                regions.set(key, t);
            }
            // Layout = what the box would be without our translate.
            const lcx = (r.l + r.r) / 2 - t.tx;
            const lcy = (r.t + r.b) / 2 - t.ty;
            const nw = r.r - r.l;
            const nh = r.b - r.t;
            // C-2: a region is carried by the edge it shares with the plate or its
            // neighbour, never by its centre: the trailing region by its end edge, the
            // others by their start edge. -1 start, +1 end, on each axis.
            const side = key === "persistent-end" ? 1 : -1;
            // On the inline axis the start edge is the right one in a right-to-left dock.
            let sx = flip ? -side : side;
            let sy = side;
            // An edge-anchored dock (O-110: pinned by `right` or `bottom`) keeps one edge of
            // its box where it was; every region but the trailing one is carried by that
            // edge, so what it holds stays where it paints while the other edge travels
            // (10.1.3 critique-7: a folded face slid 240 px with the moving edge of a
            // right-anchored dock).
            if (key !== "persistent-end") {
                if (anchorX) sx = anchorX;
                if (anchorY) sy = anchorY;
            }
            if (t.w === 0 && t.h === 0 && layout) {
                // A region with no box when the travel starts (a foot its host shows only
                // open) painted nowhere to be carried from: it rides the root's anchored point, laid out
                // where it rests, and the plate's moving edge uncovers it.
                const at = (a: number, s: Q, e: Q) => (a < 0 ? s : a > 0 ? e : { d: (s.d + e.d) / 2, v: (s.v + e.v) / 2 });
                const ax = at(anchorX, edge.l, edge.r);
                const ay = at(anchorY, edge.t, edge.b);
                (t.x.d = ax.d), (t.x.v = ax.v);
                (t.y.d = ay.d), (t.y.v = ay.v);
            } else {
                t.x.d = t.cx + t.x.d + (sx * t.w) / 2 - (lcx + (sx * nw) / 2);
                t.y.d = t.cy + t.y.d + (sy * t.h) / 2 - (lcy + (sy * nh) / 2);
            }
            t.cx = lcx;
            t.cy = lcy;
            t.w = nw;
            t.h = nh;
        }
        for (const k of [...regions.keys()]) if (!seen.has(k)) regions.delete(k);
    }

    /** Reads each seat's layout offset; returns true when a seat's place changed while the
     *  run is the face on screen. Offsets are layout, so our translate is not in them. */
    function readSeats(carry: boolean): boolean {
        const run = o.run?.value;
        if (!run || !run.isConnected) return false;
        let movedAny = false;
        const seen = new Set<HTMLElement>();
        const rr = bcr(run);
        // The run's origin without its region's written translate: where it is laid out.
        const lane = regions.get("layers");
        const ox = rr.left + pageX() - (lane ? lane.tx : 0);
        const oy = rr.top + pageY() - (lane ? lane.ty : 0);
        // A seat's place is in its region, not in the run: the whole-seat window centres
        // the run in the region, so when the flag comes or goes the run's own box moves and
        // every seat with it; that move is carried like any other change of place.
        const host = run.parentElement;
        const inX = !host ? 0 : run.offsetParent === host ? run.offsetLeft : run.offsetParent === host.offsetParent ? run.offsetLeft - host.offsetLeft : 0;
        const inY = !host ? 0 : run.offsetParent === host ? run.offsetTop : run.offsetParent === host.offsetParent ? run.offsetTop - host.offsetTop : 0;
        // A seat rides its region, and a region carried by its end (right to left, or a dock pinned
        // there) keeps that edge as it grows, so a place counted from the start moves by the growth.
        const lb = lane && bcr(lane.el);
        const gx = lb && (anchorX || (flip ? 1 : -1)) > 0 ? Math.round(lb.width) - Math.round(lane.w) : 0;
        const gy = lb && anchorY > 0 ? Math.round(lb.height) - Math.round(lane.h) : 0;
        for (const child of run.children) {
            if (!(child instanceof HTMLElement) || child.offsetParent === null || ghosts.has(child) || !isRunSeat(child)) continue;
            seen.add(child);
            const lx = child.offsetLeft + inX + (flip ? child.offsetWidth : 0);
            const ly = child.offsetTop + inY;
            const lw = o.vertical() ? child.offsetHeight : child.offsetWidth;
            // The box without the translate the loop wrote, relative to the run.
            const cr = bcr(child);
            const t = seats.get(child);
            const rel = {
                rx: cr.left - (t ? t.x.d : 0) - rr.left,
                ry: cr.top - (t ? t.y.d : 0) - rr.top,
                sx: run.scrollLeft,
                sy: run.scrollTop,
                w: cr.width,
                h: cr.height,
                ox,
                oy,
            };
            if (!t) {
                seats.set(child, { lx, ly, x: { d: 0, v: 0 }, y: { d: 0, v: 0 }, ...rel, lw, cw: { d: 0, v: 0 } });
                ro?.observe(child);
                continue;
            }
            Object.assign(t, rel);
            const dx = t.lx - lx + gx;
            const dy = t.ly - ly + gy;
            if (carry && (Math.abs(dx) > 0.01 || Math.abs(dy) > 0.01)) {
                // Painted minus layout, with the velocity it had (a second change retargets).
                t.x.d += dx;
                t.y.d += dy;
                movedAny = true;
            }
            // A seat that grows is cut to the extent it painted, which glides to its new one with
            // its neighbour's carried edge; a seat that shrinks has nothing painted past its box to hold.
            if (carry && Math.abs(t.lw - lw) > 0.01) {
                t.cw.d = Math.min(0, t.cw.d + t.lw - lw);
                if (t.cw.d === 0) t.cw.v = 0;
                movedAny = true;
            }
            t.lx = lx;
            t.ly = ly;
            t.lw = lw;
        }
        for (const el of seats.keys()) {
            if (seen.has(el)) continue;
            el.style.removeProperty("translate");
            el.style.removeProperty("clip-path");
            seats.delete(el);
        }
        for (const [el, t] of kept) {
            if (!el.offsetWidth) kept.delete(el), el.style.removeProperty("translate");
            const [lx, ly] = placeInSeat(el, t);
            if (carry) (t.x.d += t.lx - lx), (t.y.d += t.ly - ly);
            (t.lx = lx), (t.ly = ly);
        }
        return movedAny;
    }

    /** The open run's fit: the seats' span in layout boxes
     *  against the run's uncapped client box, in the integers layout reports, then the
     *  whole-seat flag. Every seat is one seat wide, the current one included, and nothing in
     *  the run is sized by script. It is decided on each trigger frame that reads the
     *  open run, with no memory of an earlier fit: the many-dock first frame holds one layout
     *  without one. */
    function fitRun(el: HTMLElement, run: HTMLElement, open: boolean): FitPlan | null {
        // The fit is the open run's. A face with no box, or a run leaving on a fold (its
        // region already laid out at the folded size), keeps the reading it had when it was
        // laid out open.
        if (!open || run.offsetParent === null) return null;
        const v = o.vertical();
        // Layout extents only: the scroll extent counts the seats' carry translates mid-travel.
        let first = Infinity;
        let last = -Infinity;
        let size = -1;
        let same = true;
        let n = 0;
        // The pitch, from the first two seats' starts (seats of one size).
        let pitch = 0;
        for (const c of run.children) {
            if (!(c instanceof HTMLElement) || ghosts.has(c) || c.offsetParent === null || !isRunSeat(c)) continue;
            const a0 = v ? c.offsetTop : c.offsetLeft;
            const sz = v ? c.offsetHeight : c.offsetWidth;
            if (n === 1) pitch = a0 - first;
            first = Math.min(first, a0);
            last = Math.max(last, a0 + sz);
            if (size < 0) size = sz;
            else if (Math.abs(sz - size) > 0.5) same = false;
            n++;
        }
        const span = last > first ? last - first : 0;
        // The deciding frame. The port is the shipped one, the run's client box, uncapped.
        run.removeAttribute("data-run-whole");
        delete run.dataset.runWindow;
        const port = v ? run.clientHeight : run.clientWidth;
        const fits = span > 0 && span <= port;
        // The seats do not fit, so the run scrolls and its window is a whole number of
        // seats (run.css); the carrier sets only the flag. Not on a plain run, a run of
        // seats of more than one size, or a vertical run (12.0.0).
        const reserve = Number.parseFloat(getComputedStyle(run).paddingInlineStart) || 0;
        const window = !v && !fits && same && n >= 2 && pitch > size && root()?.getAttribute("data-run") !== "plain"
            ? windowOf(run, port, pitch, pitch - size, reserve)
            : null;
        const whole = window !== null;
        const room = v && fits ? `${Math.floor(((port - span) / 2) * 100) / 100}px` : "";
        // The root keeps the room it had with every seat in the run; what the window
        // leaves is shed at the two outer ends, half each.
        const len = whole ? Number.parseFloat(window) : 0;
        const shed = whole ? Math.max(0, Math.round(((port - 2 * reserve - len) / 2) * 100) / 100) : 0;
        return { run, fits, whole, room, span, n, window: window ?? "", shed, hidden: whole ? span + reserve - len : 0 };
    }

    /** The whole-seat window's content length. The run's content box,
     *  uncapped, holds `k` seats, k − 1 gaps and one reserve (run.css, THE WINDOW IS WHOLE
     *  SEATS); `k` is the largest odd number of whole seats that fits from three, two where
     *  three do not fit, and one, whole, where two do not. The glass then sheds what is left
     *  over, under one pitch (two where the odd count dropped a seat): the glass is as long as
     *  what it shows. */
    function windowOf(run: HTMLElement, port: number, pitch: number, gap: number, reserve: number): string | null {
        const room = port - 2 * reserve;
        let k = Math.floor((room - reserve + gap + 0.5) / pitch);
        // Room for no whole seat: a window of one would push it past the plate, so the run
        // keeps today's scroll.
        if (k < 1) return null;
        if (k >= 3 && k % 2 === 0) k -= 1;
        // An even window has no centred rest that cuts no seat: its rests are the seats' starts
        // (run.css), and the current seat rests in the nearer middle slot (useDockRun).
        run.dataset.runWindow = k % 2 === 0 ? "even" : "odd";
        return `${Math.round((k * pitch - gap + reserve) * 100) / 100}px`;
    }

    /** The fit law (10.1.5 e4, k3, p2): `data-run-fits` says the seats' span is no longer
     *  than the run's port, and under it the reserve yields to the room left (run.css THE
     *  RESERVE YIELDS), so a run whose seats all show scrolls nothing it hides. On a vertical
     *  dock the room is `--dock-run-room-block`, half what the seats leave. Written from the
     *  open run's layout on the trigger frame, before the new layout is read, and held while
     *  the run has no box. */
    let fitPublished = "";
    /** The open run's last fit reading. */
    let runFits = true;
    /** Writes the fit law and the whole-seat flag from one reading; true when a box may move. */
    function writeFit(plan: FitPlan): boolean {
        const el = root();
        runFits = plan.fits;
        let moved = false;
        if (plan.run.hasAttribute("data-run-whole") !== plan.whole) {
            plan.run.toggleAttribute("data-run-whole", plan.whole);
            moved = true;
        }
        // The window's length, which the run (and so the plate) takes.
        if (plan.run.style.getPropertyValue("--_dock-run-window") !== plan.window) {
            if (plan.window) plan.run.style.setProperty("--_dock-run-window", plan.window);
            else plan.run.style.removeProperty("--_dock-run-window");
            moved = true;
        }
        // The two ends' ghosts give the root its room (run.css); the glass sheds them.
        const ends = [["--_dock-ghost", plan.whole ? `${plan.hidden / 2 + 1}px` : ""], ["--_dock-shed", plan.shed ? `${plan.shed}px` : ""]];
        for (const [k, val] of ends) {
            if (!el || el.style.getPropertyValue(k) === val) continue;
            if (val) el.style.setProperty(k, val);
            else el.style.removeProperty(k);
            moved = true;
        }
        const value = `${plan.fits ? 1 : 0} ${plan.room}`;
        if (!el || value === fitPublished) return moved;
        fitPublished = value;
        if (plan.room) el.style.setProperty("--dock-run-room-block", plan.room);
        else el.style.removeProperty("--dock-run-room-block");
        el.toggleAttribute("data-run-fits", plan.fits);
        return true;
    }

    /** Master's names, kept as outputs through 11.2.0 (deleted in 12.0.0): the root's
     *  layout extent on the dock's axis in the posture it rests in (`--dock-expanded-px` or
     *  `--dock-collapsed-px`) and its cross extent (`--dock-plate-cross-px`), in px, from the
     *  layout this sync has just read. Written on trigger frames only, read by no rule of
     *  glass. A posture the dock has never rested in has no name: the carrier never measures
     *  a posture it is not in, where master measured both at mount. */
    const outputs: Record<string, string> = {};
    function writeOutputs(el: HTMLElement, box: Box, posture: boolean): void {
        const v = o.vertical();
        const w = box.r - box.l;
        const h = box.b - box.t;
        const put = (k: string, px: number) => {
            const val = `${Math.round(px * 100) / 100}px`;
            if (outputs[k] === val) return;
            outputs[k] = val;
            el.style.setProperty(k, val);
        };
        put(posture ? "--dock-expanded-px" : "--dock-collapsed-px", v ? h : w);
        put("--dock-plate-cross-px", v ? w : h);
    }

    /** THE LINE SENTENCE. A face is more than one line when two leaf boxes it
     *  shows (an element with no element child; an `svg`, `img` or `picture` is one leaf) lie
     *  wholly one above the other on the cross axis: the largest leaf start at or past the
     *  smallest leaf end, so a tall leaf beside two rows does not join them. One line: a pill
     *  rests as a capsule of its measured cross. More than one: the one-row corner
     *  (`data-dock-lines`, run.css), from the token row, or the default row (2.5rem ×
     *  `--dock-scale`) where the host's layer height is not a length. Read on the frame a face
     *  changes, beside the layout that frame reads, never at rest. */
    function readLines(el: HTMLElement, open: boolean): void {
        const face = open ? openFace : closedFace;
        if (!face) return;
        const v = o.vertical();
        const row = v ? "" : getComputedStyle(el).getPropertyValue("--dock-layer-height").trim();
        const fallback = row !== "" && typeof CSS !== "undefined" && !CSS.supports("width", `calc(${row} + 0px)`);
        let start = -Infinity;
        let end = Infinity;
        const walk = (n: Element): void => {
            for (const c of n.children) {
                if (c.childElementCount > 0 && !c.matches("svg, img, picture")) {
                    walk(c);
                    continue;
                }
                const r = c.getBoundingClientRect();
                if (r.width === 0 || r.height === 0) continue;
                start = Math.max(start, v ? r.left : r.top);
                end = Math.min(end, v ? r.right : r.bottom);
            }
        };
        walk(face);
        const lines = start >= end - 0.5;
        el.toggleAttribute("data-dock-lines", lines);
        if (lines && fallback) el.style.setProperty("--dock-cross", "calc(2.5rem * var(--dock-scale) + 2 * var(--dock-padding-block))");
        else el.style.removeProperty("--dock-cross");
    }

    /** The capsule's plate, its length K (its region's laid length, the same
     *  folded and open) written on the root as `--dock-capsule-px`, and the gap G, read from
     *  the open capsule's margin less the root's pad. Read on a trigger frame. */
    function readCapsule(el: HTMLElement, open: boolean): void {
        capPlate = el.hasAttribute("data-capsule")
            ? el.querySelector<HTMLElement>(":scope > .dock-controls > .dock-capsule-plate")
            : null;
        const ct = regions.get("capsule");
        const k = capPlate && ct ? (o.vertical() ? ct.h : ct.w) : 0;
        if (k !== capK) {
            capQ.d = capK > 0 && k > 0 ? capQ.d + capK - k : 0;
            capK = k;
            if (k > 0) el.style.setProperty("--dock-capsule-px", `${k}px`);
            else el.style.removeProperty("--dock-capsule-px");
        }
        if (!capPlate || !ct || !open) return;
        const v = o.vertical();
        const cs = getComputedStyle(ct.el);
        const rs = getComputedStyle(el);
        const m = Number.parseFloat(v ? cs.marginTop : flip ? cs.marginRight : cs.marginLeft) || 0;
        const pad = Number.parseFloat(v ? rs.paddingTop : flip ? rs.paddingRight : rs.paddingLeft) || 0;
        if (m - pad > 0) capG = m - pad;
    }

    /** The open run's seats at the last reading, and whether this reading is a change of room. */
    let lastSeats: { span: number; n: number } | null = null;
    let roomChange = false;
    function sync(reason: string): void {
        // A content record or an observer's delivery after a resize at rest reads the
        // stale box with its change, at layout with no travel.
        if (stale && reason !== "resize" && raf === null && !travelling) {
            stale = false;
            resized = true;
            try {
                sync(reason);
            } finally {
                resized = false;
            }
            return;
        }
        const el = root();
        if (!el || !el.isConnected) return;
        readLayer(el, reason === "resize");
        if (reason === "ro" || reason === "exchange" || reason === "posture") followPage(el);
        const reduce = o.reducedMotion();
        const prevPainted = painted();
        // The trigger frame reads the new layout once. The flags that change layout
        // (the fit law, the whole-seat window) are decided from that one read and written
        // together; only when one changed is the layout read once more.
        if (MARKS) performance.mark("dock:read", { detail: { reason } });
        syncedSinceRo = true;
        regionsHeld = false;
        {
            const open = o.expanded();
            const run = runEl();
            const plan = run ? fitRun(el, run, open) : null;
            // A change of room made by the host: the observer's reading, the seats as they
            // were, and the run not fitting before or after. Read before the fit is written.
            if (plan) {
                const sameSeats = lastSeats !== null && lastSeats.span === plan.span && lastSeats.n === plan.n;
                roomChange = reason === "ro" && sameSeats && (!runFits || !plan.fits);
                lastSeats = { span: plan.span, n: plan.n };
            } else roomChange = false;
            const fitMoved = plan ? writeFit(plan) : false;
            // The named flag frame (at most four) is a frame whose flag moved; a deciding frame
            // that changed nothing is a plain trigger frame.
            if (MARKS && fitMoved) performance.mark("dock:reread", { detail: { fits: plan?.fits ?? null, whole: plan?.whole ?? null } });
        }
        const next = rectOf(el);
        // The glass's box is the root's less the shed at each end.
        const shed = o.expanded() && !o.vertical() && runEl()?.hasAttribute("data-run-whole") ? Number.parseFloat(el.style.getPropertyValue("--_dock-shed")) || 0 : 0;
        const glass = { ...next, l: next.l + shed, r: next.r - shed };
        if (layout) {
            const keep = (a0: number, a1: number, b0: number, b1: number) => {
                const s0 = Math.abs(a0 - b0) <= 0.5, s1 = Math.abs(a1 - b1) <= 0.5;
                return s1 && !s0 ? 1 : s0 && !s1 ? -1 : 0;
            };
            anchorX = keep(layout.l, layout.r, glass.l, glass.r);
            anchorY = keep(layout.t, layout.b, glass.t, glass.b);
        }
        const posture = o.expanded();
        const postureChanged = posture !== lastPosture;
        lastPosture = posture;
        flip = !o.vertical() && getComputedStyle(el).direction === "rtl";

        // The rest corners, read from the root (the plate inherits it).
        const w = glass.r - glass.l;
        const h = glass.b - glass.t;
        if (postureChanged || !layout || pendingLeaves.length) readLines(el, posture);
        const rNext = restRadius(el, w, h);
        const changed =
            !layout ||
            Math.abs(glass.l - layout.l) > 0.01 ||
            Math.abs(glass.r - layout.r) > 0.01 ||
            Math.abs(glass.t - layout.t) > 0.01 ||
            Math.abs(glass.b - layout.b) > 0.01;

        // The seats carry only when the open face stays on screen (a content change).
        const painted0 = new Set(seats.keys());
        const seatsMoved = readSeats(!postureChanged && posture);
        if (!layout) {
            // The regions are read before the first layout is held, so a region laid out at
            // rest is not taken for one mounted in a travel.
            readRegions();
            layout = glass;
            layoutShed = shed;
            rFrom = rTo = rNext;
            restR[posture ? 1 : 0] = rNext;
            restR[posture ? 0 : 1] = rNext;
            readCapsule(el, posture);
            e = posture ? 1 : 0;
            writeExpandT();
            writeOutputs(el, next, posture);
            return;
        }

        // The open seat moving in a scrolling run is the run composable's to
        // aim (11.2.2's centring, `aimScroll`); a sync carries the offset only with a change of
        // the seats or of the posture.
        if (changed || postureChanged || pendingLeaves.length || seatsMoved) {
            if (prevPainted && changed) {
                // Each edge holds painted minus layout, with the velocity it had.
                edge.l.d = prevPainted.l - glass.l;
                edge.t.d = prevPainted.t - glass.t;
                edge.r.d = prevPainted.r - glass.r;
                edge.b.d = prevPainted.b - glass.b;
                const pw = prevPainted.r - prevPainted.l;
                const ph = prevPainted.b - prevPainted.t;
                rFrom = currentRadius(pw, ph);
                rTo = rNext;
                layout = glass;
                layoutShed = shed;
            }
            restR[posture ? 1 : 0] = rNext;
            if (postureChanged) {
                // Painted minus target, with the velocity it had (a return turns it).
                eq.d = e - (posture ? 1 : 0);
                postureTravel = true;
            }
            readRegions();
            readCapsule(el, posture);
            // A seat the host removed that paints inside the kept seats' new box would be
            // crossed by them as it fades: every edge and seat waits until it is under 0.1.
            const g = regions.get("layers");
            const vert = o.vertical();
            if (g && !reduce && pendingLeaves.some((p) => ghosts.has(p.el) && (vert ? p.rect.t < g.cy + g.h / 2 && p.rect.b > g.cy - g.h / 2 : p.rect.l < g.cx + g.w / 2 && p.rect.r > g.cx - g.w / 2))) crossing = true;
            // Every read of this sync before its first write. The returned faces'
            // rectangles, the run's resting offset and the leaving faces' containing blocks
            // are read here; placeLeaves, the offset and write() come after.
            const retRects = new Map<HTMLElement, { l: number; t: number; seat?: { x: Q; y: Q } }>();
            for (const f of faces) if (f.ret) retRects.set(f.el, laidOut(f.el, f.el, regions.get(f.home ?? "layers")));
            const r = runEl();
            let restTo: number | null | undefined;
            let restFrom = 0;
            if (r && o.runScroll && !runFits) {
                if (postureChanged && posture) restTo = o.runScroll.resting(savedScroll ?? readScroll(r));
                else if (posture && seatsMoved) {
                    // From the offset it last showed: the engine has already re-snapped the run
                    // to the layout read above.
                    const shownAt = o.runScroll.halt();
                    restFrom = scrollRest !== null ? scrollRest + scrollQ.d : shownAt;
                    restTo = o.runScroll.resting(restFrom);
                }
            }
            const leaves = readLeaves();
            if (MARKS) performance.mark("dock:write");
            placeLeaves(leaves);
            // R-3: a face returned to is carried from where it painted to its place in the
            // new layout: painted minus what the layout and its region's carry would paint,
            // with the velocity that keeps it still against that carry.
            for (const f of faces) {
                if (!f.ret) continue;
                const g = regions.get(f.home ?? "layers");
                const r = retRects.get(f.el)!;
                const sum = (k: "x" | "y", p: "d" | "v") => (g?.[k][p] ?? 0) + (r.seat?.[k][p] ?? 0);
                f.q = {
                    x: { d: f.ret.l - r.l - sum("x", "d"), v: -sum("x", "v") },
                    y: { d: f.ret.t - r.t - sum("y", "d"), v: -sum("y", "v") },
                };
                f.ret = undefined;
            }
            // R-5: the run's offset. On an unfold it is restored on this frame, with the
            // open seat brought in; on a content change in the open run it is one
            // more quantity, from where it painted to where it rests.
            if (r && o.runScroll && !runFits) {
                if (postureChanged && posture) {
                    scrollQ.d = scrollQ.v = 0;
                    scrollRest = null;
                    if (restTo != null) writeScroll(r, restTo);
                } else if (posture && seatsMoved) {
                    const to = restTo ?? null;
                    if (to !== null && (scrollRest !== null || Math.abs(restFrom - to) > 0.01)) {
                        scrollQ.d = restFrom - to;
                        scrollRest = to;
                    }
                }
            }
            // R-1: a window resize seats every quantity at layout with no travel, and so
            // does a change before the dock's first frame: nothing has painted to glide from.
            // A resize that arrives while a travel runs is a retarget like any other: each
            // quantity already holds painted minus the new layout and glides on (C2-17).
            // A room the host changes is followed at layout, as a window resize is: no posture
            // change, no pending leave, the seats as they were, the run not fitting before or after.
            // One that arrives while a travel runs is a retarget and glides on (C2-17).
            const room = roomChange && !postureChanged && !pendingLeaves.length;
            const seated = ((resized || room) && raf === null && !travelling) || !shown;
            const dipping = new Map<HTMLElement, { x: number; y: number }>();
            if (reduce && !seated && !postureChanged && posture) {
                // A seat that painted moves with its own place and with its region's (a dock that
                // re-centres moves every seat it keeps, none of them in the run), less the run's
                // offset, which lands in this frame: a seat the run holds still moves nothing.
                const g = regions.get("layers");
                const v = o.vertical();
                for (const [s, t] of seats) {
                    if (!painted0.has(s)) continue;
                    const x = t.x.d + (g?.x.d ?? 0) - (v ? 0 : scrollQ.d);
                    const y = t.y.d + (g?.y.d ?? 0) - (v ? scrollQ.d : 0);
                    // Of a seat that holds two faces changing places, the leaving one is held where
                    // it painted and the arriving one stands at its rest: what is beside them dips.
                    const swaps = faces.some((f) => f.el !== s && s.contains(f.el));
                    const moved: Array<[HTMLElement, number, number]> = swaps ? [] : [[s, x, y]];
                    if (swaps) for (const [k, q] of kept) if (q.seat === s) moved.push([k, x + q.x.d, y + q.y.d]);
                    for (const [k, x, y] of moved) if (Math.abs(x) > 0.5 || Math.abs(y) > 0.5) dipping.set(k, { x, y });
                }
            }
            if (reduce || seated) {
                eq.v = 0;
                if (seated) eq.d = u = uv = 0;
                // Under reduced motion a fold or an open eases every quantity from where it
                // painted, so what the dock holds keeps to the plate's edges. A change of the
                // seats eases the plate, the capsule's length and the regions beside the run;
                // the run's own seats dip, and are at their rest in this frame.
                const clock = reduce && !seated ? reducedClock(el) : null;
                const eased = new Set<Q>(postureChanged ? quantities() : [...Object.values(edge), capQ]);
                for (const t of regions.values()) if (t.key !== "layers") eased.add(t.x).add(t.y);
                eases.clear();
                for (const q of quantities()) {
                    if (clock && eased.has(q) && q.d !== 0) eases.set(q, { d0: q.d, clock, ms: 0, last: null });
                    else q.d = 0;
                    q.v = 0;
                }
            }
            if (dipping.size) {
                if (dip) for (const s of dip.seats.keys()) if (!dipping.has(s)) s.style.removeProperty("opacity");
                // The same seats moved again fade on from the opacity they show.
                dip = { seats: new Map(), ms: dip && [...dipping.keys()].every((s) => dip!.seats.has(s)) ? Math.min(dip.ms, 200 - dip.ms) : 0 };
                for (const [s, at] of dipping) {
                    const t = (seats.get(s) ?? kept.get(s))!;
                    t.x.d = at.x;
                    t.y.d = at.y;
                    dip.seats.set(s, { x: t.x, y: t.y });
                }
            }
            if (postureChanged || changed) {
                if (!travelling) {
                    u = 1;
                    uv = 0;
                }
                travelling = true;
            }
            writeOutputs(el, next, posture);
            // The public mark is a fold's or an open's alone, as v11's: a host sizes or lifts
            // its dock by it, which a change of the seats must not set off.
            if (postureTravel) el.setAttribute("data-morphing", "");
            el.setAttribute("data-carried", "");
            o.moving.value = true;
            start(reason === "ro");
        }
    }

    /** The leaving faces' placements, all read before any is written (with two faces
     *  leaving at once, a containing block read between two writes was a layout of its own). */
    interface LeavePlan {
        p: (typeof pendingLeaves)[number];
        seat?: { x: Q; y: Q };
        d0x: number;
        d0y: number;
        x: number;
        y: number;
        w: number;
        h: number;
    }
    /** Where `box` is laid out, without the translates written on the region and on the seat that
     *  holds `el`, and that seat. */
    function laidOut(el: HTMLElement, box: Element, g?: RegionTrack): { l: number; t: number; seat?: { x: Q; y: Q } } {
        const r = rectOf(box);
        for (const [s, seat] of seats) {
            if (s === el || !s.contains(el)) continue;
            const b = rectOf(s);
            return { l: r.l - b.l + seat.ox + seat.rx, t: r.t - b.t + seat.oy + seat.ry, seat };
        }
        return { l: r.l - (g?.tx ?? 0), t: r.t - (g?.ty ?? 0) };
    }
    function readLeaves(): LeavePlan[] {
        const out: LeavePlan[] = [];
        while (pendingLeaves.length) {
            const p = pendingLeaves.shift()!;
            const g = regions.get(p.region);
            const el = p.el;
            const cb = (el.offsetParent as HTMLElement | null) ?? el.parentElement;
            if (!cb || !g) continue;
            // The containing block's layout position (it rides the region's translate and the seat's).
            // `left`/`top` are from the padding edge, inside the containing block's border.
            const { l, t, seat } = laidOut(el, cb, g);
            const cbl = l + cb.clientLeft;
            const cbt = t + cb.clientTop;
            const d0x = g.x.d + (seat?.x.d ?? 0);
            const d0y = g.y.d + (seat?.y.d ?? 0);
            // `left`/`top` place the margin box; the rect read is the border box.
            const ms = getComputedStyle(el);
            // The region's next written translate is its carried delta, so the face paints
            // where it painted: cb's layout edge + this offset + that delta.
            // An absolute box in a scroll container is placed in its scrolled content.
            const x = p.rect.l - cbl - d0x - (Number.parseFloat(ms.marginLeft) || 0) + cb.scrollLeft;
            const y = p.rect.t - cbt - d0y - (Number.parseFloat(ms.marginTop) || 0) + cb.scrollTop;
            // The rect is the border box; a content-box face (the run, padded on both axes)
            // given it as `height` grew by its padding and centred its seats 4 px lower.
            const px = (k: string) => Number.parseFloat(ms.getPropertyValue(k)) || 0;
            const cbx = ms.boxSizing === "border-box";
            const padW = cbx ? 0 : px("padding-left") + px("padding-right") + px("border-left-width") + px("border-right-width");
            const padH = cbx ? 0 : px("padding-top") + px("padding-bottom") + px("border-top-width") + px("border-bottom-width");
            out.push({ p, seat, d0x, d0y, x, y, w: p.rect.r - p.rect.l - padW, h: p.rect.b - p.rect.t - padH });
        }
        return out;
    }

    function placeLeaves(plans: LeavePlan[]): void {
        for (const { p, seat, d0x, d0y, x, y, w, h } of plans) {
            Object.assign(p.el.style, { inset: "auto", insetInlineStart: "auto", left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` });
            const ft = faces.find((f) => f.el === p.el);
            if (ft) Object.assign(ft, { placed: true, region: p.region, seat, d0x, d0y });
        }
    }

    function currentRadius(pw: number, ph: number): number {
        // A pill is half its painted cross extent in every frame (the owner's "Rounded."),
        // bounded by its own corner, so a host's `--radius-dock` holds through a travel.
        if (o.pill()) return Math.min(pw / 2, ph / 2, cap);
        // A rounded or card dock: the lerp of its two rests on e in a posture travel.
        if (postureTravel) return restR[0] + (restR[1] - restR[0]) * clamp01(e);
        const f = 1 - u;
        return rFrom + (rTo - rFrom) * clamp01(f);
    }

    function start(inFrame: boolean): void {
        const el = root();
        if (el) {
            // Only a dock in normal block flow writes the margin: in a flex or grid
            // parent a margin moves the dock itself (centring) and the model goes stale.
            const pos = getComputedStyle(el).position;
            const parent = el.parentElement ? getComputedStyle(el.parentElement).display : "";
            inFlow = (pos === "static" || pos === "relative") && /^(block|flow-root|list-item)$/.test(parent);
        }
        if (!isLive()) {
            // A retarget that leaves nothing to move (a reversal before any frame painted)
            // is no travel: no busy window is made up for it.
            if (raf !== null) cancelAnimationFrame(raf);
            raf = null;
            rest();
            return;
        }
        if (raf === null) {
            last = inFrame ? (document.timeline.currentTime as number | null) : null;
            raf = requestAnimationFrame(frame);
        }
        // The trigger's write: the painted state with its new targets (the same paint, so
        // no step), and the published values that read the new travel.
        write();
    }

    /** Every carried quantity, in px: the plate's edges, the run's offset, each region's and
     *  seat's translate, each seat's cut and each face's travel. */
    function* quantities(): Generator<Q> {
        yield* Object.values(edge);
        yield scrollQ;
        yield capQ;
        for (const t of regions.values()) yield* [t.x, t.y];
        for (const t of seats.values()) yield* [t.x, t.y, t.cw];
        for (const t of kept.values()) yield* [t.x, t.y];
        for (const f of faces) if (f.q) yield* [f.q.x, f.q.y];
    }

    function isLive(): boolean {
        if (dip) return true;
        for (const q of quantities()) if (q.d !== 0) return true;
        if (eq.d !== 0) return true;
        // The exchange coordinate moves only a face that is not a posture face in a
        // posture travel (those read e).
        if (u !== 0 && faces.some((f) => !(postureTravel && (f.el === openFace || f.el === closedFace)))) return true;
        return false;
    }

    function frame(now: number): void {
        raf = null;
        const dt = last === null ? 0 : Math.min(now - last, MAX_DT * 1000) / 1000;
        last = now;
        const reduce = o.reducedMotion();
        let live = false;
        if (dt > 0) {
            // The reduced eases, each landing at its clock's end.
            for (const [q, ease] of eases) {
                ease.ms += ease.last === null ? dt * 1000 : frameStep(now, ease.last);
                ease.last = now;
                const k = Math.min(1, ease.ms / ease.clock.ms);
                q.d = k >= 1 ? 0 : ease.d0 * (1 - ease.clock.ease(k));
                q.v = 0;
                if (k >= 1) eases.delete(q);
            }
            const dipped = new Set<Q>();
            if (dip) {
                dip.ms += dt * 1000;
                for (const [s, q] of dip.seats) {
                    if (dip.ms < 100) {
                        s.style.opacity = (1 - dip.ms / 100).toFixed(3);
                        dipped.add(q.x).add(q.y);
                    } else {
                        q.x.d = q.y.d = 0;
                        s.style.opacity = Math.min(1, (dip.ms - 100) / 100).toFixed(3);
                    }
                }
                if (dip.ms >= 200) {
                    for (const s of dip.seats.keys()) s.style.removeProperty("opacity");
                    dip = null;
                }
            }
            if (crossing && !faces.some((f) => f.ghost && f.role === "leave" && f.from * w(1 - u) >= 0.1)) crossing = false;
            for (const q of quantities()) {
                if (eases.has(q)) continue;
                if (dipped.has(q) || crossing) continue;
                const d0 = q.d;
                [q.d, q.v] = step(q.d, q.v, dt);
                // A quantity lands on the first frame its displacement reaches or crosses
                // zero, so it never passes its rest and steps back. R-11: under reduced motion, the
                // preference set mid-travel included, every quantity is at its rest in this frame.
                if (reduce || q.d * d0 <= 0) q.d = q.v = 0;
            }
            if (reduce) {
                // R-11: the coordinate runs as a linear clock, whole at 100 ms.
                eq.d = Math.sign(eq.d) * Math.max(0, Math.abs(eq.d) - dt / 0.1);
                u = Math.max(0, u - dt / 0.1);
                uv = 0;
            } else {
                [eq.d, eq.v] = step(eq.d, eq.v, dt);
                if (Math.abs(eq.d) < 0.002 && Math.abs(eq.v) < 0.05) (eq.d = 0), (eq.v = 0);
                [u, uv] = step(u, uv, dt);
                if (u < 0) u = 0;
                if (Math.abs(u) < 0.002 && Math.abs(uv) < 0.05) (u = 0), (uv = 0);
            }
        }
        live = isLive();
        if (live) {
            write();
            raf = requestAnimationFrame(frame);
        } else {
            rest();
        }
    }

    function writeExpandT(): void {
        const el = root();
        if (!el) return;
        el.style.setProperty("--dock-expand-t", e.toFixed(4));
    }

    function write(): void {
        const el = root();
        const plate = o.plate.value;
        const P = painted();
        if (!el || !plate || !layout || !P) return;
        const f = clamp01(1 - u);
        // The posture coordinate: its own quantity, never read from the plate's extent.
        e = clamp01((lastPosture ? 1 : 0) + eq.d);
        writeExpandT();
        // `--dock-morph-t` keeps master's meaning through 11.2.0 (R-10): the progress of the
        // current posture travel, 0 to 1, so a reversal reads 1 − t where it turns.
        if (postureTravel) el.style.setProperty("--dock-morph-t", (lastPosture ? e : 1 - e).toFixed(4));

        const W = P.r - P.l;
        const H = P.b - P.t;
        const R = currentRadius(W, H);
        const L = layout;
        const S = layoutShed;
        const insetOf = (b: Box) => `${b.t - L.t}px ${L.r + S - b.r}px ${L.b - b.b}px ${b.l - L.l + S}px`;
        // THE CAPSULE'S TWO PLATES, on capsule-fission's law with no scale. The
        // capsule's plate is the bud b = r + (K − r)·T at the painted trailing edge (r the
        // dock's own corner, the folded plate's end cap at T 0), the dock's own plate stops b
        // and the gap G·part short of it, and the seam's corners take the neck, T over the
        // window. `Pd` is the dock's own plate, the box its regions' lanes are cut from.
        let Pd: Box = P;
        if (capPlate && capK > 0) {
            const vert = o.vertical();
            const neck = clamp01(e / 0.55);
            const part = clamp01(1 - (1 - e) / 0.55);
            const K = capK + capQ.d;
            const r0 = Math.min(R, K);
            const bud = r0 + (K - r0) * e;
            const cut = bud + capG * part;
            const C: Box = vert
                ? { ...P, t: P.b - bud }
                : flip ? { ...P, r: P.l + bud } : { ...P, l: P.r - bud };
            Pd = vert ? { ...P, b: P.b - cut } : flip ? { ...P, l: P.l + cut } : { ...P, r: P.r - cut };
            const s = R * neck;
            // Corners in border-radius order: top-left, top-right, bottom-right, bottom-left.
            const [dock, cap] = vert
                ? [[R, R, s, s], [s, s, R, R]]
                : flip ? [[s, R, R, s], [R, s, s, R]] : [[R, s, s, R], [s, R, R, s]];
            plate.style.inset = insetOf(Pd);
            plate.style.borderRadius = dock.map((c) => `${c}px`).join(" ");
            capPlate.style.inset = insetOf(C);
            capPlate.style.borderRadius = cap.map((c) => `${c}px`).join(" ");
            const ct = regions.get("capsule");
            if (ct) {
                // Carried by its start edge, so the seats it keeps glide from where they painted;
                // past the plate's end it is cut.
                ct.tx = vert ? 0 : flip ? P.l - L.l + capQ.d : P.r - L.r - capQ.d;
                ct.ty = vert ? P.b - L.b - capQ.d : 0;
                ct.el.style.translate = `${ct.tx}px ${ct.ty}px`;
                if (capQ.d < 0) ct.el.style.clipPath = `inset(-100vmax ${flip || vert ? "-100vmax" : `${-capQ.d}px`} ${vert ? `${-capQ.d}px` : "-100vmax"} ${flip ? `${-capQ.d}px` : "-100vmax"})`;
                else ct.el.style.removeProperty("clip-path");
            }
        } else {
            plate.style.inset = insetOf(P);
            plate.style.borderRadius = `${R}px`;
        }

        // Regions ride the plate, clipped to its painted box while travel runs.
        // A lane rounds only the corners it shares with the plate: `round r` on all four
        // corners of a lane narrower than 2r was scaled down by CSS on every corner, so the
        // plate-side corners were less round than the plate and content painted past its curve.
        const clipTo = (t: RegionTrack, box: Box, rIn: number) => {
            const on = (a: number, b: number) => Math.abs(a - b) <= 0.5;
            // A lane that shares an end with the plate and is narrower on the dock's
            // axis than the radius it would round that end with is closed. CSS scales a
            // rounded inset narrower than its radius down on every corner, so such a band
            // paints up to 4.39 px outside the plate's curve (keyframes's transport under
            // reduced motion), and nothing whole fits in a band inside a cap.
            const vAxis = o.vertical();
            const shares = vAxis ? on(box.t, Pd.t) || on(box.b, Pd.b) : on(box.l, Pd.l) || on(box.r, Pd.r);
            const along = vAxis ? box.b - box.t : box.r - box.l;
            if (shares && rIn > 0 && along < rIn) {
                t.el.style.clipPath = "inset(50%)";
                t.clipped = true;
                return;
            }
            const cr =(y: "t" | "b", x: "l" | "r") => (on(box[y], Pd[y]) && on(box[x], Pd[x]) ? rIn : 0);
            const r = `${cr("t", "l")}px ${cr("t", "r")}px ${cr("b", "r")}px ${cr("b", "l")}px`;
            const left = t.cx - t.w / 2 + t.tx;
            const top = t.cy - t.h / 2 + t.ty;
            // C-1: the plate's painted box in the region's own coordinates. Insets may be
            // negative; the region's layout box is never a clip edge.
            const ci = {
                t: box.t - top,
                l: box.l - left,
                r: left + t.w - box.r,
                b: top + t.h - box.b,
            };
            t.el.style.clipPath = `inset(${ci.t}px ${ci.r}px ${ci.b}px ${ci.l}px round ${r})`;
            t.clipped = true;
        };
        // C-2: each region is clipped to its lane: the plate's painted box narrowed to
        // the painted edges of its neighbours on the main axis.
        const order = ["persistent", "layers", "persistent-end"]
            .map((k) => regions.get(k))
            .filter((t): t is RegionTrack => !!t);
        // The lanes run in painted order: reversed in a right-to-left dock.
        if (flip) order.reverse();
        // A region with no size still gets its lane: its leaving face is placed out of flow
        // and paints, and without a lane it painted over its neighbour (keyframes's transport).
        // R-5: each seat whose place changed rides its own translate to 0, and the run's
        // offset rides its quantity, so a seat's painted place is one curve.
        // WebKit keeps a scroll offset whole, so an offset written with a fraction steps by
        // a pixel when it rounds. The offset is written whole and its fraction rides the
        // seats' translate, so the two together are the quantity (not in a right-to-left
        // run, whose offsets count the other way; there the offset is written as it is).
        const rr = runEl();
        let fx = 0;
        let fy = 0;
        if (rr && scrollRest !== null) {
            const target = scrollRest + scrollQ.d;
            const whole = flip ? target : Math.round(target);
            writeScroll(rr, whole);
            if (o.vertical()) fy = whole - target;
            else fx = whole - target;
        }
        for (const [el, t] of seats) {
            const x = t.x.d + fx;
            const y = t.y.d + fy;
            if (x !== 0 || y !== 0) el.style.translate = `${x.toFixed(3)}px ${y.toFixed(3)}px`;
            else if (el.style.translate) el.style.removeProperty("translate");
            const cut = -t.cw.d;
            if (cut > 0) el.style.clipPath = o.vertical() ? `inset(0 0 ${cut.toFixed(3)}px 0)` : flip ? `inset(0 0 0 ${cut.toFixed(3)}px)` : `inset(0 ${cut.toFixed(3)}px 0 0)`;
            else if (el.style.clipPath) el.style.removeProperty("clip-path");
        }
        for (const [el, t] of kept) el.style.translate = `${t.x.d.toFixed(3)}px ${t.y.d.toFixed(3)}px`;
        for (const t of order) {
            t.tx = t.x.d;
            t.ty = t.y.d;
            t.el.style.translate = `${t.tx}px ${t.ty}px`;
        }
        const vert = o.vertical();
        // The boundary between two neighbours is the painted edge of the one carried by
        // it: the trailing region's start edge, else the leading region's end edge.
        // a paints before b on the axis. The run yields to its neighbour on either side, so
        // the boundary is the neighbour's facing edge: b's near edge when a is the run,
        // a's far edge otherwise. A region mounted in this travel has painted nothing
        // to keep, so it yields where it overlaps the run's painted box: laid out at its new
        // place while the run is carried from its old one, it cut the run's last seat
        // (p3-region-fine, 15 px). It shows as the run moves off it.
        const lo = (t: RegionTrack) => (vert ? t.cy - t.h / 2 + t.ty : t.cx - t.w / 2 + t.tx);
        const hi = (t: RegionTrack) => (vert ? t.cy + t.h / 2 + t.ty : t.cx + t.w / 2 + t.tx);
        const boundary = (a: RegionTrack, b: RegionTrack): number =>
            a.key === "layers" ? (b.fresh ? Math.max(lo(b), hi(a)) : lo(b)) : a.fresh ? Math.min(hi(a), lo(b)) : hi(a);
        order.forEach((t, i) => {
            const lane = { ...Pd };
            const prev = order[i - 1];
            const next = order[i + 1];
            if (vert) {
                if (prev) lane.t = Math.max(lane.t, boundary(prev, t));
                if (next) lane.b = Math.min(lane.b, boundary(t, next));
            } else {
                if (prev) lane.l = Math.max(lane.l, boundary(prev, t));
                if (next) lane.r = Math.min(lane.r, boundary(t, next));
            }
            clipTo(t, lane, Math.min(R, H / 2));
        });
        // Content: one window, w(x) = clamp(1 − x / 0.55). For a posture change
        // the summary reads w(e) and the run w(1 − e); for a content change the leaving
        // face reads w(f) and the entering face w(1 − f). Under reduced motion (R-11) the
        // coordinate is a linear 100 ms clock and each face fades across the whole of it.
        const reduce = o.reducedMotion();
        const win = reduce ? (x: number) => clamp01(1 - x) : w;
        for (const face of faces) {
            let op: number;
            if (face.q) face.el.style.translate = `${face.q.x.d.toFixed(3)}px ${face.q.y.d.toFixed(3)}px`;
            if (face.el === openFace && postureTravel) op = win(1 - e);
            else if (face.el === closedFace && postureTravel) op = win(e);
            else if (face.role === "leave") op = face.from * win(f);
            else {
                // The entering window; an early face reads the same window from the start
                // of the exchange (1 at f = 0.55) instead of from 0.45 on.
                // Under a dip a joining seat waits out the moved seats' fade and comes in with
                // their return, so no two inks cross. A face returned to goes on from what it shows.
                const inW = face.early && !reduce ? clamp01(f / W_END) : dip && !face.q ? clamp01((dip.ms - 100) / 100) : win(1 - f);
                op = clamp01(face.from + (1 - face.from) * inW);
                // The entering face arrives over 8 px from the side it lives on.
                if (face.dir && !reduce) {
                    const off = face.dir * ENTER_PX * (1 - inW);
                    face.el.style.translate = o.vertical() ? `0 ${off.toFixed(3)}px` : `${off.toFixed(3)}px 0`;
                }
            }
            // The leaving face does not move: it is held where it painted against its
            // region's carry, and only the plate's moving edge cuts it (R-4, C-1).
            if (face.role === "leave" && face.region !== undefined) {
                const t = regions.get(face.region);
                if (t) face.el.style.translate = `${((face.d0x ?? 0) - t.tx - (face.seat?.x.d ?? 0)).toFixed(3)}px ${((face.d0y ?? 0) - t.ty - (face.seat?.y.d ?? 0)).toFixed(3)}px`;
            }
            face.el.style.opacity = op.toFixed(4);
        }

        // An in-flow dock: its following neighbours track the painted bottom edge.
        if (inFlow && !o.vertical()) {
            const mb = edge.b.d;
            if (Math.abs(mb) > 0.01) {
                el.style.marginBlockEnd = `${mb}px`;
                wroteMargin = true;
            } else if (wroteMargin) {
                el.style.removeProperty("margin-block-end");
                wroteMargin = false;
            }
        }
    }

    function rest(): void {
        const el = root();
        const plate = o.plate.value;
        travelling = false;
        if (postureTravel) {
            postureTravel = false;
            el?.style.removeProperty("--dock-morph-t");
        }
        e = lastPosture ? 1 : 0;
        writeExpandT();
        if (plate) {
            plate.style.removeProperty("inset");
            plate.style.removeProperty("border-radius");
        }
        if (capPlate) {
            capPlate.style.removeProperty("inset");
            capPlate.style.removeProperty("border-radius");
        }
        for (const [el, t] of seats) {
            el.style.removeProperty("translate");
            el.style.removeProperty("clip-path");
            t.cw.d = t.cw.v = 0;
        }
        for (const el of kept.keys()) el.style.removeProperty("translate");
        kept.clear();
        if (dip) {
            for (const s of dip.seats.keys()) s.style.removeProperty("opacity");
            dip = null;
        }
        const rr = runEl();
        if (rr && scrollRest !== null) writeScroll(rr, scrollRest);
        scrollRest = null;
        scrollQ.d = scrollQ.v = 0;
        eases.clear();
        const landed = scrollLand;
        scrollLand = null;
        for (const t of regions.values()) {
            t.el.style.removeProperty("translate");
            t.el.style.removeProperty("clip-path");
            t.tx = t.ty = 0;
            t.clipped = t.fresh = false;
        }
        for (const face of faces) clearFace(face);
        faces = [];
        if (wroteMargin) {
            el?.style.removeProperty("margin-block-end");
            wroteMargin = false;
        }
        el?.removeAttribute("data-morphing");
        el?.removeAttribute("data-carried");
        o.moving.value = false;
        const cbs = settleCbs.splice(0);
        for (const cb of cbs) cb();
        landed?.();
    }

    function onSettle(cb: () => void): void {
        if (raf === null && !travelling) cb();
        else settleCbs.push(cb);
    }

    /** An observer delivery after a sync has already read this layout (the posture watch syncs
     *  before the flush, the class change resizes the root, and the delivery lands in that frame) compares
     *  each entry's own border-box size, which the entry carries, with the box that sync holds, and
     *  returns when they are equal: no layout is read for it. */
    let syncedSinceRo = false;
    /* A region's size is held only when the last sync read it; a sync that moved no
       box reads none, and a delivery that later restores the size it held then is a change of
       the run's room. */
    let regionsHeld = false;
    function heldOf(el: Element): { w: number; h: number } | null {
        if (el === root() && layout) return { w: layout.r - layout.l + 2 * layoutShed, h: layout.b - layout.t };
        if (regionsHeld) for (const t of regions.values()) if (t.el === el) return { w: t.w, h: t.h };
        const st = seats.get(el as HTMLElement);
        return st ? { w: st.w, h: st.h } : null;
    }
    function heldSize(en: ResizeObserverEntry): boolean {
        const b = en.borderBoxSize?.[0];
        if (!b) return false;
        const held = heldOf(en.target);
        return held !== null && Math.abs(b.inlineSize - held.w) <= 0.5 && Math.abs(b.blockSize - held.h) <= 0.5;
    }
    function onResize(entries: ResizeObserverEntry[]): void {
        const synced = syncedSinceRo;
        syncedSinceRo = false;
        if (synced && entries.every(heldSize)) return;
        sync("ro");
    }
    let resized = false;
    let shown = false;
    let resizeFrame: number | null = null;
    /* 11.1.3's toolbar-resize cure, in the carrier's form: at rest a window
       resize reads nothing; it marks the box stale. A travel asked later reads the stale box
       once, before the posture changes (`exchange`), so it starts from where the dock now
       stands; through a travel a resize retargets as before (R-1, C2-17). A font that
       loads reaches the carrier only as a change of box its observers see. */
    let stale = false;
    function onWindowResize(): void {
        if (raf === null && !travelling) {
            stale = true;
            return;
        }
        resized = true;
        if (resizeFrame !== null) cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(() => {
            sync("resize");
            resizeFrame = requestAnimationFrame(() => {
                resized = false;
                resizeFrame = null;
            });
        });
    }
    /** The page can move a dock with no resize (a block above it, a font, a scroll under a sticky
     *  dock): all that is held in the page's px goes with it, so nothing is carried from the place it
     *  left. A change of the seats is seen after it has happened, and it can move the dock too. A root
     *  whose growth from its start, its middle or its end does not say where it stands is read once
     *  more at its old size and in its old posture: that is where it stood. The read ends no
     *  transition of the root's: it writes lengths over `auto` only, and what the posture eases
     *  turns back and forth at the value it shows. */
    function followPage(el: HTMLElement): void {
        const was = layout;
        if (!was) return;
        readLayer(el, false);
        let b = rectOf(el);
        const w = was.r - was.l + 2 * layoutShed;
        const h = was.b - was.t;
        const dw = b.r - b.l - w;
        const dh = b.b - b.t - h;
        const holds = (d: number, s: number) => [0, 0.5, 1].some((k) => Math.abs(d + k * s) <= 0.5);
        if (holds(b.l + layoutShed - was.l, dw) && holds(b.t - was.t, dh)) return;
        if (Math.abs(dw) > 0.5 || Math.abs(dh) > 0.5) {
            const css = el.style.cssText;
            const cls = el.className;
            el.classList.toggle("expanded", lastPosture);
            el.classList.toggle("collapsed", !lastPosture);
            el.style.cssText = `${css};box-sizing:border-box;width:${w}px;min-width:${w}px;height:${h}px;min-height:${h}px`;
            b = rectOf(el);
            el.style.cssText = css;
            el.className = cls;
        }
        const x = b.l + layoutShed - was.l;
        const y = b.t - was.t;
        layout = { l: was.l + x, t: was.t + y, r: was.r + x, b: was.b + y };
        for (const t of regions.values()) (t.cx += x), (t.cy += y);
        for (const t of seats.values()) (t.ox += x), (t.oy += y);
        for (const r of [...pendingLeaves.map((p) => p.rect), ...faces.flatMap((f) => f.ret ?? [])]) (r.l += x), (r.r += x), (r.t += y), (r.b += y);
    }
    /** The box read where a travel is asked, before it: a stale one at layout, with no travel. */
    function readStale(): void {
        const el = root();
        if (el && layout && !stale) return followPage(el);
        if (raf !== null || travelling) return;
        stale = false;
        resized = true;
        sync("resize");
        resized = false;
    }
    onMounted(() => {
        window.addEventListener("resize", onWindowResize);
        // The mount's read is the first frame's, ahead of the `shown` frame.
        requestAnimationFrame(() => sync("mount"));
        requestAnimationFrame(() => {
            shown = true;
        });
        if (typeof ResizeObserver === "undefined") return;
        ro = new ResizeObserver(onResize);
        const el = root();
        if (el) ro.observe(el);
        for (const { el: r } of o.regions()) if (r) ro.observe(r);
        for (const seat of seats.keys()) ro.observe(seat);
        // The content observer (R-1's one trigger per fact): a seat's current mark or the
        // seat set changes in a task, and its record arrives as a microtask, before the
        // next frame, so the change is read before any frame paints it.
        const run = o.run?.value;
        if (run && typeof MutationObserver !== "undefined") {
            mo = new MutationObserver((recs) => {
                // The run's mark drawn or taken off is no change of content.
                if (recs.every(isMarkRecord)) return;
                const el = root();
                if (el) followPage(el);
                onRunRecords(recs);
                // A seat that comes or goes after a resize travels, from the place read above.
                if (travelling) stale = false;
                sync("content");
            });
            mo.observe(run, { attributes: true, attributeFilter: ["aria-current"], childList: true, subtree: true });
        }
    });
    onBeforeUnmount(() => {
        window.removeEventListener("resize", onWindowResize);
        if (resizeFrame !== null) cancelAnimationFrame(resizeFrame);
        ro?.disconnect();
        mo?.disconnect();
        if (raf !== null) cancelAnimationFrame(raf);
    });

    /** R-3 (C-5): a control that joins the open run enters on the entering window, and one
     *  the host removes is held where it painted, inert and out of flow, and leaves on the
     *  leaving window; it goes from the DOM with the landing. The records arrive as a
     *  microtask after the host's patch, before any frame paints the change. A move (the
     *  same node removed and added) is neither. A folded dock's run has no box: nothing. */
    function onRunRecords(recs: MutationRecord[]): void {
        const run = runEl();
        if (!run || !shown || !o.expanded() || run.offsetParent === null) return;
        const joined: HTMLElement[] = [];
        let any = false;
        for (const rec of recs) {
            if (rec.type !== "childList" || rec.target !== run) continue;
            for (const n of rec.removedNodes) {
                if (!(n instanceof HTMLElement) || ghosts.has(n) || n.parentNode === run || !isRunSeat(n)) continue;
                const t = seats.get(n);
                if (!t) continue;
                // Where it painted: the run's origin at the last read (read now, the run is
                // already laid out for the new set) plus its region's translate as written.
                const lane = regions.get("layers");
                const l = t.ox + (lane ? lane.tx : 0) + t.rx - (run.scrollLeft - t.sx) + t.x.d;
                const tp = t.oy + (lane ? lane.ty : 0) + t.ry - (run.scrollTop - t.sy) + t.y.d;
                const inline = Number.parseFloat(n.style.opacity);
                const from = Number.isFinite(inline) ? inline : 1;
                ghosts.add(n);
                n.setAttribute("data-dock-leaving", "");
                n.setAttribute("aria-hidden", "true");
                n.inert = true;
                n.style.position = "absolute";
                n.style.margin = "0";
                n.style.pointerEvents = "none";
                n.style.opacity = String(from);
                n.style.transition = "none";
                // Out of the run: the run's scroll port is laid out for the new set already and
                // cut a seat removed at its end in the first row. Its lane is the run's region.
                (run.parentElement ?? run).appendChild(n);
                pendingLeaves.push({ el: n, region: "layers", rect: { l, t: tp, r: l + t.w, b: tp + t.h }, regionCx: 0, regionCy: 0 });
                faces.push({ el: n, from, role: "leave", placed: false, ghost: true });
                any = true;
            }
            for (const n of rec.addedNodes) {
                if (!(n instanceof HTMLElement) || ghosts.has(n) || seats.has(n) || n.parentNode !== run || !isRunSeat(n)) continue;
                joined.push(n);
            }
        }
        for (const n of joined) {
            // The loop owns its opacity for the travel; a seat's own opacity transition
            // would lag every write.
            n.style.transition = "none";
            n.style.opacity = "0";
            faces.push({ el: n, from: 0, role: "enter", placed: false, early: travelling });
            any = true;
        }
        if (any) {
            if (!travelling) {
                u = 1;
                uv = 0;
            }
            travelling = true;
        }
    }

    function postureFaces(open: HTMLElement | null | undefined, closed: HTMLElement | null | undefined): void {
        openFace = open ?? null;
        closedFace = closed ?? null;
    }

    /* The run's offset, written by the carrier alone. The run
       composable reads where a seat rests and when a hand holds the run; it never writes. */
    function aimScroll(to: number, land?: () => void): void {
        const r = runEl();
        const el = root();
        if (!r || !el) {
            land?.();
            return;
        }
        const from = scrollRest !== null ? scrollRest + scrollQ.d : readScroll(r);
        // A retarget hands the travel over: the landing it replaces is not called.
        scrollLand = land ?? null;
        eases.delete(scrollQ);
        scrollRest = to;
        scrollQ.d = from - to;
        // From the current place and velocity, one whole leg.
        scrollQ.v = legFloor(scrollQ.d, scrollQ.v);
        if (o.reducedMotion()) {
            scrollQ.v = 0;
            // R-11: in a posture travel the offset is seated with the geometry while the face fades.
            const clock = postureTravel ? null : reducedClock(r);
            if (clock) eases.set(scrollQ, { d0: scrollQ.d, clock, ms: 0, last: null });
            else scrollQ.d = 0;
        }
        if (scrollQ.d === 0 && scrollQ.v === 0 && raf === null && !travelling) {
            writeScroll(r, to);
            scrollRest = null;
            scrollLand = null;
            land?.();
            return;
        }
        // A glide of the offset alone is no travel of the dock (a fold, an open, a change of its
        // seats): it sets no `data-morphing`, so the click guard holds no click for it and a
        // press the run carried to rest under the pointer chooses its seat. The run composable
        // holds the snap for it (`holdSnap`).
        start(false);
    }
    function haltScroll(): void {
        const r = runEl();
        if (!r || scrollRest === null) return;
        // The offset the engine shows, which drops the loop's fraction: a halt moves nothing. The
        // loop then has no offset to write, so the hand or the wheel that stopped it moves the run.
        writeScroll(r, readScroll(r));
        scrollRest = null;
        scrollQ.d = scrollQ.v = 0;
        eases.delete(scrollQ);
        scrollLand = null;
    }
    function seatScroll(to: number): void {
        const r = runEl();
        if (!r) return;
        eases.delete(scrollQ);
        scrollLand = null;
        scrollQ.d = scrollQ.v = 0;
        if (scrollRest !== null) scrollRest = to;
        writeScroll(r, to);
    }

    const body: DockBody = { postureFaces, exchange, sync, onSettle, moving: o.moving, aimScroll, haltScroll, seatScroll, scrollTravels: () => scrollRest !== null };
    provide(DOCK_BODY_KEY, body);
    return body;
}
