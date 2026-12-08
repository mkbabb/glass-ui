<script setup lang="ts">
// The critic's live scrim: an open Dialog at "subtle", moved to "strong" by __m.strong().
import { ref } from "vue";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";
const open = ref(true);
const weight = ref<"subtle" | "default" | "strong">("subtle");
window.__m = { strong: () => (weight.value = "strong") };
</script>

<template>
    <div class="m-page" data-ready>
        <Dialog v-model:open="open">
            <DialogContent :scrim="weight">
                <DialogTitle>Delete the layer</DialogTitle>
                <p>This cannot be undone.</p>
            </DialogContent>
        </Dialog>
    </div>
</template>
