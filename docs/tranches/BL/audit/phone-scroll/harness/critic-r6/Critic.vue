<script setup lang="ts">
// Host shapes for the round-6 critic.
//   c=hist   atlas's data viewer and glossary on a phone (DataDialog.vue and GlossaryDialog.vue
//            on u/lv-atlas da0528f and u/n30-atlas fe02e0b): a modal bottom sheet with
//            detents [1] whose open state follows the URL. Opening pushes a history entry;
//            the host answers a close by going Back (useViewParams.ts, popParam:
//            window.history.back()), so the dialog's open turns false at the popstate, a later
//            task. `&lag=N` answers by a timer of N ms instead, `&lag=raf` on the next frame.
//            `&modal=0` makes it non-modal.
//   c=idle   a modal bottom sheet at [0.5, 1] opened by a trigger; once open it stands idle,
//            and a close by Escape is read in the task that starts it: the plate's running
//            animations, the timeline's time and the page's own clock.
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { Button } from "@glass/components/button";
import { Dialog, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

type W = {
    __k6Asks: number;
    __k6AskedAt?: number;
    __k6ClosedAt?: number;
    __k6Close?: unknown;
    __k6Ambient?: number;
};
const w = window as unknown as W;
const params = new URLSearchParams(window.location.search);
const c = params.get("c") ?? "hist";
const lag = params.get("lag");
const modal = params.get("modal") !== "0";
const rows = Array.from({ length: 30 }, (_, i) => i + 1);
w.__k6Asks = 0;

// hist
const shown = ref(true);
function onPop(): void {
    if (!(history.state as { k6?: number } | null)?.k6) {
        shown.value = false;
        w.__k6ClosedAt = performance.now();
    }
}
onMounted(() => {
    if (c !== "hist") return;
    history.pushState({ k6: 1 }, "", `${location.pathname}${location.search}&ov=1`);
    window.addEventListener("popstate", onPop);
});
onBeforeUnmount(() => window.removeEventListener("popstate", onPop));
function onHistAsk(next: boolean): void {
    if (next) return;
    w.__k6Asks += 1;
    w.__k6AskedAt = performance.now();
    const close = () => {
        shown.value = false;
        w.__k6ClosedAt = performance.now();
    };
    if (lag === "raf") requestAnimationFrame(close);
    else if (lag !== null) setTimeout(close, Number(lag));
    else history.back();
}

// idle
const open = ref(false);
watch(
    open,
    (now, was) => {
        if (now || !was) return;
        const plate = document.querySelector<HTMLElement>('[data-slot="sheet-content"]');
        const tl = document.timeline?.currentTime;
        w.__k6Close = {
            perfNow: performance.now(),
            timeline: typeof tl === "number" ? tl : null,
            animations: plate
                ? plate.getAnimations().map((a) => ({
                      playState: a.playState,
                      pending: a.pending,
                      startTime: a.startTime === null ? null : Number(a.startTime),
                      currentTime: a.currentTime === null ? null : Number(a.currentTime),
                  }))
                : null,
        };
    },
    { flush: "post" },
);
async function ambient(): Promise<void> {
    await nextTick();
    w.__k6Ambient = document.getAnimations().length;
}
(window as unknown as { __k6ReadAmbient: () => Promise<void> }).__k6ReadAmbient = ambient;
</script>

<template>
    <div class="k6-page">
        <template v-if="c === 'hist'">
            <Dialog :open="shown" :modal="modal" @update:open="onHistAsk">
                <SheetContent side="bottom" :detents="[1]" aria-label="Data" @open-auto-focus.prevent>
                    <DialogHeader>
                        <DialogTitle>Data</DialogTitle>
                        <DialogDescription>A viewer whose open state follows the URL.</DialogDescription>
                    </DialogHeader>
                    <div class="k6-rows"><div v-for="i in rows" :key="i" class="k6-row">Row {{ i }}</div></div>
                </SheetContent>
            </Dialog>
        </template>
        <template v-else-if="c === 'idle'">
            <Dialog v-model:open="open">
                <DialogTrigger as-child>
                    <Button data-testid="trigger">Open</Button>
                </DialogTrigger>
                <SheetContent side="bottom" :detents="[0.5, 1]" aria-label="Idle">
                    <DialogHeader>
                        <DialogTitle>Idle</DialogTitle>
                        <DialogDescription>A sheet closed after it has stood still.</DialogDescription>
                    </DialogHeader>
                    <div class="k6-rows"><div v-for="i in 6" :key="i" class="k6-row">Row {{ i }}</div></div>
                </SheetContent>
            </Dialog>
        </template>
        <div v-for="i in 12" :key="i" class="k6-block">Block {{ i }}</div>
    </div>
</template>

<style>
.k6-page {
    padding: 16px;
}
.k6-block {
    block-size: 120px;
    margin-block-end: 8px;
    border-radius: 12px;
    background: color-mix(in oklab, var(--foreground) 6%, transparent);
    padding: 12px;
}
.k6-row {
    padding: 12px 4px;
}
</style>
