<script setup lang="ts">
// A Dialog opened and closed by the probe (window.__m), its plate read each frame.
import { ref } from "vue";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@glass/components/dialog";
const open = ref(false);
window.__m = { open: () => (open.value = true), close: () => (open.value = false) };
</script>

<template>
    <div class="m-page" data-ready>
        <p>The page under the dialog.</p>
        <Dialog v-model:open="open">
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Details</DialogTitle>
                    <DialogDescription>Changes save when you close the dialog.</DialogDescription>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    </div>
</template>
