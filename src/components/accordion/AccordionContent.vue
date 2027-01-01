<script setup lang="ts">
import { computed, useAttrs, type HTMLAttributes } from "vue";
import {
    injectAccordionItemContext,
    injectAccordionRootContext,
    injectCollapsibleRootContext,
} from "reka-ui";
import { cn } from "../_shared/class-names";
import { useDisclosureIds } from "../_shared/disclosure/disclosure-context";
import { useDisclosureRegion } from "../_shared/disclosure/region";
import { useScopeAttrs } from "../_shared/disclosure/scope";
import { useInRowList } from "../_shared/menu/rowList";

export interface AccordionContentProps {
    /** Keep the region mounted while closed: at no height, and out of reach. */
    forceMount?: boolean;
    class?: HTMLAttributes["class"];
}

defineOptions({ name: "AccordionContent", inheritAttrs: false });

const props = withDefaults(defineProps<AccordionContentProps>(), {
    forceMount: false,
});
defineSlots<{ default?: () => unknown }>();

const ids = useDisclosureIds();
const rootContext = injectCollapsibleRootContext();
const accordion = injectAccordionRootContext();
const item = injectAccordionItemContext();
rootContext.contentId = ids.content;
const inRowList = useInRowList();
const { region, rendered, bind } = useDisclosureRegion({
    open: () => rootContext.open.value,
    kept: () => !rootContext.unmountOnHide.value && !inRowList,
    forceMount: () => props.forceMount,
    disabled: () => rootContext.disabled?.value ?? false,
    trigger: () => ids.trigger,
    show: () => accordion.changeModelValue(item.value.value),
});

// The class goes to the box round the slot, and a scoped rule for it goes with it.
const scope = useScopeAttrs();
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
</script>

<template>
    <div
        v-bind="{ ...forwardedAttrs, ...bind }"
        :id="ids.content"
        ref="region"
        data-slot="accordion-content"
        data-disclosure="accordion"
        role="region"
        :aria-labelledby="ids.trigger"
        :data-orientation="accordion.orientation"
        class="disclosure-region disclosure-content"
    >
        <div v-bind="scope" :class="cn('disclosure-content-body', props.class)">
            <slot v-if="rendered" />
        </div>
    </div>
</template>
