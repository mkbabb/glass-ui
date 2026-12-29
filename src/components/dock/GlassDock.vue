<script setup lang="ts">
// The shell-prop derivation (variant/shape/orientation/density/collapse surface +
// the container-query style + the discriminated-union prop types) lives in
// ./composables/useDockShellProps; the `isTransitioning` flag resolves from the
// morph orchestrator's OWN spring settle (`morphing`) —
// excised the CSS-transition-era wrong-clock settle timer +
// dead `@transitionend` resolver (useDockMorphWindow).
//
// [2026-08-24 · BK #47 W3 LATTICE] ~~The collapsed-pill touch-gate lives in
// ./composables/useDockTouchGate~~ — DELETED, and with it the four `@touchstart/move/
// end` bindings and the `deactivate()` call on the collapse flip. A JS touch gate
// beside a native snap scroller is a SECOND OWNER of one gesture: under
// `touch-action: pan-x` (run.css) the inline gesture belongs to the scroller, and
// `touchmove` is non-cancelable once native scroll begins, so the gate could only ever
// have discriminated tap-from-scroll by guessing at a stream it no longer controls.
// Tap-to-expand is unaffected — it is the `@click="onClickCollapsed"` on the summary
// face, which is what actually fired it. This SFC composes the dual-layer grid, the
// axis-aware expand/collapse transition, and the pointer/focus hold machinery.
// The retired fission facility (its goo bridge and its `#split` slot) stays absent, with
// no alias. The `#capsule` slot (THE CAPSULE, below) is no part of it: its seats part from
// the dock's trailing end into a plate of their own on the dock's own scalar, and are
// hidden in the dock while it is folded.
import {
    computed,
    nextTick,
    onBeforeUnmount,
    onMounted,
    ref,
    useId,
    useSlots,
    useTemplateRef,
    watch,
} from "vue";
// The sampled-luminance observer is wired ON for every
// `backdropMode: "live"` dock (the surface the user reported unreadable over light, and the
// one most often over a live/bright backdrop). It REFINES the declarative bucket +
// the Arm-1 self-engage (both stay the floor); a dark-substrate consumer opts out via
// `--glass-level: 0` on the dock or `backdropMode: "static"`. Imported
// directly (NOT via the glass barrel) — the composable is demo-private (path B): the
// dock is the binary consumer #1, the public barrel seat awaits a 2nd binary consumer
// (docs/consumer-evidence/use-glass-backdrop-luminance.md names the booked trigger).
import { FOCUSABLE_SELECTOR, deepActive } from "../_shared/focus";
import { readReducedMotion } from "../../composables/motion/core/useReducedMotion";
import { useGlassBackdropLuminance } from "../../composables/glass/useGlassBackdropLuminance";
import { HOVER_INTENT_MS, OPEN_DISMISSABLE_LAYER_SELECTOR } from "./constants";
import { DockFace, provideDockContext } from "./composables/dockContext";
import { handFocus, handingFocus, useDockState } from "./composables/useDockState";
import { useDockMorphOrchestrator } from "./composables/useDockMorph";
import { useDockExpandedSize } from "./composables/dockMorphMeasure";
import { useDockShellProps, type DockProps } from "./composables/useDockShellProps";
import { useDockClickIntegrity } from "./composables/useDockClickIntegrity";
// [2026-08-24 · BK #47 W3 LATTICE + W6] The run: reach to the seat's snap position via
// subtree capture, roving tabindex, and the live-region announcement.
// ~~useDockOverflowFit — an RO measuring the full layer's inline overflow to toggle
// `[data-dock-overflow]`, so overflow.css's scroll track + FadingScroll mask engaged
// only when the row exceeded the cap~~ — DELETED with `overflow.css`. A capped axis IS
// a scroll axis: the run is `overflow: auto` unconditionally and the engine scrolls it
// exactly when there is something to scroll, so the observer, the attribute and the
// two CSS branches were three moving parts expressing one fact the platform already
// had.
import { useDockRun } from "./composables/useDockRun";
import { useDockRunMark } from "./composables/useDockRunMark";

