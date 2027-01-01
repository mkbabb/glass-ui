<template>
    <Teleport v-if="grown" :to="host">
        <div class="expandable-container__under" aria-hidden="true">
            <div ref="scrimEl" class="expandable-container__scrim" :style="under" />
            <div ref="plateEl" class="expandable-container__plate" :style="under" />
        </div>
    </Teleport>
    <div
        v-if="grown && placed"
        ref="placeEl"
        class="expandable-container__place"
        aria-hidden="true"
        :class="$attrs.class"
        :style="[$attrs.style as StyleValue, place]"
    />
    <Teleport :to="host" :disabled="!placed">
        <FocusScope
            ref="scope"
            as-child
            :loop="open"
            :trapped="open"
            @mount-auto-focus="onScopeMountAutoFocus"
        >
            <div
                class="expandable-container"
                :data-state="placed ? 'expanded' : 'collapsed'"
                :data-phase="phase"
                :data-leaving="placed && !open ? '' : undefined"
                :data-origin="grown ? '' : undefined"
                :data-hold="holding ? '' : undefined"
                :data-returned="returned ? '' : undefined"
                :data-surface="open ? surface : undefined"
                :role="open ? 'dialog' : undefined"
                :aria-label="open ? expandLabel : undefined"
                :aria-modal="open || undefined"
                :[OVERLAY_HOST]="placed ? '' : undefined"
                :style="placed ? { '--overlay-z': layer.z.value } : undefined"
                v-bind="$attrs"
                @keydown="open && loopTab($event)"
            >
                <div class="expandable-container__chrome" :hidden="placed">
                    <slot
                        name="expand-trigger"
                        :expand="expand"
                        :label="expandLabel"
                    >
                        <button
                            data-engagement="disclosed"
                            type="button"
                            data-part="trigger"
                            data-control-target
                            data-mode="expand"
                            :data-position="buttonPosition"
                            :aria-label="expandLabel"
                            @click="expand"
                        >
                            <Maximize2 class="expandable-container__icon" aria-hidden="true" />
                            <HitArea />
                        </button>
                    </slot>
                </div>

                <div ref="panelEl" data-part="panel">
                    <div class="expandable-container__chrome" :hidden="!placed">
                        <slot
                            name="fullscreen-chrome"
                            :collapse="collapse"
                            :label="collapseLabel"
                            :fullscreen="true"
                        >
                            <button
                                data-engagement="disclosed"
                                type="button"
                                data-part="trigger"
                                data-control-target
                                data-mode="collapse"
                                :data-position="buttonPosition"
                                :aria-label="collapseLabel"
                                @click="collapse"
                            >
                                <Minimize2 class="expandable-container__icon" aria-hidden="true" />
                                <HitArea />
                            </button>
                        </slot>
                    </div>
                    <slot :fullscreen="placed" />
                </div>
            </div>
        </FocusScope>
    </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, watch, type StyleValue } from "vue";
import { HitArea } from "../_shared/hit/HitArea";
import { Maximize2, Minimize2 } from "@lucide/vue";
import { FocusScope } from "reka-ui";
import type { Surface } from "../_shared/axes";
import { FOCUSABLE_SELECTOR } from "../_shared/focus";
import {
    acquireRootScrollLock,
    loopTab,
    releaseRootScrollLock,
    useOverlayLayer,
} from "../_shared/overlay";
import { holds, OVERLAY_HOST } from "../_shared/overlay/contract";
import { readOrigin, resolveOrigin, type OriginBox, type OriginSource } from "../_shared/overlay/origin";
import { alphaOf, FADE, solid } from "../_shared/overlay/grow";
import { useAway } from "../_shared/overlay/grow-away";
import { useSecondPress } from "../_shared/overlay/turn-press";
import { readReducedMotion } from "../../composables/motion/core/useReducedMotion";
import { useTeleportTarget } from "../_shared/overlay/shadow-modal";
import { installPress } from "../../composables/motion/engage/engageMarks";

defineOptions({ inheritAttrs: false });

