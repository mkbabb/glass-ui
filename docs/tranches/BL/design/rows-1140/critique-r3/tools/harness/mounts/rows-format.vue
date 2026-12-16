<script setup lang="ts">
// The no-trailing-zero read: the numbers glass itself prints by default. NumberField
// prints its value through Intl (reka-ui's formatter), and Metric prints a value and a
// delta as written, or through Intl's compact notation.
import { ref } from "vue";
import { NumberField, NumberFieldInput } from "@glass/components/number-field";
import { Metric } from "@glass/components/metric";

const fields = [
    { id: "n167", value: 167, step: 0.1 },
    { id: "n2_5", value: 2.5, step: 0.5 },
    { id: "n3", value: 3, step: 0.5 },
    { id: "n0", value: 0, step: 0.25 },
].map((f) => ({ ...f, model: ref(f.value) }));
</script>

<template>
    <div class="rows-format">
        <NumberField
            v-for="f in fields"
            :key="f.id"
            v-model="f.model.value"
            :step="f.step"
            :data-testid="`field-${f.id}`"
        >
            <NumberFieldInput :aria-label="f.id" />
        </NumberField>
        <Metric data-testid="metric-167" label="Price" :value="167" unit="$" />
        <Metric data-testid="metric-12000" label="Count" :value="12000" compact />
        <Metric data-testid="metric-12400" label="Count" :value="12400" compact />
        <Metric data-testid="metric-delta" label="Change" :value="3" :delta="2" />
    </div>
</template>

<style scoped>
.rows-format {
    display: grid;
    gap: 1rem;
    max-inline-size: 28rem;
}
</style>
