<script setup lang="ts">
// Host shapes for the round-7 critic.
//   c=strip  a right detented sheet at [0.36, 0.46, 0.6], the landscape rail's ladder,
//            opened by a trigger and seated at its peek, whose host closes it when it asks
//            (atlas's sheets close inside the request). The lane drags it to within its
//            42 px floor of the edge and lets go there with no speed. `&modal=1` makes it
//            modal (with the scrim).
//   c=lands  Home Assistant's phone sheet while an act is in flight (tiles/sheet.ts on
//            hassio-config: "a phone sheet pulled shut while held closes once the act has
//            landed"): a modal bottom sheet at [0.5, 1], open from the start, that keeps a
//            request to close until its act lands `&land=N` ms after the request (600 when
//            unset), and then closes.
//   c=refit  Home Assistant's phone sheet whose body loads on demand (tiles/sheet.ts, `fit` on
//            each change to the body's size): a modal bottom sheet at [0.55, 1] opened by a
//            trigger at 0.55, whose host lowers its first rung and its model to `&to=`
//            (0.3 when unset) `&late=N` frames after the open (12 when unset).
import { computed, ref } from "vue";
import { Button } from "@glass/components/button";
import { Dialog, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

type W = { __q7Asks: number; __q7AskedAt?: number; __q7ClosedAt?: number };
const w = window as unknown as W;
const params = new URLSearchParams(window.location.search);
const c = params.get("c") ?? "strip";
const modal = params.get("modal") === "1";
const land = Number(params.get("land") ?? "600");
const rows = Array.from({ length: 30 }, (_, i) => i + 1);
w.__q7Asks = 0;

// strip
const open = ref(false);
const rung = ref<number | null>(0.36);
function onTrigger(): void {
    rung.value = 0.36;
}
function onStripAsk(next: boolean): void {
    if (next) return;
    w.__q7Asks += 1;
    w.__q7AskedAt = performance.now();
}

// refit
const to = Number(params.get("to") ?? "0.3");
const late = Number(params.get("late") ?? "12");
const refitOpen = ref(false);
const first = ref(0.55);
const refitLadder = computed(() => [first.value, 1]);
const refitRung = ref<number | null>(0.55);
function onRefit(): void {
    first.value = 0.55;
    refitRung.value = 0.55;
    let n = 0;
    const step = () => {
        n += 1;
        if (n < late) return void requestAnimationFrame(step);
        (window as unknown as { __q7Aimed?: number }).__q7Aimed = performance.now();
        first.value = to;
        refitRung.value = to;
    };
    requestAnimationFrame(step);
}

// lands
const shown = ref(true);
function onLandsAsk(next: boolean): void {
    if (next) return;
    w.__q7Asks += 1;
    w.__q7AskedAt = performance.now();
    setTimeout(() => {
        shown.value = false;
        w.__q7ClosedAt = performance.now();
    }, land);
}
</script>

<template>
    <div class="q7-page">
        <template v-if="c === 'strip'">
            <Dialog v-model:open="open" :modal="modal" @update:open="onStripAsk">
                <DialogTrigger as-child>
                    <Button data-testid="trigger" class="q7-trigger" @click="onTrigger">Open</Button>
                </DialogTrigger>
                <SheetContent side="right" :detents="[0.36, 0.46, 0.6]" v-model:detent="rung" scroll aria-label="Controls" @open-auto-focus.prevent>
                    <DialogHeader>
                        <DialogTitle>Controls</DialogTitle>
                        <DialogDescription>A rail whose host closes it.</DialogDescription>
                    </DialogHeader>
                    <div class="q7-rows"><div v-for="i in rows" :key="i" class="q7-row">Row {{ i }}</div></div>
                </SheetContent>
            </Dialog>
        </template>
        <template v-else-if="c === 'lands'">
            <Dialog :open="shown" :modal="true" @update:open="onLandsAsk">
                <SheetContent side="bottom" :detents="[0.5, 1]" :detent="0.5" aria-label="Thing" @open-auto-focus.prevent>
                    <DialogHeader>
                        <DialogTitle>Thing</DialogTitle>
                        <DialogDescription>A sheet held open until its act lands.</DialogDescription>
                    </DialogHeader>
                    <div class="q7-rows"><div v-for="i in 6" :key="i" class="q7-row">Row {{ i }}</div></div>
                </SheetContent>
            </Dialog>
        </template>
        <template v-else-if="c === 'refit'">
            <Dialog v-model:open="refitOpen" :modal="true">
                <DialogTrigger as-child>
                    <Button data-testid="trigger" class="q7-trigger" @click="onRefit">Open</Button>
                </DialogTrigger>
                <SheetContent side="bottom" :detents="refitLadder" v-model:detent="refitRung" aria-label="Thing">
                    <DialogHeader>
                        <DialogTitle>Thing</DialogTitle>
                        <DialogDescription>A sheet whose host fits its first rung as its body loads.</DialogDescription>
                    </DialogHeader>
                    <div class="q7-rows"><div v-for="i in 4" :key="i" class="q7-row">Row {{ i }}</div></div>
                </SheetContent>
            </Dialog>
        </template>
        <div v-for="i in 12" :key="i" class="q7-block">Block {{ i }}</div>
    </div>
</template>

<style>
.q7-page {
    padding: 16px;
}
.q7-trigger {
    position: fixed;
    inset-block-start: 16px;
    inset-inline-start: 16px;
}
.q7-block {
    block-size: 120px;
    margin-block-end: 8px;
    border-radius: 12px;
    background: color-mix(in oklab, var(--foreground) 6%, transparent);
    padding: 12px;
}
.q7-row {
    padding: 12px 4px;
}
</style>
