<script setup lang="ts">
import { computed, provide, useAttrs } from "vue";
import { ComboboxRoot as RekaComboboxRoot } from "reka-ui";
import { useDirection } from "../../composables/dom/useDirection";
import { cn } from "../_shared/class-names";
import type { ComboboxValue } from "../_shared/selection";
import { isSelectionValue } from "../_shared/selection";
import type { CommandEmits, CommandProps } from "./types";
import { CommandRankScope } from "./rank";
import { COMMAND_STANDS } from "./register";
import { installPress } from "../../composables/motion/engage/engageMarks";

/* TWO REPAIRS, ONE SHAPE.
 *
 * `open` has NO default, and that is the difference between a default and a LATCH.
 * It used to default `true`, so reka received a literal `true` on every render and
 * could never own the state: `@update:open` reported a close the root immediately
 * overwrote, and `mount(Command)` produced a palette that could not be closed. The
 * product fact — an inline palette shows its list — is true, and it is now said in
 * the place that can hold it: `defaultOpen`, a STARTING value reka may move off.
 * `open` unset means reka owns the axis, which is the uncontrolled arm this
 * component always claimed to have.
 *
 * `v-bind="$attrs"` is the whole attribute forward. `inheritAttrs: false` with no
 * bind is a sink: twelve reka `ComboboxRoot` props (`multiple`, `filterFunction`,
 * `resetSearchTermOnBlur`, `highlightOnHover`, …) were reachable in reka, written
 * by consumers, and silently dropped here. Forwarding them costs zero declared
 * surface — declaring props for consumers we do not have is the opposite fault. */
defineOptions({ name: "Command", inheritAttrs: false });

/* `open: undefined` and `disabled: undefined` are DECLARED defaults, and declaring
 * them is the whole point. A `boolean` prop with no default compiles to
 * `{ type: Boolean }`, and Vue casts an ABSENT Boolean prop to `false` — so
 * `props.open` read `false` on a palette nobody was controlling, and every
 * "is it controlled?" test downstream answered yes. Spelling the default
 * `undefined` gives the option an own `default` key, which is what suppresses the
 * cast. (The second site of the same class; `Collapsible.vue` is the other.) */
const props = withDefaults(defineProps<CommandProps>(), {
    open: undefined,
    defaultOpen: true,
    disabled: undefined,
    surface: "glass",
});
const emit = defineEmits<CommandEmits>();
provide(COMMAND_STANDS, () => props.open === undefined && props.defaultOpen);
const direction = useDirection();
const attrs = useAttrs();

/* A host that passes `ignore-filter` filters for itself; otherwise the palette filters
 * and ranks with the library's matcher (`rank.ts`), and reka's own filter stays off. */
const on = (value: unknown) => value !== undefined && value !== false && value !== "false";
const hostFilters = computed(() => on(attrs["ignore-filter"]) || on(attrs.ignoreFilter));

/* `open` IS OMITTED WHEN UNSET, and it has to be omitted rather than bound to
 * `undefined`. Reka declares `open` as a `Boolean` prop, and Vue's boolean-prop
 * casting resolves an explicitly-bound `undefined` to `false` — so `:open="props
 * .open"` on an uncontrolled palette does not hand reka the axis, it hands reka a
 * hard `false`. That is the same latch as before, pointed the other way: the list
 * simply never opened. Omitting the key is what makes `props.open === undefined`
 * reach reka as "nobody is controlling this", which is the condition its own
 * passive `useVModel` checks. */
const rootProps = computed(() => ({
    /* The search term belongs to whoever types it. Reka writes the chosen value's
     * text back into the input on two paths, both on by default: on select, and on
     * the close a pick causes a millisecond later. Either one wrote over a host that
     * had just cleared its own `v-model`, so an inline finder printed the choice
     * twice. A palette filters and does not display its value, so both default off
     * here; a host that wants the write-back passes either one, and `attrs` follows. */
    resetSearchTermOnSelect: false,
    resetSearchTermOnBlur: false,
    ...attrs,
    ignoreFilter: true,
    modelValue: props.modelValue,
    ...(props.open === undefined ? {} : { open: props.open }),
    defaultOpen: props.defaultOpen,
    disabled: props.disabled,
}));

/* The guard widens for the array arm because `multiple` now genuinely reaches
 * reka through the attrs forward: a multi-select root emits an ARRAY, and a throw
 * on a legal, reachable reka state would be a landmine planted by the same cure
 * that made the state reachable. Scalars are still validated one at a time. */
function updateModelValue(value: unknown): void {
    const values = Array.isArray(value) ? value : [value];
    for (const entry of values) {
        if (entry !== null && entry !== undefined && !isSelectionValue(entry)) {
            throw new TypeError("[glass-ui] Command received a non-scalar value.");
        }
    }
    emit("update:modelValue", value as ComboboxValue);
}

installPress();
</script>

<template>
    <!-- The root is a CHASSIS, not a plate. It used to compose `glass-floating`
       unconditionally, so inside `<CommandDialog>` — whose DialogContent is already
       a glass plate — the palette sampled a backdrop that was itself a backdrop
       sample: a plate nested in a plate, one blur reading the blur beneath it.
       The host owns the material now; a standalone `<Command>` composes a rung
       itself (`class="glass-floating"`), which is one word and one owner. -->
    <RekaComboboxRoot
        data-engagement="field"
        :dir="direction"
        v-bind="rootProps"
        data-slot="command"
        :data-surface="props.surface"
        :class="cn('command', props.class)"
        @update:model-value="updateModelValue"
        @update:open="emit('update:open', $event)"
    >
        <CommandRankScope :host-filters="hostFilters"><slot /></CommandRankScope>
    </RekaComboboxRoot>
</template>

<style src="./styles.css"></style>
