<script setup lang="ts">
// The round-9 critic's second-round page.
// ?am=c9-zero&body0=0|1&ox=&oy=&wide=0|1: the round-7 critic's c7-zero (a button that opens a
//   Dialog grown from it, on a plate with no padding, border or gap, so it has no block size
//   while its body is not rendered), with an opener the probe can take off the page
//   (window.__c9Leave, a menu item whose menu closes). wide=1 renders a body of atlas's plate
//   size (1,248 × 828 at 1440, a room-sized plate) into the same bare plate. The body is the
//   probe's to set (window.__c9Body). window.__c9LeaveAt holds the time of each
//   leave-finished.
import { ref, shallowRef } from "vue";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@glass/components/dialog";

declare global {
    interface Window {
        __c9Body?: (v: boolean) => void;
        __c9Close?: () => void;
        __c9Leave?: () => void;
        __c9LeaveAt?: number[];
    }
}

const params = new URLSearchParams(window.location.search);
const body0 = params.get("body0") === "1";
const wide = params.get("wide") === "1";
const ox = Number(params.get("ox") ?? "40");
const oy = Number(params.get("oy") ?? "60");

const open = ref(false);
const opener = shallowRef<HTMLElement | null>(null);
const body = ref(body0);
const shown = ref(true);
window.__c9LeaveAt = [];
window.__c9Body = (v) => {
    body.value = v;
};
window.__c9Close = () => {
    open.value = false;
};
window.__c9Leave = () => {
    shown.value = false;
};
function onLeave(): void {
    window.__c9LeaveAt!.push(performance.now());
}
function openFrom(event: MouseEvent): void {
    opener.value = event.currentTarget as HTMLElement;
    open.value = true;
}
</script>

<template>
    <main class="c9-page">
        <button
            v-if="shown"
            id="opener"
            type="button"
            class="c9-opener"
            :style="{ left: `${ox}px`, top: `${oy}px` }"
            @click="openFrom"
        >
            Open the data
        </button>
        <Dialog :open="open" :origin="opener" @update:open="(v: boolean) => (open = v)">
            <DialogContent :class="wide ? 'c9-bare c9-wide' : 'c9-bare'" @leave-finished="onLeave">
                <div v-if="body" :class="wide ? 'c9-body c9-body-wide' : 'c9-body'">
                    <DialogTitle>The rows behind the figure</DialogTitle>
                    <DialogDescription>Every district, every year.</DialogDescription>
                    <p>A body the probe renders, into a plate with no padding.</p>
                </div>
            </DialogContent>
        </Dialog>
    </main>
</template>

<style>
.c9-page {
    padding: 24px;
}
.c9-opener {
    position: fixed;
    inline-size: 160px;
    block-size: 40px;
    border: 1px solid currentColor;
    border-radius: 8px;
    background: transparent;
}
.c9-bare {
    padding: 0;
    border: 0;
    gap: 0;
    min-block-size: 0;
}
/* atlas's plate width (DataDialog.vue), on the plate; its block size is the body's, so the
   plate has no box until the body renders. */
.c9-wide {
    inline-size: min(1248px, 100vw - 96px);
    max-inline-size: none;
    max-block-size: none;
}
.c9-body {
    display: grid;
    gap: 12px;
    padding: 24px;
}
.c9-body-wide {
    block-size: min(828px, 100dvh - 72px);
    box-sizing: border-box;
    align-content: start;
}
.c9-body p {
    margin: 0;
}
</style>
