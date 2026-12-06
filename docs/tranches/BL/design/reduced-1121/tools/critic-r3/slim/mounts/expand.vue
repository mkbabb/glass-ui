<script setup lang="ts">
// An ExpandableContainer in a plate, expanded and collapsed by the probe; [data-home] marks its place.
import { ref } from "vue";
import { ExpandableContainer } from "@glass/components/expandable-container";
const open = ref(false);
window.__m = { open: () => (open.value = true), close: () => (open.value = false) };
</script>

<template>
    <div class="m-page" data-ready>
        <div class="m-plate" data-home>
            <ExpandableContainer v-model:open="open" data-ec>
                <div class="m-figure">A figure, laid out at its plate's size</div>
            </ExpandableContainer>
        </div>
        <p>The line under the plate.</p>
    </div>
</template>
