<script setup lang="ts">
import "./styles.css";
import { computed, nextTick, onMounted, ref, useId, useSlots, watch, type HTMLAttributes } from "vue";
import { cn } from "../_shared/class-names";
import DisclosureChevron from "../_shared/disclosure/DisclosureChevron.vue";
import { useFoundRegion } from "../_shared/disclosure/found";
import { installPress } from "../../composables/motion/engage/engageMarks";

/**
 * <ConfiguratorLayer> — labeled section inside a <Configurator>'s controls
 * column. Provides a header trigger + chevron affordance + collapsible body.
 * Authors stack multiple layers to express the per-axis split (per R2 §C:
 * aurora has Medium / Palette / Flow / Texture / Comp / Nuclei; blob has
 * Mood / Body / Surface / Color / Motion / Pointer / Render).
 *
 * The layer is uncontrolled by default (`defaultOpen` opens at mount);
 * pass `:open` + `@update:open` for controlled mode (e.g., when a
 * SegmentedTabs / DockLayerGroup at the parent governs which layer is
 * active).
 *
 * Recursion-free reveal
 *
 * The reveal is the canonical CSS-only animated-reveal pattern
 * (`grid-template-rows: minmax(0, 0fr) ↔ minmax(0, 1fr)`, transitioned by the
 * scoped rule below)
 * which requires no JS watchers and produces no reactive graph. A
 * JS-watcher collapsible (a reka-ui `<Collapsible>` + `<CollapsibleContent>`
 * height transition) is deliberately NOT used: under Lighthouse's strict cold-
 * load discipline (CPU throttle + network throttle + headless Chrome
 * stable layout gating) reka-ui's `<Presence>` + `<CollapsibleContent>`
 * height-measurement watchers — `getComputedStyle(node).animationName` +
 * `getBoundingClientRect()` reads inside a `watch([isOpen,
 * presentRef.value?.present])` callback — form a non-convergent loop that
 * trips Vue's 100-iteration recursion cap on `<Configurator>`. The
 * a11y surface (`role="button"` + `aria-expanded` + `aria-controls`) is the
 * standard collapsible shape.
 */
const props = withDefaults(
    defineProps<{
        /** Header label (large, semantic). */
        label: string;
        /** Optional sub-label / token reference (small, monospaced). */
        sub?: string;
        /** Optional id used by external state (e.g., a sibling tab row). */
        id?: string;
        /** Uncontrolled initial state. */
        defaultOpen?: boolean;
        /**
         * Opt-in inter-row hairline. When set, sibling rows inside the body
         * are separated by a `border-border/30` top rule (the first row stays
         * flush). Default `false` keeps the body gap-only.
         */
        dividers?: boolean;
        /**
         * When the `#actions` header slot shows. `"open"` (default) shows it only
         * while the layer is expanded; `"always"` keeps it in the collapsed header too.
         */
        actionsWhen?: "open" | "always";
        /**
         * The closed body always stays in the page. Give `false`, its one value, and it can be
         * reached there: the browser's find, a link to a part of it, a text fragment and a
         * form's failed check then open the layer. Unset, a closed body is `inert`.
         */
        unmountOnHide?: false;
        class?: HTMLAttributes["class"];
        /** Body wrapper class override. */
        bodyClass?: HTMLAttributes["class"];
    }>(),
    {
        // `defineModel("open")` reads `undefined` (not the Boolean-coerced
        // `false`) when no `v-model:open` is bound, so the seed below picks
        // `defaultOpen` (true) for the uncontrolled case — no `open: undefined`
        // withDefaults override is needed.
        defaultOpen: true,
        actionsWhen: "open",
        unmountOnHide: undefined,
    },
);

const slots = useSlots();

// Vue 3.5 defineModel drives the open state — no manual `open` prop +
// `update:open` emit + `internalOpen` mirror + external-sync watch. When a parent
// binds `v-model:open` the model IS the parent's value (controlled mode); when
// unbound (or bound to `undefined`) the local model seeds from `defaultOpen`,
// matching a `props.open ?? props.defaultOpen` uncontrolled cadence.
const open = defineModel<boolean | undefined>("open", { default: undefined });

if (open.value === undefined) {
    open.value = props.defaultOpen;
}

// Vue 3.5 useId() — generates an SSR-stable, instance-unique id for the
// collapsible region (a11y aria-controls pairing). No counter state, no
// HMR collision risk.
const fallbackId = `configurator-layer-body-${useId()}`;
const bodyId = computed(() => props.id ?? fallbackId);

function onToggle(): void {
    open.value = !open.value;
}

const stateAttr = computed(() => (open.value ? "open" : "closed"));

