import { computed, nextTick, onBeforeUnmount, shallowRef, watch, type Ref } from "vue";

/* The part of a frame its reader sees.
 *
 * A figure embedded in an article sits in a frame as tall as the figure, so the frame's own
 * window says nothing about the reader's screen: `innerHeight` is the figure's height, and
 * its foot can be a screen away. An IntersectionObserver with no root is clipped by every
 * frame above it and by the screen, in a page of another origin too, so one report on a box
 * the size of the frame's window gives the strip the reader sees. The report comes after the
 * frame that asked for it; `waiting` is true until then, and the list stays hidden.
 *
 * The strip is held as a place in the frame. A frame that grows or shrinks at its foot while
 * the list is open leaves the strip where it was, so the list stays where the reader sees it.
 *
 * A hidden row takes no focus, so reka's own `focus()` on the chosen row, made while the list
 * still waits below its trigger, does nothing: in a frame of the same site WebKit scrolled the
 * article to it. The row is focused here once the list is in its place.
 *
 * Until then the focus is on the trigger, and a key meant for the list would be lost on it. It
 * is held, and given to the list as soon as its row has the focus. */

/** The room a list beside its trigger always has below it: a row and a half, which shows the chosen
 * option and that there is more. A trigger at 85% of an 844px screen has 97px below it. */
const LEAST = 96;

/** A side with less room than this, three rows and a part of the next, is too short for a list that
 * is longer: it lies over its trigger, with the whole height of the strip. */
const ENOUGH = 160;
/** What a list keeps clear of its trigger and of the strip's edge, together. */
const CLEAR = 20;
/** What a list over its trigger keeps clear of the strip's two ends, and the one row it must show. */
const ENDS = 32;
const ROW = 48;

/** Until a report comes, or where none can, the whole of the frame. */
const WHOLE = { top: 0, foot: Infinity };

export interface FramedRoom {
    /** The page is in a frame. Read as the list opens and held until it opens again. */
    readonly framed: Readonly<Ref<boolean>>;
    /** What the frame's window has above and below the reader's screen, in px. */
    readonly hidden: Readonly<Ref<{ top: number; bottom: number }>>;
    readonly waiting: Readonly<Ref<boolean>>;
    /** Neither side of the trigger has room for more than a few rows of a longer list: a button
     * near the top of its figure, at the foot of the reader's screen. Held until it opens again. */
    readonly tight: Readonly<Ref<boolean>>;
}

export function useFramedRoom(o: {
    open: () => boolean;
    trigger: () => HTMLElement | null | undefined;
    list: () => HTMLElement | null;
}): FramedRoom {
    const framed = shallowRef(false);
    const strip = shallowRef(WHOLE);
    const height = shallowRef(0);
    const hidden = computed(() => ({
        top: strip.value.top,
        bottom: Math.max(0, height.value - strip.value.foot),
    }));
    const waiting = shallowRef(false);
    const tight = shallowRef(false);
    let stop = () => {};
    const keys = heldKeys();
    const measure = () => (height.value = window.innerHeight);

    function ask(): void {
        const probe = document.createElement("div");
        probe.style.cssText = "position:fixed;inset:0;visibility:hidden;pointer-events:none";
        let frame = 0;
        const observer = new IntersectionObserver(([entry]) => {
            observer.disconnect();
            probe.remove();
            let over = false;
            if (entry?.isIntersecting) {
                const { top, bottom: foot } = entry.intersectionRect;
                over = isTight({ top, foot }, o.trigger(), o.list());
                // A list over its trigger ends where the reader's strip does.
                strip.value = { top, foot: over ? foot : Math.max(foot, least(o.trigger())) };
            }
            // The list is placed again before the next frame is drawn. Its scroll buttons come
            // and go with that frame's scroll and change its room, so it shows a frame later.
            frame = requestAnimationFrame(() => {
                // Said a frame after the strip: the popper starts one placement for each prop that
                // changes, and of two at once the older can write its height last.
                tight.value = over;
                showChosen(o.list());
                frame = requestAnimationFrame(async () => {
                    const row = showChosen(o.list());
                    waiting.value = false;
                    await nextTick();
                    row?.focus({ preventScroll: true });
                    keys.give();
                });
            });
        });
        stop = () => {
            observer.disconnect();
            probe.remove();
            cancelAnimationFrame(frame);
            keys.drop();
            waiting.value = false;
        };
        document.body.append(probe);
        observer.observe(probe);
        keys.hold();
        waiting.value = true;
    }

    watch(
        o.open,
        (open, was) => {
            stop();
            if (typeof window === "undefined") return;
            window.removeEventListener("resize", measure);
            if (!open) return;
            // A list opened again on its way out is still in its place.
            const inPlace = was === false && strip.value !== WHOLE && !!o.list();
            if (!inPlace) framed.value = window.self !== window.top;
            if (!framed.value) return;
            measure();
            window.addEventListener("resize", measure);
            if (inPlace) return;
            strip.value = WHOLE;
            tight.value = false;
            if (typeof IntersectionObserver === "function") ask();
        },
        { flush: "sync", immediate: true },
    );
    onBeforeUnmount(() => {
        stop();
        window.removeEventListener("resize", measure);
    });
    return { framed, hidden, waiting, tight };
}

