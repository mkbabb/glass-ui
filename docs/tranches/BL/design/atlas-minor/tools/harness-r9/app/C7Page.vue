<script setup lang="ts">
// The round-7 critic's page.
// ?am=c7-zero&body0=0|1&ox=&oy=: a button that opens a Dialog grown from it, on a plate with no
//   padding, border or gap, so it has no block size while its body is not rendered. The body
//   is the probe's to set (window.__c7Body), so a close, a reopen or a collapse can come before
//   or after it. window.__c7Leaves counts leave-finished.
import { ref, shallowRef } from "vue";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@glass/components/dialog";

declare global {
    interface Window {
        __c7Body?: (v: boolean) => void;
        __c7Close?: () => void;
        __c7Leaves?: number;
        __c7OpenAt?: number | null;
    }
}

const params = new URLSearchParams(window.location.search);
const body0 = params.get("body0") === "1";
const ox = Number(params.get("ox") ?? "40");
const oy = Number(params.get("oy") ?? "60");

const open = ref(false);
const opener = shallowRef<HTMLElement | null>(null);
const body = ref(body0);
window.__c7Leaves = 0;
window.__c7OpenAt = null;
window.__c7Body = (v) => {
    body.value = v;
};
window.__c7Close = () => {
    open.value = false;
};
function onLeave(): void {
    window.__c7Leaves = (window.__c7Leaves ?? 0) + 1;
}
function openFrom(event: MouseEvent): void {
    opener.value = event.currentTarget as HTMLElement;
    window.__c7OpenAt = performance.now();
    open.value = true;
}
</script>

<template>
    <main class="c7-page">
        <button
            id="opener"
            type="button"
            class="c7-opener"
            :style="{ left: `${ox}px`, top: `${oy}px` }"
            @click="openFrom"
        >
            Open the data
        </button>
        <Dialog :open="open" :origin="opener" @update:open="(v: boolean) => (open = v)">
            <DialogContent class="c7-bare" @leave-finished="onLeave">
                <div v-if="body" class="c7-body">
                    <DialogTitle>The rows behind the figure</DialogTitle>
                    <DialogDescription>Every district, every year.</DialogDescription>
                    <p>A body the probe renders, into a plate with no padding.</p>
                </div>
            </DialogContent>
        </Dialog>
    </main>
</template>

<style>
.c7-page {
    padding: 24px;
}
.c7-opener {
    position: fixed;
    inline-size: 160px;
    block-size: 40px;
    border: 1px solid currentColor;
    border-radius: 8px;
    background: transparent;
}
.c7-bare {
    padding: 0;
    border: 0;
    gap: 0;
    min-block-size: 0;
}
.c7-body {
    display: grid;
    gap: 12px;
    padding: 24px;
}
.c7-body p {
    margin: 0;
}
</style>
