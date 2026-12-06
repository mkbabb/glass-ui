<script setup lang="ts">
import { onMounted, ref } from "vue";
import { Slider } from "@glass/components/slider";
const value = ref([40]);
const log: string[] = [];
onMounted(() => {
    window.__m = { value: () => value.value[0], log: () => log.slice(), set: (v: unknown) => (value.value = [Number(v)]) };
});
</script>
<template>
    <div class="m-page" data-ready>
        <p class="m-text" id="before">Text before the slider.</p>
        <div class="m-wide" style="inline-size: 30rem">
            <Slider id="s" v-model="value" aria-label="Level" @value-commit="log.push('commit:' + $event[0])" @grab="log.push('grab')" @release="log.push('release:' + $event[0])" />
        </div>
        <p class="m-text" id="after">Text after the slider.</p>
    </div>
</template>
