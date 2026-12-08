<script setup lang="ts">
import { computed, useAttrs } from "vue";
import { ComboboxEmpty as RekaComboboxEmpty } from "reka-ui";
import { cn } from "../_shared/class-names";
import { fixedHostAttrs } from "../_shared/primitive";
import type { ComboboxEmptyProps } from "../_shared/selection";
import { useCommandRanker } from "./rank";

defineOptions({ name: "CommandEmpty", inheritAttrs: false });

const props = defineProps<ComboboxEmptyProps>();
const attrs = useAttrs();
const forwardedAttrs = computed(() => fixedHostAttrs(attrs));

// Under the palette's own ranking every row stays registered with reka, so reka's count
// cannot say "nothing matches"; the ranking says it.
const ranker = useCommandRanker();
const ranking = computed(() => !!ranker?.active.value);
</script>

<template>
    <div
        v-if="ranking"
        v-show="ranker!.none.value"
        v-bind="forwardedAttrs"
        data-slot="command-empty"
        :class="cn('command__empty', props.class)"
    >
        <slot />
    </div>
    <RekaComboboxEmpty
        v-else
        v-bind="forwardedAttrs"
        data-slot="command-empty"
        :class="cn('command__empty', props.class)"
    >
        <slot />
    </RekaComboboxEmpty>
</template>
