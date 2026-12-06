<script setup lang="ts">
// A modal Sheet from the right (detents=1: a detented sheet from the bottom), opened and closed by the probe.
import { ref } from "vue";
import { Dialog, DialogDescription, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
const q = new URLSearchParams(location.search);
const detented = q.get("detents") === "1";
const open = ref(false);
const rung = ref<number | null>(0.5);
window.__m = { open: () => (open.value = true), close: () => (open.value = false) };
</script>

<template>
    <div class="m-page" data-ready>
        <p>The page under the sheet.</p>
        <Dialog v-model:open="open">
            <SheetContent :side="detented ? 'bottom' : 'right'" :detents="detented ? [0.5, 1] : undefined" v-model:detent="rung">
                <DialogHeader>
                    <DialogTitle>Details</DialogTitle>
                    <DialogDescription>Changes save when you close the sheet.</DialogDescription>
                </DialogHeader>
            </SheetContent>
        </Dialog>
    </div>
</template>
