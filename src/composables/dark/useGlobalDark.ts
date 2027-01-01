// @mkbabb/glass-ui/composables/dark — vueuse-bearing dark-mode composable
//
// `useGlobalDark` wraps `createGlobalState` + `useColorMode` from `@vueuse/core`.
// Pulled out as its own subpath so consumers that want to
// apply a vueuse manualChunk can do so without the root barrel forcing
// vueuse into the eager critical path.
//
// `initialValue` and `storageKey` seeds: `createGlobalState` memoizes the
// factory closure, so the SINGLE shared instance is built exactly once on first
// call. A per-call seed therefore CANNOT re-seed after construction: each seed is
// a ONE-SHOT honored only by the first `useGlobalDark()` invocation that passes
// it. We capture the first-call options in module-level slots the factory reads
// on construction, and THROW if a later call passes a CONFLICTING value (the
// misconfiguration is loud, not silently swallowed). This pairs with
// `darkModeSyncScript()` — the parse-time `<head>` script that sets the theme
// before first paint — so the seed, the key and the FOUC eliminator agree.
//
// THE THEME TURNS IN ONE CROSSFADE. Every change of the class after the first (a
// toggle, a write to `isDark`, the system scheme under `"auto"`, another tab's stored
// write) runs inside one view transition, typed `theme`, which captures the page's old
// picture and nothing of the new page: the old picture fades over the live page
// (view-transition.css), so the ground, the words and the glass change together, a
// glyph's own motion shows through, and the page keeps the pointer. An engine skips a
// captured element in hit testing, so capturing the new page would lose every press made
// in the crossfade. Without view transitions the page's ground and text turn instead, on
// the same clock. A write made while a site's own view transition runs applies at once,
// and that transition carries it. `isDark` is written with the class on every path, after
// it, so whatever watches it reads the new theme's colours.
import { createGlobalState, useColorMode } from "@vueuse/core";
import { computed, nextTick, ref, type Ref, type WritableComputedRef } from "vue";
import { useHydrating } from "../dom/useHydrating";

/** Stable color-scheme seed accepted by the shared dark-mode controller. */
export type GlobalColorSchema = "auto" | "light" | "dark";

/**
 * A post-flip settle callback. Receives the dark-mode flag's NEW value. Runs in
 * the single coalesced post-flip task (see `onFlipSettled`).
 */
export type DarkFlipSettledCallback = (isDark: boolean) => void;

/**
 * The `useGlobalDark` return shape. The
 * single shared dark-mode instance: the reactive `isDark` flag, a `toggleDark`
 * that turns the theme, the transition-suppression switch, and
 * the post-flip settle hook.
 */
export interface UseGlobalDarkReturn {
    /**
     * Reactive dark-mode flag (writable; reads the scheme the page shows). A write turns
     * the theme in one crossfade where the engine has view transitions. The flag turns
     * with `<html>`'s class and `color-scheme`, just after them, in the transition's
     * update: a frame after the write, or after the system scheme changed.
     */
    isDark: WritableComputedRef<boolean>;
    /** Turn the theme. A turn made while one crosses turns it back from where it is. */
    toggleDark: () => void;
    /** Whether the page's own transitions sit out a turn. */
    disableTransitions: Ref<boolean>;
    /** Keep the page's own transitions still while the theme crosses. */
    setDisableTransitions: (value: boolean) => void;
    /**
     * The post-flip settle hook. Register a callback
     * that runs in ONE coalesced task AFTER each dark↔light flip's
     * paint, so consumers BATCH N expensive re-theme operations (e.g. a consumer's
     * palette memo + N-chart `merge-setOption` palette tween + aurora
     * re-derivation) into a single beat instead of N watchers firing in N
     * sequential storms on the critical frame. The batch drains one frame after the
     * class lands, via a single `requestAnimationFrame` (an SSR/no-rAF env falls back
     * to a macrotask). Where the theme crosses in a view transition, the class lands in
     * the transition's update, a frame after the tap, so the batch drains a frame later
     * than the tap's own. EVERY registered callback shares that ONE task — no
     * per-subscriber scheduling. Returns an unsubscribe function. Idempotent
     * re-registration of the same callback is a no-op.
     */
    onFlipSettled: (callback: DarkFlipSettledCallback) => () => void;
}

