// Which leading columns fit the table's viewport, measured off a hidden ruler, and the
// motion that folds a column away and brings it back.
import { RAFPlayback, SpringProgress } from "@mkbabb/keyframes.js";
import {
    computed,
    nextTick,
    onScopeDispose,
    shallowRef,
    toValue,
    watch,
    type ComputedRef,
    type CSSProperties,
    type MaybeRefOrGetter,
    type Ref,
} from "vue";
import { motionTempo } from "../../../composables/motion/core/motionTempo";
import { readReducedMotion } from "../../../composables/motion/core/useReducedMotion";
import {
    frameStep,
    readReducedClock,
    type ExitClock,
} from "../../../composables/motion/spring/exitClock";
import { springPreset } from "../../../composables/motion/spring/springPresets";
import type { DataTableColumn } from "../types";

export interface UseDataTableFitOptions<T> {
    /** Whether the table folds the columns that do not fit. */
    enabled: MaybeRefOrGetter<boolean>;
    /** Every column, in order, shown or folded. */
    columns: MaybeRefOrGetter<DataTableColumn<T>[]>;
    /**
     * The ruler: out of flow inside the viewport, so its own inline size is the
     * viewport's. Each child with `data-column` carries one column's width; a child with
     * `data-actions` carries the row-actions column.
     */
    ruler: Readonly<Ref<HTMLElement | null>>;
    /** The viewport: the table whose moving columns' cells take each frame. */
    viewport: Readonly<Ref<HTMLElement | null>>;
}

/** Which row a cell sits in: the header's or a body row. */
export type DataTableFoldPart = "head" | "body";

export interface UseDataTableFitReturn<T> {
    /** The columns the table renders: the leading ones that fit, and any column on its way out or in. */
    shown: ComputedRef<DataTableColumn<T>[]>;
    /** The columns that do not fit, in order, reported as their fold starts. */
    folded: ComputedRef<DataTableColumn<T>[]>;
    /** The cell style of a column folding or returning; undefined for a column at rest. */
    foldStyle: (col: DataTableColumn<T>, part: DataTableFoldPart) => CSSProperties | undefined;
    /** The inline size a moving column's content keeps, so it never rewraps; undefined at rest. */
    foldContent: (col: DataTableColumn<T>, part: DataTableFoldPart) => string | undefined;
    /** The `data-fold` a moving column's cells carry, which marks the cells each frame is
     *  written on; undefined at rest. */
    foldSlot: (col: DataTableColumn<T>) => number | undefined;
}

/** A moving column's frame: its width, the share of its insets it keeps, its opacity. */
interface Frame {
    size: number;
    r: number;
    o: number;
}

/** A cell's inline padding and borders, and the inline size its content keeps. */
interface Inset {
    start: number;
    end: number;
    borderStart: number;
    borderEnd: number;
    content: number;
}

/** A column on its way out (`to` 0) or in (`to` 1), or one easing to a new declared width. */
interface Fold {
    slot: number;
    to: 0 | 1;
    /** Its share of its width and its opacity, 0 to 1; for a width, the share of the way. */
    k: number;
    spring: SpringProgress | null;
    clock: (ExitClock & { from: number; elapsed: number }) | null;
    insets: Record<DataTableFoldPart, Inset | null> | null;
    /** The width a column folds from when its declared width changed as it began to. */
    basis?: number;
    /** The width a column eases from to its new declared width. */
    from?: number;
    /** It reached its end on the last frame, so that end has painted; it leaves on this one. */
    ended?: boolean;
}

const inlineSize = (entry: ResizeObserverEntry, box: "border" | "content"): number =>
    (box === "border" ? entry.borderBoxSize : entry.contentBoxSize)?.[0]?.inlineSize ??
    entry.contentRect.width;

const INSET_PROPERTIES = [
    "padding-inline-start",
    "padding-inline-end",
    "border-inline-start-width",
    "border-inline-end-width",
] as const;

/** A cell's own inset, read with the fold's inline insets set aside. */
function readInset(cell: Element | undefined, width: number): Inset | null {
    if (!(cell instanceof HTMLElement)) return null;
    const rendered = cell.getBoundingClientRect().width;
    const written = cell.style.cssText;
    for (const property of INSET_PROPERTIES) cell.style.removeProperty(property);
    const cs = getComputedStyle(cell);
    const px = (value: string) => parseFloat(value) || 0;
    const inset = {
        start: px(cs.paddingInlineStart),
        end: px(cs.paddingInlineEnd),
        borderStart: px(cs.borderInlineStartWidth),
        borderEnd: px(cs.borderInlineEndWidth),
    };
    cell.style.cssText = written;
    const sides = inset.start + inset.end + inset.borderStart + inset.borderEnd;
    return { ...inset, content: Math.max(rendered, width) - sides };
}

