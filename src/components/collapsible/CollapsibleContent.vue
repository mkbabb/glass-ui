<script setup lang="ts">
import { computed, ref, toRef, useAttrs, watch, type HTMLAttributes, type Ref } from "vue";
import {
    CollapsibleContent as RekaCollapsibleContent,
    injectCollapsibleRootContext,
} from "reka-ui";
import { unrefElement } from "@vueuse/core";
import { cn } from "../_shared/class-names";
import { useDisclosureIds } from "../_shared/disclosure/disclosure-context";
import { useFoundRegion } from "../_shared/disclosure/found";
import { useInRowList } from "../_shared/menu/rowList";

export interface CollapsibleContentProps {
    /** Keep the region mounted while closed, for measurement or external animation. */
    forceMount?: boolean;
    class?: HTMLAttributes["class"];
}

defineOptions({ name: "CollapsibleContent", inheritAttrs: false });

const props = withDefaults(defineProps<CollapsibleContentProps>(), {
    forceMount: false,
});
defineSlots<{ default?: () => unknown }>();

const ids = useDisclosureIds();
const rootContext = injectCollapsibleRootContext();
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
    show: () => rootContext.onOpenToggle(),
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
    <RekaCollapsibleContent
        v-bind="forwardedAttrs"
        as="div"
        data-slot="collapsible-content"
        data-disclosure="collapsible"
        ref="region"
        :force-mount="forceMount && !kept"
        :id="ids.content"
        role="region"
        :aria-labelledby="ids.trigger"
        :data-armed="armed || undefined"
        :data-found="found || undefined"
        @beforematch="onBeforematch"
        @invalid.capture="onInvalid"
        :class="cn('disclosure-content', props.class)"
    >
        <slot />
    </RekaCollapsibleContent>
</template>
