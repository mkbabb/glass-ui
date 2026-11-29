<script setup lang="ts">
// Host shapes for round 6 of the cure (the round-5 critic's page, critic-r5/, with two
// additions: the rail can start at its open rung, and the re-aim can come late).
//   c=rail   keyframes.js's short-landscape rail (ControlsPaneWrapper.vue on its
//            origin/master 9ede803f, 207-210, 675-687, 816-834): a non-modal right sheet
//            the host keeps open, ladder [0.36, 0.46, 0.6], whose rung follows the host's
//            own fact; a close the sheet asks for sets that fact false and the rung reads
//            the peek again. `&at=open` starts it with the fact true, at 0.46.
//   c=held   Home Assistant's phone sheet while an act is in flight (tiles/sheet.ts on
//            hassio-config master 46672b8e9, 38-41, 472-476): a modal bottom sheet at
//            [0.5, 1] whose host takes no request to close.
//   c=kf-upright  keyframes.js's upright phone sheet (the same file, 212-219, 685-687, 720-812): a
//            non-modal bottom sheet at [0.36, 1] whose host, asked to close, keeps the
//            dialog open while it fades the plate out on its own clock (180 ms, ease-in, a
//            Web Animation on the plate's opacity), then closes it a frame later.
//            `&close=now` closes it at once instead and leaves the plate to glass's slide.
//   c=reaim  atlas's entity sheet on a pinned stage (EntityDetail.vue, revealAboveSheet):
//            a non-modal bottom sheet opened at [0.5, 1] whose host lowers its first rung
//            and its model `&late=N` frames after the open (3 when unset), to `&to=`.
import { computed, nextTick, ref, watch } from "vue";
import { Button } from "@glass/components/button";
import { Dialog, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

type W = { __r8Asks: number; __r8Pressed: number; __r8Aimed?: number };
const w = window as unknown as W;
const params = new URLSearchParams(window.location.search);
const c = params.get("c") ?? "rail";
const to = Number(params.get("to") ?? "0.42");
const late = Number(params.get("late") ?? "3");
const rows = Array.from({ length: 30 }, (_, i) => i + 1);
w.__r8Asks = 0;
w.__r8Pressed = 0;

// rail
const PEEK = 0.36;
const fact = ref(params.get("at") === "open");
const full = ref(false);
const railRung = computed<number | null>({
    get: () => (fact.value ? (full.value ? 0.6 : 0.46) : PEEK),
    set: (v) => {
        const t = v ?? 0;
        const nearest = [0.36, 0.46, 0.6].reduce((a, b) => (Math.abs(b - t) < Math.abs(a - t) ? b : a));
        const closes = nearest === PEEK;
        if (!closes) full.value = nearest === 0.6;
        fact.value = !closes;
    },
});
function onAsk(open: boolean): void {
    w.__r8Asks += 1;
    if (!open) fact.value = false;
}

function onPress(): void {
    w.__r8Pressed += 1;
}

// kf-upright
const kfNow = params.get("close") === "now";
const kfFact = ref(true);
const kfFading = ref(false);
const kfMounted = computed(() => kfFact.value || kfFading.value);
const kfRung = computed<number | null>({
    get: () => (!kfFact.value && !kfFading.value ? 0 : 0.36),
    set: (v) => {
        if (v === null || v <= 0) kfFact.value = false;
    },
});
function onKfAsk(open: boolean): void {
    w.__r8Asks += 1;
    if (!open) kfFact.value = false;
}
watch(kfFact, (now, was) => {
    if (now || !was || kfNow) return;
    kfFading.value = true;
    void nextTick(() => {
        const el = document.querySelector<HTMLElement>('[data-slot="sheet-content"]');
        if (!el || typeof el.animate !== "function") return void (kfFading.value = false);
        const from = Number(getComputedStyle(el).opacity);
        const fade = el.animate([{ opacity: from }, { opacity: 0 }], { duration: 180, easing: "ease-in", fill: "forwards" });
        fade.finished.then(() => requestAnimationFrame(() => (kfFading.value = false)), () => {});
    });
});

// reaim
const open = ref(false);
const first = ref(0.5);
const ladder = computed(() => [first.value, 1]);
const rung = ref<number | null>(0.5);
function onTrigger(): void {
    first.value = 0.5;
    rung.value = 0.5;
    let n = 0;
    const step = () => {
        n += 1;
        if (n < late) return void requestAnimationFrame(step);
        w.__r8Aimed = performance.now();
        if (to < 0.5) first.value = to;
        rung.value = to;
    };
    requestAnimationFrame(step);
}
</script>

<template>
    <div class="r8-page">
        <div v-for="i in 12" :key="i" class="r8-block">Block {{ i }}</div>
        <template v-if="c === 'rail'">
            <Dialog :open="true" :modal="false" @update:open="onAsk">
                <SheetContent side="right" :detents="[0.36, 0.46, 0.6]" v-model:detent="railRung" scroll aria-label="Controls" @open-auto-focus.prevent>
                    <DialogHeader>
                        <DialogTitle>Controls</DialogTitle>
                        <DialogDescription>The landscape rail.</DialogDescription>
                    </DialogHeader>
                    <div class="r8-rows"><div v-for="i in rows" :key="i" class="r8-row">Row {{ i }}</div></div>
                </SheetContent>
            </Dialog>
        </template>
        <template v-else-if="c === 'held'">
            <button type="button" class="r8-press" data-testid="press" @click="onPress">Press</button>
            <Dialog :open="true" :modal="true" @update:open="onAsk">
                <SheetContent side="bottom" :detents="[0.5, 1]" :detent="0.5" aria-label="Thing" @open-auto-focus.prevent>
                    <DialogHeader>
                        <DialogTitle>Thing</DialogTitle>
                        <DialogDescription>A sheet held open while an act is in flight.</DialogDescription>
                    </DialogHeader>
                    <div class="r8-rows"><div v-for="i in 6" :key="i" class="r8-row">Row {{ i }}</div></div>
                </SheetContent>
            </Dialog>
        </template>
        <template v-else-if="c === 'kf-upright'">
            <Dialog :open="kfMounted" :modal="false" @update:open="onKfAsk">
                <SheetContent side="bottom" :detents="[0.36, 1]" v-model:detent="kfRung" scroll aria-label="Controls" @open-auto-focus.prevent>
                    <DialogHeader>
                        <DialogTitle>Controls</DialogTitle>
                        <DialogDescription>The upright sheet.</DialogDescription>
                    </DialogHeader>
                    <div class="r8-rows"><div v-for="i in rows" :key="i" class="r8-row">Row {{ i }}</div></div>
                </SheetContent>
            </Dialog>
        </template>
        <template v-else-if="c === 'reaim'">
            <Dialog v-model:open="open" :modal="false">
                <DialogTrigger as-child>
                    <Button data-testid="trigger" @click="onTrigger">Open</Button>
                </DialogTrigger>
                <SheetContent side="bottom" :detents="ladder" v-model:detent="rung" aria-label="Entity">
                    <DialogHeader>
                        <DialogTitle>Entity</DialogTitle>
                        <DialogDescription>A sheet whose host fits its rung.</DialogDescription>
                    </DialogHeader>
                    <div class="r8-rows"><div v-for="i in rows" :key="i" class="r8-row">Row {{ i }}</div></div>
                </SheetContent>
            </Dialog>
        </template>
    </div>
</template>

<style>
.r8-page {
    padding: 16px;
}
.r8-block {
    block-size: 120px;
    margin-block-end: 8px;
    border-radius: 12px;
    background: color-mix(in oklab, var(--foreground) 6%, transparent);
    padding: 12px;
}
.r8-press {
    position: fixed;
    inset-block-start: 24px;
    inset-inline-start: 24px;
    padding: 12px 20px;
}
.r8-row {
    padding: 12px 4px;
}
</style>
