<script setup lang="ts">
// Two tw-animate entrances that name no fade (a slide, a zoom), mounted by the probe.
import { ref } from "vue";
const shown = ref(false);
window.__m = { show: () => (shown.value = true) };
</script>

<template>
    <div class="m-page" data-ready>
        <div v-if="shown" id="fl-slide" class="m-box animate-in slide-in-from-top-4">Slides in from the top</div>
        <div v-if="shown" id="fl-zoom" class="m-box animate-in zoom-in-95">Zooms in</div>
    </div>
</template>
