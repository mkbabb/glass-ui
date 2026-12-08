import { nextTick, watch, type Ref } from "vue";
import type { RankedRow } from "./rank";

/* THE RANKED ROWS' MOTION. A query that changes the rows moves them on the press clock: a
 * kept row glides from where it was drawn to its new place, a row that arrives fades in,
 * a row that leaves fades out where it stood (taken out of the flow, so the rows that stay
 * close up under it), a group whose last row leaves fades out whole the same way, the
 * empty row fades in, and the list's block size eases between the two heights. Each
 * change starts from what is on screen, so a query typed mid-glide carries on from there.
 * Under Reduce Motion the rows cross-fade and nothing travels. */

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

/** Takes an element out of the flow where it was drawn, so what follows closes up under it. */
function lift(el: HTMLElement, box: DOMRect): void {
    el.style.position = "absolute";
    el.style.margin = "0";
    el.style.inlineSize = `${box.width}px`;
    el.style.pointerEvents = "none";
    const cb = (el.offsetParent as HTMLElement | null) ?? document.body;
    const at = cb.getBoundingClientRect();
    el.style.insetBlockStart = `${box.top - at.top - cb.clientTop + cb.scrollTop}px`;
    el.style.insetInlineStart = `${box.left - at.left - cb.clientLeft + cb.scrollLeft}px`;
}

function settle(el: HTMLElement): void {
    for (const p of OUT_OF_FLOW) el.style.removeProperty(p);
}

/* The fade each element is in. A fade's end acts only while it is still the element's
 * latest, so a fade a newer query cut short leaves the rows to that query. */
const fades = new WeakMap<HTMLElement, Animation>();

/** The opacity an element is drawn at now, mid-fade or at rest. */
const opacityOf = (el: HTMLElement) =>
    el.getAnimations().length ? Number(getComputedStyle(el).opacity) : 1;

export function useRowMotion(
    rows: Set<RankedRow>,
    query: Ref<string>,
    leaving: (row: RankedRow) => boolean,
): void {
    let rowBoxes = new Map<HTMLElement, DOMRect>();
    let groupBoxes = new Map<HTMLElement, DOMRect>();
    let list: HTMLElement | null = null;
    let listHeight = 0;
    let emptyShown = false;
    let listEase: Animation | null = null;
    // A document without Web Animations (a test DOM) changes the rows at once.
    const moves = () => typeof HTMLElement.prototype.animate === "function";
    const emptyEl = () => list?.querySelector<HTMLElement>('[data-slot="command-empty"]') ?? null;

    // Before the rows change: where everything is drawn now, transforms included.
    watch(
        query,
        () => {
            if (!moves()) return;
            rowBoxes = new Map();
            groupBoxes = new Map();
            list = null;
            for (const row of rows) {
                const el = row.el.value;
                if (!el || !drawnEl(el)) {
                    row.leave.value = false;
                    continue;
                }
                rowBoxes.set(el, el.getBoundingClientRect());
                list ??= el.closest<HTMLElement>('[data-slot="command-list"]');
                const group = groupOf(el);
                if (group && !groupBoxes.has(group) && drawnEl(group)) {
                    groupBoxes.set(group, group.getBoundingClientRect());
                }
                // A drawn row the new query drops stays drawn while it fades out.
                row.leave.value = leaving(row);
            }
            listHeight = list?.getBoundingClientRect().height ?? 0;
            emptyShown = drawnEl(emptyEl());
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
            const was = listHeight;
            const host = list;
            const hadEmpty = emptyShown;
            void nextTick(() => {
                if (!moves()) return;
                const style = host ? getComputedStyle(host) : null;
                const duration = ms(style?.getPropertyValue("--spring-press-duration") ?? "", 280);
                const easing = style?.getPropertyValue("--spring-press").trim() || "ease-out";
                const travel = !matchMedia("(prefers-reduced-motion: reduce)").matches;
                const glide = { duration, easing };
                const fade = { duration, easing: "linear" };

                // Each change starts from what is drawn: the opacity of what is mid-fade.
                const seen = new Map<HTMLElement, number>();
                for (const row of rows) if (row.el.value) seen.set(row.el.value, opacityOf(row.el.value));
                for (const group of groupsBefore.keys()) seen.set(group, opacityOf(group));
                listEase?.cancel();
                listEase = null;

                const leavers: RankedRow[] = [];
                for (const row of rows) {
                    const el = row.el.value;
                    if (!el) continue;
                    for (const a of el.getAnimations()) a.cancel();
                    settle(el);
                    if (!row.leave.value) continue;
                    if (rowsBefore.has(el)) leavers.push(row);
                    else row.leave.value = false;
                }
                for (const group of groupsBefore.keys()) {
                    for (const a of group.getAnimations()) a.cancel();
                    settle(group);
                }

                // A group whose every row leaves goes out whole; a lone leaving row goes alone.
                const staying = new Set<HTMLElement>();
                for (const row of rows) {
                    const el = row.el.value;
                    const group = el && groupOf(el);
                    if (group && !row.leave.value && drawnEl(el)) staying.add(group);
                }
                const goneGroups = new Map<HTMLElement, RankedRow[]>();
                const goneRows: RankedRow[] = [];
                for (const row of leavers) {
                    const group = groupOf(row.el.value!);
                    if (group && groupsBefore.has(group) && !staying.has(group)) {
                        goneGroups.set(group, [...(goneGroups.get(group) ?? []), row]);
                    } else {
                        goneRows.push(row);
                    }
                }
                for (const row of goneRows) lift(row.el.value!, rowsBefore.get(row.el.value!)!);
                for (const [group] of goneGroups) lift(group, groupsBefore.get(group)!);

                // Everything that stays or arrives, from where it was drawn.
                for (const row of rows) {
                    const el = row.el.value;
                    if (!el || row.leave.value || !drawnEl(el)) continue;
                    const before = rowsBefore.get(el);
                    if (!before) {
                        el.animate([{ opacity: 0 }, { opacity: 1 }], fade);
                        continue;
                    }
                    const from = seen.get(el) ?? 1;
                    if (from < 1) {
                        el.animate([{ opacity: from }, { opacity: 1 }], { ...fade, duration: duration * (1 - from) });
                    }
                    const now = el.getBoundingClientRect();
                    const dx = before.left - now.left;
                    const dy = before.top - now.top;
                    if (travel && (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5)) {
                        el.animate([{ translate: `${dx}px ${dy}px` }, { translate: "0 0" }], glide);
                    }
                }
                for (const group of staying) {
                    if (groupsBefore.has(group)) continue;
                    const label = group.querySelector<HTMLElement>(":scope > .command__group-label");
                    label?.animate([{ opacity: 0 }, { opacity: 1 }], fade);
                }
                const empty = emptyEl();
                if (!hadEmpty && drawnEl(empty)) empty.animate([{ opacity: 0 }, { opacity: 1 }], fade);

                // What leaves fades where it stood, then rejoins the flow hidden.
                const out = (el: HTMLElement, done: () => void) => {
                    const from = seen.get(el) ?? 1;
                    const anim = el.animate([{ opacity: from }, { opacity: 0 }], { ...fade, duration: duration * from });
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

                if (host && travel && was > 0) {
                    const now = host.getBoundingClientRect().height;
                    if (Math.abs(now - was) > 0.5) {
                        listEase = host.animate([{ blockSize: `${was}px` }, { blockSize: `${now}px` }], glide);
                    }
                }
            });
        },
        { flush: "post" },
    );
}
