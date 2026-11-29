<script setup lang="ts">
// Three-seat docks, each in its own host; the probe narrows a host below the width its
// dock asks (the overflow study's squeeze) and focuses the end seat.
import { GlassDock, DockControl } from "@glass/components/dock";

const HOSTS = [0, 1, 2, 3, 4, 8];
</script>

<template>
    <div class="r3-squeeze" data-r2-ready>
        <div v-for="n in HOSTS" :key="n" class="r3-sq-host" :data-testid="`sq-${n}`" :data-squeeze="n">
            <GlassDock :collapse="false" :aria-label="`Three seats, ${n}`">
                <DockControl v-for="d in ['Map', 'Table', 'Chart']" :key="d" shape="tab">{{ d }}</DockControl>
            </GlassDock>
        </div>
    </div>
</template>

<style scoped>
.r3-squeeze {
    display: grid;
    justify-items: start;
    gap: 28px;
    padding: 48px;
}
.r3-sq-host {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    inline-size: 300px;
}
</style>
