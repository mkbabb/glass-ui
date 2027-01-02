// The dock's travel: a fold, an open, a piece parting, a change of the seats.
//
// The glass is one layer for the whole group, cut to one path (outline.ts): the dock's own
// capsule and, beside it, a capsule for each region that stands apart. While the group moves,
// every end rides one spring (playTravel) and the path is drawn from where the ends are, so two
// pieces part and join as one shape with a neck, and one blur lies under them all. A piece that
// is joined at rest is the round end of the piece beside it.
//
// The seats stand where they are laid. The run is cut by its piece's own capsule, so the
// glass's edge passes over each seat as it comes in, and what stands beside the run rides with
// its piece by `translate`.
//
// The dock is laid out where it lands on the first frame. What is read is read there, and the
// browser plays the rest; at the landing every style written here comes off.
import { onBeforeUnmount, onMounted, type Ref } from "vue";
import { playTravel, REDUCED, shift, type Course, type Part, type Read, type Share, type Travel } from "../../../composables/motion/morph/playTravel";
import { DOCK_PIECE_SELECTOR, DOCK_SEAT_ATTR } from "../constants";
import { createDockStill } from "./dockStill";
import { outline, type Box } from "./outline";
import { boxesOf, readFit, readRoom } from "./useDockFit";
import type { DockPort } from "./useDockRun";
import { isMarkRecord } from "./useDockRunMark";

type Point = [number, number];
type Region = "start" | "end" | "capsule";
type Piece = Region | "glass";
const FADE = "cubic-bezier(0.4, 0, 0.6, 1)";
/** The layer's room past the outline, px: the blur near an end reads what lies past it. */
const ROOM = 32;
/** Chromium cuts a blur by `clip-path` everywhere but inside a rounded parent that clips, where it
 *  shows as far as the path's box; there and in Firefox a mask of the same path cuts it. Safari
 *  cuts it by `clip-path` alone, and does not animate `d`. */
const MASKED = typeof CSS !== "undefined" && !!CSS.supports?.("d", 'path("M0 0")');
/** A radius no dock reaches: the end of a dock of one line. */
const ROUND = 9999;

export interface UseDockGlassOptions {
    root: Ref<HTMLElement | null>;
    glass: Ref<HTMLElement | null>;
    /** The path of the layer's mask, where the engine needs one. */
    mask: Ref<SVGPathElement | null>;
    /** The run's frame, and the two faces in it. */
    frame: Ref<HTMLElement | null>;
    run: Ref<HTMLElement | null>;
    summary: Ref<HTMLElement | null>;
    start: Ref<HTMLElement | null>;
    end: Ref<HTMLElement | null>;
    capsule: Ref<HTMLElement | null>;
    expanded: () => boolean;
    vertical: () => boolean;
    reduced: () => boolean;
    moving: Ref<boolean>;
    /** The run's offset, which rests anew where its seats change (useDockRun.ts). */
    port: DockPort;
    /** The seats have set out, or are followed: what glides between them goes with them. */
    sent: () => void;
}
export interface DockGlass {
    /** Before the posture's patch: where everything is drawn now. */
    arm(): void;
    /** After it: travel there. */
    go(): void;
    /** The run goes to another seat, or a seat's length changed (`sized`): true where the seats
     *  now travel there. */
    again(sized?: boolean): boolean;
    /** The run stops: seats on their way to another offset stop where they are drawn, and the
     *  offset is the one that lays them there. Where no one offset does, as with a place put in the
     *  middle or a row that moves itself, they go on, but for a `hand` that takes the run: under it the dock stands as it is
     *  drawn, until `resume`. */
    halt(hand?: boolean): void;
    /** A hand presses: a dock that opens again in the middle of its fold closes a little further first, over
     *  the place under the hand, so it stands as it is drawn, until `resume`. */
    stand(): void;
    /** The hand has let go: what stood under it goes on to its place. */
    resume(): void;
    onSettle(cb: () => void): void;
    /** Land now: the reader asked for less motion while it travelled. */
    finish(): void;
}

/** The scene: where the glass and what it holds are laid, in the dock's own frame. */
interface Scene {
    /** The dock's own piece ("glass") and each region's that stands apart, along the dock. */
    pieces: Map<Piece, Box>;
    /** The radius of an end: one row's, where the dock is open to more than one line. */
    corner: number;
    boxes: Map<HTMLElement, Box>;
    seats: Set<HTMLElement>;
    /** What the dock is placed in, outward: each box in the frame of the next. */
    hosts: Box[];
    /** How far what holds the dock was scrolled as it was read. */
    scrolled: Point;
    /** How far the run was scrolled as its seats were read. */
    port: number;
}

