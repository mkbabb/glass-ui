<script setup lang="ts">
// The shell-prop derivation (orientation, collapse, the prop types) lives in
// ./composables/useDockShellProps. One travel (./composables/useDockGlass) moves the glass and
// what it holds, and `isTransitioning` is that travel. This SFC composes the regions, the run
// and the pointer and focus holds; a tap on the folded face opens it (`onClickCollapsed`).
import {
    inject,
    computed,
    nextTick,
    onBeforeUnmount,
    onMounted,
    ref,
    useAttrs,
    useId,
    useSlots,
    useTemplateRef,
    watch,
    watchEffect,
} from "vue";
import { useMediaQuery } from "@vueuse/core";
import { FOCUSABLE_SELECTOR, deepActive } from "../_shared/focus";
import { readReducedMotion } from "../../composables/motion/core/useReducedMotion";
import { OPEN_DISMISSABLE_LAYER_SELECTOR } from "./constants";
import { DOCK_CONTROL_COUNT_KEY, DockFace, provideDockContext } from "./composables/dockContext";
import { handFocus, handingFocus, useDockState } from "./composables/useDockState";
import { useDockGlass } from "./composables/useDockGlass";
import { useDockScroll } from "./composables/useDockScroll";
import { dockRegistry, regionWanted } from "./composables/dockRegistry";
import { useDockShellProps, type DockProps } from "./composables/useDockShellProps";
import { useDockClickIntegrity } from "./composables/useDockClickIntegrity";
// The run: reach to the seat's snap position via subtree capture, roving tabindex, and
// the live-region announcement.
import { useDockRun } from "./composables/useDockRun";
import { useDockLens } from "./composables/useDockLens";
import { chosenOf, useDockPlaces } from "./composables/dockPlaces";
import { useDockRunMark } from "./composables/useDockRunMark";

/* The attrs contract. Fall-through attrs (class, data-testid, aria-*, the container
   styles every gate + consumer targets via `.glass-dock[...]`) belong on the
   `.glass-dock` root: `inheritAttrs: false` + an explicit `v-bind="$attrs"` on the dock
   div is what puts them there. */
defineOptions({ inheritAttrs: false });

/* The prop contract is ONE shape (DockProps, in useDockShellProps): SIX members, no
   `variant` discriminant, "vertical" is `orientation="vertical"` alone, and
   collapse↔expand applies on BOTH orientations off the one `collapse` member.
   Defaults resolve at each read site via `?? default`.

   [2026-08-10 · BK #47 W1 CURE] `collapse` MUST state its default HERE, not only at
   the `?? "closed"` read site. `DockCollapse` is `false | "closed" | "open"`, so the
   macro compiles the prop to `type: [Boolean, String]` — and Vue's BOOLEAN CASTING
   turns an ABSENT prop of a Boolean-including type into `false` (resolvePropValue:
   `if (isAbsent && !hasDefault) value = false`). `false` is the force-pinned pole, so
   every dock that omitted `collapse` mounted ALWAYS-EXPANDED and could never collapse
   — the documented `"closed"` default reached the composable (which sees a plain
   object and its `?? "closed"` holds, which is why the useDockShellProps unit seat
   stayed green) but NEVER the rendered component. Declaring the default here is what
   defeats the cast: `hasDefault` short-circuits the absent-branch, and `"closed"` is
   neither `""` nor `"collapse"`, so the cast-true branch cannot fire either. */
const props = withDefaults(defineProps<DockProps>(), {
    backdropMode: "live",
    collapse: "closed",
    expandOn: "hover",
    run: "scroll",
    anchor: "center",
    collapsedLabel: "Expand dock",
    lens: true,
});
const attrs = useAttrs();
const siteId = computed(() => (typeof attrs.id === "string" ? attrs.id : undefined));

/* The resolved shell-prop computeds — shape/orientation, the collapse surface
   (`alwaysExpanded`/`startCollapsed`, both derived from the one `collapse` member),
   and `fitContent`. */
const { startCollapsed, orientation, alwaysExpanded, fitContent } =
    useDockShellProps(props);

/* A dock with no folded face does not fold for a pointer that cannot hover.
   Nothing could open it by touch: a tap on its persistent seat fires that seat, and in
   WebKit a tap does not focus a button, so the dock would never open (keyframes's
   transport). It rests open there, with its own writers quiet; a host that wants it folded
   on a phone gives it a `#collapsed` face, and a host's `expand()` and `collapse()` still
   drive it (atlas's vertical dock on a touch tablet). */
const slots = useSlots();
const noHover = useMediaQuery("(hover: none)");
const restsOpen = computed(() => noHover.value && !slots.collapsed);

const dockEl = useTemplateRef<HTMLElement>("dockEl");
const outerEl = useTemplateRef<HTMLElement>("outerEl");
const markEl = useTemplateRef<HTMLElement>("markEl");
const fullEl = useTemplateRef<HTMLElement>("fullEl");
const summaryEl = useTemplateRef<HTMLElement>("summaryEl");
const statusEl = useTemplateRef<HTMLElement>("statusEl");
const glassEl = useTemplateRef<HTMLElement>("glassEl");
const maskEl = useTemplateRef<SVGPathElement>("maskEl");
const persistentEl = useTemplateRef<HTMLElement>("persistentEl");
const persistentEndEl = useTemplateRef<HTMLElement>("persistentEndEl");
const capsuleEl = useTemplateRef<HTMLElement>("capsuleEl");