/* CLOSED, THE BODY CAN BE THE BROWSER'S TO FIND (`unmountOnHide` false). Once the row has
   closed the body rests as `hidden="until-found"`: no focus, no accessibility tree, and a
   find or a text fragment inside it opens the layer. While the row closes, where the engine
   cannot find hidden content, and by default, `inert` keeps the body out of reach. */
const kept = () => props.unmountOnHide === false;
const findable = ref(false);
const bodyRef = ref<HTMLElement | null>(null);
const resting = ref(!open.value);
watch(open, async (next) => {
    resting.value = false;
    if (next) return;
    await nextTick();
    // The row's own travel: what the body holds may never come to rest (a spinner).
    const running = bodyRef.value?.getAnimations?.() ?? [];
    await Promise.allSettled(running.map((animation) => animation.finished));
    if (!open.value) resting.value = true;
});
onMounted(() => (findable.value = "onbeforematch" in HTMLElement.prototype));
const hidden = computed(() => (kept() && findable.value && resting.value ? "until-found" : undefined));

const show = () => void (open.value = true);
const triggerRef = ref<HTMLElement | null>(null);
const { found, onBeforematch, onInvalid } = useFoundRegion({
    open: () => !!open.value,
    kept,
    el: () => bodyRef.value,
    trigger: () => triggerRef.value,
    show,
});

const showActions = computed(
    () => !!slots.actions && (props.actionsWhen === "always" || !!open.value),
);

installPress();
</script>

