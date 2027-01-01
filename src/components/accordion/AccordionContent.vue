<script setup lang="ts">
import { computed, ref, toRef, useAttrs, watch, type HTMLAttributes, type Ref } from "vue";
import {
    AccordionContent as RekaAccordionContent,
    injectAccordionItemContext,
    injectAccordionRootContext,
    injectCollapsibleRootContext,
} from "reka-ui";
import { unrefElement } from "@vueuse/core";
import { cn } from "../_shared/class-names";
import { useDisclosureIds } from "../_shared/disclosure/disclosure-context";
import { useFoundRegion } from "../_shared/disclosure/found";
import { useInRowList } from "../_shared/menu/rowList";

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
const accordion = injectAccordionRootContext();
const item = injectAccordionItemContext();
rootContext.contentId = ids.content;
// With `unmountOnHide` false a closed region rests hidden, out of the page's flow and off the
// accessibility tree, force-mounted or not. A disabled one can't be opened by a find, nor by
// a form that needs a field in it, so what it holds leaves the page unless it is force-mounted.
const { unmountOnHide } = rootContext;
const inRowList = useInRowList();
const kept = computed(() => !unmountOnHide.value && !inRowList);
rootContext.unmountOnHide = toRef(
    () => !kept.value || (!props.forceMount && (rootContext.disabled?.value ?? false)),
) as Ref<boolean>;

// The disclosure animates only on a state change after mount (disclosure.css
// `[data-armed]`): a region mounted in either state is already where it belongs.
const armed = ref(false);
watch(rootContext.open, () => {
    armed.value = true;
});

const region = ref();
const { found, onBeforematch, onInvalid } = useFoundRegion({
    kept: () => kept.value,
    el: () => unrefElement(region),
    trigger: () => ids.trigger,
    open: () => rootContext.open.value,
    disabled: () => rootContext.disabled?.value ?? false,
    show: () => accordion.changeModelValue(item.value.value),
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
        ref="region"
        :force-mount="forceMount && !kept"
        :id="ids.content"
        :aria-labelledby="ids.trigger"
        :data-armed="armed || undefined"
        :data-found="found || undefined"
        @beforematch="onBeforematch"
        @invalid.capture="onInvalid"
        class="disclosure-content"
    >
        <div :class="cn('disclosure-content-body', props.class)">
            <slot />
        </div>
    </RekaAccordionContent>
</template>
