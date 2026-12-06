<script setup lang="ts">
// An Aurora mounted by the probe; its root's opacity is the entrance.
import { ref } from "vue";
import { Aurora } from "@glass/components/aurora";
const shown = ref(false);
window.__m = { show: () => (shown.value = true) };
</script>

<template>
    <div class="m-page" data-ready>
        <div class="m-stage"><Aurora v-if="shown" /></div>
    </div>
</template>