/* The attrs contract. Fall-through attrs (class, data-testid, aria-*, the container
   styles every gate + consumer targets via `.glass-dock[...]`) belong on the
   `.glass-dock` root: `inheritAttrs: false` + an explicit `v-bind="$attrs"` on the dock
   div is what puts them there.

   ~~the `.glass-dock-frame` shell is STRUCTURAL chrome (the switcher's non-clipping
   positioning context), never the consumer's surface … keep the frame byte-transparent
   to every existing selector contract~~ — [2026-08-10 · BK #47 W1] the frame this
   paragraph is about NO LONGER EXISTS. `styles/dock.css:206` retired the
   `.glass-dock-frame` `display:contents` frame-escape when the fan/menu/search surfaces
   became top-layer popovers, and the detector agrees: `grep -rn "glass-dock-frame" src
   demo tests` → 2 hits this seat, BOTH prose (this comment and the dock.css line that
   retired it), zero CSS rules and zero rendered elements. `inheritAttrs: false` is
   therefore load-bearing on its own terms — the single `.glass-dock` root — and not,
   as written here, a device for keeping a wrapper transparent. */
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
});

/* The resolved shell-prop computeds — shape/orientation, the collapse surface
   (`alwaysExpanded`/`startCollapsed`, both derived from the one `collapse` member),
   and `fitContent`.

   [2026-08-24 · BK #47 W3 LATTICE] ~~`scrollClass`~~ is struck with the two-mode port
   it selected. The class existed to tell `overflow.css` which axis to open a scroll
   track on; under the lattice BOTH axes open one on the same element (`.dock-run`) and
   the orientation that picks between them is already on the root. */
const { startCollapsed, shape, orientation, alwaysExpanded, fitContent } =
    useDockShellProps(props);

const dockEl = useTemplateRef<HTMLElement>("dockEl");
const layersEl = useTemplateRef<HTMLElement>("layersEl");
const fullEl = useTemplateRef<HTMLElement>("fullEl");
const summaryEl = useTemplateRef<HTMLElement>("summaryEl");
const statusEl = useTemplateRef<HTMLElement>("statusEl");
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

/* THE RUN. The full face IS the run — the box whose children are the seats, the box
   the port scrolls, and the common ancestor the cut-cap timeline scopes to. Reach,
   roving tabindex and the announcement all read the SAME seat list, so they live in
   one composable rather than three that must agree. */
const { toolbar, syncRoving } = useDockRun({ runEl: fullEl, statusEl, orientation, capsuleEl });
/* One selected plate for a navigation run, gliding between `aria-current` seats: the
   run renders its inert `.dock-run-mark` while `marked` (run.css, THE ACTIVE MARK). */
const { marked: runMarked } = useDockRunMark({ runEl: fullEl });

/* Wire the sampled-luminance observer ON for
   the dock by default. It writes `--glass-backdrop-luma` + derives the
   `--glass-backdrop: light|dark` bucket on the dock root, DYNAMICALLY tracking the
   painted backdrop (a live aurora bleed) the static bucket is too coarse for. The
   Arm-1 self-engage + the declarative bucket stay the FLOOR — this REFINES.
   Wired ON for every `backdropMode: "live"` dock; a `"static"` dock uses the
   solid plate with no observer. */
if (props.backdropMode === "live") {
    // Hand the field canvas as a REACTIVE GETTER, not
    // a by-value snapshot. `props.backgroundCanvas` is the DockStage aurora canvas,
    // which resolves POST-MOUNT (the scoped-slot `canvasRef` is null during this
    // setup). Passing the raw value captured null forever → the observer never entered
    // the live `sampleAnimated` path → the whole dock band was a DEAD observer (0 of 12
    // docks stamped the writer-fired witness). The getter re-resolves each sample, so
    // the observer picks up the field the moment it paints + writes real luma/ambient-hue.
    useGlassBackdropLuminance(dockEl, {
        backgroundCanvas: (): HTMLCanvasElement | null => {
            const bc = props.backgroundCanvas;
            return typeof bc === "function"
                ? bc()
                : bc instanceof HTMLCanvasElement
                  ? bc
                  : null;
        },
    });
}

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
    expandOn: computed(() => props.expandOn),
    hoverIntent: computed(() => props.hoverIntent ?? HOVER_INTENT_MS),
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

