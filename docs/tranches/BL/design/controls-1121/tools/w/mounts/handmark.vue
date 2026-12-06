<script setup lang="ts">
// HandMark at rest under an ancestor scaled to one half, and unscaled beside it.
import { onMounted } from "vue";
import { HandMark } from "@glass/components/handmark";
onMounted(() => {
    window.__m = {};
});
</script>
<template>
    <div class="m-page" data-ready>
        <p class="m-text" id="plain">The plain <HandMark shape="underline" :draw="false">mark beside</HandMark> it.</p>
        <div style="scale: 0.5; transform-origin: 0 0">
            <p class="m-text" id="scaled">The scaled <HandMark shape="underline" :draw="false">mark under scale</HandMark> here.</p>
        </div>
    </div>
</template>
