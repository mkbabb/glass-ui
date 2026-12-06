<script setup lang="ts">
import { onMounted, ref } from "vue";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
const model = ref<string>("a");
onMounted(() => {
    window.__m = { set: (v: unknown) => (model.value = String(v)) };
});
</script>
<template>
    <div class="m-page" data-ready>
        <ToggleGroup v-model="model" type="single" aria-label="Pick">
            <ToggleGroupItem value="a">Alpha</ToggleGroupItem>
            <ToggleGroupItem value="b">Bravo</ToggleGroupItem>
            <ToggleGroupItem value="c">Charlie</ToggleGroupItem>
        </ToggleGroup>
    </div>
</template>