/* THE FOLDED FACE'S CONTENT IS THE DOCK'S TO STATE. The dock renders the summary, so it
   reads when the summary is empty and stamps it on its own root as `data-summary`
   ("empty" or "filled"), with `data-persistent` beside it while a `#persistent` or
   `#persistent-end` region is rendered (template). The capsule does not count: folded,
   it is hidden and no part of the face. The folded posture's rules (morph.css) read
   those two attributes.
   Emptiness is the `:empty` sense: no element child and no text with characters. It is
   read when the dock mounts, on every change to the summary's content, and when a morph
   arms, before it measures the new posture.
   [2026-11-28 · 11.1.2] ~~`.glass-dock.collapsed:has(.dock-layer--summary:empty) …`~~:
   an `:empty` inside `:has()` gives the engine no feature to narrow its invalidation by,
   so a node inserted or removed anywhere scheduled that rule's invalidation, and its
   `.dock-persistent > *` part restyled the dock's whole subtree each time.

   WHAT ARRIVES ON THE FOLDED FACE FADES IN. While the summary is the face on show, at
   rest or entering, an element that arrives in it fades in from clear over the folded
   face's clock, and what stayed is left as it was. An element arrives when it is added
   where nothing left (a dot beside a glyph), or when it held nothing and is filled (an
   empty seat). What takes the place of what left changes in place, as it did before:
   a text rewritten, a text that replaces the one an element showed, and an element
   swapped for another (a keyed value, an icon whose glyph changed) show at once at full
   strength, and a node moved within the face is not new. So a live value (a count, a
   timer), written as a text or as an element, never fades. Each fade runs on the
   arriving element alone, from 0 to the opacity it has without the fade (a glyph that
   rests at 0.8 fades to 0.8), so it multiplies into the pane's own opacity and a morph
   that starts during it fades over it. An element whose own entrance is under way is
   left to it: an animation of its own (a host's enter, or this fade from an earlier
   change), or an opacity transition of its own from clear (a `<Transition>`'s
   enter-from). The changes the posture's own patch makes are the entering face's, read
   at the arm with the summary's emptiness. */
function summaryIsEmpty(el: HTMLElement): boolean {
    return ![...el.childNodes].some(holdsContent);
}
let summaryObserver: MutationObserver | null = null;
function stampSummary(): void {
    const root = dockEl.value;
    const summary = summaryEl.value;
    if (root && summary) root.setAttribute("data-summary", summaryIsEmpty(summary) ? "empty" : "filled");
}
function cssSeconds(value: string, fallback: number): number {
    const n = Number.parseFloat(value);
    if (!Number.isFinite(n)) return fallback;
    return value.trim().endsWith("ms") ? n / 1000 : n;
}
/** An element, or a text with characters: what `:empty` counts (a comment is not). */
function holdsContent(node: Node): boolean {
    return node.nodeType === Node.ELEMENT_NODE || (node.nodeType === Node.TEXT_NODE && (node as Text).data.length > 0);
}
/** The elements to fade for one batch of changes in the summary: of the elements that
 *  arrived whole, the outermost. */
function arrivals(records: MutationRecord[], pane: HTMLElement): Element[] {
    const added = new Set<Node>();
    const removed = new Set<Node>();
    // Elements that lost content in the batch: they held something before it.
    const held = new Set<Node>();
    for (const record of records) {
        if (record.type !== "childList") continue;
        for (const node of record.addedNodes) if (holdsContent(node)) added.add(node);
        for (const node of record.removedNodes) {
            if (!holdsContent(node)) continue;
            removed.add(node);
            held.add(record.target);
        }
    }
    // New in the batch: added, and not a node that was there and moved.
    const isNew = (node: Node): boolean => added.has(node) && !removed.has(node);
    // Held nothing before the batch, and holds only what the batch brought.
    const filled = (el: Element): boolean => {
        if (held.has(el)) return false;
        const content = [...el.childNodes].filter(holdsContent);
        return content.length > 0 && content.every(isNew);
    };
    const found = new Set<Element>();
    for (const node of added) {
        const parent = node.parentElement;
        if (!isNew(node) || !parent || !node.isConnected || !pane.contains(node)) {
            continue;
        }
        // An element arrives only where its parent lost nothing (else it took the place
        // of what left), a text only with the element it fills.
        let el: Element;
        if (node instanceof Element) {
            if (held.has(parent)) continue;
            el = node;
        } else {
            if (!filled(parent)) continue;
            el = parent;
        }
        while (el !== pane && el.parentElement && filled(el.parentElement)) el = el.parentElement;
        found.add(el);
    }
    return [...found].filter((el) => {
        for (let up = el.parentElement; up && pane.contains(up); up = up.parentElement) {
            if (found.has(up)) return false;
        }
        return true;
    });
}
/** An opacity transition of the element's own, from clear: an entrance about to run,
 *  as a `<Transition>`'s enter-from is. An element that rests below full strength and
 *  keeps a transition for its hover is not clear, and it fades in. */