export interface UseGlobalDarkOptions {
    /**
     * The first-paint color scheme seed, threaded to `useDark({ initialValue })`.
     * ONE-SHOT: only the FIRST `useGlobalDark()` call constructs the singleton, so
     * only its `initialValue` is honored. A later call passing a CONFLICTING value
     * THROWS (the misconfiguration is loud, not silently ignored); a matching
     * re-seed is a no-op. Defaults to vueuse's `"auto"` (prefers-color-scheme).
     * Pair with `darkModeSyncScript()` so the parse-time `<head>` script and this
     * runtime seed agree.
     *
     * With an `initialValue` set, a toggle stores the concrete mode it lands on
     * (`"dark"` or `"light"`), never `"auto"`, so a choice made on one system
     * scheme still holds after the system scheme changes. A stored `"auto"` (the
     * reader's own choice, or a store written by another page) still resolves to
     * the system scheme.
     */
    initialValue?: GlobalColorSchema;
    /**
     * The localStorage key the mode is read from and written to, threaded to
     * `useColorMode({ storageKey })`. Defaults to `vueuse-color-scheme`
     * (`DARK_MODE_STORAGE_KEY`). ONE-SHOT like `initialValue`: a later call
     * passing a CONFLICTING key THROWS. Pass the same key to
     * `darkModeSyncScript({ storageKey })` so the `<head>` script reads what this
     * composable writes.
     */
    storageKey?: string;
}

// The first-call seeds the memoized factory reads at construction time.
let seededInitialValue: GlobalColorSchema | undefined;
let seededStorageKey: string | undefined;

/* THE SCHEME FLIP IS MARKED for the frame it paints in: `data-glass-scheme-flip` on
   `<html>`, set with the class change and removed two frames later. One frame would not
   do: the class changes in Vue's post flush, and the next frame's animation callbacks
   run before that frame's style, so a single frame removed the mark before the flip was
   styled. The dock reads the mark so a seat's ink changes on the plate's clock
   (dock/styles/index.css). Every apply is marked, the system scheme following `auto`
   included. */
let schemeFlipFrame = 0;
function markSchemeFlip(): void {
    if (typeof document === "undefined" || typeof requestAnimationFrame !== "function")
        return;
    const root = document.documentElement;
    root.setAttribute("data-glass-scheme-flip", "");
    cancelAnimationFrame(schemeFlipFrame);
    schemeFlipFrame = requestAnimationFrame(() => {
        schemeFlipFrame = requestAnimationFrame(() => {
            root.removeAttribute("data-glass-scheme-flip");
        });
    });
}

const TURN = "data-glass-theme-turn";

type TurningDocument = Document & {
    startViewTransition?: (
        update:
            | (() => Promise<void>)
            | { update: () => Promise<void>; types: string[] },
    ) => { ready: Promise<unknown>; finished: Promise<unknown> };
};

const selects = (selector: string): boolean =>
    typeof CSS !== "undefined" && !!CSS.supports?.(`selector(${selector})`);

/** One frame after the next style change: two animation frames, so the frame that
 *  styles a change made before this frame's callbacks still sees it. */
function afterNextStyle(run: () => void): void {
    requestAnimationFrame(() => requestAnimationFrame(run));
}

/** A scheme asked for, and what writes it: a toggle stores its mode, a system or stored
 *  change has nothing to store. */
interface Scheme {
    dark: boolean;
    write: () => void;
}

/** A turn in flight: the scheme its update writes, the one wanted now (the other, after a
 *  turn made inside it), the crossfade's animation once it runs, the legs a glyph runs
 *  through it, and whether the old scheme has been written back. */
