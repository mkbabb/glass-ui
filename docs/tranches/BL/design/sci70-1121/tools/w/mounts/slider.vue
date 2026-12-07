<script setup lang="ts">
// R70-6: the Slider's thumbs under a coarse pointer, 9rem wide as sci's NSLP slider: a range at
// both ends of its travel (sci's rest), a range with its ends one step apart, and a single thumb
// at the start and mid-travel. The probe reads each thumb's painted box, what lies under points
// beside it, and what a tap there does to the value.
import { onMounted, ref } from "vue";
import { Slider } from "@glass/components/slider";
const models = {
    ends: ref([0, 6]),
    close: ref([3, 4]),
    start: ref([0]),
    mid: ref([3]),
};
onMounted(() => {
    window.__m = {
        values: () => Object.fromEntries(Object.entries(models).map(([k, v]) => [k, [...v.value]])),
        reset: () => {
            models.ends.value = [0, 6];
            models.close.value = [3, 4];
            models.start.value = [0];
            models.mid.value = [3];
        },
    };
});
</script>
<template>
    <div class="m-page" data-ready style="gap: 40px">
        <Slider v-for="(m, key) in models" :key="key" v-model="m.value" :min="0" :max="6" :step="1" :aria-label="key" style="inline-size: 9rem" :data-w="key" />
    </div>
</template>
