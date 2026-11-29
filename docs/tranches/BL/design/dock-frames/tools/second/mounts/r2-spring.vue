<script setup lang="ts">
// Six boxes, each on one spring easing and its own clock, over a 157 px glide.
const ROWS = ["press", "present", "dock", "panel", "bloom", "world"];
</script>

<template>
    <div class="r2-springs" data-r2-ready>
        <div
            v-for="r in ROWS"
            :key="r"
            class="r2-sp"
            :data-testid="`r2-sp-${r}`"
            :style="{ transition: `translate var(--spring-${r}-duration) var(--spring-${r})` }"
        ></div>
    </div>
</template>

<style>
.r2-springs {
    display: grid;
    gap: 12px;
    padding: 48px;
}
.r2-sp {
    inline-size: 24px;
    block-size: 24px;
    background: currentColor;
    translate: 0 0;
}
.r2-sp.is-moved {
    translate: 157px 0;
}
</style>
