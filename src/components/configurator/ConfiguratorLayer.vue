<script setup lang="ts">
import { computed, ref, useId, useSlots, type HTMLAttributes } from "vue";
import { cn } from "../_shared/class-names";
import DisclosureChevron from "../_shared/disclosure/DisclosureChevron.vue";
import { useDisclosureRegion } from "../_shared/disclosure/region";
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
 * The body opens and closes on the Accordion's and the Collapsible's own height engine
 * (`_shared/disclosure/region.ts`): a grid row, with nothing measured and no scroller.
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

/* The closed body stays in the page. By default it is `inert`; with `unmountOnHide` false it
   rests as `hidden="until-found"`, where a find or a text fragment inside it opens the layer. */
const triggerRef = ref<HTMLElement | null>(null);
const { region, bind } = useDisclosureRegion({
    open: () => !!open.value,
    kept: () => props.unmountOnHide === false,
    forceMount: () => true,
    disabled: () => false,
    trigger: () => triggerRef.value,
    show: () => void (open.value = true),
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
                    // The section trigger: the control family's colour cross-fade
                    // (hover and press are fills, styles.css) and the focus ring.
                    'group w-full py-2',
                    'transition-control text-start focus-ring',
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
        <!-- The body opens and closes on the one height engine (disclosure.css). The box between
             the two fills the region and clips both axes: a layer that showed what does not fit
             would give the scroller around it a sideways range, so a row wider than the layer
             is cut at its edge, at rest and in motion, and the body lays out at the layer's
             width. A site that grows the region past the body's own height makes this box a
             column, and the body takes the room. -->
        <div
            v-bind="bind"
            :id="bodyId"
            ref="region"
            role="region"
            :aria-label="label"
            class="configurator-layer-region disclosure-region"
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

<style src="../_shared/disclosure/disclosure.css"></style>
