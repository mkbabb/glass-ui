<script setup lang="ts">
// Round 9's rung page, ?am=r9-rung: a button opens a bottom Sheet at detents [0.5, 1] (the
// detent engine's rung leg rides the spring on the page's frames). The probe sets the rung
// through window.__r9Rung and holds the main thread through window.__r9Stall, so a rung
// change can cross a long frame. window.__r9Leaves counts leave-finished.
import { ref } from "vue";
import { Dialog, DialogDescription, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

declare global {
    interface Window {
        __r9Rung?: (v: number) => void;
        __r9Stall?: (ms: number) => void;
        __r9Leaves?: number;
    }
}

const open = ref(false);
const detent = ref<number | null>(0.5);
window.__r9Leaves = 0;
window.__r9Rung = (v) => {
    detent.value = v;
};
function onLeave(): void {
    window.__r9Leaves = (window.__r9Leaves ?? 0) + 1;
}
// The stall runs in the next frame's callback, after the frame the rung change starts on.
window.__r9Stall = (ms) =>
    requestAnimationFrame(() => {
        const t = performance.now();
        while (performance.now() - t < ms);
    });
</script>

<template>
    <main class="r9-page">
        <button id="opener" type="button" @click="open = true">Open the rows</button>
        <Dialog :open="open" @update:open="(v: boolean) => (open = v)">
            <SheetContent
                side="bottom"
                :detents="[0.5, 1]"
                v-model:detent="detent"
                class="r9-sheet"
                @leave-finished="onLeave"
            >
                <DialogTitle>The rows behind the figure</DialogTitle>
                <DialogDescription>Every district, every year.</DialogDescription>
                <p v-for="n in 30" :key="n">Row {{ n }}</p>
            </SheetContent>
        </Dialog>
    </main>
</template>

<style>
.r9-page {
    padding: 24px;
}
</style>