function entersByTransition(style: CSSStyleDeclaration): boolean {
    if (Number.parseFloat(style.opacity) > 0) return false;
    const properties = style.transitionProperty.split(",").map((name) => name.trim());
    const durations = style.transitionDuration.split(",").map((value) => cssSeconds(value, 0));
    return properties.some(
        (name, i) => (name === "opacity" || name === "all") && durations[i % durations.length] > 0,
    );
}
/** An animation of the element's own that will end: its entrance, left to run. An endless
 *  one (a status dot's pulse) is no entrance, so the element still fades in. */
function entersByAnimation(run: Animation): boolean {
    const end = run.effect?.getComputedTiming().endTime;
    return run.playState !== "finished" && typeof end === "number" && Number.isFinite(end);
}
function fadeIn(els: Element[]): void {
    const summary = summaryEl.value;
    if (!summary || els.length === 0) return;
    const reduced = readReducedMotion();
    const seconds = cssSeconds(
        getComputedStyle(summary).getPropertyValue(reduced ? "--dock-fade-reduced" : "--duration-fast"),
        reduced ? 0.14 : 0.2,
    );
    const fade = (el: Element): void => {
        if (typeof el.animate !== "function") return;
        const style = getComputedStyle(el);
        // A box-less wrapper paints nothing of its own: its children carry the fade.
        if (style.display === "contents") {
            for (const child of el.children) fade(child);
            return;
        }
        if (el.getAnimations?.().some(entersByAnimation)) return;
        // The pane's opacity is the morph's while one runs, so only its animations count.
        if (el !== summary && entersByTransition(style)) return;
        // One keyframe at 0: the end is the element's own opacity, read live.
        el.animate([{ opacity: 0, offset: 0 }], { duration: seconds * 1000, easing: "ease-out" });
    };
    for (const el of els) fade(el);
}
/** Read the summary at the arm, before `measure`: the posture's own patch may have
 *  changed what it holds, and its changes are the entering face's, not arrivals. */
function readSummaryAtArm(): void {
    summaryObserver?.takeRecords();
    stampSummary();
}
onMounted(() => {
    const summary = summaryEl.value;
    if (!summary) return;
    stampSummary();
    summaryObserver = new MutationObserver((records) => {
        stampSummary();
        if (outerCurrentLayer.value === "summary") fadeIn(arrivals(records, summary));
    });
    summaryObserver.observe(summary, { childList: true, characterData: true, subtree: true });
});
onBeforeUnmount(() => {
    summaryObserver?.disconnect();
});

/* Before the readings below, so a place is never drawn in the full ink first. */
useDockPlaces(dockEl);

/* THE RUN. The full face IS the run — the box whose children are the seats, the box
   the port scrolls, and the common ancestor the cut-cap timeline scopes to. Reach,
   roving tabindex and the announcement all read the SAME seat list, so they live in
   one composable rather than three that must agree. */
const scroll = useDockScroll(fullEl, () => orientation.value === "vertical");
const {
    toolbar,
    controls: controlCount,
    syncRoving,
    port,
} = useDockRun({
    runEl: fullEl,
    statusEl,
    orientation,
    capsuleEl,
    carry: { ...scroll, halt: (hand) => (scroll.halt(), glass.halt(hand)), stand: () => glass.stand(), resume: () => glass.resume(), over: (sized) => glass.again(sized) },
});
/* What crosses a navigation run as its `aria-current` moves (run.css). */
const { travels: choosing, ride } = useDockRunMark(fullEl, markEl, () => lens.follow());

const isTransitioning = ref(false);
const dockId = `glass-dock-${useId()}`;

const {
    expanded,
    isPinned,
    isHeld,
    graspHeld,
    onMouseEnter,
    onMouseLeave,
    onFocusIn,
    onFocusOut,
    onClickCollapsed,
    keepOpen,
    release,
    expand,
    collapse,
} = useDockState({
    rootEl: dockEl,
    alwaysExpanded,
    restsOpen,
    expandOn: computed(() => props.expandOn),
    hoverIntent: computed(() => props.hoverIntent),
    initialExpanded: !startCollapsed.value,
    isTransitioning,
    dockId,
});

/* Canonical typed-key dock context. The 6 prior
   string-keyed dock provides (`glassDockContext`, `glassDockId`,
   `dockKeepOpen`, `dockRelease`, `dockHeld`, `dockExpanded`) collapse
   into this single typed provide. `dockExpanded` is retired (zero
   downstream consumers per Rδ); `glassDockId` is dedup'd with
   `context.id`. */
/* `held` is the GRASP edge, not the posture count: it is what the dock root paints
   as `data-held` and what a descendant reads to co-answer the same hand. The
   posture count is reached through `keepOpen`/`release` and is deliberately not
   published as a flag — nothing should paint off "a popover is open". */
const visualExpanded = computed(() => alwaysExpanded.value || expanded.value);