/*
 * THE ROOT CARRIES NO GLASS RUNG, and the omission is the design. This element IS
 * the world scrim when open, and `.glass-overlay` carries
 * `backdrop-filter: var(--glass-blur-overlay)` — which would put every expanded
 * subtree, live GPU stages included, inside a filtered compositing group. That is
 * precisely what the configurator's material discipline forbids
 * (`configurator/styles.css` §0: "the stage remains outside every filtered
 * ancestor"), and the scrim takes no rung on the glass ladder in any case. It paints
 * `--overlay-scrim` and nothing else; a consumer's own plate paints INSIDE
 * `[data-part="panel"]`, where it belongs. The fullscreen chrome sits inside the panel
 * too, ahead of the content, so a plate on the panel holds a head row and the content
 * together, and the chrome comes and goes with the panel; with a head row there, the
 * expanded panel lays the two out as a column (`styles.css`).
 *
 * The template below is comment-free on purpose: `<FocusScope as-child>` merges a
 * SINGLE child vnode, and a template comment is a vnode. One added comment cost this
 * component its focus trap and its unmount — measured, not theorised.
 */

const props = withDefaults(
    defineProps<{
        buttonPosition?: "left" | "right";
        expandLabel?: string;
        collapseLabel?: string;
        surface?: Surface;
        /** What the panel grows from and goes back into: the card or the figure that was
         *  pressed, a rect in viewport coordinates, or a function that finds either, read at
         *  the open and again at the close. A plate on the card's own ground grows to the
         *  layer; the content moves into it once the card is covered, and comes up there.
         *  The place it left is kept. Default `null`: the panel grows in place. */
        origin?: OriginSource;
        /** Called once the content has moved into the layer, before it comes in. When it
         *  returns a promise, the content holds unseen until that settles and one frame has
         *  been shown, so content that redraws at its new size (a canvas, a map) enters
         *  drawn. The scrim, and from an origin the plate, come in meanwhile. */
        moved?: () => unknown;
    }>(),
    {
        buttonPosition: "right",
        expandLabel: "Fullscreen",
        collapseLabel: "Exit fullscreen",
        surface: "glass",
        origin: null,
        moved: undefined,
    },
);

const emit = defineEmits<{
    /** Once per transition, when its motion has finished, with the state it reached. An
     *  open turned round by a close emits only `"closed"`. */
    settle: [state: "open" | "closed"];
}>();

const open = defineModel<boolean>("open", { default: false });
const scope = ref<{ $el: HTMLElement } | null>(null);
const panelEl = ref<HTMLElement | null>(null);

function getContainer() {
    const element = scope.value?.$el;
    return element instanceof HTMLElement ? element : null;
}

function expand() {
    open.value = true;
}

function collapse() {
    open.value = false;
}

let holdsRootOverflowLock = false;
let restoreTarget: HTMLElement | null = null;

function syncRootOverflowLock(fullscreen: boolean) {
    if (fullscreen && !holdsRootOverflowLock) {
        holdsRootOverflowLock = acquireRootScrollLock();
    } else if (!fullscreen && holdsRootOverflowLock) {
        releaseRootScrollLock();
        holdsRootOverflowLock = false;
    }
}

function focusFullscreen() {
    const target =
        getContainer()?.querySelector<HTMLElement>("[autofocus]") ??
        getContainer()?.querySelector<HTMLElement>('[data-mode="collapse"]') ??
        getContainer()?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
    (target ?? getContainer())?.focus();
}

async function enterFullscreenFocus() {
    await nextTick();
    await nextTick();
    focusFullscreen();
}

// The collapse-side fallback: the expand affordance first, else the first focusable in
// the visible chrome. The chrome leg is COMPOSED from the shared `FOCUSABLE_SELECTOR`
// (one focusable definition per repo) rather than a hand-kept subset — the old list
// dropped `input`/`select`/`textarea`/`summary`/`[contenteditable]` and carried no
// `:not([disabled])`, so it could hand focus to a disabled button.
const CHROME_RESTORE_SELECTOR = [
    '[data-mode="expand"]',
    ...FOCUSABLE_SELECTOR.split(", ").map(
        (candidate) => `.expandable-container__chrome:not([hidden]) ${candidate}`,
    ),
].join(", ");

