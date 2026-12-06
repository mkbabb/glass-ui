<script setup lang="ts">
// `sheet-animate`, glass's enter and exit pair, on a scrim as a bare overlay wears it: mounted open by the
// probe, then closed (reka's `data-state`), so its clock under reduced motion can be read.
import { ref } from "vue";
const shown = ref(false);
const state = ref<"open" | "closed">("open");
window.__m = { show: () => ((state.value = "open"), (shown.value = true)), hide: () => (state.value = "closed") };
</script>

<template>
    <div class="m-page" data-ready>
        <p>The page under the scrim.</p>
        <div v-if="shown" id="scrim" class="fixed inset-0 bg-overlay-scrim sheet-animate" :data-state="state" />
    </div>
</template>