export function useDockGlass(o: UseDockGlassOptions): DockGlass {
    let rest: Scene | null = null;
    let travel: Travel | null = null;
    let fades: Animation[] = [];
    /** The fades of seats that join or leave, or come as the dock opens, which play through another
     *  change of the seats. */
    let passing: Animation[] = [];
    /** Undo for each inline style written for the travel. */
    let undo: Array<() => void> = [];
    let ghosts: HTMLElement[] = [];
    let armed: Map<HTMLElement, number> | null = null;
    let posture = o.expanded();
    /** The travel moves the seats and nothing else. */
    let alone = false;
    /** How far the run was scrolled as the reader last saw it, read before a change is laid. */
    let shownAt = 0;
    let settled: Array<() => void> = [];
    const still = createDockStill(() => o.root.value, () => o.run.value, () => o.summary.value);
    /** A side dock folded where its chosen seat stands. */
    const standing = (): boolean => !posture && still.on();

    /** How many px of the screen one px of the dock's layout is: its zoom, and the scale of a host
     *  that grows as it opens (a dialog), which the glass must not be cut to. Read along the dock's
     *  longer side, where a small scale shows; under 1 px apart, the two are the layout's rounding. */
    function scaleOf(root: HTMLElement): number {
        const zoom = (root as HTMLElement & { currentCSSZoom?: number }).currentCSSZoom ?? 1;
        const { width, height } = root.getBoundingClientRect();
        const [seen, laid] = height > width ? [height, root.offsetHeight * zoom] : [width, root.offsetWidth * zoom];
        return laid > 0 && Math.abs(seen - laid) > 1 ? (zoom * seen) / laid : zoom;
    }
    /** A box in the frame the dock is placed in, so neither a scroll nor a zoom reads as a move. */
    function boxOf(el: Element, host: Element | null = o.root.value!.offsetParent): Box {
        const z = scaleOf(o.root.value!);
        const r = el.getBoundingClientRect();
        const at = host?.getBoundingClientRect();
        const [x, y] = at && host ? [at.left - host.scrollLeft * z, at.top - host.scrollTop * z] : [0, 0];
        return [(r.left - x) / z, (r.top - y) / z, (r.right - x) / z, (r.bottom - y) / z];
    }
    function hostsOf(): Box[] {
        const out: Box[] = [];
        for (let h = o.root.value!.offsetParent; h instanceof HTMLElement && h !== document.body; h = h.offsetParent) out.push(boxOf(h, h.offsetParent));
        return out;
    }
    function scrolledTo(): Point {
        const by: Point = [0, 0];
        for (let el = o.root.value!.parentElement; el; el = el.parentElement) (by[0] += el.scrollLeft), (by[1] += el.scrollTop);
        return by;
    }
    /** How far the dock's own change moved the frame it is read in: a wrapper as wide as its dock,
     *  which the page centres or holds by its far side, moves its near side as it grows, by no more
     *  than it grew. A longer move is the page's own doing, and so is any along an axis that was
     *  scrolled since the last reading (a sticky wrapper goes with the scroll): neither is travelled. */
    function carried(was: Scene, to: Scene): Point {
        const by: Point = [0, 0];
        to.hosts.forEach((now, i) => {
            const then = was.hosts[i];
            if (then)
                for (const k of [0, 1] as const) {
                    if (Math.abs(to.scrolled[k] - was.scrolled[k]) > 0.5) continue;
                    const [grown, moved] = [now[k + 2]! - now[k]! - then[k + 2]! + then[k]!, now[k]! - then[k]!];
                    if (moved >= Math.min(-grown, 0) - 1 && moved <= Math.max(-grown, 0) + 1) by[k] += moved;
                }
        });
        return by;
    }
    const axis = (): 0 | 1 => (o.vertical() ? 1 : 0);
    const along = (): "scrollTop" | "scrollLeft" => (o.vertical() ? "scrollTop" : "scrollLeft");
    /** The pieces of the scenes, in order along the page. */
    function order(...scenes: Scene[]): Piece[] {
        const all: Piece[] = ["start", "glass", "end", "capsule"];
        if (!o.vertical() && getComputedStyle(o.root.value!).direction === "rtl") all.reverse();
        return all.filter((key) => scenes.some((s) => s.pieces.has(key)));
    }
    /** The round end of a piece, as deep as the dock: where a piece beside it is joined. */
    function endOf(b: Box, k: 0 | 1, first: boolean): Box {
        const deep = Math.min(b[3 - k]! - b[1 - k]!, b[k + 2]! - b[k]!);
        const end: Box = [...b];
        if (first) end[k + 2] = b[k]! + deep;
        else end[k] = b[k + 2]! - deep;
        return end;
    }
    function measure(): Scene {
        const root = o.root.value!;
        const k = axis();
        const glass = boxOf(root);
        const scene: Scene = { pieces: new Map([["glass", glass]]), corner: ROUND, boxes: new Map(), seats: new Set(), hosts: hostsOf(), scrolled: scrolledTo(), port: o.run.value?.[along()] ?? 0 };
        for (const el of [o.start.value, o.end.value, o.capsule.value, o.run.value, o.summary.value])
            if (el && el.getClientRects().length > 0) scene.boxes.set(el, boxOf(el));
        const shed = !posture ? 0 : Number.parseFloat(root.style.getPropertyValue("--_dock-shed")) || 0;
        glass[k] += shed;
        glass[k + 2]! -= shed;
        const joined: Region[] = [];
        for (const key of ["start", "end", "capsule"] as const) {
            const el = o[key].value;
            const b = el && scene.boxes.get(el);
            if (!b || !el.matches(DOCK_PIECE_SELECTOR)) continue;
            if (key === "capsule" && !posture) {
                joined.push(key);
                continue;
            }
            const piece: Box = [...glass];
            [piece[k], piece[k + 2]] = [b[k]!, b[k + 2]!];
            scene.pieces.set(key, piece);
        }
        // The dock's own piece ends one gap before a piece beside it.
        const all = order(scene);
        const at = all.indexOf("glass");
        const gap = Number.parseFloat(getComputedStyle(o.glass.value!).scrollMarginTop) || 0;
        if (at > 0) glass[k] = scene.pieces.get(all[at - 1]!)![k + 2]! + gap;
        if (at < all.length - 1) glass[k + 2] = scene.pieces.get(all[at + 1]!)![k]! - gap;
        // Folded with nothing in it, the dock's own piece is the round end of the piece beside it.
        const face = o.summary.value && scene.boxes.get(o.summary.value);
        const held = [face, ...(["start", "end"] as const).map((key) => !scene.pieces.has(key) && o[key].value && scene.boxes.get(o[key].value))];
        if (!posture && all.length > 1 && held.every((b) => !b || b[k + 2]! - b[k]! < 1)) {
            const near = at > 0 ? all[at - 1]! : all[at + 1]!;
            scene.pieces.set("glass", endOf(scene.pieces.get(near)!, k, at === 0));
        }
        // A side dock's glass closes round its face, which stands at the chosen seat.
        if (standing() && face) {
            const pad = face[1 - k]! - glass[1 - k]!;
            [glass[k], glass[k + 2]] = [face[k]! - pad, face[k + 2]! + pad];
        }
        for (const key of joined) {
            scene.pieces.set(key, scene.pieces.get("glass")!);
            scene.pieces.set(key, beside(scene, order(scene), key)!);
        }
        if (posture && o.run.value)
            for (const s of boxesOf(o.run.value)) {
                scene.boxes.set(s, boxOf(s));
                scene.seats.add(s);
            }
        if (posture) readRow(scene);
        return scene;
    }
    /** Where a piece is while it is joined: the end of its neighbour on the dock's side. */
    function beside(scene: Scene, all: Piece[], key: Piece): Box {
        const [i, at] = [all.indexOf(key), all.indexOf("glass")];
        const near = all.slice(Math.min(i, at), Math.max(i, at) + 1).filter((x) => x !== key && scene.pieces.has(x));
        return endOf(scene.pieces.get(i < at ? near[0]! : near.at(-1)!)!, axis(), i < at);
    }
    function put(name: string, value: string): void {
        const { style } = o.root.value!;
        if (style.getPropertyValue(name) !== value) style.setProperty(name, value);
    }
    /** The open row: more than one line, or a side dock of words, keeps one row's end, and the folded face takes its size. */
    function readRow(scene: Scene): void {
        const root = o.root.value!;
        const [near, far] = o.vertical() ? [0, 2] : [1, 3];
        const leaves = [...root.querySelectorAll(`[${DOCK_SEAT_ATTR}], button, a[href]`)].filter((el) => el.getClientRects().length > 0 && !el.closest("[inert]")).map((el) => boxOf(el));
        if (leaves.length === 0) return;
        const pad = Number.parseFloat(getComputedStyle(root)[o.vertical() ? "paddingLeft" : "paddingTop"]) || 0;
        const glass = scene.pieces.get("glass")!;
        // A side dock wider than a row is high holds words: half its width would draw an oval that cuts them.
        const row = Math.max(...leaves.map((b) => b[3] - b[1]));
        const lines = Math.max(...leaves.map((b) => b[near]!)) >= Math.min(...leaves.map((b) => b[far]!));
        if (lines || (o.vertical() && glass[far]! - glass[near]! > row + 2 * pad + 1)) scene.corner = row / 2 + pad;
        else if (root.offsetParent) put("--_dock-row", `${glass[far]! - glass[near]! - 2 * pad}px`);
    }
    const sizeOf = (el: HTMLElement): string => `${el.offsetWidth} ${el.offsetHeight}`;
    let rootSize = "";
    /** The layer's cut, and its lit edge's: the same line and one 1 px inside it. */
    function cut(pieces: Box[], corner: number, x: number, y: number): [string, string] {
        const at = (inset: number) => outline(pieces, corner, o.vertical(), inset, x, y);
        const outer = at(0);
        return [`path("${outer}")`, `path(evenodd, "${outer}${at(1)}")`];
    }
    /** Lay the folded face at the seat it stands at. A face wider than the dock cannot stand in it,
     *  and that dock folds as a row does. */
    function stand(): void {
        const [root, face, seat] = [o.root.value!, o.summary.value!, still.place()];
        if (!seat) return;
        if (face.scrollWidth > face.clientWidth + 1) {
            root.removeAttribute("data-stands");
            return;
        }
        const [at, frame, own] = [boxOf(seat), boxOf(face.parentElement!), boxOf(face)];
        put("--_dock-at", `${((at[1] + at[3] - own[3] + own[1]) / 2 - frame[1]).toFixed(3)}px`);
    }
    /** Read the dock as it is laid, and draw its glass there. */
    function read(sets = false): Scene {
        const [root, run, glass] = [o.root.value!, o.run.value, o.glass.value!];
        // The readings lay the run at its full length, which would lose where it was scrolled to.
        const scrolled = run?.[along()];
        if (o.vertical()) readRoom(root, run);
        if ((posture || still.on()) && run && run.offsetParent !== null) readFit(root, run, o.vertical());
        if (run && run[along()] !== scrolled) run[along()] = scrolled!;
        if (standing()) stand();
        // The seats are read at the offset their row rests at, so they travel over it with the rest.
        if (posture) o.port.rest(sets);
        rootSize = sizeOf(root);
        const scene = measure();
        put("--_dock-corner", scene.corner === ROUND ? "" : `${scene.corner}px`);
        const [x, y] = boxOf(root);
        const [layer, line] = cut(order(scene).map((key) => scene.pieces.get(key)!), scene.corner, x - ROOM, y - ROOM);
        glass.style.clipPath = layer;
        if (MASKED && o.mask.value) {
            o.mask.value.style.setProperty("d", layer);
            glass.style.mask = `url(#${o.mask.value.parentElement!.id})`;
        }
        glass.style.setProperty("--_dock-line", line);
        glass.setAttribute("data-drawn", "");
        return scene;
    }

    function write(el: HTMLElement, styles: Record<string, string>): void {
        for (const [name, value] of Object.entries(styles)) {
            const was = el.style.getPropertyValue(name);
            el.style.setProperty(name, value);
            undo.push(() => (was ? el.style.setProperty(name, was) : el.style.removeProperty(name)));
        }
    }
    function release(): void {
        travel?.cancel();
        travel = null;
        for (const f of fades) f.cancel();
        fades = [];
        for (const u of undo.reverse()) u();
        undo = [];
    }
    function fade(el: HTMLElement, from: number, to: number, delay: number, duration: number, list = fades): void {
        list.push(el.animate([{ opacity: from }, { opacity: to }], { delay, duration, easing: o.reduced() ? REDUCED.easing : FADE, fill: "both" }));
    }
    /** Reduce Motion: what would travel goes out where it was and comes in where it lands. */
    function dip(el: HTMLElement, dx: number, dy: number, offset: number): void {
        const was = `${dx}px ${dy}px`;
        fades.push(
            el.animate(
                [
                    { opacity: 1, translate: was, easing: REDUCED.easing },
                    { opacity: 0, translate: was, offset },
                    { opacity: 0, translate: "0px 0px", offset, easing: REDUCED.easing },
                    { opacity: 1, translate: "0px 0px" },
                ],
                { duration: REDUCED.duration, fill: "both" },
            ),
        );
    }

    /** Where a box is drawn now, in a travel or at rest. */
    function where(key: unknown, still: Box | null | undefined): { at: Box; v?: number[] } | null {
        const now = travel?.now(key);
        if (now) return { at: now.at as Box, v: now.v };
        return still ? { at: still } : null;
    }

    /** How strongly a seat is drawn now. */
    const seen = (el: HTMLElement): number => {
        const { opacity, visibility } = getComputedStyle(el);
        return visibility === "hidden" ? 0 : Number(opacity);
    };
    /** The run's seats but one, which a group may hold. */
    function leavesOf(el: Element, but: HTMLElement | null): HTMLElement[] {
        return boxesOf(el).flatMap((s) => (s === but ? [] : but && s.contains(but) ? leavesOf(s, but) : [s]));
    }

    function arm(): void {
        const root = o.root.value;
        if (!root || !rest) return;
        if (!travel) rest = measure();
        shownAt = o.port.shown();
        armed = new Map();
        for (const el of [o.run.value, o.summary.value, o.capsule.value])
            if (el) {
                const { opacity, visibility } = getComputedStyle(el);
                armed.set(el, el.getClientRects().length > 0 && visibility !== "hidden" ? Number(opacity) : 0);
            }
        if (still.on() && o.run.value) for (const s of leavesOf(o.run.value, null)) armed.set(s, seen(s));
        // The face that leaves keeps its box through the patch (layers.css): without one for a moment, Chromium
        // ends what plays on its `::before`, a chosen mark on its way with it.
        if (document.timeline) root.setAttribute("data-carried", "");
    }

    /** `grows`: what changed is a length that changes in every frame (`growing`). */
    function go(grows = false): void {
        const root = o.root.value;
        const layer = o.glass.value;
        // Before the first read, and in a document that plays no animations (a test's), the
        // posture is where it lands.
        if (!root || !layer || !rest || !document.timeline) {
            posture = o.expanded();
            if (root && layer && rest) rest = read();
            return;
        }
        const open = o.expanded();
        const swaps = open !== posture;
        posture = open;
        const reduced = o.reduced();
        // A dock grows first and shrinks last, so no seat stands off the glass while it fades.
        const share: Share | undefined = reduced ? (open ? [0, 0.6] : [0.4, 1]) : undefined;
        let was = rest;
        // The seat a folded side dock showed, and the one it shows now.
        const [keptWas, keptOp] = [still.kept(), still.kept() ? seen(still.kept()!) : 0];
        const port = o.run.value;
        const scrolled = port?.scrollTop;
        const chosen = standing() && still.choose();
        if (chosen && !swaps) {
            still.bringIn();
            still.choose();
        }
        const piecesWas = new Map([...was.pieces].map(([key, b]) => [key, where(key, b)!]));
        const boxWas = new Map([...was.boxes].map(([el, b]) => [el, where(el, b)!]));
        // A seat with no course of its own is drawn where its row has got to.
        const row = port && was.boxes.get(port);
        const rowNow = port && boxWas.get(port);
        if (travel && row && rowNow)
            for (const s of was.seats)
                if (!travel.now(s)) boxWas.set(s, { at: was.boxes.get(s)!.map((x, i) => x + rowNow.at[i % 2]! - row[i % 2]!) as Box, v: rowNow.v && [0, 1, 0, 1].map((i) => rowNow.v![i]!) });
        // The run scrolled since its seats were read (the reader, a glide): they are drawn that much on.
        const on = was.port - shownAt;
        const slid = (b: Box) => b.map((x, i) => (i % 2 === axis() ? x + on : x)) as Box;
        if (on !== 0) {
            for (const s of was.seats) boxWas.get(s)!.at = slid(boxWas.get(s)!.at);
            was = { ...was, boxes: new Map([...was.boxes].map(([el, b]) => [el, was.seats.has(el) ? slid(b) : b])) };
        }
        const deepOf = (s: Scene) => (s.pieces.get("glass")![3 - axis()]! - s.pieces.get("glass")![1 - axis()]!) / 2;
        const cornerOf = (s: Scene) => (s.corner === ROUND ? deepOf(s) : s.corner);
        const cornerWas = travel?.now("corner") ?? { at: [cornerOf(was)] };
        const shown = armed;
        armed = null;
        release();
        const to = (rest = read(true));
        o.port.taken();
        // What fades where it stood keeps its place on the screen over the new offset.
        for (const g of ghosts) g.style[axis() ? "top" : "left"] = `${Number.parseFloat(g.style[axis() ? "top" : "left"]) + to.port - shownAt}px`;
        // From here on everything is in the frame as it is now.
        const moved = carried(was, to);
        if (moved.some((n) => n !== 0)) {
            const here = (b: Box) => b.map((x, i) => x - moved[i % 2]!) as Box;
            for (const now of [...piecesWas.values(), ...boxWas.values()]) now.at = here(now.at);
            was = { ...was, pieces: new Map([...was.pieces].map(([key, b]) => [key, here(b)])), boxes: new Map([...was.boxes].map(([el, b]) => [el, here(b)])) };
        }
        // What grows by itself is followed as it is laid, and what was on its way goes on from there.
        if (grows) {
            const on = (now: { at: Box }, from: Box, end: Box | undefined) => void (end && (now.at = now.at.map((x, i) => x + end[i]! - from[i]!) as Box));
            for (const [key, now] of piecesWas) on(now, was.pieces.get(key)!, to.pieces.get(key));
            for (const [el, now] of boxWas) on(now, was.boxes.get(el)!, to.boxes.get(el));
            cornerWas.at[0]! += cornerOf(to) - cornerOf(was);
        }
        const k = axis();
        const courses = new Map<unknown, Course>();
        const parts: Part[] = [];
        /** A part that goes as its own course does. */
        const ride = (el: HTMLElement, end: Box): void => void parts.push({ el, at: (r) => shift(r(el)[0]! - end[0], r(el)[1]! - end[1]) });
        const course = (key: unknown, from: { at: readonly number[]; v?: readonly number[] }, end: readonly number[]): void => void courses.set(key, { from: from.at, to: end, v: from.v });

        // THE GLASS: every end on the spring, and one outline round where they are.
        const all = order(was, to);
        const at = all.indexOf("glass");
        for (const key of all) course(key, piecesWas.get(key) ?? { at: beside(was, all, key) }, to.pieces.get(key) ?? beside(to, all, key));
        course("corner", cornerWas, [cornerOf(to)]);
        const lined = was.corner !== ROUND || to.corner !== ROUND;
        const reach = (i: number, pick: (...x: number[]) => number) => pick(...all.flatMap((key) => [courses.get(key)!.from[i]!, courses.get(key)!.to[i]!]));
        const [l, t] = [reach(0, Math.min) - ROOM, reach(1, Math.min) - ROOM];
        const base = boxOf(root);
        const cuts = new WeakMap<Read, [string, string]>();
        const cutAt = (r: Read) => {
            if (!cuts.has(r)) cuts.set(r, cut(all.map((key) => r(key) as Box), lined ? r("corner")[0]! : ROUND, l, t));
            return cuts.get(r)!;
        };
        parts.push({ el: layer, at: (r) => ({ clipPath: cutAt(r)[0] }) }, { el: layer, pseudo: "::before", at: (r) => ({ clipPath: cutAt(r)[1] }) });
        if (MASKED && o.mask.value) parts.push({ el: o.mask.value, at: (r) => ({ d: cutAt(r)[0] }) });
        /** A part's cut by a piece's own capsule, the part standing at `own`. */
        const inside = (b: readonly number[], own: readonly number[], r: Read): Keyframe => ({
            clipPath: `inset(${[b[1]! - own[1]!, own[2]! - b[2]!, own[3]! - b[3]!, b[0]! - own[0]!].map((n) => `${n.toFixed(2)}px`).join(" ")} round ${lined ? r("corner")[0] : ROUND}px)`,
        });

        // WHAT STANDS BESIDE THE RUN rides with its piece, or its own end. Under Reduce Motion it
        // does not travel. The capsule's seats come and go where they stand, open: its glass parts
        // from the dock and joins it, and passes over them.
        for (const key of ["start", "end", "capsule"] as const) {
            const el = o[key].value;
            const end = el && to.boxes.get(el);
            if (!el || !end) continue;
            // Folded, the capsule is the dock's round end and holds nothing: it is drawn only on its
            // way in and out, not in a travel from one chosen seat to another.
            if (key === "capsule" && !open && !swaps) continue;
            const from = boxWas.get(el);
            const off: Point = from ? [from.at[0] - end[0], from.at[1] - end[1]] : [0, 0];
            if (key === "capsule" && swaps) {
                const [dx, dy] = open ? [0, 0] : off;
                const own = [end[0] + dx, end[1] + dy, end[2] + dx, end[3] + dy];
                courses.set(el, { from: end, to: end });
                parts.push({ el, at: (r) => ({ ...shift(dx, dy), ...(reduced ? {} : inside(r(key), own, r)) }) });
            } else if (reduced) {
                courses.set(el, { from: end, to: end });
                if (!from) fade(el, 0, 1, 0, 150);
                else if (Math.hypot(...off) > 0.5) dip(el, ...off, open ? share![1] : share![0]);
            } else if (to.pieces.has(key)) {
                const side = all.indexOf(key) < at ? k + 2 : k;
                const own = (r: Read): number[] => {
                    const d = [0, 0];
                    d[k] = r(key)[side]! - end[side]!;
                    d[1 - k] = r(key)[1 - k]! - to.pieces.get(key)![1 - k]!;
                    return end.map((x, i) => x + d[i % 2]!);
                };
                parts.push({ el, at: (r) => shift(own(r)[0]! - end[0], own(r)[1]! - end[1]) });
                if (!from) fade(el, 0, 1, 70, 110);
            } else {
                course(el, from ?? { at: end }, end);
                ride(el, end);
                if (!from) fade(el, 0, 1, 0, 120);
            }
        }

        // THE RUN'S FRAME is cut by the dock's own piece, narrowed to the regions inside it.
        const frame = o.frame.value!;
        const laid = boxOf(frame);
        const bound = reduced ? [] : (["start", "end"] as const).flatMap((key) => (o[key].value && to.boxes.has(o[key].value) && !to.pieces.has(key) ? [o[key].value] : []));
        const lane = (r: Read): number[] => {
            const b = [...r("glass")];
            for (const el of bound) {
                const own = r(el);
                if (own[k]! + own[k + 2]! < laid[k]! + laid[k + 2]!) b[k] = own[k + 2]!;
                else b[k + 2] = own[k]!;
            }
            return b;
        };
        parts.push({ el: frame, at: (r) => inside(lane(r), laid, r) });
        // The face that leaves stands where it was drawn; the other is laid where it lands. A side
        // dock's faces both stand where they are laid.
        for (const el of still.on() ? [] : [o.run.value, o.summary.value]) {
            if (!el) continue;
            const from = boxWas.get(el);
            const end = to.boxes.get(el);
            const active = el === (open ? o.run.value : o.summary.value);
            if (!active && from) {
                const host = boxOf(el.parentElement!);
                write(el, { position: "absolute", inset: "auto", left: `${from.at[0] - host[0]}px`, top: `${from.at[1] - host[1]}px`, width: `${from.at[2] - from.at[0]}px`, height: `${from.at[3] - from.at[1]}px`, "box-sizing": "border-box", margin: "0", display: "flex" });
                courses.set(el, { from: from.at, to: from.at });
            } else if (active && end) {
                course(el, !swaps && !reduced && from ? from : { at: end }, end);
                if (!swaps) ride(el, end);
            }
        }
        // A side dock's run is where it is laid throughout, and its seats are drawn from there.
        const laidRun = o.run.value && to.boxes.get(o.run.value);
        if (laidRun && !courses.has(o.run.value)) courses.set(o.run.value, { from: laidRun, to: laidRun });
        // Another place chosen moves the seats alone: glass that stands is not drawn again in every frame.
        alone = !swaps && !reduced && [...courses.values()].every((c) => c.from.every((x, i) => Math.abs(x - c.to[i]!) < 0.5 && Math.abs(c.v?.[i] ?? 0) < 1));
        if (alone) parts.length = 0;
        else write(layer, { inset: "auto", left: `${l - base[0]}px`, top: `${t - base[1]}px`, width: `${reach(2, Math.max) + ROOM - l}px`, height: `${reach(3, Math.max) + ROOM - t}px` });
        // The seats of an open run: what stays glides, what joins or leaves fades where it stands.
        if (open && !swaps) changeSeats(was, to, boxWas, course, parts, reduced);
        // As the dock opens, a row longer than its room comes in from further along it, and shows that it goes
        // on. One that can be seen as the dock folds, or as a fold turns back, goes on from where it is drawn.
        // Places that change in the patch that folds the dock stand where they were drawn, and what joins them waits.
        const seatsNow = !open && swaps && !reduced && port && !still.on() ? boxesOf(port) : [];
        const before = [...was.seats];
        const mixed = seatsNow.length > 0 && (seatsNow.length !== before.length || seatsNow.some((s, i) => s !== before[i]));
        if (mixed) for (const s of seatsNow) if (!was.seats.has(s)) write(s, { visibility: "hidden" });
        const past = open && swaps && !reduced && !still.on() && !shown?.get(port!) ? o.port.further() : 0;
        if (swaps && !reduced && port && courses.has(port))
            for (const s of open ? to.seats : was.seats) {
                const end = open ? to.boxes.get(s)! : (was.boxes.get(s)!.map((x, i) => x + courses.get(port)!.to[i % 2]! - was.boxes.get(port)![i % 2]!) as Box);
                const from = past ? { at: end.map((x, i) => (i % 2 === k ? x - past : x)) } : boxWas.get(s);
                if (!from || !s.isConnected) continue;
                course(s, from, end);
                to.boxes.set(s, end);
                to.seats.add(s);
                const at = mixed ? boxOf(s) : end;
                if (Math.hypot(from.at[0]! - at[0], from.at[1]! - at[1]) > 0.5) ride(s, at);
            }

        // It has come to where it is laid, and the rest is followed with no travel.
        if (grows && !passing.length && [...courses.values()].every((c) => c.from.every((x, i) => Math.abs(x - c.to[i]!) < 0.5 && Math.abs(c.v?.[i] ?? 0) < 30))) {
            release();
            landed();
            return o.sent();
        }

        root.toggleAttribute("data-morphing", swaps || root.hasAttribute("data-morphing"));
        root.setAttribute("data-carried", "");
        o.moving.value = true;
        travel = playTravel(courses, parts, share);
        o.sent();

        if (swaps) {
            // The trade: at once as the dock opens, and when the fold is half done.
            const [first, last] = [piecesWas.get("glass")!.at, to.pieces.get("glass")!];
            const half = open || reduced ? 0 : travel.when((r) => last.every((x, i) => Math.abs(r("glass")[i]! - x) <= Math.abs(first[i]! - x) / 2));
            const [enter, leave] = open ? [o.run.value, o.summary.value] : [o.summary.value, o.run.value];
            const op = (el: HTMLElement | null) => (el && shown?.get(el)) || 0;
            const list = open ? passing : fades;
            if (still.on()) tradeSeats(open, reduced, travel, half, shown);
            else if (leave && !leave.matches(".is-press-keepalive")) fade(leave, op(leave), 0, half, 90, list);
            // The seat's own icon is the folded face, and is there throughout.
            if (still.on() && open && !still.kept()) fade(leave!, op(leave), 0, 0, 90, list);
            if (enter && !(still.on() && (open || still.kept()))) fade(enter, op(enter), 1, half + 45, reduced ? 105 : 120, list);
            const region = o.capsule.value;
            if (region) fade(region, op(region), open ? 1 : 0, open ? (reduced ? 60 : 70) : 0, open && !reduced ? 110 : 90, list);
        }
        // Folded, another place was chosen: its icon comes in where it stands, and the last goes out.
        if (chosen && !swaps) {
            if (keptWas?.isConnected && keptWas !== still.kept() && port?.scrollTop === scrolled) {
                write(keptWas, { visibility: "visible" });
                fade(keptWas, keptOp, 0, 0, 90);
            }
            const face = still.kept() ?? o.summary.value;
            if (face) fade(face, 0, 1, 45, 120);
        }
        land();
    }

    /** A side dock's seats, each where it stands: one comes in as the glass has passed it and goes
     *  out as the glass reaches it. The one the folded dock shows stays as it is; one under a face
     *  that is not its icon goes as the face comes. */
    function tradeSeats(open: boolean, reduced: boolean, move: Travel, half: number, shown: Map<HTMLElement, number> | null): void {
        const k = axis();
        for (const s of leavesOf(o.run.value!, still.kept())) {
            if (s.matches("[data-dock-press-origin]")) continue;
            const b = boxOf(s);
            const under = (r: Read): boolean => r("glass")[k]! <= b[k]! && b[k + 2]! <= r("glass")[k + 2]!;
            const at = reduced ? 0 : move.when((r) => under(r) === open);
            const from = shown?.get(s) ?? (open ? 0 : 1);
            const covered = !open && rest!.pieces.get("glass")![k]! <= b[k]! && b[k + 2]! <= rest!.pieces.get("glass")![k + 2]!;
            const [delay, duration] = open ? [at, 120] : [covered ? half : Math.max(0, at - 90), 90];
            // Open, it comes to the strength it rests at.
            (open ? passing : fades).push(s.animate(open ? [{ opacity: from, offset: 0 }] : [{ opacity: from }, { opacity: 0 }], { delay, duration, easing: reduced ? REDUCED.easing : FADE, fill: "both" }));
        }
    }

    function changeSeats(
        was: Scene,
        to: Scene,
        boxWas: Map<HTMLElement, { at: Box; v?: number[] }>,
        course: (key: unknown, from: { at: readonly number[]; v?: readonly number[] }, end: readonly number[]) => void,
        parts: Part[],
        reduced: boolean,
    ): void {
        const run = o.run.value!;
        const [runFrom, runTo] = [boxWas.get(run)?.at ?? to.boxes.get(run)!, to.boxes.get(run)!];
        const near = (a: Box, b: Box) => Math.abs(a[0] - runFrom[0] - b[0] + runTo[0]) < 1 && Math.abs(a[1] - runFrom[1] - b[1] + runTo[1]) < 1;
        const left = [...was.seats].filter((s) => !s.isConnected);
        const joined = [...to.seats].filter((s) => !was.seats.has(s));
        const wayOf = (at: readonly number[], end: Box, row: readonly number[] = runFrom): Point => [at[0]! - row[0]! - end[0] + runTo[0], at[1]! - row[1]! - end[1] + runTo[1]];
        // A row that goes on as one takes the seats that join it along.
        const stays = [...to.seats].filter((s) => boxWas.has(s));
        const ways = stays.map((s) => wayOf(boxWas.get(s)!.at, to.boxes.get(s)!));
        const mate = ways.every((w) => Math.hypot(w[0] - ways[0]![0], w[1] - ways[0]![1]) < 0.5) ? stays[0] : undefined;
        for (const s of to.seats) {
            const end = to.boxes.get(s)!;
            const from = boxWas.get(s) ?? (mate && !reduced ? { at: end.map((x, i) => x + boxWas.get(mate)!.at[i % 2]! - to.boxes.get(mate)![i % 2]!), v: boxWas.get(mate)!.v } : undefined);
            if (!from) continue;
            const way = wayOf(from.at, end);
            if (Math.hypot(...way) < 0.5) continue;
            if (reduced) {
                dip(s, ...way, 0.5);
                continue;
            }
            // In the dock's frame, as every length is: the next change reads it there (`where`).
            course(s, from, end);
            parts.push({ el: s, at: (r) => shift(...wayOf(r(s), end, r(run))) });
        }
        // What takes the place of what left changes in place.
        for (const s of joined) if (!left.some((l) => near(was.boxes.get(l)!, to.boxes.get(s)!))) fade(s, 0, 1, 0, 120, passing);
        for (const s of left) {
            const b = was.boxes.get(s)!;
            if (joined.some((j) => near(b, to.boxes.get(j)!))) continue;
            s.setAttribute("data-dock-leaving", "");
            s.setAttribute("aria-hidden", "true");
            s.inert = true;
            Object.assign(s.style, { position: "absolute", margin: "0", left: `${b[0] - runFrom[0] + run.scrollLeft}px`, top: `${b[1] - runFrom[1] + run.scrollTop}px` });
            ghosts.push(s);
            run.appendChild(s);
            fade(s, 1, 0, 0, 120, passing);
        }
    }

    /** The travel is over: what it put in goes, and the glass is drawn where the dock is laid. */
    function landed(): void {
        for (const f of passing.splice(0)) f.cancel();
        for (const g of ghosts.splice(0)) g.remove();
        o.root.value?.removeAttribute("data-morphing");
        o.root.value?.removeAttribute("data-carried");
        o.moving.value = false;
        if (standing()) still.bringIn();
        if (o.root.value?.isConnected) rest = read();
        for (const cb of settled.splice(0)) cb();
    }
    function land(): void {
        const mine = travel!;
        void Promise.all([...mine.animations, ...fades, ...passing].map((a) => a.finished)).then(
            () => {
                if (travel !== mine) return;
                // A seat renamed in this frame sets the seats out again, from where they are.
                if (posture && signature(measure()) !== signature(rest!)) {
                    shownAt = o.port.shown();
                    return go();
                }
                release();
                landed();
            },
            () => {},
        );
    }

    /* A change the posture did not make: the seats, a word, the folded face. A room the host
       changes, with the dock's own content as it was, is followed where it is laid. */
    const lengths = (s: Scene, el: HTMLElement): string => {
        const b = s.boxes.get(el);
        return b ? `${Math.round(b[2] - b[0])} ${Math.round(b[3] - b[1])}` : "";
    };
    const signature = (s: Scene): string =>
        [o.start.value, o.end.value, o.capsule.value, o.expanded() ? null : o.summary.value, ...s.seats].map((el) => (el ? lengths(s, el) : "")).join("|") + s.seats.size;
    /** How often in a row each part's width and its height have changed, a tenth of a second apart at most. */
    const runs = [0, 1].map(() => new WeakMap<HTMLElement, { times: number; at: number }>());
    let grewAt = -Infinity;
    /** Whether what changed is a length that changes frame by frame: each that did, for the third
     *  time or more. A word renamed beside a box that grows is a change of its own, and travels. */
    function growing(): boolean {
        const now = performance.now();
        const seats = o.run.value && posture ? boxesOf(o.run.value) : [];
        const order = [...rest!.seats];
        if (seats.length !== order.length || seats.some((s, i) => s !== order[i])) return false;
        let fewest = Infinity;
        for (const el of [o.start.value, o.end.value, o.capsule.value, posture ? null : o.summary.value, ...seats]) {
            const was = el && rest!.boxes.get(el);
            if (!was) continue;
            const is = boxOf(el);
            for (const i of [0, 1]) {
                const by = Math.abs(is[i + 2]! - is[i]! - was[i + 2]! + was[i]!);
                if (by < 0.05) continue;
                const last = runs[i]!.get(el);
                const since = now - (last?.at ?? -Infinity);
                // Twice in one frame is once. A step as long as a word is no growth, however soon the next comes.
                const times = since > 100 || by > 24 ? 1 : last!.times + (since > 4 ? 1 : 0);
                runs[i]!.set(el, { times, at: now });
                fewest = Math.min(fewest, times);
                if (times > 2) grewAt = now;
            }
        }
        return fewest > 2 && now - grewAt <= 100;
    }
    function change(): void {
        const root = o.root.value;
        if (!rest || !root?.isConnected || o.expanded() !== posture) return;
        shownAt = o.port.shown();
        if (travel) {
            if (!root.hasAttribute("data-morphing") || posture) go(growing());
            else if (!settled.includes(change)) settled.push(change);
            return;
        }
        const was = rest;
        if (standing()) {
            // Folded, only its chosen seat and what its face shows are news.
            const [l, , r] = was.pieces.get("glass")!;
            if (l === r) place();
            else if (still.stale()) go();
            else rest = read();
            return;
        }
        const grows = growing();
        const now = read();
        const [a, , b] = was.pieces.get("glass")!.slice(axis());
        const order = [...was.seats];
        rest = a === b || grows || (signature(now) === signature(was) && [...now.seats].every((s, i) => s === order[i])) ? now : was;
        if (rest === was) go();
        else if (grows) o.sent();
    }

    /** The run goes to another seat: its seats set out from where they are drawn for where that leaves
     *  them, with a change of theirs made in the same patch. Under Reduce Motion the run goes there
     *  itself. `sized`: a seat's length may have changed, and where it has they set out the same way,
     *  but for a dock that opens or folds. */
    function again(sized = false): boolean {
        if (!rest || !posture || !o.expanded()) return false;
        if (sized ? o.root.value!.hasAttribute("data-morphing") || signature(measure()) === signature(rest) : !document.timeline || o.reduced()) return false;
        const changed = mo?.takeRecords().length;
        shownAt = o.port.shown();
        const grows = sized && !changed && growing();
        // At rest it is followed.
        if (grows && !travel) {
            rest = read();
            o.sent();
        } else go(grows);
        if (changed) watchAgain();
        return true;
    }
    function halt(hand = false): void {
        const run = o.run.value;
        if (!posture || !travel || !rest?.seats.size || !run || travel.held) return;
        const k = axis();
        const { boxes } = rest;
        const off = (el: HTMLElement) => travel!.now(el)!.at[k]! - boxes.get(el)![k]!;
        const seats = [...rest.seats];
        // How far each is from its place in the row, which can be on its way itself.
        const ways = seats.map((s) => (travel!.now(s) ? off(s) - off(run) : 0));
        const by = ways[0]!;
        // How far the offset can go that way.
        const room = by > 0 ? boxes.get(run)![k]! - Math.min(...seats.map((s) => boxes.get(s)![k]!)) : Math.max(...seats.map((s) => boxes.get(s)![k + 2]!)) - boxes.get(run)![k + 2]!;
        const apart = ghosts.length > 0 || Math.abs(by) > Math.max(0, room) + 1 || ways.some((w) => Math.abs(w - by) > 0.5);
        // Under Reduce Motion nothing takes a held travel on again, and its seats are where they will be.
        const holds = hand && !o.reduced();
        if (apart && !holds) return;
        if (apart || (holds && Math.abs(off(run)) > 0.5)) {
            travel.hold();
            return o.sent();
        }
        // The glass, where it moves too, goes on.
        const over = alone && !passing.length;
        if (over) release();
        else for (const s of seats) travel.end(s);
        run[along()] -= by;
        if (over) landed();
        o.port.taken();
        o.sent();
    }
    function standUnder(): void {
        if (!posture || !travel || travel.held || o.reduced()) return;
        const { v } = travel.now("glass")!;
        if (v[axis()]! <= 0 && v[axis() + 2]! >= 0) return;
        travel.hold();
        o.sent();
    }
    function resume(): void {
        if (!travel?.held) return;
        shownAt = o.port.shown();
        go();
    }

    let ro: ResizeObserver | null = null;
    let mo: MutationObserver | null = null;
    let choices: MutationObserver | null = null;
    let first = 0;
    let watching = 0;
    /** As the run's (`watchAgain`, useDockRun.ts): `change` has read the dock's size itself, so the
     *  observer is taken off it and begins once more in a task of its own. */
    function watchAgain(): void {
        ro?.disconnect();
        window.clearTimeout(watching);
        watching = window.setTimeout(() => o.root.value && ro?.observe(o.root.value));
    }
    /** The dock as it mounts, a folded side dock at its chosen seat. */
    function place(): void {
        if (standing()) {
            read();
            still.choose();
            still.bringIn();
            still.choose();
        }
        rest = read();
    }
    const onWindowResize = (): void => {
        if (rest && !travel) place();
    };
    onMounted(() => {
        if (o.root.value) place();
        first = requestAnimationFrame(() => {
            if (!o.root.value) return;
            place();
            if (typeof ResizeObserver === "undefined") return;
            ro = new ResizeObserver(() => {
                // A travel leaves the root its size, so only a size no read has seen is news.
                if (o.root.value && sizeOf(o.root.value) !== rootSize) change();
            });
            ro.observe(o.root.value);
            mo = new MutationObserver((records) => {
                if (records.some((r) => !isMarkRecord(r) && ![...r.addedNodes, ...r.removedNodes].some((n) => ghosts.includes(n as HTMLElement)))) {
                    change();
                    watchAgain();
                }
            });
            if (o.run.value) mo.observe(o.run.value, { childList: true, subtree: true });
            // Folded, a side dock follows its chosen seat and what its face shows.
            if (still.on()) {
                choices = new MutationObserver(() => standing() && change());
                choices.observe(o.run.value!, { attributes: true, attributeFilter: ["aria-current", "aria-pressed"], subtree: true });
                choices.observe(o.summary.value!, { childList: true, characterData: true, subtree: true });
            }
        });
        window.addEventListener("resize", onWindowResize);
    });
    onBeforeUnmount(() => {
        cancelAnimationFrame(first);
        window.clearTimeout(watching);
        window.removeEventListener("resize", onWindowResize);
        ro?.disconnect();
        mo?.disconnect();
        choices?.disconnect();
        travel?.cancel();
        travel = null;
    });

    const finish = (): void => [...(travel?.animations ?? []), ...fades, ...passing].forEach((a) => a.finish());

    return { arm, go, again, halt, stand: standUnder, resume, finish, onSettle: (cb) => void (travel ? settled.push(cb) : cb()) };
}
