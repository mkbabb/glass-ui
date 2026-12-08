import { nextTick, watch, type Ref, type ShallowRef } from "vue";
import type { RankedRow } from "./rank";

/* THE RANKED ROWS' MOTION. A query that changes the rows moves them on the press clock: a
 * kept row glides from where it was drawn to its new place, a row that arrives fades in,
 * a row that leaves fades out where it stood (taken out of the flow, so the rows that stay
 * close up under it), a group whose last row leaves fades out whole the same way, and the
 * empty row fades in and out the same way. The list is the clip every fade is seen through,
 * so while what leaves fades it keeps the block size it had, then eases to the new one,
 * and a fade never runs where the list no longer shows it. Each change starts from what is
 * on screen, so a query typed mid-glide carries on from there. Under Reduce Motion nothing
 * travels: a kept row whose place changes fades out where it was and in where it lands,
 * and the list takes its new size once what leaves has faded.
 * Only what the list shows moves: a row out of its view before and after leaves, arrives
 * or takes its new place at once, so a long list costs what its view holds.
 *
 * Every pass reads the page in one go and then writes it in one go (and once more for the
 * boxes after the rows that leave are out of the flow): a read after a write lays the
 * page out again, and one such read per row costs a long list a layout per row. */

function ms(value: string, fallback: number): number {
    const v = value.trim();
    if (!v) return fallback;
    const n = parseFloat(v);
    if (!Number.isFinite(n)) return fallback;
    return v.endsWith("ms") ? n : n * 1000;
}

const drawnEl = (el: Element | null | undefined): el is HTMLElement =>
    !!el && el.isConnected && getComputedStyle(el).display !== "none";

const groupOf = (el: HTMLElement) => el.closest<HTMLElement>('[data-slot="command-group"]');

const OUT_OF_FLOW = ["position", "margin", "inline-size", "pointer-events", "inset-block-start", "inset-inline-start"];

/** Where an element that leaves is set, out of the flow, so it stays where it was drawn. */
interface Lift {
    el: HTMLElement;
    width: number;
    top: number;
    left: number;
}

/** Reads where `el`, drawn at `box`, sits in its containing block. A read: no writes. */
function placeOf(el: HTMLElement, box: DOMRect): Lift {
    const cb = (el.offsetParent as HTMLElement | null) ?? document.body;
    const at = cb.getBoundingClientRect();
    return {
        el,
        width: box.width,
        top: box.top - at.top - cb.clientTop + cb.scrollTop,
        left: box.left - at.left - cb.clientLeft + cb.scrollLeft,
    };
}

/** Whether `box` meets the list's view, `view` with its block size set to `extent`. A list
 * not laid out (no width) bounds nothing. */
function inView(box: DOMRect | undefined, view: DOMRect | null, extent: number): boolean {
    if (!box || !view || view.width === 0) return true;
    return box.bottom > view.top && box.top < view.top + extent && box.right > view.left && box.left < view.right;
}

/** Takes an element out of the flow at a place read before. A write: no reads. */
function lift({ el, width, top, left }: Lift): void {
    el.style.position = "absolute";
    el.style.margin = "0";
    el.style.inlineSize = `${width}px`;
    el.style.pointerEvents = "none";
    el.style.insetBlockStart = `${top}px`;
    el.style.insetInlineStart = `${left}px`;
}

function settle(el: HTMLElement): void {
    for (const p of OUT_OF_FLOW) el.style.removeProperty(p);
}

/* The fade each element is in. A fade's end acts only while it is still the element's
 * latest, so a fade a newer query cut short leaves the rows to that query. */
const fades = new WeakMap<HTMLElement, Animation>();

/* The animations this motion started. A new query stops only these: a row's own CSS
 * transitions (its highlight's fill) run on. */
const own = new WeakSet<Animation>();

function play(el: HTMLElement, frames: Keyframe[], timing: KeyframeAnimationOptions): Animation {
    const anim = el.animate(frames, timing);
    own.add(anim);
    return anim;
}

/** The empty row's part in the motion: whether it is fading out, and whether it should. */
export interface EmptyMotion {
    leave: ShallowRef<boolean>;
    /** True when the query now being typed has matches, so a drawn empty row leaves. */
    leaving: () => boolean;
}

