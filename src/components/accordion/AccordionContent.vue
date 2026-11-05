<script setup lang="ts">
import { computed, ref, useAttrs, watch, type HTMLAttributes } from "vue";
import {
    AccordionContent as RekaAccordionContent,
    injectCollapsibleRootContext,
} from "reka-ui";
import { cn } from "../_shared/class-names";
import { useDisclosureIds } from "../_shared/disclosure/disclosure-context";

export interface AccordionContentProps {
    /** Keep the region mounted while closed, for measurement or external animation. */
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
rootContext.contentId = ids.content;

// The disclosure animates only on a state change the reader makes after mount
// (disclosure.css `[data-armed]`): a body mounted in either state is already there.
const armed = ref(false);
watch(rootContext.open, () => {
    armed.value = true;
});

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
    <RekaAccordionContent
        v-bind="forwardedAttrs"
        as="div"
        data-slot="accordion-content"
        data-disclosure="accordion"
        :force-mount="forceMount"
        :id="ids.content"
        :aria-labelledby="ids.trigger"
        :data-armed="armed || undefined"
        class="disclosure-content"
    >
        <div :class="cn('disclosure-content-body', props.class)">
            <slot />
        </div>
    </RekaAccordionContent>
</template>
