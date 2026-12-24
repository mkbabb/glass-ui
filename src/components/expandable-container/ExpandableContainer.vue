<template>
    <Teleport to="body" :disabled="!placed">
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
                :style="layer.covered.value ? { zIndex: coveredZ(layer.index.value) } : undefined"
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
import { nextTick, onUnmounted, ref, shallowRef, watch } from "vue";
import { HitArea } from "../_shared/hit/HitArea";
import { Maximize2, Minimize2 } from "@lucide/vue";
import { FocusScope } from "reka-ui";
import { registerShortcut } from "../../composables/keyboard";
import type { Surface } from "../_shared/axes";
import { FOCUSABLE_SELECTOR } from "../_shared/focus";
import { acquireRootScrollLock, loopTab, releaseRootScrollLock } from "../_shared/overlay";
import { originFrame, readOrigin, type OriginBox, type OriginSource } from "../_shared/overlay/origin";
import { readReducedMotion } from "../../composables/motion/core/useReducedMotion";
import { coveredZ, useModalLayer } from "../_shared/overlay/modal-layers";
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
        /** Where the panel grows from and returns to: an element (read at the open and
         *  again at the close) or a rect in viewport coordinates, by the rule and frame a
         *  Dialog's origin uses, its opacity `1 − p` on the frame's `p`. Default `null`: the
         *  panel grows in place. */
        origin?: OriginSource;
        /** Called once the content has moved into the layer, before the panel comes in.
         *  When it returns a promise, the panel holds unseen where it starts (on its origin,
         *  when it has one) until that settles and one frame has been shown, so content that
         *  redraws at its new size (a canvas, a map) enters drawn. The scrim comes in
         *  meanwhile. */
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
let unregEsc: (() => void) | null = null;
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
 * where they stand, and the subtree never moves. Escape is registered the moment
 * `open` turns true, so it is live from the entrance's first frame.
 */
const placed = ref(open.value);
let leave = 0;
/* `data-phase`: where the transition stands, `collapsed`, `opening`, `open` or `closing`. */
const phase = ref<"collapsed" | "opening" | "open" | "closing">(open.value ? "open" : "collapsed");

/* THE ORIGIN (`_shared/overlay/origin.ts`, the Dialog's rule and frame). With one, the
   panel grows out of its origin's rect and returns to it, and its opacity is `1 − p` on
   the same `p` as its frame, as the Dialog's plate's is: the panel is laid out at the
   layer's size, so on the origin it is that layout scaled down, not the content as it sat
   there, and it is seen only as it nears its own size. The opening reads the origin before
   the content moves, and the panel's resting box once it is laid out in the layer; the
   close reads the origin again and keeps the opening's rect if the origin has gone. Under
   reduced motion, read at each edge, the origin is set aside and the panel fades in place.
   Without an origin the panel comes in place as before. */
const grown = ref(false);
const holding = ref(false);
/* Back home under reduced motion, where it would appear whole, it fades in (`styles.css`). */
const returned = ref(false);
const from = shallowRef<OriginBox | null>(null);
const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/** The panel's resting box in the layer, its own transform set aside: the layer is fixed
 *  and untransformed, and offsets ignore the panel's transform. */
function restBox(panel: HTMLElement): OriginBox | null {
    const layer = getContainer();
    if (!layer) return null;
    const box = layer.getBoundingClientRect();
    const rect = {
        x: box.x + layer.clientLeft + panel.offsetLeft,
        y: box.y + layer.clientTop + panel.offsetTop,
        width: panel.offsetWidth,
        height: panel.offsetHeight,
    };
    return rect.width >= 1 && rect.height >= 1 ? rect : null;
}
/* The enlarged layer takes its place in the modal order while it is placed, so a Dialog
   opened from inside it stands above it, and its Escape yields to any surface above it:
   a modal layer that covers it, an open layer that opened after it (a popover, a menu or
   a list opened from it, which takes the key even while focus stays on its trigger in
   the figure), or a surface the key was pressed in that it does not contain. The figure
   is placed at the end of `body`, so a layer that follows it there opened after it. */