provideDockContext({
    id: dockId,
    orientation,
    keepOpen,
    release,
    held: graspHeld,
    expanded: visualExpanded,
});

/* The SPINE plate owns clipping. Portaled menu and search surfaces remain outside the
   dock's layout, while `.glass-dock` uses layout containment without paint clipping. */

/* (the width-seizure cure) — measure the two convex-blend endpoints
   ONCE per content change (`--dock-expanded-px`/`--dock-collapsed-px`); the visible
   size is a ratio-FREE blend off `--dock-morph-t` (shape.css), so the unbounded
   per-swap ratio is gone by construction. See dockMorphMeasure for the floors.

   [2026-08-24 · BK #47 W7 MORPH] The endpoint-poisoning cure lives inside
   `dockMorphMeasure` — a posture flip no longer writes an endpoint from a root that has
   not laid out in that posture. Nothing is needed HERE: see the composable for why the
   spec's proposed one-frame hold is the wrong mechanism for the right defect.

   [2026-10-21 · 10.1.2 · O-101] `measure` goes to the morph orchestrator below, which
   calls it when it arms (post-flush, before `[data-morphing]`), so an expand reserves
   the box of the pane it opens onto, not a span latched before the pane changed.

   [2026-10-28 · 10.1.3 · O-110] The orchestrator also has it read the boxes painted
   before the posture patch and pin the morph's origins to them when it arms, so an
   edge-anchored dock grows from its anchored edge from the first frame. */
const geometry = useDockExpandedSize({
    rootEl: dockEl,
    contentEl: layersEl,
    expandedEl: fullEl,
    collapsedEl: summaryEl,
    axis: orientation,
});

/* The dock morph orchestrator owns the built-in collapsed↔expanded pair and writes
   one root scalar. Nested face swaps are independently owned by DockCrossfade. */
const outerActiveLayer = computed<string>(() =>
    visualExpanded.value ? "full" : "summary",
);
/* [2026-08-24 · BK #47 W3 LATTICE] ~~`const outerLayerAxis = computed(() =>
   orientation.value)`~~ — DELETED. `useDockExpandedSize` above now takes `axis:
   orientation` directly, and this alias' only remaining reader was a comment. It was
   never a derivation: an identity `computed` over one ref is a second name for that
   ref, and a second name is exactly how "which axis does the morph run on" acquires
   two answers that can drift. The orchestrator reads `orientation`. */
const {
    outerCurrentLayer,
    outerLeavingLayer,
} = useDockMorphOrchestrator({
    rootEl: dockEl,
    outerActiveLayer,
    // `isTransitioning` resolves from the morph's OWN
    // spring settle: the orchestrator notifies arm→true / settle→false (alongside the
    // single `[data-morphing]` busy signal). The CSS-transition-era wrong-clock settle
    // timer + dead `@transitionend` resolver (useDockMorphWindow) are excised — no
    // legacy timer, no plausibly-settled fallback.
    onMorphActiveChange: (active) => {
        isTransitioning.value = active;
    },
    geometry: {
        ...geometry,
        measure: () => {
            readSummaryAtArm();
            geometry.measure();
        },
    },
});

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
const slots = useSlots();
const persistentFace = (): boolean =>
    !slots.collapsed && (!!slots.persistent || !!slots["persistent-end"]);