const dockContext = {
    id: dockId,
    orientation,
    keepOpen,
    release,
    held: graspHeld,
    expanded: visualExpanded,
};
provideDockContext(dockContext);

/* A hand on the current place lifts its mark and slides it along the row. */
const lens = useDockLens({
    run: fullEl,
    root: dockEl,
    vertical: () => orientation.value === "vertical",
    on: () => props.lens && visualExpanded.value,
    held: (now) => (now ? keepOpen() : release()),
});

/* A dock whose root has an id registers under it. */
watchEffect(() => {
    const id = siteId.value;
    if (!id || !dockEl.value) return;
    dockRegistry.set(id, {
        id: dockId,
        context: dockContext,
        regions: {
            run: fullEl.value,
            persistent: persistentEl.value,
            "persistent-end": persistentEndEl.value,
        },
    });
}, { flush: "post" });
onBeforeUnmount(() => {
    if (siteId.value && dockRegistry.get(siteId.value)?.id === dockId) dockRegistry.delete(siteId.value);
});

/* The SPINE plate owns clipping. Portaled menu and search surfaces remain outside the
   dock's layout, while `.glass-dock` uses layout containment without paint clipping. */

/* One travel moves the glass and what it holds. */
const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
const glass = useDockGlass({
    root: dockEl,
    glass: glassEl,
    mask: maskEl,
    frame: outerEl,
    run: fullEl,
    summary: summaryEl,
    start: persistentEl,
    end: persistentEndEl,
    capsule: capsuleEl,
    expanded: () => visualExpanded.value,
    vertical: () => orientation.value === "vertical",
    reduced: () => reducedMotion.value,
    moving: isTransitioning,
    port,
    sent: () => (ride(), lens.ride()),
});
watch(reducedMotion, (reduced) => reduced && glass.finish());
const outerCurrentLayer = ref<string>(visualExpanded.value ? "full" : "summary");
const outerLeavingLayer = ref<string | null>(null);
/* The faces swap pre-flush, after the travel has read where everything is drawn; it sets out
   once the patch has laid the dock where it lands. */
watch(
    visualExpanded,
    (open) => {
        readSummaryAtArm();
        glass.arm();
        outerLeavingLayer.value = outerCurrentLayer.value;
        outerCurrentLayer.value = open ? "full" : "summary";
    },
    { flush: "pre" },
);
watch(
    visualExpanded,
    () => {
        glass.go();
        glass.onSettle(() => (outerLeavingLayer.value = null));
    },
    { flush: "post" },
);
/* THE PERSISTENT FACE. With no `#collapsed` slot authored and a seat in `#persistent`
   or `#persistent-end`, those seats ARE the collapsed face: the summary pane is empty
   (morph.css shrinks it to nothing, so the plate shrink-wraps the seats on the one
   spring) and it is no disclosure. A summary button beside the seats would put a
   second control on the collapsed dock, and wrapping a seat in it would nest a button
   in a button. Expansion follows `expand-on`: a hover or a keyboard focus on a seat, or
   a long press on a coarse pointer (useDockState); a press on a seat is the seat's.
   Both reads are functions, decided on every render and every event: `useSlots()` is not
   reactive, so a computed over it would keep the slots as they were at mount, and a
   `#collapsed` that arrives later would sit in a summary with no role, tab stop or name. */
const persistentFace = (): boolean =>
    !slots.collapsed && (!!slots.persistent || !!slots["persistent-end"]);

/* THE CAPSULE. Seats written in `#capsule` stand in glass of their own while the dock is open: a
   trailing region (`.dock-persistent.dock-capsule`) that keeps its own pad. Folded, they are no
   part of the dock: the folded face is the dock's own, and the region is hidden and inert, so
   its seats leave the tab order and the accessibility tree. As the dock opens the capsule draws
   out of the dock's end by a neck that thins and lets go, and a fold joins it again
   (useDockGlass, capsule.css). The region is rendered once and never moved in the tree, so a
   pressed seat, a tooltip and a popover anchor survive the split, and a focused seat's focus
   moves to the folded face as it joins (the collapse's hand-off, below). A press on a capsule
   seat is a press inside the dock (`useDockState`), and the pair is one toolbar under the name
   the host gives the dock: the root claims the role, with one roving stop across the run's
   seats and the capsule's (`useDockRun`). Unauthored, the slot renders no element and stamps
   no attribute, and the root keeps the attributes it had.
   A `#persistent` or `#persistent-end` region with a `<DockSeparator>` at its inner edge stands
   in glass of its own too, folded and open (DOCK_PIECE_SELECTOR). */
function rootBindings(attrs: Record<string, unknown>): Record<string, unknown> {
    if (!slots.capsule) return attrs;
    return {
        ...attrs,
        "data-capsule": "",
        role: toolbar.value ? "toolbar" : attrs.role,
        "aria-orientation": toolbar.value ? orientation.value : attrs["aria-orientation"],
    };
}
/* Folded, the run and the capsule are inert and their seats leave the roving set; open,
   they return. */
watch(
    () => [outerCurrentLayer.value, !!slots.capsule],
    () => {
        if (slots.capsule) syncRoving();
    },
    { flush: "post" },
);
/* A SIDE DOCK STANDS STILL. A vertical dock that folds to a face of its own keeps its open
   length, and its glass closes round the chosen seat (dockStill.ts). One with a region that stays
   folds round that region, and a rim is drawn round the dock's whole box. */
