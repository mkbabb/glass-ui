<script setup lang="ts">
import {
    type ComponentPublicInstance,
    computed,
    inject,
    onBeforeUnmount,
    onMounted,
    onUpdated,
    shallowRef,
    useAttrs,
    watch,
} from "vue";
import { ComboboxItem as RekaComboboxItem } from "reka-ui";
import { cn } from "../_shared/class-names";
import { rowClass } from "../_shared/menu/rowClass";
import { fixedHostAttrs } from "../_shared/primitive";
import { COMMAND_GROUP, drawnText, markLetters, type RankedRow, useCommandRanker } from "./rank";
import type {
    ComboboxItemEmits,
    ComboboxItemProps,
} from "../_shared/selection";

/* The row geometry is `rowClass()`'s — the same register a SelectItem reads. The
 * `.command__item` recipe used to re-declare nine of its declarations (display,
 * width, alignment, padding, cursor, outline, user-select, colour, size) beside
 * it, which is how the two families drifted apart in the first place. The class
 * token survives as the dialog scale-up hook and the disabled arm's
 * `pointer-events` — two rules, which is what `styles.css` already says. */
defineOptions({ name: "CommandItem", inheritAttrs: false });

const props = defineProps<ComboboxItemProps>();
const emit = defineEmits<ComboboxItemEmits>();
const attrs = useAttrs();
const forwardedAttrs = computed(() => fixedHostAttrs(attrs));

/* The row in the palette's ranking: matched against its `textValue`, or its drawn text
 * (its text with any `CommandShortcut` left out). A row the query does not match is hidden
 * and disabled (so reka's keys pass it), a match takes its place by score, and its matched
 * letters are marked where they are drawn: wherever the matched text appears in the drawn
 * text, so a `textValue` equal to the label marks as the label does. */
const ranker = useCommandRanker();
const itemRef = shallowRef<ComponentPublicInstance>();
const row: RankedRow = {
    el: shallowRef(),
    text: shallowRef(props.textValue ?? ""),
    group: inject(COMMAND_GROUP, null),
    leave: shallowRef(false),
};
const drawn = shallowRef("");
function read(): void {
    const el = itemRef.value?.$el as HTMLElement | undefined;
    row.el.value = el instanceof HTMLElement ? el : undefined;
    drawn.value = row.el.value ? drawnText(row.el.value) : "";
    row.text.value = props.textValue ?? drawn.value.trim();
}
const unregister = ranker?.register(row);
onMounted(read);
onUpdated(read);
const match = computed(() => ranker?.match(row));
const unmatched = computed(() => match.value === null);
const rank = computed(() => ranker?.rank(row));

/* Reka memoizes the row's vnode on its own filter state, which the palette's ranking does
 * not touch, so the rank and the leave are written on the element, not passed as attrs. */
watch(
    [rank, () => row.leave.value, row.el],
    ([order, leaving, el]) => {
        if (!el) return;
        if (order) el.style.order = String(order);
        else el.style.removeProperty("order");
        if (leaving) el.setAttribute("aria-hidden", "true");
        else el.removeAttribute("aria-hidden");
    },
    { flush: "post" },
);

let unmark = () => {};
watch(
    [match, row.el, drawn],
    ([m, el]) => {
        unmark();
        unmark = () => {};
        // Marks land on the drawn text where the matched text sits in it; a `textValue`
        // the row does not draw marks nothing.
        if (!m || !el) return;
        const at = drawn.value.indexOf(row.text.value);
        if (at < 0) return;
        unmark = markLetters(el, at === 0 ? m.matches : m.matches.map((i) => i + at));
    },
    { flush: "post" },
);
onBeforeUnmount(() => {
    unmark();
    unregister?.();
});

type CommandSelectEvent = ComboboxItemEmits["select"][0];

function handleSelect(event: CommandSelectEvent) {
    // Reka protects its model from disabled items, but still emits `select` before
    // checking `disabled`. Keep the public command contract inert as well.
    if (props.disabled) {
        event.preventDefault();
        return;
    }

    emit("select", event);
}
</script>

<template>
    <RekaComboboxItem
        data-engagement="pressed"
        v-show="!unmatched || row.leave.value"
        ref="itemRef"
        v-bind="forwardedAttrs"
        data-slot="command-item"
        :value="props.value"
        :disabled="props.disabled || unmatched"
        :text-value="props.textValue"
        :class="cn('command__item', rowClass(), props.class)"
        @select="handleSelect"
    >
        <slot />
    </RekaComboboxItem>
</template>
