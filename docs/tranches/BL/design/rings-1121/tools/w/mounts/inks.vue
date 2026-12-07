<script setup lang="ts">
// Row 145: the Badge's sizes, the disabled and destructive Buttons' ink, LabeledField's
// description and the Slider's marks, on ?g=page|card.
import { onMounted, ref } from "vue";
import { Badge } from "@glass/components/badge";
import { Button } from "@glass/components/button";
import { LabeledField } from "@glass/components/labeled-field";
import { Input } from "@glass/components/input";
import { Slider } from "@glass/components/slider";
const g = new URLSearchParams(location.search).get("g") ?? "page";
const v = ref([40]);
const t = ref("");
onMounted(() => {
    window.__m = { g: () => g };
});
</script>
<template>
    <div class="m-page" data-ready>
        <div :class="['i-ground', g === 'card' && 'glass-resting']">
            <div class="i-row">
                <Badge id="g-sm" size="sm">Badge</Badge>
                <Badge id="g-md" size="md">Badge</Badge>
                <Badge id="g-lg" size="lg">Badge</Badge>
            </div>
            <div class="i-row">
                <Button id="d-primary" emphasis="primary" disabled>Primary</Button>
                <Button id="d-secondary" emphasis="secondary" disabled>Secondary</Button>
                <Button id="d-destructive" emphasis="secondary" tone="destructive" disabled>Delete</Button>
                <Button id="d-aria" as="a" href="#" emphasis="secondary" aria-disabled="true">Link</Button>
                <Button id="x-quiet" emphasis="quiet" tone="destructive">Delete</Button>
                <Button id="x-text" emphasis="text" tone="destructive">Delete</Button>
            </div>
            <div style="inline-size: 18rem">
                <LabeledField id="f-field" label="Name" description="Shown on your profile.">
                    <Input v-model="t" />
                </LabeledField>
            </div>
            <div id="s-marks" style="inline-size: 18rem">
                <Slider v-model="v" :marks="[0, 25, 50, 75, 100]" aria-label="Level" />
            </div>
        </div>
    </div>
</template>
<style>
.i-ground { padding: 28px; border-radius: 24px; display: grid; gap: 24px; inline-size: max-content; }
.i-row { display: flex; gap: 20px; align-items: center; }
</style>
