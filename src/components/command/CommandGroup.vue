<script setup lang="ts">
import { computed, provide, useAttrs } from "vue";
import {
    ComboboxGroup as RekaComboboxGroup,
    ComboboxLabel as RekaComboboxLabel,
} from "reka-ui";
import { cn } from "../_shared/class-names";
import { fixedHostAttrs } from "../_shared/primitive";
import type { ComboboxGroupProps } from "../_shared/selection";
import { COMMAND_GROUP, useCommandRanker } from "./rank";

defineOptions({ name: "CommandGroup", inheritAttrs: false });

const props = defineProps<ComboboxGroupProps>();
const attrs = useAttrs();
const forwardedAttrs = computed(() => fixedHostAttrs(attrs));

// A group none of whose rows match the query is hidden with them.
const ranker = useCommandRanker();
const group = Symbol("command-group");
provide(COMMAND_GROUP, group);
const empty = computed(() => !!ranker?.query.value && ranker.matchedIn(group) === 0);
</script>

<template>
    <RekaComboboxGroup
        v-show="!empty"
        v-bind="forwardedAttrs"
        data-slot="command-group"
        :class="cn('command__group', props.class)"
    >
        <RekaComboboxLabel v-if="props.heading" class="command__group-label">
            {{ props.heading }}
        </RekaComboboxLabel>
        <slot />
    </RekaComboboxGroup>
</template>