export function useRowMotion(
    rows: Set<RankedRow>,
    query: Ref<string>,
    leaving: (row: RankedRow) => boolean,
    empty: EmptyMotion,
): void {
    let rowBoxes = new Map<HTMLElement, DOMRect>();
    let groupBoxes = new Map<HTMLElement, DOMRect>();
    let list: HTMLElement | null = null;
    let listBox: DOMRect | null = null;
    let emptyBox: DOMRect | null = null;
    let listEase: Animation | null = null;
    // A document without Web Animations (a test DOM) changes the rows at once.
    const moves = () => typeof HTMLElement.prototype.animate === "function";
    const emptyEl = () => list?.querySelector<HTMLElement>('[data-slot="command-empty"]') ?? null;

    // Before the rows change: where everything is drawn now, transforms included. Reads
    // only; the leave flags are Vue state, not the page.
    watch(
        query,
        () => {
            if (!moves()) return;
            rowBoxes = new Map();
            groupBoxes = new Map();
            const first = [...rows].find((row) => row.el.value?.isConnected)?.el.value;
            list = first?.closest<HTMLElement>('[data-slot="command-list"]') ?? null;
            listBox = list?.getBoundingClientRect() ?? null;
            const extent = listBox?.height ?? 0;
            const drops: [RankedRow, DOMRect, HTMLElement | null][] = [];
            const kept = new Set<HTMLElement>();
            for (const row of rows) {
                const el = row.el.value;
                const dropped = !!el && leaving(row);
                const group = el ? groupOf(el) : null;
                if (group && el && !dropped) kept.add(group);
                if (!el || !drawnEl(el)) {
                    row.leave.value = false;
                    continue;
                }
                const box = el.getBoundingClientRect();
                rowBoxes.set(el, box);
                if (group && !groupBoxes.has(group) && drawnEl(group)) {
                    groupBoxes.set(group, group.getBoundingClientRect());
                }
                if (dropped) drops.push([row, box, group]);
                else row.leave.value = false;
            }
            // A drawn row the new query drops stays drawn while it fades out, where the list
            // shows it or the group it takes with it; out of view it goes with the render.
            for (const [row, box, group] of drops) {
                const whole = !!group && groupBoxes.has(group) && !kept.has(group);
                row.leave.value =
                    inView(box, listBox, extent) || (whole && inView(groupBoxes.get(group!), listBox, extent));
            }
            const shown = emptyEl();
            emptyBox = drawnEl(shown) ? shown.getBoundingClientRect() : null;
            // A drawn empty row stays drawn while it fades out, as a dropped row does.
            empty.leave.value = !!emptyBox && empty.leaving();
        },
        { flush: "pre" },
    );

    // After: what leaves steps out of the flow where it stood, then everything moves from
    // where it was to where it now is.
    watch(
        query,
        () => {
            const rowsBefore = rowBoxes;
            const groupsBefore = groupBoxes;
            const view = listBox;
            const was = view?.height ?? 0;
            const host = list;
            const emptyBefore = emptyBox;
            void nextTick(() => {
                if (!moves()) return;
                const emptyNow = emptyEl();
                const els: HTMLElement[] = [];
                for (const row of rows) if (row.el.value) els.push(row.el.value);
                els.push(...groupsBefore.keys());
                if (emptyNow) els.push(emptyNow);

                // READ: the clock, and the opacity of whatever this motion has mid-fade.
                const style = host ? getComputedStyle(host) : null;
                const duration = ms(style?.getPropertyValue("--spring-press-duration") ?? "", 280);
                const easing = style?.getPropertyValue("--spring-press").trim() || "ease-out";
                const travel = !matchMedia("(prefers-reduced-motion: reduce)").matches;
                const glide = { duration, easing };
                const fade = { duration, easing: "linear" };
                const seen = new Map<HTMLElement, number>();
                const running = new Map<HTMLElement, Animation[]>();
                for (const el of els) {
                    const now = el.getAnimations().filter((a) => own.has(a));
                    if (!now.length) continue;
                    running.set(el, now);
                    seen.set(el, Number(getComputedStyle(el).opacity));
                }

                // WRITE: this motion's running animations stop, and every lifted element
                // rejoins the flow.
                listEase?.cancel();
                listEase = null;
                for (const anims of running.values()) for (const a of anims) a.cancel();
                for (const el of els) settle(el);

                // Which rows leave: Vue state only.
                const leavers: RankedRow[] = [];
                for (const row of rows) {
                    const el = row.el.value;
                    if (!el || !row.leave.value) continue;
                    if (rowsBefore.has(el)) leavers.push(row);
                    else row.leave.value = false;
                }
                const emptyLeaves = !!emptyNow && !!emptyBefore && empty.leave.value;
                if (empty.leave.value && !emptyLeaves) empty.leave.value = false;

                // READ: the groups that keep a row, and where each leaving thing sits.
                const staying = new Set<HTMLElement>();
                const drawnAfter = new Map<RankedRow, boolean>();
                for (const row of rows) {
                    const el = row.el.value;
                    if (!el || row.leave.value) continue;
                    const shown = drawnEl(el);
                    drawnAfter.set(row, shown);
                    const group = groupOf(el);
                    if (group && shown) staying.add(group);
                }
                const goneGroups = new Map<HTMLElement, RankedRow[]>();
                const goneRows: RankedRow[] = [];
                for (const row of leavers) {
                    const group = groupOf(row.el.value!);
                    if (group && groupsBefore.has(group) && !staying.has(group)) {
                        const inside = goneGroups.get(group);
                        if (inside) inside.push(row);
                        else goneGroups.set(group, [row]);
                    } else {
                        goneRows.push(row);
                    }
                }
                const lifts: Lift[] = [];
                for (const row of goneRows) lifts.push(placeOf(row.el.value!, rowsBefore.get(row.el.value!)!));
                for (const [group] of goneGroups) lifts.push(placeOf(group, groupsBefore.get(group)!));
                if (emptyLeaves) lifts.push(placeOf(emptyNow!, emptyBefore!));

                // WRITE: what leaves steps out of the flow.
                for (const place of lifts) lift(place);

                // READ: where everything that stays or arrives is drawn now, and the view.
                const after = new Map<HTMLElement, DOMRect>();
                for (const [row, shown] of drawnAfter) {
                    if (shown) after.set(row.el.value!, row.el.value!.getBoundingClientRect());
                }
                const arrivingGroups = new Map<HTMLElement, DOMRect>();
                for (const group of staying) {
                    if (!groupsBefore.has(group)) arrivingGroups.set(group, group.getBoundingClientRect());
                }
                const emptyArrives = !emptyLeaves && drawnEl(emptyNow);
                const viewNow = host ? host.getBoundingClientRect() : null;
                const height = viewNow ? viewNow.height : was;
                const shows = (box: DOMRect | undefined) => inView(box, viewNow, viewNow?.height ?? 0);

                // WRITE: the motion.
                for (const [row, shown] of drawnAfter) {
                    if (!shown) continue;
                    const el = row.el.value!;
                    const before = rowsBefore.get(el);
                    const now = after.get(el)!;
                    if (!before) {
                        if (shows(now)) play(el, [{ opacity: 0 }, { opacity: 1 }], fade);
                        continue;
                    }
                    if (!inView(before, view, was) && !shows(now)) continue;
                    const from = seen.get(el) ?? 1;
                    const dx = before.left - now.left;
                    const dy = before.top - now.top;
                    const moved = Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5;
                    if (moved && !travel) {
                        // Out where it was, then in where it lands: the step between the two
                        // places falls at the fade's floor, where nothing is drawn.
                        const there = `${dx}px ${dy}px`;
                        play(
                            el,
                            [
                                { opacity: from, translate: there },
                                { opacity: 0, translate: there, offset: 0.5 },
                                { opacity: 0, translate: "0 0", offset: 0.5 },
                                { opacity: 1, translate: "0 0" },
                            ],
                            fade,
                        );
                        continue;
                    }
                    if (from < 1) {
                        play(el, [{ opacity: from }, { opacity: 1 }], { ...fade, duration: duration * (1 - from) });
                    }
                    if (moved) play(el, [{ translate: `${dx}px ${dy}px` }, { translate: "0 0" }], glide);
                }
                for (const [group, box] of arrivingGroups) {
                    if (!shows(box)) continue;
                    const label = group.querySelector<HTMLElement>(":scope > .command__group-label");
                    if (label) play(label, [{ opacity: 0 }, { opacity: 1 }], fade);
                }
                if (emptyArrives) {
                    const from = emptyBefore ? (seen.get(emptyNow) ?? 1) : 0;
                    if (from < 1) {
                        play(emptyNow, [{ opacity: from }, { opacity: 1 }], { ...fade, duration: duration * (1 - from) });
                    }
                }

                // What leaves fades where it stood, then rejoins the flow hidden. The list
                // holds its size for the longest of these fades.
                let hold = 0;
                const out = (el: HTMLElement, done: () => void) => {
                    const from = seen.get(el) ?? 1;
                    hold = Math.max(hold, duration * from);
                    const anim = play(el, [{ opacity: from }, { opacity: 0 }], { ...fade, duration: duration * from });
                    fades.set(el, anim);
                    const end = () => {
                        if (fades.get(el) !== anim) return;
                        fades.delete(el);
                        done();
                    };
                    // `finished` rejects when a newer query cancels the fade.
                    anim.finished.then(end, end);
                };
                for (const row of goneRows) {
                    const el = row.el.value!;
                    out(el, () => {
                        settle(el);
                        row.leave.value = false;
                    });
                }
                for (const [group, inside] of goneGroups) {
                    out(group, () => {
                        settle(group);
                        for (const row of inside) row.leave.value = false;
                    });
                }
                if (emptyLeaves) {
                    out(emptyNow!, () => {
                        settle(emptyNow!);
                        empty.leave.value = false;
                    });
                }

                // The list's block size. A list that shrinks keeps the size it had while what
                // leaves fades inside it; then it eases to the new size, or under Reduce Motion
                // takes it, where nothing is drawn any more. One that grows eases at once.
                if (host && was > 0 && Math.abs(height - was) > 0.5) {
                    const held = height < was ? hold : 0;
                    const from = `${was}px`;
                    const to = `${height}px`;
                    if (travel && held > 0) {
                        const total = held + duration;
                        listEase = play(
                            host,
                            [
                                { blockSize: from, easing: "linear" },
                                { blockSize: from, offset: held / total, easing },
                                { blockSize: to },
                            ],
                            { duration: total, easing: "linear" },
                        );
                    } else if (travel) {
                        listEase = play(host, [{ blockSize: from }, { blockSize: to }], glide);
                    } else if (held > 0) {
                        listEase = play(host, [{ blockSize: from }, { blockSize: from }], { duration: held });
                    }
                }
            });
        },
        { flush: "post" },
    );
}
