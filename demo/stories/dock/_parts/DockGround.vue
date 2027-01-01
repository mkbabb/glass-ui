<script setup lang="ts">
// What can stand behind a dock in place of its page: a sheet of 22 px text, or a picture.
import lake from "./lake.svg?url";
import { arms } from "./arms";

const LINES = [
    "The ferry leaves the north pier at 7:40 and calls at both islands before noon.",
    "Bring a coat. The wind turns after four, and the last boat back is at nine.",
    "Tickets are sold on board: 12.50 one way, 20 for the day, and nothing for a bicycle.",
    "The lighthouse opens at ten. There are 214 steps, and a bench at the hundredth.",
];
</script>

<template>
    <div v-if="arms.behind !== 'page'" class="dock-ground" :data-behind="arms.behind" aria-hidden="true" inert>
        <img v-if="arms.behind === 'picture'" :src="lake" alt="" />
        <p v-for="n in 8" v-else :key="n">{{ LINES.join(" ") }}</p>
    </div>
</template>

<style scoped>
.dock-ground {
    position: absolute;
    inset: 0;
    overflow: clip;
    border-radius: inherit;
    background: var(--background);
    color: var(--foreground);
}
.dock-ground img {
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
    object-position: 60% 100%;
}
.dock-ground p {
    margin: 0;
    padding-inline: 1.25rem;
    font-size: 22px;
    line-height: 1.45;
    max-inline-size: none;
    white-space: normal;
}
</style>