/**
 * The ruler measures every column whether or not the table shows it, so hiding a column
 * never changes the measure that hid it. The observer takes sizes from its entries only,
 * and the fold resizes nothing it observes: the ruler is out of flow and as wide as the
 * viewport, whose inline size the fold leaves alone.
 *
 * THE FOLD. A column that stops fitting does not leave in one frame: its width goes to 0
 * and its cells fade on the `dock` spring while the columns before it take the freed
 * width in the same motion, and a column that fits again opens the same way. Its width
 * is at most the room the columns before it leave, so the table never overflows the
 * viewport on the way. Only the change of count moves on the spring; a viewport that
 * resizes moves every width with it, frame for frame. Under reduced motion the same
 * change eases over `--duration-control`, the width with the fade, so nothing cuts.
 * Each frame writes the moving column's width, scaled insets and opacity onto that column's
 * own cells, which carry `data-fold`, as properties no descendant inherits. So a frame
 * renders nothing and restyles only those cells; the rest of the table keeps its style and
 * is laid out again.
 *
 * A shown column whose declared `width` changes eases to the new width on the same clock,
 * and a column that folds as it changes folds from the width it had, so a host that
 * re-declares its widths moves the table as a fold does. The column holds its width from
 * the flush that re-declares it, before that render paints; the ruler's report then gives
 * only the width it eases to and the count, whenever the browser delivers it.
 *
 * While a column moves the viewport carries `data-folding`.
 */