const stands = (): boolean =>
    orientation.value === "vertical" && !!slots.collapsed && !slots.persistent && !slots["persistent-end"] && !slots.rim &&
    !regionWanted(siteId.value, "persistent") && !regionWanted(siteId.value, "persistent-end");
const summaryIsDisclosure = (): boolean =>
    outerCurrentLayer.value === "summary" && !persistentFace();
/** Once the expand has patched the full face live, focus its first seat. The full face
    is the fallback focus target (it carries `tabindex="-1"`): a dock whose expanded face
    holds NO focusable descendant would otherwise no-op to <body>, and the summary goes
    inert on expand — a keyboard trap. */
async function focusFirstSeat(): Promise<void> {
    await nextTick();
    const seats = [...(fullEl.value?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ?? [])];
    // A side dock opens from its chosen seat, so the keyboard starts there: the first may be
    // scrolled away, and bringing it in would move the rest.
    const chosen = dockEl.value?.hasAttribute("data-stands") ? chosenOf(seats) : undefined;
    (chosen ?? seats[0] ?? fullEl.value)?.focus({
        preventScroll: true,
    });
}

/* A PRESS BETWEEN SEATS KEEPS FOCUS WHERE IT WAS. The run's pane and a layer's active
   face carry `tabindex="-1"` so the dock can hand them focus (above, and a face swap),
   and a press whose nearest focusable ancestor is one of them would focus it, so a key
   pressed after drew a ring around the whole run or face. Neither is a control, so the
   press moves no focus; a press on a control focuses it as before. Editable text counts
   as a control (an element the engine edits, whatever its `contenteditable` value says),
   so a press on it still puts the caret there. Only a press that can do nothing but move
   focus is held, since holding a press cancels all it does: a middle press keeps its
   default, which starts autoscroll on some systems, and so does a press that can start a
   drag or a text selection, on or inside an element the engine drags (`draggable`, true
   by default on images and links) or on text a site lets the reader select (a
   `user-select` other than the dock's `none`). That property is not inherited: an
   element's `auto` takes its parent's value, which Chromium and WebKit compute and
   Firefox leaves as `auto`, so the read climbs to the first value that is not `auto`. */
const PRESS_FOCUS = `${FOCUSABLE_SELECTOR}, [tabindex], iframe, audio[controls], video[controls]`;
function pressFocusTarget(hit: EventTarget | undefined): Element | null {
    for (let el = hit instanceof Element ? hit : null; el; el = el.parentElement) {
        if ((el instanceof HTMLElement && el.isContentEditable) || el.matches(PRESS_FOCUS)) return el;
    }
    return null;
}
function pressStartsDragOrSelection(hit: Element, pane: Element): boolean {
    for (let el: Element | null = hit; el && el !== pane; el = el.parentElement) {
        if (el instanceof HTMLElement && el.draggable) return true;
    }
    for (let el: Element | null = hit; el; el = el.parentElement) {
        const style = getComputedStyle(el);
        const select = style.userSelect || style.webkitUserSelect;
        if (select && select !== "auto") return select !== "none";
    }
    return false;
}
function onRootMousedown(event: MouseEvent): void {
    if (event.button !== 0) return;
    const hit = event.composedPath()[0];
    const pane = pressFocusTarget(hit);
    if (!(hit instanceof Element) || !pane?.matches(".dock-layer--full, .dock-face")) return;
    if (pressStartsDragOrSelection(hit, pane)) return;
    event.preventDefault();
}

async function onSummaryKeydown(event: KeyboardEvent) {
    if (!summaryIsDisclosure() || !["Enter", " "].includes(event.key)) return;
    event.preventDefault();
    onClickCollapsed();
    await focusFirstSeat();
}

/* KEYBOARD FOCUS ON THE FOLDED FACE REOPENS THE DOCK ("reopen on pointer or focus").
   Tab onto the summary expands the dock as focus anywhere in it does (`onFocusIn`,
   called here so the expand is queued before the hand-off's tick), and hands focus to the first seat before the summary goes inert, as
   Enter does. Two focuses are not the user's reach and do not expand: the collapse's
   own hand-off (the watcher below puts focus here as the dock folds, through
   `handFocus`), and a pointer press on the summary, whose click is the disclosure
   (`onClickCollapsed`). */
function onSummaryFocusIn(event: FocusEvent): void {
    const reach =
        !handingFocus() &&
        summaryIsDisclosure() &&
        !!summaryEl.value?.matches(":focus-visible");
    event.stopPropagation();
    if (!reach) return;
    onFocusIn();
    void focusFirstSeat();
}

