<script setup lang="ts">
// Round 2: the controls the reduced-motion layer now lets fade on their own reduced clock (placement row
// 241): a checkbox's face and mark, a field's rim and ring, a tab's label and the enlarged view's trigger.
// The probe checks the box, focuses the field, picks the second tab and hovers the trigger.
import { ref } from "vue";
import { Checkbox } from "@glass/components/checkbox";
import { Input } from "@glass/components/input";
import { SegmentedTabs } from "@glass/components/tabs";
import { ExpandableContainer } from "@glass/components/expandable-container";
const checked = ref(false);
const tab = ref("a");
const options = [
    { value: "a", label: "Daily" },
    { value: "b", label: "Weekly" },
];
window.__m = {
    check: () => (checked.value = true),
    focus: () => document.querySelector<HTMLInputElement>("[data-field]")?.focus(),
    tab: () => (tab.value = "b"),
};
</script>

<template>
    <div class="m-page m-col" data-ready>
        <Checkbox v-model="checked" aria-label="Show labels" data-cb />
        <Input data-field placeholder="Search" />
        <SegmentedTabs v-model="tab" :options="options" aria-label="Range" data-tabs />
        <div class="m-plate" style="position: relative; min-block-size: 8rem">
            <ExpandableContainer>
                <div class="m-figure">A figure</div>
            </ExpandableContainer>
        </div>
    </div>
</template>
