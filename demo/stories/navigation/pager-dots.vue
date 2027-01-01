<script setup lang="ts">
import { ref } from "vue";
import { PagerDots } from "@glass/components/pager-dots";
import StoryPage from "../../chassis/page/StoryPage.vue";
import StoryStage from "../../chassis/stage/StoryStage.vue";
import StoryVariants from "../../chassis/variants/StoryVariants.vue";
import StoryVariantRow from "../../chassis/variants/StoryVariantRow.vue";
import StoryCode from "../../chassis/code/StoryCode.vue";
import PagerDotsStage from "./pager-dots.stage.vue";

// Forty pages take more than the row, so the rail shows the ones it holds.
const COUNTS = [3, 7, 40] as const;
const active = ref<number[]>([0, 3, 9]);

const snippet = `<script setup lang="ts">
import { ref } from "vue";
import { PagerDots } from "@mkbabb/glass-ui/pager-dots";

const page = ref(0);
<\/script>

<template>
    <PagerDots v-model:active="page" :count="8" aria-label="Pages" />
</template>`;
</script>

<template>
    <StoryPage>
        <template #stage>
            <StoryStage size="fit">
                <PagerDotsStage />
            </StoryStage>
        </template>

        <template #variants>
            <StoryVariants>
                <StoryVariantRow label="Counts">
                    <PagerDots
                        v-for="(count, i) in COUNTS"
                        :key="count"
                        v-model:active="active[i]"
                        :count="count"
                        :aria-label="`${count} pages`"
                    />
                </StoryVariantRow>
            </StoryVariants>
        </template>

        <template #code>
            <StoryCode :code="snippet" />
        </template>
    </StoryPage>
</template>
