<script setup lang="ts">
// Two host shapes the record's page does not have.
//   c=rail   keyframes.js's short-landscape rail (ControlsPaneWrapper.vue on its
//            origin/master): a non-modal right sheet the host keeps open, ladder
//            [0.36, 0.46, 0.6], whose rung follows the host's own fact; a close the sheet
//            asks for sets that fact false and the rung reads the peek again.
//   c=reaim  atlas's entity sheet on a pinned stage (EntityDetail.vue, revealAboveSheet):
//            a non-modal bottom sheet opened at [0.5, 1] whose host lowers its first rung
//            and its model three frames after the open (`&to=0.42`, or `&to=1` for a host
//            that fits upward).
//   c=held   Home Assistant's phone sheet while an act is in flight (tiles/sheet.ts on its
//            master): a modal bottom sheet at [0.5, 1] whose host takes no request to close.
import { computed, ref } from "vue";
import { Button } from "@glass/components/button";
import { Dialog, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const params = new URLSearchParams(window.location.search);
const c = params.get("c") ?? "rail";
const to = Number(params.get("to") ?? "0.42");
const rows = Array.from({ length: 30 }, (_, i) => i + 1);

// rail
const PEEK = 0.36;
const fact = ref(false);
const full = ref(false);
(window as unknown as { __k5Asks: number }).__k5Asks = 0;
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
function onRailOpen(open: boolean): void {
    (window as unknown as { __k5Asks: number }).__k5Asks += 1;
    if (!open) fact.value = false;
}

// held
(window as unknown as { __k5Pressed: number }).__k5Pressed = 0;
function onPress(): void {
    (window as unknown as { __k5Pressed: number }).__k5Pressed += 1;
}

// reaim
const open = ref(false);
const first = ref(0.5);
const ladder = computed(() => [first.value, 1]);
const rung = ref<number | null>(0.5);
function onTrigger(): void {
    first.value = 0.5;
    rung.value = 0.5;
    requestAnimationFrame(() =>
        requestAnimationFrame(() =>
            requestAnimationFrame(() => {
                (window as unknown as { __k5Aimed: number }).__k5Aimed = performance.now();
                if (to < 0.5) first.value = to;
                rung.value = to;
            }),
        ),
    );
}
</script>

<template>
    <div class="k5-page">
        <div v-for="i in 12" :key="i" class="k5-block">Block {{ i }}</div>
        <template v-if="c === 'rail'">
            <Dialog :open="true" :modal="false" @update:open="onRailOpen">
                <SheetContent side="right" :detents="[0.36, 0.46, 0.6]" v-model:detent="railRung" scroll aria-label="Controls" @open-auto-focus.prevent>
                    <DialogHeader>
                        <DialogTitle>Controls</DialogTitle>
                        <DialogDescription>The landscape rail.</DialogDescription>
                    </DialogHeader>
                    <div class="k5-rows"><div v-for="i in rows" :key="i" class="k5-row">Row {{ i }}</div></div>
                </SheetContent>
            </Dialog>
        </template>
        <template v-else-if="c === 'held'">
            <button type="button" class="k5-press" data-testid="press" @click="onPress">Press</button>
            <Dialog :open="true" :modal="true" @update:open="onRailOpen">
                <SheetContent side="bottom" :detents="[0.5, 1]" :detent="0.5" aria-label="Thing" @open-auto-focus.prevent>
                    <DialogHeader>
                        <DialogTitle>Thing</DialogTitle>
                        <DialogDescription>A sheet held open while an act is in flight.</DialogDescription>
                    </DialogHeader>
                    <div class="k5-rows"><div v-for="i in 6" :key="i" class="k5-row">Row {{ i }}</div></div>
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
                        <DialogDescription>A sheet whose host lowers its rung.</DialogDescription>
                    </DialogHeader>
                    <div class="k5-rows"><div v-for="i in rows" :key="i" class="k5-row">Row {{ i }}</div></div>
                </SheetContent>
            </Dialog>
        </template>
    </div>
</template>

<style>
.k5-page {
    padding: 16px;
}
.k5-block {
    block-size: 120px;
    margin-block-end: 8px;
    border-radius: 12px;
    background: color-mix(in oklab, var(--foreground) 6%, transparent);
    padding: 12px;
}
.k5-press {
    position: fixed;
    inset-block-start: 24px;
    inset-inline-start: 24px;
    padding: 12px 20px;
}
.k5-row {
    padding: 12px 4px;
}
</style>
