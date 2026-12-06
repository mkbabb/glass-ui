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
        <!-- Round 2: a site's own hover scale on a Button, in its own unlayered rule. -->
        <Button id="sitescale" class="site-scale" emphasis="secondary">Site scale</Button>
        <!-- Critic round 3: a site's hover scale written as Tailwind v4 writes `hover:scale-105`, in percent. -->
        <Button id="pctscale" class="site-pct" emphasis="secondary">Percent scale</Button>
        <div id="host2" style="--primary: oklch(0.55 0.2 260); --primary-foreground: white">
            <Button id="hostedsec" emphasis="secondary" style="--glass-capsule-fill: var(--primary); --button-ink: var(--primary-foreground)">Hosted secondary</Button>
        </div>
    </div>
</template>
<style>
.site-scale:hover {
    scale: 1.05;
}
.site-pct:hover {
    --tw-scale-x: 105%;
    --tw-scale-y: 105%;
    scale: var(--tw-scale-x) var(--tw-scale-y);
}
</style>