/* THE CAPSULE. Seats written in `#capsule` stand in a plate of their own
   (`.dock-capsule-plate`) while the dock is open: a trailing region
   (`.dock-persistent.dock-capsule`) that keeps its own pad. Folded, they are no part of
   the dock: the folded face is the dock's own, and the region is hidden and inert, so
   its seats leave the tab order and the accessibility tree. On an expand the capsule
   buds from the folded plate's trailing cap, the seam rounds on the first part of the
   dock spring's scalar and the gap opens and the seats come in on the last part; a fold
   runs the same frames back and merges it into the dock (capsule.css). The region is
   rendered once and never moved in the tree, so a pressed seat, a tooltip and a popover
   anchor survive the split, and a focused seat's focus moves to the folded face as it
   merges (the collapse's hand-off, below). A press on a capsule seat is a press inside
   the dock (`useDockState`), and the pair is one toolbar under the name the host gives
   the dock: the root claims the role, with one roving stop across the run's seats and
   the capsule's (`useDockRun`). Unauthored, the slot renders no element and stamps no
   attribute, and the root keeps the attributes it had. */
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
const summaryIsDisclosure = (): boolean =>
    outerCurrentLayer.value === "summary" && !persistentFace();
/** Once the expand has patched the full face live, focus its first seat. The full face
    is the fallback focus target (it carries `tabindex="-1"`): a dock whose expanded face
    holds NO focusable descendant would otherwise no-op to <body>, and the summary goes
    inert on expand — a keyboard trap. */