function restoreFocus() {
    const target = restoreTarget?.isConnected
        ? restoreTarget
        : getContainer()?.querySelector<HTMLElement>(CHROME_RESTORE_SELECTOR);
    restoreTarget = null;
    target?.focus();
}

function onScopeMountAutoFocus(event: Event) {
    // The scope exists in both placements so the single child subtree is never
    // remounted. Expansion focus is therefore owned by the open transition.
    event.preventDefault();
}

/*
 * THE WAY IN AND THE WAY OUT. `open` is the reader's intent; `placed` is where the
 * subtree is. Opening places it in the fullscreen overlay at once and the overlay
 * enters on its transitions (`styles.css`). Closing leaves it placed, marked
 * `data-leaving`, while the overlay leaves on the same channels in reverse; it goes
 * back to its in-flow place when the overlay's own transitions have finished. A reopen
 * during the exit (or a close during the entrance) turns the transitions around from
 * where they stand, and the subtree never moves. Escape is live from the entrance's
 * first frame.
 */
const placed = ref(open.value);
let leave = 0;
/* `data-phase`: where the transition stands, `collapsed`, `opening`, `open` or `closing`. */
const phase = ref<"collapsed" | "opening" | "open" | "closing">(open.value ? "open" : "collapsed");

/* THE ORIGIN (`_shared/overlay/grow-away.ts`, the Dialog's law). With one that is in view, a
   plate comes up over the card on the card's own ground and corner and grows to the layer.
   The content is one subtree and cannot stand in two places: it moves into the layer once the
   plate has covered the card, is laid out there once, is cut with the plate, and comes up
   from the frame it is first drawn. The way back is the same in reverse. Under reduced motion,
   read at the open, the origin is set aside and the panel fades in place. */
const grown = ref(false);
const holding = ref(false);
/* Back home under reduced motion, where it would appear whole, it fades in (`styles.css`). */
const returned = ref(false);
const plateEl = ref<HTMLElement | null>(null);
const scrimEl = ref<HTMLElement | null>(null);
const placeEl = ref<HTMLElement | null>(null);
const place = ref<StyleValue>();
let corner = 16;
let shown = false;
let landed = false;
const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/** What was pressed. One that holds the container, or stands elsewhere, is itself; one that
 *  moves with the content is read by its box, and by the place it left while it is away. */
function pressed() {
    const at = resolveOrigin(props.origin);
    if (!(at instanceof Element) || !getContainer()?.contains(at)) return at;
    return placed.value ? (placeEl.value?.getBoundingClientRect() ?? null) : at.getBoundingClientRect();
}
const away = useAway({
    plate: () => plateEl.value,
    origin: () => pressed,
    // The content comes up on its own clock, and goes out on the plate's.
    words: () => (placed.value && !open.value && panelEl.value ? [panelEl.value] : []),
    behind: () => [scrimEl.value],
    mates: () => (placed.value && panelEl.value ? [panelEl.value] : []),
    target: () => (placed.value ? (panelEl.value?.getBoundingClientRect() ?? null) : null),
    corner: () => corner,
    covers: (covered) => void (covered ? comeIn() : goHome()),
    landed: () => {
        landed = true;
        settleOpen();
    },
});

/** Where the press that opened it was, read before the content leaves. */
let from: OriginBox | null = null;
/** The origin; else the button outside it that holds focus, or its own. */
function readPress(): OriginBox | null {
    const own = getContainer();
    const active = own?.ownerDocument.activeElement;
    const button = active && active !== document.body && !own.contains(active) ? active : own?.querySelector(CHROME_RESTORE_SELECTOR);
    return readOrigin(props.origin) ?? button?.getBoundingClientRect() ?? null;
}
// A second press there, as it opens, is the hand that opened it, whether or not it grew (`turn-press.ts`).
useSecondPress({ open: () => open.value, box: () => from });

