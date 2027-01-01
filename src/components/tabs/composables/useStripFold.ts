import { nextTick, onBeforeUnmount, onMounted, shallowRef, watch, type Ref } from "vue";
import { deepActive } from "../../_shared/focus";

/* WHEN THE STRIP IS ITS SELECT. With `responsive`, the strip and its Select stand in one box,
 * the seat (`.segmented-tabs__seat`, segmented.css), which is as wide as the strip's tabs ask
 * for on one line and gives way when its own box has less. The seat's size comes from the
 * numbers read here and never from the form drawn in it, so a fold changes no size outside
 * the control, and one fold can't bring the next.
 *
 * The seat narrower than the tabs' width by more than a pixel holds the Select; otherwise it
 * holds the strip. Nothing round the seat is read. The one ResizeObserver delivers after
 * layout and before paint, so a strip that doesn't fit is never drawn; the strip comes back in
 * the frame after its room does.
 *
 * The tabs' width is read from the strip, at `max-content` for the length of the reading and
 * with a margin that takes it out of what the seat holds. It is read when the strip arrives,
 * when one of its tabs changes size (a longer label, new padding at a window width), and when
 * the options change or a font lands. A folded strip comes back for that reading,
 * before paint. A Select whose list is drawn stays until the list has left. A strip that is
 * out of layout (`v-show`) has no size, and is read as it is shown.
 *
 * The form that arrives fades in (`arriving`), unless the one before it was never drawn. */
export interface UseStripFoldParams {
    /** Whether the strip may fold: horizontal, and `responsive` asked for. */
    enabled: () => boolean;
    /** The box the strip and its Select stand in. */
    seat: Ref<HTMLElement | null>;
    strip: Ref<HTMLElement | null>;
    /** What the tabs' widths come from. */
    labels: () => unknown;
    /** Whether the strip has been on the screen for a frame. */
    seen: () => boolean;
}

/** The strip's own size, in px: its tabs on one line, and the height it is drawn at. */
interface StripSize {
    width: number;
    height: number;
}

const px = (length: string): number => parseFloat(length) || 0;
/** A used length to the 64th of a pixel layout keeps, which a style prints to four figures. */
const exact = (length: string): number => Math.round(px(length) * 64) / 64;

/** The width a box has for what it holds. 0 with no layout. */
function roomOf(box: HTMLElement): number {
    if (!box.offsetWidth) return 0;
    const s = getComputedStyle(box);
    return px(s.width) - (s.boxSizing === "border-box" ? px(s.paddingLeft) + px(s.paddingRight) + px(s.borderLeftWidth) + px(s.borderRightWidth) : 0);
}

const NATURAL = { "inline-size": "max-content", "min-inline-size": "0", "max-inline-size": "none", "margin-inline-end": "-100000px" };
function sizeOf(strip: HTMLElement): StripSize | null {
    if (!strip.offsetWidth) return null;
    const s = getComputedStyle(strip);
    const height = exact(s.height);
    for (const [name, value] of Object.entries(NATURAL)) strip.style.setProperty(name, value, "important");
    const width = exact(s.width);
    for (const name of Object.keys(NATURAL)) strip.style.removeProperty(name);
    // Laid out again at once: an observer told next in the same delivery records the size it
    // finds, and one that is not the frame's own is a loop.
    void strip.offsetWidth;
    return { width, height };
}

export function useStripFold({ enabled, seat, strip, labels, seen }: UseStripFoldParams) {
    const folded = shallowRef(false);
    const arriving = shallowRef(false);
    /** Whether the Select's list is drawn. */
    const open = shallowRef(false);
    const size = shallowRef<StripSize | null>(null);
    let owed = false;
    let frame = 0;

    const turn = (to: boolean, fades: boolean): void => {
        if (folded.value === to) return;
        arriving.value = fades;
        folded.value = to;
    };
    const judge = (): void => {
        const room = seat.value && size.value ? roomOf(seat.value) : 0;
        if (!room || open.value || !enabled()) return;
        const narrow = room < size.value!.width - 1;
        turn(narrow, !narrow || seen());
    };
    const read = (): void => {
        if (strip.value) size.value = sizeOf(strip.value);
    };
    const differs = (): boolean => {
        const now = strip.value && sizeOf(strip.value);
        return !!now && Math.abs(now.width - (size.value?.width ?? 0)) >= 0.5;
    };
    const settle = async (): Promise<void> => {
        read();
        await nextTick();
        judge();
    };
    const reread = async (): Promise<void> => {
        owed = open.value;
        if (owed) return;
        turn(false, !!seat.value?.offsetWidth);
        await nextTick();
        if (!enabled()) return;
        look();
        await settle();
    };

    const next = (task: () => void): void => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(task);
    };
    // A fold is taken here, before paint. What can wait a frame does: a strip that comes back
    // brings observers of its own, and a size that changed resizes the seat, and inside a
    // delivery the browser reports either as a loop.
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => {
        if (folded.value) return next(judge);
        if (!size.value) read();
        judge();
        if (!folded.value && differs()) next(() => void settle());
    });
    /** Watches the seat, and the tabs of the strip in it. A fold leaves the seat's watch alone:
     *  one begun again inside its own delivery is a loop too. */
    let watched = new Set<Element>();
    const look = (): void => {
        const now = new Set<Element>(seat.value ? strip.value?.querySelectorAll(".segmented-tab") : []);
        if (seat.value) now.add(seat.value);
        for (const el of watched) if (!now.has(el)) observer?.unobserve(el);
        for (const el of now) if (!watched.has(el)) observer?.observe(el);
        watched = now;
    };
    watch(
        [seat, strip],
        () => {
            if (seat.value && !size.value) read();
            look();
        },
        { flush: "post" },
    );

    // The keyboard stays on the control as it changes form.
    let held = false;
    watch(folded, () => (held = !!seat.value?.contains(deepActive())), { flush: "sync" });
    watch(
        folded,
        (now) => {
            const next = now ? seat.value?.querySelector<HTMLElement>("button") : strip.value?.querySelector<HTMLElement>('[tabindex="0"]');
            if (held) next?.focus({ preventScroll: true });
        },
        { flush: "post" },
    );

    watch([labels, enabled], () => void reread(), { flush: "post" });
    watch(open, (now) => {
        // Its focus goes back to the trigger first.
        if (!now) void nextTick(() => (owed ? void reread() : judge()));
    });
    const fonts = typeof document === "undefined" ? undefined : document.fonts;
    const onFonts = () => void reread();
    onMounted(() => fonts?.addEventListener?.("loadingdone", onFonts));
    onBeforeUnmount(() => {
        cancelAnimationFrame(frame);
        observer?.disconnect();
        fonts?.removeEventListener?.("loadingdone", onFonts);
    });

    return { folded, open, arriving, size };
}