async function focusFirstSeat(): Promise<void> {
    await nextTick();
    (
        fullEl.value?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR) ?? fullEl.value
    )?.focus({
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

// ── The GRASP mount (glass/grasp.css) ────────────────────────────────────────────
// Keyed on `graspHeld` — an actual POINTER hold on a descendant control — never on
// the posture count: the optic is the material's answer to a hand, and an armed
// search field or an open popover is not one.
// The carriers exist exactly as long as the gesture's optic does: mounted the frame
// the hold begins, unmounted on the release fade's OWN `transitionend` — never a
// timer, which drifts against the paint. The register reads their presence, so
// "releasing" needs no flag: carriers mounted + `data-held` gone IS the release. The
// `graspHeld` guard on the end handler keeps a re-grab mid-release from unmounting
// under the finger (that fade reverses, and its `transitionend` still fires).
const grasping = ref(false);
watch(graspHeld, (held) => {
    if (held) grasping.value = true;
});
function onGraspReleaseEnd(event: TransitionEvent): void {
    if (event.propertyName === "opacity" && !graspHeld.value) grasping.value = false;
}

defineExpose({
    expanded,
    isPinned,
    isHeld,
    graspHeld,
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
        :class="[
            orientation,
            `shape-${shape}`,
            { expanded: visualExpanded, collapsed: !visualExpanded, pinned: isPinned, 'fit-content': fitContent, 'always-expanded': alwaysExpanded },
        ]"
        :data-backdrop-mode="props.backdropMode"
        :data-anchor="props.anchor === 'center' ? undefined : props.anchor"
        :data-run="props.run === 'plain' ? 'plain' : undefined"
        :data-held="graspHeld || undefined"
        :data-persistent="$slots.persistent || $slots['persistent-end'] ? '' : undefined"
        @mouseenter="onMouseEnter"
        @mouseleave="onMouseLeave($event)"
        @focusin="onFocusIn"
        @focusout="onRootFocusOut"
        @mousedown="onRootMousedown"
        @pointerdown.capture="onPointerDownCapture"
        @pointercancel.capture="onPointerCancelCapture"
        @click.capture="onClickCapture"
    >
        <!--
            `.glass-dock` is the single root (kept a lone root element so `$el` resolves to it
            for ref-passing consumers). Portaled menus and search surfaces do not contribute to
            its layout, and the SPINE plate owns the visual clip.
        -->
        <!--
            L0 THE PLATE (the lens). One absolute, non-interactive
            (aria-hidden, decoration) element that owns backdrop-filter + the visual clip,
            pointer absorption, grain, and whose VISIBLE EXTENT morphs via clip-path off
            the ONE plate-scoped `--dock-t` (dock/dock.css). Its ONE surface layer lerps
            between the collapsed/expanded rungs. It seats at z-index:-1 within the box's stacking context
            (below the in-flow control run, above the box's drop-shadow), a SIBLING of the
            controls — never their ancestor — so a control hover plate overhangs the plate
            edge UN-CLIPPED. The box (`.glass-dock`) is structural (layout + elevation).
        -->
        <!--
            The plate is the GRASP register's host (glass/grasp.css): `data-held` rides
            the PLATE, not the box, because the plate is the surface that carries the
            veil and the lens. The two filter-only carriers mount only while the gesture
            is live and unmount on the release's own `transitionend` — the register
            reads their presence, so nothing here needs a releasing flag. The edge is
            `graspHeld` (a pointer down on a descendant), never the posture count.
        -->
        <div class="dock-plate" aria-hidden="true" :data-held="graspHeld || undefined">
            <template v-if="grasping">
                <span class="glass-grasp-carrier" data-grasp="rest"></span>
                <span
                    class="glass-grasp-carrier"
                    data-grasp="grasp"
                    @transitionend="onGraspReleaseEnd"
                ></span>
            </template>
        </div>

        <!--
            L1 THE CONTROLS. The normal-flow control run OVER the plate.
            `display: contents` (dock/dock.css) so it GROUPS the controls the SFC places
            WITHOUT interposing a flex context — the controls stay direct flex children of
            `.glass-dock` (the flex layout is unchanged). At rest no ancestor clips them
            (`overflow: visible` both axes); while `[data-morphing]` is set the box clips
            on the morph axis only (dock/styles/shell.css, the morph clip).
        -->
        <div class="dock-controls">
        <!--
            The PERSISTENT region. The `#persistent` slot is a root
            flex SIBLING of the morph-region, in-flow in BOTH collapsed AND expanded,
            NEVER `:inert`, NEVER a crossfade pane. It is the iOS Now-Playing /
            Stage-Manager idiom done STRUCTURALLY: a stable always-present region beside
            the expand-on-demand content region, so a consumer keeps a control visible
            while collapsed WITHOUT hand-duplicating it into both the `#default` and
            `#collapsed` slots. It rides the root padding/radius morph (it inherits the
            `--dock-morph-t` chrome) but is not part of a face crossfade — it
            holds steady (no crossfade, no jitter) while the morph-region's aperture
            animates on the ONE spring. Rendered only when authored ($slots.persistent),
            so a dock with no persistent controls is byte-identical to before.
        -->
        <!--
            The dock has no kinetic
            `.cartoon-cast` offset-shadow child (it drove a self-defeating
            maroon-halo). The dock's elevation is
            carried by `--shadow-dock` + `--glass-key` (shape.css).
            No cartoon box-punch; the morph carries ONE
            deformation-free `--dock-size-scale` box morph on the `scale:` channel.
        -->
        <div
            v-if="$slots.persistent"
            class="dock-persistent dock-persistent-start"
            @keydown="onFullKeydown"
        >
            <slot name="persistent" />
        </div>

        <!--
            The built-in two-layer morph pattern (full +
            collapsed summary) is ORIENTATION-AGNOSTIC. Both orientations stack
            the full/summary panes on a 1/1 CSS grid and crossfade with the
            FLIP-driven aperture morph: a horizontal dock morphs `width`, a vertical
            dock morphs `height` (the morph orchestrator keys its axis off the
            resolved `orientation` directly — [2026-08-24 · BK #47 W3 LATTICE] the
            ~~`outerLayerAxis`~~ alias it used to route through is deleted). The unified structure gives
            a collapsible vertical dock the same collapse/shrink machinery — the height
            morph the mandate names. An `always-expanded` dock renders the `full` pane
            in-flow and the `summary` pane out-of-flow (no morph fires), so a vertical nav
            column that opts out of collapse reads as a plain static column.
        -->
        <div ref="layersEl" class="dock-layers">
            <!-- `inert` and `is-active` read the SAME
                 orchestrator layer identity (NOT the raw `expanded`). The bug:
                 an `alwaysExpanded`/mid-flip vertical dock has `visualExpanded` true
                 (pane painted active) yet `expanded` false → the pane was `:inert`
                 (every control non-interactive) while VISIBLE — a painted-but-dead
                 column (glass-dock-codebase.md §2.3). GU-4's sole exception is the
                 witnessed full-pane press retained until its click/cancel. -->
            <!--
                THE RUN. `dock-run` rides the SAME element as `dock-layer--full` —
                [2026-08-24 · BK #47 W3 LATTICE] zero new DOM, deliberately. This box is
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
                :class="['dock-layer dock-layer--full dock-run', {
                    'is-active': outerCurrentLayer === 'full',
                    'is-leaving': outerLeavingLayer === 'full' || (pressKeepaliveLayer === 'full' && outerCurrentLayer !== 'full'),
                    'is-press-keepalive': pressKeepaliveLayer === 'full',
                }]"
                :inert="(outerCurrentLayer !== 'full' && pressKeepaliveLayer !== 'full') || undefined"
                :data-marked="runMarked || undefined"
                tabindex="-1"
                @keydown="onFullKeydown"
            >
                <DockFace><slot /></DockFace>
                <span v-if="runMarked" class="dock-run-mark" aria-hidden="true"></span>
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
                :tabindex="summaryIsDisclosure() ? 0 : undefined"
                :aria-label="summaryIsDisclosure() ? props.collapsedLabel : undefined"
                :aria-expanded="summaryIsDisclosure() ? 'false' : undefined"
                :aria-controls="summaryIsDisclosure() ? `${dockId}-full` : undefined"
                @focusin="onSummaryFocusIn"
                @keydown="onSummaryKeydown"
                @click="onClickCollapsed"
            >
                <DockFace collapsed><slot name="collapsed" /></DockFace>
            </div>

            <!--
                The dock-as-native-dynamic-search-bar field region.
                [2026-08-12 · BK #47 W1 SURFACE] Rendered when the `#search` slot is
                AUTHORED — the slot IS the opt-in. ~~Rendered ONLY when `search` is
                set~~: a boolean prop gating a named slot was a second switch for one
                fact, and no dock could ever set one without the other.
                It seats INSIDE the `.dock-layers` morph aperture so the pill→field
                reveal rides the dock's OWN `--dock-morph-t` glide (the box
                shrink-wraps; no second engine). The consumer composes `useDockSearch`
                and slots its search field + the fuzzy dropdown here; the
                `.dock-search-field` surface reads the tint seam (dock/search.css) so
                the active field reads ≥4.5:1 over the backdrop (the no-pale-fade
                legibility floor).
            -->
            <div v-if="$slots.search" class="dock-search-field">
                <slot name="search" />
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
            v-if="$slots['persistent-end'] && !$slots.capsule"
            class="dock-persistent dock-persistent-end"
            @keydown="onFullKeydown"
        >
            <slot name="persistent-end" />
        </div>
        <!--
            THE CAPSULE (script, THE CAPSULE). One branch of the trailing region's own
            condition, so a dock without `#capsule` keeps the one anchor it had. The
            capsule's plate is a second `.dock-plate`, so every material rule of the plate
            reaches it; it sits in `.dock-controls` (no box of its own), so its containing
            block is the root's, as the plate's is, and no region's opacity is above its
            lens. It carries the held register as the plate does: one hold, both bodies.
            The region is inert while the run is: folded, and from the first frame of a
            fold, except that a press the fold lands under keeps it live for that press's
            click, as it keeps the run's pane (`useDockClickIntegrity`). Its seats are of
            the face, as the run's are (`DockFace`), so what one opened closes as the dock
            folds.
        -->
        <template v-else-if="$slots.capsule">
            <div
                v-if="$slots['persistent-end']"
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
            <div class="dock-plate dock-capsule-plate" aria-hidden="true" :data-held="graspHeld || undefined">
                <template v-if="grasping">
                    <span class="glass-grasp-carrier" data-grasp="rest"></span>
                    <span
                        class="glass-grasp-carrier"
                        data-grasp="grasp"
                        @transitionend="onGraspReleaseEnd"
                    ></span>
                </template>
            </div>
        </template>
        </div>
        <!-- /L1 .dock-controls -->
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
