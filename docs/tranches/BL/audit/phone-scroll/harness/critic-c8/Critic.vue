<script setup lang="ts">
// Host shapes for the round-8 critic: a detented sheet whose host moves its ladder around
// the open and the close, as Home Assistant's phone sheet does when its body lays out
// (tiles/sheet.ts, `fit`: the ladder [its own height, 1] and the rung its first).
//
//   c=floor  a detented sheet on [first, 1] (`first` 0.55), opened by a trigger at `first`.
//     side=bottom|right, modal=1|0.
//     to=, late=     the host sets the ladder's first rung and its model to `to`, `late`
//                    frames after the open (no write when `to` is unset);
//     to2=, late2=   a second write `late2` frames after the open; `rung2=` its model
//                    (the new first rung when unset; HA writes 1 when the ladder goes back
//                    to [0.55, 1]);
//     close=N        the host closes it N ms after the first write;
//     closeAt=N      the host closes it N ms after the open settles (1200 ms on);
//     leaveTo=, leaveAfter=N  while it leaves, N ms after the close, the host sets its
//                    first rung and model to `leaveTo`;
//     reopen=N       the host opens it again N ms after the close (mid-exit for N < 400).
// The page notes each write's time on window.__c8 (marks), which the lane reads.
import { computed, ref } from "vue";
import { Button } from "@glass/components/button";
import { Dialog, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

type Mark = { m: string; t: number };
const w = window as unknown as { __c8: Mark[] };
w.__c8 = [];
const mark = (m: string) => w.__c8.push({ m, t: performance.now() });
const params = new URLSearchParams(window.location.search);
const num = (k: string) => (params.has(k) ? Number(params.get(k)) : null);
const side = (params.get("side") ?? "bottom") as "bottom" | "right";
const modal = params.get("modal") !== "0";
const base = num("first") ?? 0.55;
const to = num("to");
const late = num("late") ?? 12;
const to2 = num("to2");
const late2 = num("late2") ?? 20;
const rung2 = num("rung2");
const close = num("close");
const closeAt = num("closeAt");
const leaveTo = num("leaveTo");
const leaveAfter = num("leaveAfter") ?? 60;
const reopen = num("reopen");

const open = ref(false);
const first = ref(base);
const ladder = computed(() => [first.value, 1]);
const rung = ref<number | null>(base);
let opens = 0;

function frames(n: number, fn: () => void): void {
    let i = 0;
    const step = () => {
        i += 1;
        if (i < n) return void requestAnimationFrame(step);
        fn();
    };
    requestAnimationFrame(step);
}
function shut(): void {
    mark("close");
    open.value = false;
    if (leaveTo !== null)
        setTimeout(() => {
            mark("leave-write");
            first.value = leaveTo;
            rung.value = leaveTo;
        }, leaveAfter);
    if (reopen !== null)
        setTimeout(() => {
            mark("reopen");
            open.value = true;
        }, reopen);
}
function onTrigger(): void {
    opens += 1;
    if (opens > 1) return;
    first.value = base;
    rung.value = base;
    mark("open");
    if (to !== null)
        frames(late, () => {
            mark("write");
            first.value = to;
            rung.value = to;
            if (close !== null) setTimeout(shut, close);
        });
    if (to2 !== null)
        frames(late2, () => {
            mark("write2");
            first.value = to2;
            rung.value = rung2 ?? to2;
        });
    if (closeAt !== null) setTimeout(shut, 1200 + closeAt);
}
const rows = Array.from({ length: 4 }, (_, i) => i + 1);
</script>

<template>
    <div class="c8-page">
        <Dialog v-model:open="open" :modal="modal">
            <DialogTrigger as-child>
                <Button data-testid="trigger" class="c8-trigger" @click="onTrigger">Open</Button>
            </DialogTrigger>
            <SheetContent :side="side" :detents="ladder" v-model:detent="rung" aria-label="Thing" @open-auto-focus.prevent>
                <DialogHeader>
                    <DialogTitle>Thing</DialogTitle>
                    <DialogDescription>A sheet whose host fits its ladder around the open and the close.</DialogDescription>
                </DialogHeader>
                <div class="c8-rows"><div v-for="i in rows" :key="i" class="c8-row">Row {{ i }}</div></div>
            </SheetContent>
        </Dialog>
        <div v-for="i in 12" :key="i" class="c8-block">Block {{ i }}</div>
    </div>
</template>

<style>
.c8-page {
    padding: 16px;
}
.c8-trigger {
    position: fixed;
    inset-block-start: 16px;
    inset-inline-start: 16px;
}
.c8-block {
    block-size: 120px;
    margin-block-end: 8px;
    border-radius: 12px;
    background: color-mix(in oklab, var(--foreground) 6%, transparent);
    padding: 12px;
}
.c8-row {
    padding: 12px 4px;
}
</style>