const layer = useModalLayer(() => placed.value);

function onEscape(event: KeyboardEvent) {
    const container = getContainer();
    const target = event.target;
    const elsewhere =
        target instanceof Node && target !== document.body && !container?.contains(target);
    const layerAbove =
        !!container &&
        [...document.querySelectorAll("[data-dismissable-layer]")].some(
            (el) =>
                el.getAttribute("data-state") !== "closed" &&
                !container.contains(el) &&
                !!(container.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING),
        );
    if (layer.covered.value || elsewhere || layerAbove) return;
    collapse();
}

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

/** Lays the panel over its origin, `p` = 1: the frame and the opacity `1 − p`. */
function layOver(panel: HTMLElement, to: OriginBox, rest: OriginBox): void {
    panel.style.transform = originFrame(to, rest, 1);
    panel.style.opacity = "0";
}

function clearFrame(panel: HTMLElement | null): void {
    for (const key of ["transition", "transform", "opacity"]) panel?.style.removeProperty(key);
}

function settle(run: number) {
    if (run !== leave || open.value) return;
    placed.value = false;
    phase.value = "collapsed";
    returned.value = readReducedMotion();
    grown.value = false;
    from.value = null;
    clearFrame(panelEl.value);
    syncRootOverflowLock(false);
    nextTick(restoreFocus);
    emit("settle", "closed");
}

/* THE WAY IN, after the render that places the content in the layer. From an origin the
   panel is laid over it, unseen, with no transition, the frame is resolved, and the
   transitions the stylesheet names carry its frame and its opacity home on one clock; a
   `moved` hook holds it there first. A reopen during the way out turns the running
   transitions round from where they stand. */
async function enter(run: number, reopen: boolean) {
    const panel = panelEl.value;
    if (grown.value && panel && !reopen) {
        const rest = restBox(panel);
        if (rest && from.value) {
            panel.style.transition = "none";
            layOver(panel, from.value, rest);
            void getComputedStyle(panel).transform;
        }
    }
    if (props.moved && !reopen) {
        // A hook that throws or rejects still lets the panel in; its error stays its own.
        await Promise.allSettled([Promise.resolve().then(props.moved)]);
        await nextFrame();
        if (run !== leave || !open.value) return;
    }
    holding.value = false;
    clearFrame(panel);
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
            from.value = readReducedMotion() ? null : readOrigin(props.origin);
            grown.value = from.value !== null;
            holding.value = !!props.moved;
        }
        if (isOpen) {
            leave++;
            returned.value = false;
            placed.value = true;
            syncRootOverflowLock(true);
        }

        if (isOpen && !wasOpen) {
            const active =
                typeof document !== "undefined" ? document.activeElement : null;
            if (!getContainer()?.contains(active))
                restoreTarget = active instanceof HTMLElement ? active : null;
            unregEsc = registerShortcut("Escape", onEscape, {
                label: "Exit fullscreen",
                group: "UI",
                allowInInput: true,
            });
            void enterFullscreenFocus();
        } else if (!isOpen && wasOpen) {
            unregEsc?.();
            unregEsc = null;
            // Reduce Motion turned on while the panel was open: it fades where it is.
            if (grown.value && readReducedMotion()) grown.value = false;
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
            void enter(leave, reopen);
            return;
        }
        if (isOpen || !wasOpen) return;
        const run = ++leave;
        phase.value = "closing";
        holding.value = false;
        const panel = panelEl.value;
        if (grown.value && panel) {
            // Back to the origin where it stands now, or to the rect read at the open.
            const to = readOrigin(props.origin) ?? from.value;
            const rest = restBox(panel);
            panel.style.removeProperty("transition");
            if (to && rest) layOver(panel, to, rest);
        } else clearFrame(panel);
        whenSettled(() => settle(run));
    },
    { flush: "post" },
);

onUnmounted(() => {
    leave++;
    unregEsc?.();
    unregEsc = null;
    syncRootOverflowLock(false);
});

installPress();
</script>

<style src="./styles.css"></style>