/** The keys a list answers, held while it waits and then pressed again on what has the focus, one
 * a task, since reka moves its focus in the task after a key. Escape and Tab are not held, nor is
 * the repeat of the Enter or Space that opened the list. */
function heldKeys() {
    let held: KeyboardEvent[] = [];
    let turn = 0;
    const take = (event: KeyboardEvent) => {
        const { key } = event;
        if (event.ctrlKey || event.altKey || event.metaKey) return;
        const moves = /^(Arrow(Up|Down)|Home|End)$/.test(key);
        if (!moves && key !== "Enter" && key.length !== 1) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        if (moves || !event.repeat) held.push(event);
    };
    const drop = () => {
        clearTimeout(turn);
        held = [];
        document.removeEventListener("keydown", take, true);
    };
    const give = () => {
        const next = held.shift();
        if (!next) return drop();
        document.removeEventListener("keydown", take, true);
        document.activeElement?.dispatchEvent(new KeyboardEvent("keydown", next));
        document.addEventListener("keydown", take, true);
        turn = window.setTimeout(give);
    };
    return { hold: () => document.addEventListener("keydown", take, true), give, drop };
}

const least = (trigger: HTMLElement | null | undefined) => (trigger?.getBoundingClientRect().bottom ?? 0) + LEAST;

function isTight(strip: typeof WHOLE, trigger: HTMLElement | null | undefined, list: HTMLElement | null): boolean {
    const port = list?.querySelector<HTMLElement>('[data-slot="select-viewport"]');
    if (!trigger || !list || !port) return false;
    const at = trigger.getBoundingClientRect();
    const room = Math.max(at.top - strip.top, Math.min(strip.foot, window.innerHeight) - at.bottom) - CLEAR;
    if (strip.foot - strip.top - ENDS < Math.max(room, ROW)) return false;
    return room < Math.min(ENOUGH, list.offsetHeight - port.clientHeight + port.scrollHeight);
}

/** The list took its height after its chosen row was scrolled to, so the row is seated again,
 * at the middle. The list's own scroller moves and the article does not. Gives what takes the
 * focus, as reka chooses it: the chosen row, else the first that can be, else the list. */
function showChosen(list: HTMLElement | null): HTMLElement | null {
    const port = list?.querySelector<HTMLElement>('[data-slot="select-viewport"]');
    const row = port?.querySelector<HTMLElement>('[role="option"][data-state="checked"]');
    if (port && row) {
        const [box, at] = [port.getBoundingClientRect(), row.getBoundingClientRect()];
        port.scrollTop += at.top + at.height / 2 - (box.top + box.height / 2);
    }
    if (row) return row.hasAttribute("data-disabled") ? list : row;
    return port?.querySelector<HTMLElement>('[role="option"]:not([data-disabled])') ?? list;
}
