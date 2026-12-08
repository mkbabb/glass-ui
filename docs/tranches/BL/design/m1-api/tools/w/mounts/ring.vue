<script setup lang="ts">
// A DotRing wrapped directly in its leave transition.
import { ref } from "vue";
import DotRing from "@glass/components/_shared/feedback/DotRing.vue";
const show = ref(true);
window.__m = { hide: () => (show.value = false) };
</script>

<template>
    <div class="m-page m-center" data-ready style="font-size: 48px">
        <Transition name="glass-dot-ring"><DotRing v-if="show" /></Transition>
    </div>
</template>