interface Turn {
    dark: boolean;
    want: Scheme;
    fade: Animation[] | null;
    legs: Animation[];
    back: boolean;
}

/** Whether an animation is a transition in a part that keeps its motion through a turn
 *  (`data-allow-motion`, a glyph). */
const keepsMotion = (a: Animation): boolean =>
    a instanceof CSSTransition &&
    !!(a.effect as KeyframeEffect | null)?.target?.closest("[data-allow-motion]");

/** What an iPhone needs under the picture: the grounds turning, and the sheet over them. */
interface Ground {
    turning: Animation[];
    end: () => void;
}

/** ON AN IPHONE the picture covers the page between Safari's bars and nothing behind them, where
 *  the live page shows, and Safari washes the page's two ends in the live ground's colour. So
 *  there the ground of `<html>` and `<body>` turns on the picture's clock. Between the bars a
 *  ground turning under a fading picture would lag the page's words and glass, so a plain sheet
 *  of the new ground lies over it. It takes the lowest z-index there is, under any backdrop a
 *  page draws behind itself. An image on `<html>` or `<body>` is painted with the ground, which
 *  no z-index goes under, so a page with one gets no sheet. The sheet is placed in the page:
 *  Safari can take one fixed to the view for a bar, and tint its own to match. Where `<html>`
 *  and `<body>` both paint, `<body>` covers the sheet and its ground lags.
 *  `-webkit-touch-callout` is known to WebKit on iOS alone.
 *
 *  Called with the old theme; what it returns is called with the new, and holds the grounds at
 *  the old until the picture's clock starts. */
function turnGround(): (() => Ground) | null {
    if (!CSS.supports?.("-webkit-touch-callout", "none")) return null;
    const root = document.documentElement;
    const seen = [document.body, root]
        .map((el) => ({ el, from: getComputedStyle(el).backgroundColor }))
        .filter(({ from }) => !/^rgba\(.*, 0\)$|^transparent$|\/ 0\)$/.test(from));
    return () => {
        const imaged = [document.body, root].some(
            (el) => getComputedStyle(el).backgroundImage !== "none",
        );
        const sheet = document.createElement("div");
        sheet.setAttribute("data-glass-theme-ground", "");
        const turning = seen.map(({ el, from }, i) => {
            const to = getComputedStyle(el).backgroundColor;
            if (i === 0)
                sheet.style.cssText =
                    "all:initial;position:absolute;z-index:-2147483648;pointer-events:none;" +
                    `left:${scrollX}px;top:${scrollY}px;` +
                    `width:${root.clientWidth}px;height:${innerHeight}px;background:${to}`;
            const a = el.animate({ backgroundColor: [from, to] }, { duration: 1, fill: "both" });
            a.pause();
            return a;
        });
        if (turning.length && !imaged) root.append(sheet);
        return {
            turning,
            end: () => {
                sheet.remove();
                for (const a of turning) a.cancel();
            },
        };
    };
}

const UNNAMED = "data-glass-unnamed";

/** Take the name from every element that has one, so the page crosses as one picture; the
 *  sheet drops it and the mark is removed as the turn ends. The named are looked for, since
 *  a rule on every element would restyle the whole page twice more than the theme does. */
function unname(): void {
    for (const el of document.querySelectorAll("body, body :not(svg *)"))
        if (getComputedStyle(el).viewTransitionName !== "none")
            el.setAttribute(UNNAMED, "");
}

const PRESS = [
    "pointerdown",
    "mousedown",
    "pointerup",
    "mouseup",
    "pointercancel",
    "click",
    "dblclick",
    "contextmenu",
];

/** Focus as a press at a point does: the nearest element under it that takes focus, or none.
 *  The ring shows, and the caret goes under the point, only in a field that takes typing. */