/** The plate wears the card's ground, its line and its corner. */
function dressPlate(): void {
    const plate = plateEl.value;
    const at = resolveOrigin(props.origin);
    const card = at instanceof Element ? at : getContainer();
    if (!plate || !card) return;
    const own = getComputedStyle(card);
    corner = Math.min(28, Math.max(16, Number.parseFloat(own.borderTopLeftRadius) || 0));
    let ground: Element | null = card;
    while (ground && alphaOf(getComputedStyle(ground).backgroundColor) === 0) ground = ground.parentElement;
    if (ground) plate.style.backgroundColor = solid(getComputedStyle(ground).backgroundColor);
    if (Number.parseFloat(own.borderTopWidth) > 0) plate.style.borderColor = own.borderTopColor;
}

let ground: Animation | null = null;
function settleOpen(): void {
    if (!shown || !landed || !open.value) return;
    const [panel, plate] = [panelEl.value, plateEl.value];
    if (panel && plate) {
        // A panel with a plate of its own, or one set in from the layer, stands on the scrim.
        const style = getComputedStyle(panel);
        const box = panel.getBoundingClientRect();
        const fills = box.width >= document.documentElement.clientWidth - 1 && box.height >= window.innerHeight - 1;
        if (!fills || alphaOf(style.backgroundColor) > 0 || !["none", "", undefined].includes(style.backdropFilter))
            ground = plate.animate?.([{ opacity: 1 }, { opacity: 0 }], { duration: FADE, fill: "forwards" }) ?? null;
    }
    phase.value = "open";
    emit("settle", "open");
}

/** The card is covered: the content moves into the layer, and is cut with the plate. */
async function comeIn(): Promise<void> {
    const run = leave;
    const box = getContainer()?.getBoundingClientRect();
    if (box) place.value = { inlineSize: `${box.width}px`, blockSize: `${box.height}px`, visibility: "hidden" };
    if (panelEl.value) panelEl.value.style.opacity = "0";
    placed.value = true;
    await nextTick();
    if (run !== leave || !open.value) return;
    away.laid();
    focusFullscreen();
    if (props.moved) {
        // A hook that throws or rejects still lets the content in; its error stays its own.
        await Promise.allSettled([Promise.resolve().then(props.moved)]);
        await nextFrame();
        if (run !== leave || !open.value) return;
    }
    show(run);
}
const LATE = 90;
function show(run: number): void {
    const panel = panelEl.value;
    const done = () => {
        if (run !== leave || !open.value) return;
        shown = true;
        settleOpen();
    };
    if (!panel) return;
    const from = getComputedStyle(panel).opacity;
    panel.style.removeProperty("opacity");
    const rise = panel.animate?.([{ opacity: from }, { opacity: 1 }], LATE);
    if (rise) void rise.finished.then(done, () => {});
    else done();
}

/** About to be seen again: the content goes home, once, under the plate. */
function goHome(): void {
    placed.value = false;
    for (const key of ["opacity", "clip-path"]) panelEl.value?.style.removeProperty(key);
    void nextTick(() => {
        for (const key of ["opacity", "clip-path"]) panelEl.value?.style.removeProperty(key);
        if (!open.value) restoreFocus();
    });
}
/* While it is enlarged it takes its place among the open overlays by the contract
   (`_shared/overlay/contract.ts`): what opens from inside it is drawn inside it, and its
   Escape yields to anything open above it. It yields too when the key was pressed in a
   surface it does not hold, such as a toast. Enlarged from inside a Dialog, it fills that
   Dialog's layer. */
const siteTarget = useTeleportTarget();
const layer = useOverlayLayer({
    role: "figure",
    open: () => open.value,
    element: getContainer,
    raised: () => placed.value,
    claims: (event) => {
        const target = event.composedPath()[0];
        return (
            !(target instanceof Node) ||
            target === document.body ||
            holds(getContainer() ?? document.body, target)
        );
    },
    close: collapse,
});
/** Where it is drawn: in the box the contract names, in the site's own, or at the page's end. */
const host = computed(() => layer.to.value ?? siteTarget() ?? "body");
/* Its scrim and the plate over it stand in that same box, one step under the content, wherever
   each one is in it. */
