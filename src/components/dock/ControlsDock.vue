<script setup lang="ts">
// W-I.8 R-12: the controls dock. A small dock of action seats in a corner: a page's
// controls, a figure's filters, a canvas's tools, a code pane's actions, the theme seat.
// It renders one GlassDock and adds nothing to the DOM. Its run is plain (no scroll, no
// snap, no scroll timeline) and has no current page, so no open seat and no mark.
import { Comment, Fragment, Text, provide, ref, useAttrs, watchEffect, type Slots, type VNode } from "vue";
import GlassDock from "./GlassDock.vue";
import DockSeparator from "./DockSeparator.vue";
import type { DockCollapse } from "./composables/useDockShellProps";
import { DOCK_CONTROL_COUNT_KEY } from "./composables/dockContext";

defineOptions({ inheritAttrs: false });

const props = withDefaults(
    defineProps<{
        /** The toolbar's and the folded face's accessible name. */
        label: string;
        corner?: "bottom-end" | "bottom-start" | "top-end" | "top-start";
        /** `viewport`: fixed to the window, inside the safe area. `parent`: absolute in its
         *  containing block (a figure, a pane). */
        within?: "viewport" | "parent";
    }>(),
    { corner: "bottom-end", within: "viewport" },
);
// [W-I.8, RULINGS-6] `collapse`, `pinned` and `update:pinned` are deleted: no site passed
// them. The preset decides its own fold: never with one control, at every width with more
// (RU-79).
const attrs = useAttrs();
/* RU-18 (C2-11): a controls dock whose run holds one control is that control, at rest,
   and never folds: no folded face, no linger, no travel. A second control (an outlet's,
   say) grows it by R-5, and from then it folds.
   What counts is a control: any child of the run, a glass seat or not (a slider, a
   consumer's own element), a DockSeparator aside. Once the dock is mounted the count is
   the run's own (GlassDock writes it to the internal channel, W-I.8 RU-205, and it includes
   contributed controls);
   before that, on the server included, it is the authored slot's, so a one-control dock
   never paints its folded glyph first. Nothing is looked up in the DOM. */
const controlCount = ref(0);
provide(DOCK_CONTROL_COUNT_KEY, controlCount);
function authored(nodes: VNode[]): number {
    let n = 0;
    for (const v of nodes) {
        if (v.type === Comment || v.type === Text || v.type === DockSeparator) continue;
        if (v.type === Fragment) n += Array.isArray(v.children) ? authored(v.children as VNode[]) : 0;
        else n += 1;
    }
    return n;
}
/* R-12 (O-358, C2-15): a plain run does not scroll or wrap, so what fits is a number:
   six 44 px seats with the preset's gaps and padding are 312 px, inside a 360 px window
   less its corner insets. A seventh is a development warning; a page with more groups
   them behind one seat's menu. The site's bundler replaces `process.env.NODE_ENV`, as it
   does for Vue's own warnings; the try keeps a page built with no replacement from throwing. */
try {
    if (process.env.NODE_ENV !== "production")
        watchEffect(() => {
            const n = controlCount.value;
            if (n > 6) console.warn(`[glass-ui] ControlsDock "${props.label}" holds ${n} controls; it holds six. Group the rest behind one seat's menu.`);
        });
} catch {
    // No replacement: no warning.
}
/* Called from the template, so the slot is read inside render. */
function collapseFor(slots: Slots): DockCollapse {
    const mounted = controlCount.value;
    const count = mounted > 0 ? mounted : authored(slots.default?.() ?? []);
    return count === 1 ? false : "closed";
}
</script>

<template>
    <GlassDock
        v-bind="attrs"
        class="controls-dock"
        data-preset="controls"
        :data-corner="corner"
        :data-within="within"
        :aria-label="label"
        :collapsed-label="label"
        :collapse="collapseFor($slots)"
        :anchor="corner.endsWith('end') ? 'end' : 'start'"
        run="plain"
    >
        <slot />
        <template v-if="$slots.collapsed" #collapsed><slot name="collapsed" /></template>
        <template v-if="$slots.persistent" #persistent><slot name="persistent" /></template>
        <template v-if="$slots['persistent-end']" #persistent-end><slot name="persistent-end" /></template>
    </GlassDock>
</template>