function focusAt(el: Element | null, x: number, y: number): void {
    for (; el; el = el.parentElement) {
        const typed = el.matches(":read-write");
        (el as HTMLElement).focus?.({ preventScroll: true, focusVisible: typed });
        if (document.activeElement !== el) continue;
        const at = typed && document.caretPositionFromPoint?.(x, y);
        if (at && at.offsetNode === el)
            (el as HTMLInputElement).setSelectionRange?.(at.offset, at.offset);
        else if (at && el.contains(at.offsetNode))
            getSelection()?.collapse(at.offsetNode, at.offset);
        return;
    }
    (document.activeElement as HTMLElement | null)?.blur?.();
}

/** While the engine takes the old picture (a frame or so, longer on a slow device or while the
 *  page's own work on the turn runs) it gives every press to `<html>`. A press that begins then
 *  is held, and given whole once the page is live, as the engine would have sent it: its down
 *  to the element under it, found through open shadow roots, with the focus the down moves;
 *  its up to the element under the up; its click to the nearest element that holds both; a
 *  right press's context menu with it. The click of a press still held as the page goes live
 *  comes to `<html>` too, and follows. A control inside an iframe cannot be reached from the
 *  page, so a press on one in that frame is lost. */
function handOn(live: Promise<unknown>): void {
    const root = document.documentElement;
    const held: MouseEvent[] = [];
    let open = true;
    let begun = false;
    const stop = () => PRESS.forEach((k) => removeEventListener(k, take, true));
    let down: Element | null = null;
    const give = (e: MouseEvent): [Element, boolean] => {
        let to: Element = document.elementFromPoint(e.clientX, e.clientY) ?? root;
        for (let inner; (inner = to.shadowRoot?.elementFromPoint(e.clientX, e.clientY)) && inner !== to; )
            to = inner;
        if (e.type === "pointerdown") down = to;
        else if (down && e.type.endsWith("click"))
            while (to !== root && !to.contains(down)) to = to.parentElement ?? root;
        return [to, to.dispatchEvent(new (e.constructor as typeof MouseEvent)(e.type, e))];
    };
    function take(e: Event): void {
        const m = e as MouseEvent;
        // The press ends: its click, if it has one, comes in the same task.
        if (!open && (m.type === "pointerup" || m.type === "pointercancel")) setTimeout(stop);
        if (m.target !== root || !m.isTrusted) return;
        if (m.type === "pointerdown" ? !open : !begun || (!open && !m.type.endsWith("click")))
            return;
        begun = true;
        m.stopImmediatePropagation();
        // Focus moves once, when the press is given.
        if (m.type === "mousedown" || m.type === "contextmenu") m.preventDefault();
        if (open) held.push(m);
        else give(m);
    }
    PRESS.forEach((k) => addEventListener(k, take, true));
    void live.then(() => {
        open = false;
        // A down a control cancels sends no mouse events, as the engine's own does not.
        let mouse = true;
        for (const e of held) {
            if (!mouse && e.type.startsWith("mouse")) continue;
            const [to, ok] = give(e);
            if (e.type === "pointerdown") mouse = ok;
            if (e.type === "mousedown" && ok) focusAt(to, e.clientX, e.clientY);
        }
        if (!begun || held.some((e) => e.type === "pointerup" || e.type === "pointercancel"))
            stop();
    });
}