const under = computed(() => ({ zIndex: `calc(${layer.z.value} - 1)` }));

function overlayTransitions(): Animation[] {
    const root = getContainer();
    if (!root || typeof root.getAnimations !== "function") return [];
    const panel = root.querySelector(':scope > [data-part="panel"]');
    return root
        .getAnimations({ subtree: true })
        .filter(
            (a) =>
                a instanceof CSSTransition &&
                (a.effect as KeyframeEffect | null)?.target !== undefined &&
                [root, panel].includes((a.effect as KeyframeEffect).target as Element),
        );
}

/** Runs `done` when the overlay's running transitions have finished, at once when none
 *  runs. */
function whenSettled(done: () => void): void {
    const running = overlayTransitions();
    if (running.length === 0) return done();
    void Promise.allSettled(running.map((a) => a.finished)).then(done);
}

function settle(run: number) {
    if (run !== leave || open.value) return;
    placed.value = false;
    phase.value = "collapsed";
    returned.value = readReducedMotion();
    syncRootOverflowLock(false);
    nextTick(restoreFocus);
    emit("settle", "closed");
}

/* THE WAY IN PLACE, after the render that places the content in the layer: the transitions
   the stylesheet names carry it, and a `moved` hook holds it first. A reopen during the way
   out turns the running transitions round from where they stand. */
async function enter(run: number, reopen: boolean) {
    if (props.moved && !reopen) {
        // A hook that throws or rejects still lets the panel in; its error stays its own.
        await Promise.allSettled([Promise.resolve().then(props.moved)]);
        await nextFrame();
        if (run !== leave || !open.value) return;
    }
    holding.value = false;
    await nextTick();
    whenSettled(() => {
        if (run !== leave || !open.value) return;
        phase.value = "open";
        emit("settle", "open");
    });
}

watch(
    open,
    (isOpen, wasOpen) => {
        if (isOpen && wasOpen === false && !placed.value) {
            // Read before the render that moves the content, where the reader saw it.
            from = readPress();
            if (!grown.value) grown.value = !readReducedMotion() && readOrigin(props.origin) !== null;
            holding.value = !!props.moved && !grown.value;
        }
        if (isOpen) {
            leave++;
            returned.value = false;
            if (!grown.value) placed.value = true;
            syncRootOverflowLock(true);
        }

        if (isOpen && !wasOpen) {
            const active =
                typeof document !== "undefined" ? document.activeElement : null;
            if (!getContainer()?.contains(active))
                restoreTarget = active instanceof HTMLElement ? active : null;
            if (!grown.value) void enterFullscreenFocus();
        }
    },
    { immediate: true },
);

/* After the render that marks an edge, the overlay's transitions exist. The way in
   settles open when they have all finished; on the way out the subtree goes home then,
   or at once when none runs (no channel changes, or in a DOM without animations). */
watch(
    open,
    (isOpen, wasOpen) => {
        if (isOpen && !wasOpen) {
            const reopen = phase.value === "closing";
            phase.value = "opening";
            if (grown.value) {
                shown = landed = false;
                away.begin();
                if (!reopen) {
                    dressPlate();
                    away.laid();
                } else if (placed.value) show(leave);
                return;
            }
            void enter(leave, reopen);
            return;
        }
        if (isOpen || !wasOpen) return;
        const run = ++leave;
        phase.value = "closing";
        holding.value = false;
        if (grown.value) {
            ground?.cancel();
            ground = null;
            away.close();
            return;
        }
        whenSettled(() => settle(run));
    },
    { flush: "post" },
);

/* The plate is back in the card. */
watch(
    away.present,
    (present) => {
        if (present || open.value) return;
        phase.value = "collapsed";
        grown.value = false;
        syncRootOverflowLock(false);
        emit("settle", "closed");
    },
    { flush: "sync" },
);

onUnmounted(() => {
    leave++;
    syncRootOverflowLock(false);
});

installPress();
</script>

<style src="./styles.css"></style>
