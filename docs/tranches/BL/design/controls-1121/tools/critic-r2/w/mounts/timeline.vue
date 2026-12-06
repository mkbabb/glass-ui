<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { Timeline, type TimelineSegment } from "@glass/components/timeline";
const progress = ref(0.9);
const PH = [
    { key: "a", label: "Kickoff", at: 0.16 },
    { key: "b", label: "Design", at: 0.38 },
    { key: "c", label: "Build", at: 0.66 },
    { key: "d", label: "Beta", at: 0.82 },
    { key: "e", label: "Launch", at: 1 },
];
const segments = computed<TimelineSegment[]>(() =>
    PH.map((p, i) => ({ key: p.key, label: p.label, at: p.at, state: i < 2 ? "completed" : i === 2 ? "active" : undefined, progress: i === 2 ? progress.value : undefined })),
);
const current = ref("c");
onMounted(() => {
    window.__m = { progress: (v: unknown) => (progress.value = Number(v)), current: (k: unknown) => (current.value = String(k)) };
});
</script>
<template>
    <div class="m-page" data-ready>
        <div class="m-wide">
            <Timeline :segments="segments" :current="current" label="Release" @select="current = $event.key">
                <template #detail="{ segment }">
                    <div v-if="segment" class="m-text" id="detail">{{ segment.label }}</div>
                </template>
            </Timeline>
        </div>
    </div>
</template>