// Escape belongs to the innermost owner. The gate is STRUCTURAL, not `defaultPrevented`:
// reka's DismissableLayer handles Escape on a WINDOW-level bubble and only READS
// `defaultPrevented` (`if (!event.defaultPrevented) emits("dismiss")`) — it never SETS
// it. So an element-level `!event.defaultPrevented` gate always sees `false` and is
// inert, and calling `preventDefault()` here would SUPPRESS reka's own dismiss. Instead:
// if the key came from inside an OPEN DISMISSABLE layer (a non-portalled Popover, an open
// menu), that layer owns the dismiss and the dock stays expanded. Portalled
// Select/Dropdown content never bubbles through this handler at all.
//
// The probe is narrowed on BOTH axes. By KIND: `OPEN_DISMISSABLE_LAYER_SELECTOR` reads
// reka's `[data-dismissable-layer]` marker, not any `data-state="open"` — reka stamps
// that on Accordion/Collapsible too, and an open accordion in the pane owns no Escape,
// so it must not eat the collapse. By SCOPE: the matched layer must live INSIDE the
// region the key came through. `closest()` walks the whole ancestor chain, so a dock
// hosted inside an open Dialog would otherwise match the DIALOG and never
// Escape-collapse. The persistent seats and the capsule's take the same Escape, and a
// layer open inside their region owns its own.
function onFullKeydown(event: KeyboardEvent): void {
    if (event.key !== "Escape") return;
    const layer = (event.target as Element | null)?.closest?.(
        OPEN_DISMISSABLE_LAYER_SELECTOR,
    );
    if (layer && (event.currentTarget as Element).contains(layer)) return;
    // An overlay opened from the dock holds it, and while one is open
    // Escape is that overlay's (it closes and focus returns to its trigger). Only with
    // nothing open does Escape fold the dock.
    if (isHeld.value) return;
    collapse();
}

/* THE COLLAPSE HANDS FOCUS TO THE SUMMARY. On the collapse edge the expanded face goes
   inert and every overlay its seats opened closes (`useDockParticipation`'s `close`,
   stamped `data-glass-dock-face`).
   Focus held in either place has nowhere left to stand: the face's controls are inert,
   and an overlay's own focus return aims at its trigger, which sits in that same inert
   face, so the engine drops it to <body>. Where focus stood is read on the edge itself
   (a `pre` watcher, before the patch that writes `inert`), and once the summary is live
   it takes focus, as the Escape path always gave it. One path for every collapse:
   Escape, `collapse()`, and the collapse-owned overlay close. Focus anywhere else (the
   persistent region, the page) is not the dock's and is left where it is. The
   overlay's later return to its inert trigger is a no-op on an inert element. An
   overlay a `#persistent` control opened is not the face's: it stays open, focus in it
   stays, and taking it would send its own focus return to a live trigger and re-expand
   the dock (critic-3 D-1). A persistent face has no summary to take focus: its first
   seat takes it, never the capsule's and never the inert copy a reduced-motion fade
   holds beside it. Focus on a capsule seat, or in what one opened, is held the same
   way: the capsule is of the face and goes inert as the dock folds, so its focus moves
   to the folded face before it would drop. Where focus stood is read through shadow
   roots, so a dock mounted in one hands it over too. */
watch(visualExpanded, async (isExpanded, was) => {
    if (!was || isExpanded) return;
    const active = deepActive();
    const held =
        (!!active && (!!fullEl.value?.contains(active) || !!capsuleEl.value?.contains(active))) ||
        active?.closest("[data-glass-dock-face]")?.getAttribute("data-glass-dock-owner") ===
            dockId;
    if (!held) return;
    await nextTick();
    const target = persistentFace()
        ? dockEl.value?.querySelector<HTMLElement>(
              `.dock-persistent:not([data-copy], .dock-capsule) :is(${FOCUSABLE_SELECTOR})`,
          )
        : summaryEl.value;
    if (!target || target.hasAttribute("inert")) return;
    // The dock's own move: the root's `focusin` does not open the dock on it, and it is
    // not the keyboard's focus.
    handFocus(target);
});

/* THE OPEN OWNS THE FOLDED FACE'S DROP. On the expand edge the folded face goes inert, and
   the engine drops the focus it holds (Escape's collapse handed it to the summary) to
   <body>, in the patch that writes `inert` or soon after, while the dock opens. That drop
   is the dock's own move, not focus leaving the dock, so it starts no wait. The open moves
   no focus, so a hover that opens the dock draws no ring and opens no seat's hint. */
function onRootFocusOut(event: FocusEvent): void {
    const target = event.target instanceof Node ? event.target : null;
    if (!event.relatedTarget && visualExpanded.value && summaryEl.value?.contains(target)) return;
    onFocusOut(event);
}

/* The CLICK-INTEGRITY guard. Scopes the collapsed-tap / hover-
   approach pass-through to the TAPPED ELEMENT'S IDENTITY (captured at pointerdown)
   so a mid-morph layer swap can never activate a DIFFERENT control under the
   stationary pointer (the deck's Home-under-gear-tap + gear-click-advances-slide
   defects). The handlers ride the dock root in the CAPTURE phase; `markExpandFlip`
   opens the morph-settle window on every collapsed→expanded flip. This retires the
   consumer-side interim guards (slides' `@touchend.prevent` + 320ms capture-phase
   click guard) — the `expanded` ref STAYS exposed (a protected binary-consumer
   surface), the consumer just no longer needs a guard keyed off it. */