<template>
    <!-- The section is a concentric
         CARD, not a flush-square hairline block. The `border` (all-side) width is
         ~~Tailwind~~ [2026-09-22 · BK register wave 10-1 — the sheet's
         `.configurator-layer` rule's own]; the concentric `border-radius` (max(floor, ctx − inset)) + the
         section tint + the CARD border-color come from
         the `.configurator-layer` rule in configurator.css, which reads the
         Law-1 relay off the parent ctx (the <Configurator> root site #1 / the gear
         Sheet site #3). The section carries a per-section radius, not a flush
         "no-radius / border-b" block (clean break). The dark-adaptive
         --configurator-divider-section token still
         carries the border color so the card edge survives both glass plates. -->
    <div
        data-slot="configurator-layer"
        :class="
            cn(
                'configurator-layer',
                props.class,
            )
        "
        :data-state="stateAttr"
    >
        <!-- The header row: label | actions | chevron. A button may not contain
             interactive content, so the actions are the trigger's SIBLING, not its
             child. The trigger spans the whole row as a subgrid (label in track 1,
             chevron in track 3) and the actions sit in track 2 above it, so a click
             on an action never reaches the toggle and the trigger keeps the full
             hit area. Tab order is toggle → actions. -->
        <div data-slot="configurator-layer-header" class="configurator-layer-header">
        <button
            data-engagement="disclosed"
            type="button"
            ref="triggerRef"
            data-slot="configurator-layer-trigger"
            :class="
                cn(
                    'configurator-layer-trigger',
                    // Glass-atoms section trigger: tap-squish press-spring +
                    // transition-control surface cross-fade + the canonical
                    // focus-ring under the full four-state contract. The press
                    // springs on the same register every band atom uses.
                    'group w-full py-2',
                    'tap-squish transition-control text-start focus-ring',
                )
            "
            :aria-expanded="open"
            :aria-controls="bodyId"
            :data-state="stateAttr"
            @click="onToggle"
        >
            <div class="configurator-layer-heading flex min-w-0 items-baseline gap-2">
                <!-- Section label:
                     section (√φ subheading / 600 via .configurator-section-label),
                     NOT a row — a rung above the body-row label register.
                     The class consumes the minted --configurator-section-{size,weight}. -->
                <span class="configurator-section-label truncate">{{ label }}</span>
                <span
                    v-if="sub"
                    class="truncate text-micro font-mono text-muted-foreground"
                >
                    {{ sub }}
                </span>
            </div>
            <!-- The chevron rides the shared
                 `transition-disclosure` register (btn.css): the `rotate` longhand on
                 the present spring on its own settle clock, which never swings past rest.
                 A scoped `transition: transform …` would transition the WRONG property
                 (Tailwind's `rotate-180` writes `rotate`, not `transform`, so it would SNAP);
                 the chevron shares the register the Accordion + Select carets use.
                 Under reduced motion it turns no more: its two faces cross-fade. -->
            <DisclosureChevron
                :open="!!open"
                class="configurator-layer-chevron h-4 w-4 shrink-0 text-muted-foreground group-data-[state=open]:rotate-180 transition-disclosure"
            />
        </button>
        <div
            v-if="showActions"
            data-slot="configurator-layer-actions"
            class="configurator-layer-actions flex items-center gap-1"
        >
            <slot name="actions" :open="open" />
        </div>
        </div>
        <!--
            CSS-only animated reveal: the outer grid morphs its single row
            from `minmax(0, 0fr)` to `minmax(0, 1fr)` (transitioned by the
            scoped rule at the foot of this file); the inner wrapper is
            `min-h-0` and clips, so the body collapses cleanly. The row's
            floor is 0 rather than `auto`: WebKit keeps an `auto`-floored
            `1fr` row at its old height when only the layer's width changes,
            so a layer whose column narrows while open would cut off its
            last rows, and a floor of 0 has the row sized again. With the
            wrapper at `min-h-0` the two floors size the row alike. It clips
            both axes: a layer that showed
            what does not fit would give the scroller around it a sideways
            range, so a row wider than the layer, or a part that moves or
            grows past a body with no inline padding, is cut at the layer's
            edge, at rest and in motion. `overflow: clip` makes no scroll
            container, so neither a script nor focus can scroll the body
            sideways inside the layer. Not being a scroll container, the
            wrapper would floor at its content's min-content, and the grid's
            `auto` column with it; `min-w-0` keeps its minimum width at 0,
            so the body lays out at the layer's width and a row that shrinks
            (a truncated label, a tab strip that pans its tabs) fits it. No
            Vue watchers; no DOM-measurement race. Matches the reka-ui
            `data-state` vocabulary so existing consumer CSS (chevron
            rotate, etc.) keeps working.
        -->
        <div
            :id="bodyId"
            role="region"
            :aria-label="label"
            ref="bodyRef"
            :hidden="hidden"
            :aria-hidden="!open && !kept()"
            :inert="(!open && !hidden) || undefined"
            :data-state="stateAttr"
            class="configurator-layer-region grid"
            :style="{ gridTemplateRows: open ? 'minmax(0, 1fr)' : 'minmax(0, 0fr)' }"
            :data-found="found || undefined"
            @beforematch="onBeforematch($event) && show()"
            @invalid.capture="onInvalid"
        >
            <div class="min-h-0 min-w-0 overflow-clip">
                <!-- The inter-row divider reads the
                     dark-adaptive --configurator-divider token (off the inline
                     `border-border/30` alpha). The `border-t`/`pt-2` arbitrary
                     variants stay (the WIDTH + spacing); `data-dividers` keys the
                     scoped color rule below. The body drops its
                     raw `px-3` literal; its inline padding is the ONE
                     --configurator-pad-inline anchor (configurator.css), aligned with
                     the section trigger + the sheet chrome. -->
                <div
                    :data-dividers="props.dividers || undefined"
                    :class="
                        cn(
                            'configurator-layer-body py-2 space-y-2',
                            props.dividers && '[&>*+*]:border-t [&>*+*]:pt-2',
                            props.bodyClass,
                        )
                    "
                >
                    <slot />
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
/*
 * Section-reveal MOTION. The `grid-template-rows`
 * `minmax(0, 0fr) ↔ minmax(0, 1fr)` reveal machinery is the
 * recursion-free CSS-only pattern. Its timing is the travel register —
 * `--spring-dock` on its OWN `--spring-dock-duration` clock (the clock fence: a
 * disclosure is coordinated extent under pointer intent, and a spring replayed over
 * a generic wall clock is the curve compressed). The height axis is a layout
 * property; the row lands dead, which reads as a quick settle rather than a
 * sluggish linear ramp. The
 * chevron rotation is owned by the shared `transition-disclosure` register
 * (`btn.css`); no scoped chevron transition survives here.
 *
 * Under reduced motion the row does not travel and the body does not cut. Opening,
 * the row takes its new height at once and the body fades in at it; closing, the body
 * fades where it stands and the row gives up its height when the fade has run. The
 * fade's clock is `!important`, so no other layered rule replaces it; the row's change
 * is a zero-length transition held by a delay.
 */
@keyframes configurator-layer-found {
    from {
        opacity: 0;
    }
}
@layer components {
    .configurator-layer-region {
        transition: grid-template-rows var(--spring-dock-duration) var(--spring-dock);
    }
    /* Opened by a find or a failed check: at its full height at once, and faded in
       (`_shared/disclosure/found.ts`). */
    .configurator-layer-region[data-found] {
        grid-template-rows: minmax(0, 1fr) !important;
        transition: none;
    }
    .configurator-layer-region[data-found] > * {
        animation: configurator-layer-found var(--duration-control) var(--ease-standard);
    }
    @media (prefers-reduced-motion: reduce) {
        .configurator-layer-region {
            transition: grid-template-rows 0s linear;
        }
        .configurator-layer-region[data-state="closed"] {
            transition-delay: var(--duration-control);
        }
        .configurator-layer-region > * {
            transition: opacity var(--duration-control) var(--ease-standard);
            transition-duration: var(--duration-control) !important;
        }
        .configurator-layer-region[data-state="closed"] > * {
            opacity: 0;
        }
    }
}
</style>
