<script setup lang="ts">
import { computed, useAttrs, type HTMLAttributes } from "vue";
import { CollapsibleRoot as RekaCollapsibleRoot } from "reka-ui";
import { cn } from "../_shared/class-names";
import { provideDisclosureIds } from "../_shared/disclosure/disclosure-context";
import { installPress } from "../../composables/motion/engage/engageMarks";

export interface CollapsibleProps {
    /** Controlled disclosure state. */
    open?: boolean;
    /** Initial state for an uncontrolled disclosure. */
    defaultOpen?: boolean;
    disabled?: boolean;
    /** Take the content out of the page while closed, as it does by default. Give it `false` and
     *  closed content stays in the page, hidden: the browser's find, a link to a part of it
     *  and a text fragment then open the region, and a form counts the fields in it. A disabled
     *  region, which nothing can open, leaves the page either way. */
    unmountOnHide?: boolean;
    class?: HTMLAttributes["class"];
}

export interface CollapsibleEmits {
    "update:open": [value: boolean];
}

defineOptions({ name: "Collapsible", inheritAttrs: false });

/* `open: undefined` gives the controlled prop its own `default` key, which is what
 * suppresses Vue's absent-Boolean cast. Without it `open?: boolean` compiles to
 * `{ type: Boolean }`, an uncontrolled `<Collapsible default-open>` handed
 * `open: false` to `CollapsibleRoot`, and reka read controlled-and-shut. */
const props = withDefaults(defineProps<CollapsibleProps>(), {
    defaultOpen: false,
    disabled: false,
    open: undefined,
    unmountOnHide: true,
});
const emit = defineEmits<CollapsibleEmits>();
defineSlots<{
    default?: (props: { open: boolean }) => unknown;
}>();

provideDisclosureIds();

const attrs = useAttrs();
const forwardedAttrs = computed(() => {
    const {
        as: _as,
        asChild: _asChild,
        "as-child": _asChildKebab,
        ...forwarded
    } = attrs;
    return forwarded;
});

installPress();
</script>

<template>
    <RekaCollapsibleRoot
        v-bind="forwardedAttrs"
        v-slot="{ open: currentOpen }"
        as="div"
        data-slot="collapsible"
        data-disclosure="collapsible"
        :open="open"
        :default-open="defaultOpen"
        :disabled="disabled"
        :unmount-on-hide="unmountOnHide"
        :class="cn('disclosure', props.class)"
        @update:open="emit('update:open', $event)"
    >
        <slot :open="currentOpen" />
    </RekaCollapsibleRoot>
</template>

<style src="../_shared/disclosure/disclosure.css"></style>
