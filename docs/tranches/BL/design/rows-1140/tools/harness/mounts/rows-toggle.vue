<script setup lang="ts">
// The activation page: a one-of-three ToggleGroup whose choice would open a sheet, with
// `activation="manual"`, so an arrow key moves focus and Enter chooses.
import { ref } from "vue";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";

const phase = ref("day");
</script>

<template>
    <div data-testid="toggle-page" :data-phase="phase">
        <ToggleGroup v-model="phase" type="single" activation="manual" aria-label="Part of the day">
            <ToggleGroupItem value="day" data-testid="t-day">Day</ToggleGroupItem>
            <ToggleGroupItem value="evening" data-testid="t-evening">Evening</ToggleGroupItem>
            <ToggleGroupItem value="night" data-testid="t-night">Night</ToggleGroupItem>
        </ToggleGroup>
    </div>
</template>