export function useDataTableFit<T>(
    options: UseDataTableFitOptions<T>,
): UseDataTableFitReturn<T> {
    const room = shallowRef(0);
    const actions = shallowRef(0);
    const widths = shallowRef<ReadonlyMap<string, number>>(new Map());
    let observer: ResizeObserver | null = null;
    // Each column's declared width at its last measure, and, while a measure is applied,
    // the width each shown column had before its declared width changed.
    const declaredAt = new Map<string, string | undefined>();
    let declaredFrom: ReadonlyMap<string, number> = new Map();

    function onResize(entries: ResizeObserverEntry[]): void {
        const columns = toValue(options.columns);
        const before = widths.value;
        const rendered = new Set(shown.value.map((col) => col.key));
        const changed = new Map<string, number>();
        const reported = new Set<string>();
        let next: Map<string, number> | null = null;
        for (const entry of entries) {
            const el = entry.target as HTMLElement;
            const key = el.dataset.column;
            if (key !== undefined) {
                next ??= new Map(before);
                const width = inlineSize(entry, "border");
                const declared = columns.find((col) => col.key === key)?.width;
                const old = before.get(key);
                if (
                    count.value !== null &&
                    old !== undefined &&
                    rendered.has(key) &&
                    declaredAt.get(key) !== declared &&
                    Math.abs(width - old) > 0.5
                ) {
                    changed.set(key, old);
                }
                declaredAt.set(key, declared);
                next.set(key, width);
                reported.add(key);
            } else if (el.dataset.actions !== undefined) {
                actions.value = inlineSize(entry, "border");
            } else {
                room.value = inlineSize(entry, "content");
            }
        }
        declaredFrom = changed;
        if (next) widths.value = next;
        if (changed.size) ease(changed);
        declaredFrom = new Map();
        // A column held at its re-declaration that the report does not move lets go.
        let freed = false;
        for (const [key, fold] of Array.from(moving)) {
            if (!isHeld(fold) || !reported.has(key) || changed.has(key)) continue;
            release(key);
            freed = true;
        }
        if (freed) publish();
    }

    function disconnect(): void {
        observer?.disconnect();
        observer = null;
    }

    watch(
        [
            () => toValue(options.enabled),
            options.ruler,
            () => toValue(options.columns).map((col) => `${col.key}\u0000${col.width ?? ""}`).join("\u0001"),
        ],
        ([enabled, ruler]) => {
            disconnect();
            if (!enabled || !ruler || typeof ResizeObserver === "undefined") return;
            observer = new ResizeObserver(onResize);
            observer.observe(ruler);
            for (const child of Array.from(ruler.children)) {
                observer.observe(child, { box: "border-box" });
            }
        },
        { flush: "post", immediate: true },
    );

    /** How many leading columns fit, or null while the fit is off or a column unmeasured. */
    const fits = computed<number | null>(() => {
        const columns = toValue(options.columns);
        if (!toValue(options.enabled) || room.value <= 0) return null;
        let used = actions.value;
        let n = 0;
        for (const col of columns) {
            const width = widths.value.get(col.key);
            if (width === undefined) return null;
            if (n > 0 && used + width > room.value + 0.5) break;
            used += width;
            n += 1;
        }
        return Math.max(Math.min(1, columns.length), n);
    });

    // The count the table shows. Null until the ruler first reports, when every column
    // shows; it then takes the fit at once, since a first measure folds nothing that was
    // seen. It holds through a frame in which a new column is still unmeasured.
    const count = shallowRef<number | null>(null);
    const moving = new Map<string, Fold>();
    const folds = shallowRef<ReadonlyMap<string, Fold>>(new Map());
    const frames = new RAFPlayback();
    let last = 0;

    const cellsOf = (el: HTMLElement, slot: number, part: DataTableFoldPart) =>
        el.querySelectorAll<HTMLElement>(
            `:scope > table > ${part === "head" ? "thead" : "tbody"} > tr > [data-fold="${slot}"]`,
        );
    // Each moving column's last frame. A render takes it, so a cell rendered between two
    // frames (the fold's first, a row a host mounts) carries the frame the others do.
    const latest = new Map<number, Frame>();

    /** A moving column's cell style for one part at a frame. */
    function frameStyle(fold: Fold, part: DataTableFoldPart, at: Frame): Record<string, string> {
        const size = `${at.size}px`;
        if (fold.from !== undefined) return { "inline-size": size, "min-inline-size": "0px", "max-inline-size": size };
        const inset = fold.insets?.[part];
        const scaled = (px: number | undefined) => `${(px ?? 0) * at.r}px`;
        return {
            "inline-size": size,
            "min-inline-size": "0px",
            "max-inline-size": size,
            "padding-inline-start": scaled(inset?.start),
            "padding-inline-end": scaled(inset?.end),
            "border-inline-start-width": scaled(inset?.borderStart),
            "border-inline-end-width": scaled(inset?.borderEnd),
            opacity: String(at.o),
        };
    }

    /** Writes one column's frame onto each of its cells. */
    function write(el: HTMLElement, fold: Fold, at: Frame): void {
        latest.set(fold.slot, at);
        for (const part of ["head", "body"] as const) {
            const style = Object.entries(frameStyle(fold, part, at));
            for (const cell of Array.from(cellsOf(el, fold.slot, part))) {
                for (const [name, value] of style) cell.style.setProperty(name, value);
            }
        }
    }
    const publish = () => {
        folds.value = new Map(moving);
        toValue(options.viewport)?.toggleAttribute("data-folding", moving.size > 0);
    };
    /** A column held at its width since its declared width changed, its ease not yet begun. */
    const isHeld = (fold: Fold) => fold.from !== undefined && !fold.spring && !fold.clock;

    function freeSlot(): number {
        const taken = new Set(Array.from(moving.values(), (fold) => fold.slot));
        let slot = 0;
        while (taken.has(slot)) slot += 1;
        return slot;
    }

    /** Writes each moving column's width, scaled insets and opacity onto its cells. */
    function paint(): void {
        const el = toValue(options.viewport);
        if (!el) return;
        const columns = toValue(options.columns);
        const n = count.value ?? columns.length;
        let used = actions.value;
        columns.forEach((col, index) => {
            const width = widths.value.get(col.key) ?? 0;
            const fold = moving.get(col.key);
            if (!fold) {
                if (index < n) used += width;
                return;
            }
            const k = Math.min(1, Math.max(0, fold.k));
            if (fold.from !== undefined) {
                const size = fold.from + (width - fold.from) * k;
                used += size;
                write(el, fold, { size, r: 1, o: 1 });
                return;
            }
            const basis = fold.basis ?? width;
            const size = Math.max(0, Math.min(basis * k, room.value - used));
            used += size;
            write(el, fold, { size, r: basis > 0 ? size / basis : 0, o: k });
        });
    }

    function release(key: string): void {
        const fold = moving.get(key);
        if (!fold) return;
        moving.delete(key);
        latest.delete(fold.slot);
    }

    function stop(): void {
        frames.stop();
        for (const key of Array.from(moving.keys())) release(key);
        publish();
    }

    function drive(): void {
        paint();
        if (frames.running || moving.size === 0) return;
        last = performance.now();
        frames.loop((now) => {
            // A column whose motion ended on the last frame leaves now, once that frame (the
            // column at 0, or at its full width) has painted.
            const ended = Array.from(moving).filter(([, fold]) => fold.ended);
            if (ended.length) {
                for (const [key] of ended) release(key);
                publish();
            }
            const dt = frameStep(now, last);
            last = Math.max(now, last);
            for (const fold of moving.values()) {
                if (fold.spring) {
                    fold.k = fold.spring.tickDt(dt);
                    fold.ended = fold.spring.settled;
                } else if (fold.clock) {
                    const clock = fold.clock;
                    clock.elapsed += dt;
                    const p = Math.min(1, clock.elapsed / clock.ms);
                    fold.k = clock.from + (fold.to - clock.from) * clock.ease(p);
                    fold.ended = p >= 1;
                }
            }
            paint();
            return moving.size > 0;
        });
    }

    /** The cells of the column the table renders at `index`: its header and its first body row's. */
    function cellsAt(index: number): Record<DataTableFoldPart, Element | undefined> {
        const el = toValue(options.viewport);
        return {
            head: el?.querySelector(":scope > table > thead > tr")?.children[index],
            body: el?.querySelector(":scope > table > tbody > tr")?.children[index],
        };
    }

    function readInsets(col: DataTableColumn<T>, index: number, width: number): Fold["insets"] {
        const cells = cellsAt(index);
        return { head: readInset(cells.head, width), body: readInset(cells.body, width) };
    }

    function dockSpring(initial: number): SpringProgress {
        const row = springPreset("dock");
        return new SpringProgress({
            response: row.response * motionTempo(),
            dampingFraction: row.dampingFraction,
            initial,
            initialVelocity: 0,
            settleThreshold: 1e-3,
            velocitySettleThreshold: 1e-3,
            respectReducedMotion: false,
        });
    }

    /** Moves the columns between two counts, out past `to` when it falls and in when it
     *  rises; `rendered` is what the table renders as the count changes. */
    function move(from: number, to: number, rendered: DataTableColumn<T>[]): void {
        const columns = toValue(options.columns);
        const reduced = readReducedMotion();
        const clock = reduced ? readReducedClock(toValue(options.ruler)) : null;
        if (reduced && !clock) return;
        const lo = Math.min(from, to);
        const hi = Math.min(Math.max(from, to), columns.length);
        const target: 0 | 1 = to > from ? 1 : 0;
        for (let index = lo; index < hi; index++) {
            const col = columns[index];
            let fold = moving.get(col.key);
            if (fold?.from !== undefined) {
                // A column easing to a new width that now folds: it folds from where it stands.
                const to = declaredFrom.get(col.key) ?? widths.value.get(col.key) ?? 0;
                const present = fold.from + (to - fold.from) * fold.k;
                release(col.key);
                fold = undefined;
                declaredFrom = new Map(declaredFrom).set(col.key, present);
            }
            if (!fold) {
                const at = rendered.indexOf(col);
                if (target === 0 && at < 0) continue;
                // A column whose declared width changed as it began to fold folds from the
                // width it had.
                const basis = target === 0 ? declaredFrom.get(col.key) : undefined;
                fold = {
                    slot: freeSlot(),
                    to: target,
                    k: 1 - target,
                    spring: null,
                    clock: null,
                    // A column on its way out is read where it stands; one coming in is
                    // read once its cells render.
                    insets:
                        target === 0
                            ? readInsets(col, at, basis ?? widths.value.get(col.key) ?? 0)
                            : null,
                    basis,
                };
                moving.set(col.key, fold);
            }
            fold.to = target;
            fold.ended = false;
            if (clock) {
                fold.spring = null;
                fold.clock = { ...clock, from: fold.k, elapsed: 0 };
            } else {
                fold.clock = null;
                fold.spring ??= dockSpring(fold.k);
                fold.spring.target = target;
            }
        }
        publish();
        drive();
        if (target === 1) void nextTick(readArrivals);
    }

    /** Reads the insets of columns that came in, once their cells are in the table. */
    function readArrivals(): void {
        let read = false;
        shown.value.forEach((col, index) => {
            const fold = moving.get(col.key);
            if (!fold || fold.insets || fold.from !== undefined) return;
            fold.insets = readInsets(col, index, widths.value.get(col.key) ?? 0);
            read = true;
        });
        if (read) publish();
    }

    /** Eases each shown column whose declared width changed from the width it had, on
     *  the fold's clock; a column that folds or returns with the change moves as a fold. */
    function ease(changed: ReadonlyMap<string, number>): void {
        const reduced = readReducedMotion();
        const clock = reduced ? readReducedClock(toValue(options.ruler)) : null;
        if (reduced && !clock) return;
        for (const [key, old] of changed) {
            const current = moving.get(key);
            if (current && current.from === undefined) continue;
            // From where it stands: a column already easing continues from its present width.
            const from = current?.from !== undefined ? current.from + (old - current.from) * current.k : old;
            const motion: Fold = current ?? { slot: freeSlot(), to: 1, k: 0, spring: null, clock: null, insets: null };
            motion.from = from;
            motion.k = 0;
            motion.to = 1;
            motion.ended = false;
            if (clock) {
                motion.spring = null;
                motion.clock = { ...clock, from: 0, elapsed: 0 };
            } else {
                motion.clock = null;
                motion.spring = dockSpring(0);
                motion.spring.target = 1;
            }
            moving.set(key, motion);
        }
        publish();
        drive();
    }

    watch(
        fits,
        (next) => {
            if (!toValue(options.enabled)) {
                count.value = null;
                stop();
                return;
            }
            if (next === null) return;
            const previous = count.value;
            const rendered = shown.value;
            count.value = next;
            if (previous !== null && previous !== next) move(previous, next, rendered);
        },
        { flush: "sync" },
    );

    // A shown column whose declared width changes holds the width it has, in the flush that
    // re-declares it, so the render that applies the new width paints the old one. The
    // ruler's report then starts the ease from there, or lets the column go.
    watch(
        () => toValue(options.columns).map((col) => `${col.key}\u0000${col.width ?? ""}`).join("\u0001"),
        () => {
            if (count.value === null || !toValue(options.enabled)) return;
            const rendered = new Set(shown.value.map((col) => col.key));
            let held = false;
            for (const col of toValue(options.columns)) {
                const old = widths.value.get(col.key);
                if (old === undefined || !rendered.has(col.key) || declaredAt.get(col.key) === col.width) continue;
                const current = moving.get(col.key);
                if (current && current.from === undefined) continue;
                const from = current?.from !== undefined ? current.from + (old - current.from) * current.k : old;
                moving.set(col.key, { slot: current?.slot ?? freeSlot(), to: 1, k: 0, spring: null, clock: null, insets: null, from });
                held = true;
            }
            if (!held) return;
            publish();
            paint();
        },
        { flush: "pre" },
    );

    // A column that leaves the set stops moving with it.
    watch(
        () => toValue(options.columns).map((col) => col.key),
        (keys) => {
            const present = new Set(keys);
            const gone = Array.from(moving.keys()).filter((key) => !present.has(key));
            if (gone.length === 0) return;
            for (const key of gone) release(key);
            publish();
        },
    );

    onScopeDispose(() => {
        disconnect();
        frames.stop();
    });

    const shown = computed(() => {
        const columns = toValue(options.columns);
        const n = count.value ?? columns.length;
        return columns.filter((col, index) => index < n || folds.value.has(col.key));
    });

    function foldStyle(col: DataTableColumn<T>, part: DataTableFoldPart): CSSProperties | undefined {
        const fold = folds.value.get(col.key);
        if (!fold) return undefined;
        const width = widths.value.get(col.key) ?? 0;
        const k = Math.min(1, Math.max(0, fold.k));
        const at =
            latest.get(fold.slot) ??
            (fold.from !== undefined
                ? { size: fold.from + (width - fold.from) * k, r: 1, o: 1 }
                : { size: (fold.basis ?? width) * k, r: k, o: k });
        return frameStyle(fold, part, at);
    }

    function foldContent(col: DataTableColumn<T>, part: DataTableFoldPart): string | undefined {
        const fold = folds.value.get(col.key);
        if (!fold || fold.from !== undefined) return undefined;
        return `${fold.insets?.[part]?.content ?? fold.basis ?? widths.value.get(col.key) ?? 0}px`;
    }

    function foldSlot(col: DataTableColumn<T>): number | undefined {
        return folds.value.get(col.key)?.slot;
    }

    return {
        shown,
        folded: computed(() => {
            const columns = toValue(options.columns);
            return count.value === null ? [] : columns.slice(count.value);
        }),
        foldStyle,
        foldContent,
        foldSlot,
    };
}