const createGlobalDark = createGlobalState(() => {
    const disableTransitions = ref(false);
    // The scheme `<html>` shows; unset until the first apply, which never crosses.
    const shown = ref<boolean>();
    let turn: Turn | null = null;
    let tintTimer = 0;
    // A write before the page's first frame (a site seeding the scheme in its setup) is
    // part of the first apply: it lands before anything paints, and crosses nothing.
    let booting = typeof requestAnimationFrame === "function";
    if (booting) requestAnimationFrame(() => (booting = false));

    // The color mode `useDark` builds on, with `useDark`'s own modes: `.dark` on
    // `<html>` for dark, no class for light. A system or stored change crosses like a
    // toggle.
    const mode = useColorMode({
        initialValue: seededInitialValue,
        storageKey: seededStorageKey,
        onChanged: (next) => {
            const dark = next === "dark";
            if (shown.value === undefined || dark === shown.value) land(dark);
            else head({ dark, write: () => land(dark) });
        },
    });
    // A write stores the concrete mode when the consumer seeded an `initialValue`; without
    // one, a write that lands on the system scheme stores `"auto"`, as `useDark` does.
    const concreteWrites = seededInitialValue !== undefined;
    const isDark = computed<boolean>({
        get: () => shown.value === true,
        set: (dark) =>
            head({
                dark,
                write: () => {
                    const next = dark ? "dark" : "light";
                    mode.value =
                        !concreteWrites && mode.system.value === next ? "auto" : next;
                    land(dark);
                },
            }),
    });

    /** Turn the theme, or turn a crossing turn back toward where it came from. */
    function toggleDark(): void {
        isDark.value = !(turn ? turn.want.dark : isDark.value);
    }

    /** Keep the page's own transitions still while the theme crosses. */
    function setDisableTransitions(value: boolean) {
        disableTransitions.value = value;
    }

    /** Write a scheme to `<html>`: its class and `color-scheme` together, then `isDark`, in
     *  the frame the flip is marked, then the settle batch. `color-scheme` mirrored as an
     *  inline style makes Safari recompute the custom properties an ancestor class change
     *  leaves stale. `isDark` comes last, so a part that reads a token on it reads the
     *  theme it names. A server has no page to write on. */
    function land(dark: boolean): void {
        if (typeof document === "undefined") return void (shown.value = dark);
        const root = document.documentElement;
        const flipped = shown.value !== undefined && dark !== shown.value;
        markSchemeFlip();
        root.classList.toggle("dark", dark);
        root.style.colorScheme = dark ? "dark" : "light";
        shown.value = dark;
        if (flipped) scheduleFlipSettle(dark);
    }

    /** Keep the page's own transitions out of the next style change (`.no-transition`,
     *  a11y-overrides.css). */
    function still(): void {
        const root = document.documentElement;
        root.classList.add("no-transition");
        afterNextStyle(() => root.classList.remove("no-transition"));
    }

    /** Head the page toward a scheme: turn it, or steer the turn already crossing. */
    function head(want: Scheme): void {
        if (turn) {
            turn.want = want;
            steer(turn);
        } else if (booting || want.dark === shown.value) want.write();
        else cross(want);
    }

    function cross(want: Scheme): void {
        const doc = document as TurningDocument;
        const root = document.documentElement;
        // An engine that cannot say whether a transition runs would let this one skip a
        // site's own, so it takes the colour form.
        const crosses =
            typeof doc.startViewTransition === "function" &&
            selects(":active-view-transition");
        // A page without glass's sheet (a dock in a shadow root, on another app's page) is not
        // glass's to cross, and a site's own transition carries the write itself.
        const ours = getComputedStyle(root).getPropertyValue("--_theme-turn") !== "";
        if (!ours || (crosses && root.matches(":active-view-transition"))) {
            if (disableTransitions.value) still();
            return want.write();
        }
        if (!crosses) return tint(want.write);
        const self: Turn = { dark: want.dark, want, fade: null, legs: [], back: false };
        turn = self;
        root.setAttribute(TURN, "view");
        // The root is named for the old picture and drops its name with the write, so the new
        // page is never captured. Inline, so it outranks a site's own name on the root.
        root.style.setProperty("view-transition-name", "root");
        let running = new Set<Animation>();
        let ground: Ground | undefined;
        const update = async () => {
            if (disableTransitions.value) still();
            const turned = turnGround();
            running = new Set(document.getAnimations());
            want.write();
            root.style.setProperty("view-transition-name", "none");
            await nextTick();
            ground = turned?.();
            // What the new theme names, or has just drawn with a name.
            unname();
        };
        const transition = selects(":active-view-transition-type(theme)")
            ? doc.startViewTransition!({ update, types: ["theme"] })
            : doc.startViewTransition!(update);
        // Once it has started, so a name given only while a transition runs is found.
        unname();
        const live = transition.ready.then(
            () => {
                self.fade = document.getAnimations().filter((a) => {
                    const effect = a.effect as KeyframeEffect | null;
                    return (
                        effect?.target === root &&
                        !!effect.pseudoElement?.startsWith("::view-transition")
                    );
                });
                const picture = self.fade[0]?.effect as KeyframeEffect | undefined;
                for (const a of ground?.turning ?? []) {
                    // A sheet's animation holds its curve on its keyframes.
                    if (picture)
                        a.effect!.updateTiming({
                            duration: picture.getTiming().duration as number,
                            easing: picture.getKeyframes()[0]?.easing,
                        });
                    a.play();
                    self.fade.push(a);
                }
                // What the write started in a part that keeps its motion through the turn.
                self.legs = document
                    .getAnimations()
                    .filter((a) => !running.has(a) && keepsMotion(a));
                steer(self);
            },
            () => {},
        );
        handOn(live);
        // The turn may end short of the scheme wanted: a site's own transition skips it, or
        // a turn was made in its last frame.
        const end = () => {
            turn = null;
            root.removeAttribute(TURN);
            ground?.end();
            for (const el of document.querySelectorAll(`[${UNNAMED}]`))
                el.removeAttribute(UNNAMED);
            root.style.removeProperty("view-transition-name");
            if (self.want.dark !== shown.value) head(self.want);
        };
        transition.finished.then(end, end);
    }

    /** Head a crossing turn toward the scheme wanted. Turned back, the crossfade runs
     *  backwards from where it stands, and the old scheme is written back on the reversed
     *  run's last frame, under the old picture before it is removed, with the page's own
     *  transitions still. A second view transition would skip this one to its end. */
    function steer(t: Turn, framed = false): void {
        // Not crossing yet, or over as its picture goes: `cross` steers it when it starts, and
        // gives what is wanted when it ends.
        if (!t.fade || t.back) return;
        const back = t.want.dark !== t.dark;
        // Before the page's script has had a frame of the fade its clock reads 0, while a busy
        // phone may already show it part of the way. Turned back from 0 it would end at once, so
        // it is turned in the next frame, from what the clock says then.
        if (back && !framed && !t.fade[0]?.currentTime) {
            requestAnimationFrame(() => turn === t && steer(t, true));
            return;
        }
        // The direction is set, not flipped: a rate changed in this frame reads as the
        // old one until the next, so a flip would undo a second turn made in the same frame.
        // A glyph's legs turn with the picture: they started with it, so they reach their
        // start as it covers them.
        for (const a of [...t.fade, ...t.legs]) a.updatePlaybackRate(back ? -1 : 1);
        if (!back) return;
        Promise.all(t.fade.map((a) => a.finished)).then(
            () => {
                if (turn !== t || t.back || t.want.dark === t.dark) return;
                t.back = true;
                still();
                t.want.write();
                // The page beneath must be the old picture as that goes: what the return
                // starts in a part that keeps its motion through `.no-transition`
                // (`data-allow-motion`, a glyph) ends at once. Nothing else is touched.
                for (const a of document.getAnimations())
                    if (a.pending && keepsMotion(a)) a.finish();
            },
            () => {},
        );
    }

    /** Without view transitions, the page's ground and text turn on the crossfade's clock
     *  while `<html>` carries the mark (view-transition.css), which goes once they land.
     *  A turn made inside one reverses from where it stands. */
    function tint(write: () => void): void {
        const root = document.documentElement;
        root.setAttribute(TURN, "color");
        write();
        clearTimeout(tintTimer);
        const clock = parseFloat(getComputedStyle(root).transitionDuration) * 1000 || 0;
        tintTimer = window.setTimeout(
            () => afterNextStyle(() => root.removeAttribute(TURN)),
            clock,
        );
    }

    // ── The post-flip settle batch ──
    // One shared subscriber set, drained in ONE coalesced task per flip, scheduled
    // where the class is written, so it drains AFTER that paint, batched.
    const flipSettledCallbacks = new Set<DarkFlipSettledCallback>();
    let settleScheduled = false;
    let pendingSettleValue = false;

    /** Drain all settle subscribers ONCE, in a single post-flip task. */
    function scheduleFlipSettle(nextDark: boolean) {
        if (flipSettledCallbacks.size === 0) return;
        // Coalesce a burst of flips (e.g. double-toggle) into the LAST one's
        // single drain — the latest value is the one the charts must settle to.
        pendingSettleValue = nextDark;
        if (settleScheduled) return;
        settleScheduled = true;

        const drain = () => {
            settleScheduled = false;
            const value = pendingSettleValue;
            // Snapshot so a callback that (un)subscribes mid-drain can't mutate
            // the live iteration.
            for (const cb of [...flipSettledCallbacks]) {
                cb(value);
            }
        };

        // `requestAnimationFrame` runs AFTER the class flip's style recalc and paint —
        // the "flip, then the batched re-theme" ordering. No rAF (SSR, headless) →
        // a macrotask.
        if (typeof requestAnimationFrame === "function") {
            requestAnimationFrame(drain);
        } else {
            setTimeout(drain, 0);
        }
    }

    /** Register a post-flip settle callback. Returns an unsubscribe fn. */
    function onFlipSettled(callback: DarkFlipSettledCallback): () => void {
        flipSettledCallbacks.add(callback);
        return () => {
            flipSettledCallbacks.delete(callback);
        };
    }

    return {
        isDark,
        toggleDark,
        disableTransitions,
        setDisableTransitions,
        onFlipSettled,
    };
});