const {
    onPointerDownCapture,
    onPointerCancelCapture,
    onClickCapture,
    markExpandFlip,
    pressKeepaliveLayer,
} = useDockClickIntegrity({
    rootEl: dockEl,
    visualExpanded,
});

/* [2026-08-24 · BK #47 W3 LATTICE] The `useDockTouchGate` construction and its
   `deactivate()` arm on the collapse flip are DELETED (see the header). What remains is
   the half that was never the gate's: a collapsed→expanded flip marks the
   click-integrity window, so a click that races the FLIP and lands on a swapped-in
   control is swallowed by the integrity guard. (`isTransitioning` is owned by the
   `dockMorphing` spring-settle watch above.) */
watch(visualExpanded, (isExpanded) => {
    if (isExpanded) markExpandFlip();
});

/* How many controls the run holds (R-12; `useDockRun`'s `controls`), written
   to the controls preset that wraps this dock through an internal channel, never exposed. */
const controlCountOut = inject(DOCK_CONTROL_COUNT_KEY, null);
if (controlCountOut) watch(controlCount, (n) => (controlCountOut.value = n), { immediate: true });

defineExpose({
    expanded,
    isPinned,
    isHeld,
    isTransitioning,
    expand,
    collapse,
    keepOpen,
    release,
});
</script>

