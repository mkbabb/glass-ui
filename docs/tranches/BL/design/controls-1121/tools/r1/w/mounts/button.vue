<script setup lang="ts">
import { onMounted } from "vue";
import { Button } from "@glass/components/button";
onMounted(() => {
    window.__m = {};
});
</script>
<template>
    <div class="m-page" data-ready>
        <Button id="primary" emphasis="primary">Start the run</Button>
        <Button id="secondary" emphasis="secondary">Secondary</Button>
        <div id="host" style="--primary: oklch(0.55 0.2 260); --primary-foreground: white">
            <!-- A host's own primary: the capsule's fill seam re-pointed to its --primary. -->
            <Button id="hosted" emphasis="primary" style="--glass-capsule-fill: var(--primary); --button-ink: var(--primary-foreground)">Hosted primary</Button>
        </div>
    </div>
</template>
