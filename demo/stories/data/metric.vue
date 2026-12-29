<script setup lang="ts">
import { Metric } from "@glass/components/metric";
import StoryPage from "../../chassis/page/StoryPage.vue";
import StoryStage from "../../chassis/stage/StoryStage.vue";
import StoryVariants from "../../chassis/variants/StoryVariants.vue";
import StoryVariantRow from "../../chassis/variants/StoryVariantRow.vue";
import StoryCode from "../../chassis/code/StoryCode.vue";
import MetricStage from "./metric.stage.vue";

const snippet = `<script setup lang="ts">
import { Metric } from "@mkbabb/glass-ui/metric";
<\/script>

<template>
    <Metric label="Download" :value="482.7" unit="Mbps" />
    <Metric label="Errors" :value="318" :delta="-7" posture="cell" />
</template>`;
</script>

<template>
    <StoryPage>
        <template #stage>
            <StoryStage size="fit">
                <MetricStage />
            </StoryStage>
        </template>

        <template #variants>
            <StoryVariants>
                <StoryVariantRow label="Layouts">
                    <Metric posture="cell" label="Queue" :value="18" :delta="-4" class="metric-cell" />
                    <div class="metric-ledger">
                        <Metric posture="row" label="Latency" :value="42.8" unit="ms" />
                        <Metric posture="row" label="Uptime" :value="99.9" unit="%" />
                    </div>
                </StoryVariantRow>
            </StoryVariants>
        </template>

        <template #code>
            <StoryCode :code="snippet" />
        </template>
    </StoryPage>
</template>

<style scoped>
/* The cell and the ledger sit side by side, top edges level; the row wraps only
   where it is narrower than both. */
.metric-cell,
.metric-ledger {
    align-self: flex-start;
}

/* One grid for the ledger, its two columns shared by every row. */
.metric-ledger {
    display: grid;
    grid-template-columns: minmax(7rem, 1fr) minmax(0, auto);
    gap: 1rem;
    inline-size: 14rem;
}

.metric-ledger > * {
    display: grid;
    grid-column: 1 / -1;
    grid-template-columns: subgrid;
}
</style>