<template>
    <div
        ref="dockEl"
        v-bind="rootBindings($attrs)"
        class="glass-dock"
        data-engagement="held"
        :class="[
            orientation,
            { expanded: visualExpanded, collapsed: !visualExpanded, pinned: isPinned, 'fit-content': fitContent, 'always-expanded': alwaysExpanded},
        ]"
        :data-backdrop-mode="props.backdropMode"
        :data-run="props.run === 'plain' ? 'plain' : undefined"
        :data-anchor="props.anchor === 'center' ? undefined : props.anchor"
        :data-lens="props.lens || undefined"
        :data-stands="stands() ? '' : undefined"
        :data-held="graspHeld || undefined"
        :data-persistent="$slots.persistent || $slots['persistent-end'] || regionWanted(siteId, 'persistent') || regionWanted(siteId, 'persistent-end') ? '' : undefined"
        @mouseenter="onMouseEnter"
        @mouseleave="onMouseLeave($event)"
        @focusin="onFocusIn"
        @focusout="onRootFocusOut"
        @mousedown="onRootMousedown"
        @pointerdown.capture="onPointerDownCapture"
        @pointercancel.capture="onPointerCancelCapture"
        @click.capture="onClickCapture"
    >
        <!-- The glass: one layer, cut to the outline of every piece (dock.css, useDockGlass). -->
        <div ref="glassEl" class="dock-glass" aria-hidden="true">
            <svg width="0" height="0"><mask :id="`${dockId}-cut`" maskUnits="userSpaceOnUse" x="0" y="0" width="9999" height="9999"><path ref="maskEl" fill="#fff" /></mask></svg>
        </div>
        <slot name="rim" />
        <!-- A region that stays, folded and open; it is no face and never fades. -->
        <div
            v-if="$slots.persistent || regionWanted(siteId, 'persistent')"
            ref="persistentEl"
            class="dock-persistent dock-persistent-start"
            @keydown="onFullKeydown"
        >
            <slot name="persistent" />
        </div>

        <!--
            The two layers (full and the collapsed summary) stack on a 1/1 grid in both
            orientations; the carrier moves the size on the dock's axis. An
            `always-expanded` dock renders the `full` pane in-flow and the `summary` pane
            out-of-flow, so a vertical nav column that opts out of collapse reads as a
            plain static column.
        -->
        <div ref="outerEl" class="dock-controls">
        <div class="dock-layers">
            <!-- `inert` and `is-active` read the SAME
                 orchestrator layer identity (NOT the raw `expanded`). The bug:
                 an `alwaysExpanded`/mid-flip vertical dock has `visualExpanded` true
                 (pane painted active) yet `expanded` false → the pane was `:inert`
                 (every control non-interactive) while VISIBLE — a painted-but-dead
                 column (glass-dock-codebase.md §2.3). GU-4's sole exception is the
                 witnessed full-pane press retained until its click/cancel. -->
            <!--
                THE RUN. `dock-run` rides the SAME element as `dock-layer--full`: zero
                new DOM, deliberately. This box is
                already the one whose children are the seats, already the one the
                pre-lattice port scrolled, and already the common ancestor the W5
                cut-cap timeline scopes to. Interposing a wrapper would make every
                consumer's seats grandchildren of the flex run and buy nothing.

                `role="toolbar"` + `aria-orientation` are claimed only while every child
                of the run is a declared seat, glass's DockSeparator and reka's form
                `<select>` aside (`useDockRun`'s `toolbar`; atlas G-4, b-ii):
                the arrow-key contract the role promises is the roving tabindex, and a run
                holding an undeclared control does not keep it. No `aria-label`
                is minted here: an unlabelled toolbar announces as "toolbar", which is
                honest, whereas a hardcoded generic name would OVERRIDE whatever the
                consumer put on the dock root via `$attrs` and read as the library's
                copy in the user's product.
            -->
            <div
                ref="fullEl"
                :id="`${dockId}-full`"
                :role="toolbar && !$slots.capsule ? 'toolbar' : undefined"
                :aria-orientation="toolbar && !$slots.capsule ? orientation : undefined"
                :aria-label="toolbar && !$slots.capsule && typeof attrs['aria-label'] === 'string' ? attrs['aria-label'] : undefined"
                :class="['dock-layer dock-layer--full dock-run', {
                    'is-active': outerCurrentLayer === 'full',
                    'is-leaving': outerLeavingLayer === 'full' || (pressKeepaliveLayer === 'full' && outerCurrentLayer !== 'full'),
                    'is-press-keepalive': pressKeepaliveLayer === 'full',
                }]"
                :inert="(outerCurrentLayer !== 'full' && pressKeepaliveLayer !== 'full') || undefined"
                tabindex="-1"
                @keydown="onFullKeydown"
            >
                <DockFace><slot /></DockFace>
                <span v-if="choosing" class="dock-run-mark" aria-hidden="true"><span ref="markEl"></span></span>
            </div>
            <div
                ref="summaryEl"
                :id="`${dockId}-summary`"
                :class="['dock-layer dock-layer--summary', {
                    'is-active': outerCurrentLayer === 'summary',
                    'is-leaving': outerLeavingLayer === 'summary',
                }]"
                :inert="(outerCurrentLayer !== 'summary') || undefined"
                :role="summaryIsDisclosure() ? 'button' : undefined"
                :data-engagement="summaryIsDisclosure() ? 'disclosed' : undefined"
                :tabindex="summaryIsDisclosure() ? 0 : undefined"
                :aria-label="summaryIsDisclosure() ? props.collapsedLabel : undefined"
                :aria-expanded="summaryIsDisclosure() ? 'false' : undefined"
                :aria-controls="summaryIsDisclosure() ? `${dockId}-full` : undefined"
                @focusin="onSummaryFocusIn"
                @keydown="onSummaryKeydown"
                @click="onClickCollapsed"
            >
                <DockFace collapsed><slot name="collapsed">
                    <!-- With no face of its own and no region that stays, a folded dock shows three dots. -->
                    <svg v-if="!alwaysExpanded && !persistentFace()" class="dock-more" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.75" /><circle cx="12" cy="12" r="1.75" /><circle cx="19" cy="12" r="1.75" /></svg>
                </slot></DockFace>
            </div>
        </div>
        </div>

        <!--
            The TRAILING persistent
            region, the mirror of the leading `#persistent` slot. A stable, always-
            present control cluster on the TRAILING edge (the iOS trailing-utility
            group), in-flow in BOTH collapsed AND expanded, NEVER `:inert`, NEVER a
            crossfade pane — it holds steady beside the expand-on-demand content
            while the morph aperture animates on the ONE spring. Rendered only when
            authored, so a dock with no trailing persistent controls is byte-identical
            to before. The greenfield dock ships BOTH persistent slots natively.
        -->
        <div
            v-if="($slots['persistent-end'] || regionWanted(siteId, 'persistent-end')) && !$slots.capsule"
            ref="persistentEndEl"
            class="dock-persistent dock-persistent-end"
            @keydown="onFullKeydown"
        >
            <slot name="persistent-end" />
        </div>
        <!--
            THE CAPSULE (script, THE CAPSULE). One branch of the trailing region's own
            condition, so a dock without `#capsule` keeps the one anchor it had.
            The region is inert while the run is: folded, and from the first frame of a
            fold, except that a press the fold lands under keeps it live for that press's
            click, as it keeps the run's pane (`useDockClickIntegrity`). Its seats are of
            the face, as the run's are (`DockFace`), so what one opened closes as the dock
            folds.
        -->
        <template v-else-if="$slots.capsule">
            <div
                v-if="$slots['persistent-end']"
                ref="persistentEndEl"
                class="dock-persistent dock-persistent-end"
                @keydown="onFullKeydown"
            >
                <slot name="persistent-end" />
            </div>
            <div
                ref="capsuleEl"
                class="dock-persistent dock-capsule"
                :inert="(outerCurrentLayer !== 'full' && pressKeepaliveLayer !== 'capsule') || undefined"
                @keydown="onFullKeydown"
            >
                <DockFace><slot name="capsule" /></DockFace>
            </div>
        </template>
        <!--
            THE LIVE REGION. Reach announces the seat it glided to
            ([2026-08-24 · BK #47 W6]). It sits OUTSIDE `.dock-run` on purpose: every
            direct child of the run is a lattice seat (`scroll-snap-align: center`,
            `flex: 0 0 auto`, run.css), and a zero-width announcement node inside it
            would be a snap target the user could scroll to and land on. Visually hidden
            by the one-pixel clip rather than `display: none`, which would take it out of
            the accessibility tree and silence the announcement it exists to carry.
        -->
        <div ref="statusEl" class="dock-run-status" role="status" aria-live="polite"></div>
        <!-- The retired fission facility's bridge and `#split` slot stay absent, with no
             alias; `#capsule` (above) is the trailing region of the dock's own. -->
    </div>
</template>