/**
 * The single shared dark-mode instance. The first call may pass an
 * `initialValue` seed and a `storageKey` (each one-shot — see
 * `UseGlobalDarkOptions`); subsequent calls receive the already-constructed
 * singleton, and a conflicting seed throws.
 */
export function useGlobalDark(options?: UseGlobalDarkOptions): UseGlobalDarkReturn {
    if (options?.storageKey !== undefined) {
        if (seededStorageKey === undefined) {
            seededStorageKey = options.storageKey;
        } else if (seededStorageKey !== options.storageKey) {
            throw new Error(
                `[glass-ui] useGlobalDark({ storageKey: "${options.storageKey}" }) conflicts: ` +
                    `the singleton was already constructed with storageKey "${seededStorageKey}". ` +
                    `The key is ONE-SHOT — set it on the FIRST useGlobalDark() call only.`,
            );
        }
    }
    if (options?.initialValue !== undefined) {
        if (seededInitialValue === undefined) {
            seededInitialValue = options.initialValue;
        } else if (seededInitialValue !== options.initialValue) {
            // fail-explicit: a CONFLICTING second seed is a misconfiguration —
            // the createGlobalState singleton already locked the first one and
            // can never re-seed. Silently ignoring it would hide the mistake; a
            // MATCHING re-seed is a harmless no-op and falls through.
            throw new Error(
                `[glass-ui] useGlobalDark({ initialValue: "${options.initialValue}" }) conflicts: ` +
                    `the singleton was already constructed with initialValue "${seededInitialValue}". ` +
                    `The seed is ONE-SHOT — set it on the FIRST useGlobalDark() call only.`,
            );
        }
    }
    const shared = createGlobalDark();
    const hydrating = useHydrating();
    if (!hydrating.value) return shared;
    // What the server drew: the seed, or light where the system decides.
    const served = seededInitialValue === "dark";
    const isDark = computed<boolean>({
        get: () => (hydrating.value ? served : shared.isDark.value),
        set: (dark) => (shared.isDark.value = dark),
    });
    return { ...shared, isDark };
}
