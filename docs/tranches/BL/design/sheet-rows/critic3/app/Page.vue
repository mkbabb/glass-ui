<script setup lang="ts">
// The round-3 critic's page: one scenario per load, ?c=1&s=<scenario>.
//   s=bot   a bottom sheet with detents [0.3, 0.6, 0.9] at 0.6, closed (&nm=1 not modal).
//           Its DialogHeader holds a title and a <button> Clear; the body holds a <button>
//           Act, a native <select>, and rows.
//   s=side  a right sheet with detents [0.35, 0.7] at 0.7, closed (&nm=1 not modal).
//   &open=1 opens at load.
//   &refuse=no     the host refuses every close the sheet asks for (a release toward the edge);
//   &refuse=park   it refuses and sets the lowest rung in its answer (keyframes.js's rail);
//   &refuse=later  it refuses, then closes `&after=<ms>` later (Home Assistant's held act).
// __c.rec.start() films every frame (the plate's box, the scrim's opacity, the plate's
// animations' play state) until __c.rec.stop(); every `leave-finished` is marked.
import { ref } from "vue";
import { Dialog, DialogFooter, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const q = new URLSearchParams(window.location.search);
const s = q.get("s") ?? "bot";
const modal = !q.get("nm");
const side = s === "side" ? "right" : "bottom";
const detents = ref<number[]>(s === "side" ? [0.35, 0.7] : [0.3, 0.6, 0.9]);
const detent = ref<number | null>(s === "side" ? 0.7 : 0.6);
const open = ref(q.get("open") === "1");
const refuse = q.get("refuse") ?? "";
const after = Number(q.get("after") ?? "150");
const counts = ref({ clear: 0, act: 0 });
const asks = ref(0);
const picked = ref("a");
function onOpen(v: boolean) {
    if (v) {
        open.value = true;
        return;
    }
    asks.value += 1;
    if (recOn) rec.mark("ask");
    if (refuse === "no") return;
    if (refuse === "park") {
        detent.value = detents.value[0]!;
        return;
    }
    if (refuse === "later") {
        setTimeout(() => {
            if (recOn) rec.mark("host-close");
            open.value = false;
        }, after);
        return;
    }
    open.value = false;
}

type Frame = {
    t: number;
    scrim: number | null;
    top: number | null;
    left: number | null;
    w: number | null;
    h: number | null;
    present: boolean;
    play: string;
    op: number | null;
};
function frame(t0: number): Frame {
    const plate = document.querySelector<HTMLElement>('[data-slot="sheet-content"]');
    const scrim = document.querySelector<HTMLElement>(".bg-overlay-scrim");
    const r = plate?.getBoundingClientRect();
    const k2 = (x: number) => Math.round(x * 100) / 100;
    const anims = plate?.getAnimations?.() ?? [];
    return {
        t: Math.round((performance.now() - t0) * 10) / 10,
        scrim: scrim ? k2(Number(getComputedStyle(scrim).opacity) * 1000) / 1000 : null,
        top: r ? k2(r.top) : null,
        left: r ? k2(r.left) : null,
        w: r ? k2(r.width) : null,
        h: r ? k2(r.height) : null,
        present: !!plate,
        play: anims.map((a) => a.playState).join(","),
        op: plate ? k2(Number(getComputedStyle(plate).opacity) * 1000) / 1000 : null,
    };
}
let recOut: Frame[] = [];
let recOn = false;
let recT0 = 0;
const marks: { t: number; what: string }[] = [];
const rec = {
    start() {
        recOut = [];
        marks.length = 0;
        recOn = true;
        recT0 = performance.now();
        const tick = () => {
            if (!recOn) return;
            recOut.push(frame(recT0));
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        return true;
    },
    mark(what: string) {
        marks.push({ t: Math.round((performance.now() - recT0) * 10) / 10, what });
    },
    now() {
        return Math.round((performance.now() - recT0) * 10) / 10;
    },
    stop() {
        recOn = false;
        return { frames: recOut, marks: [...marks] };
    },
};
const ptr = (type: string, el: EventTarget | null, id: number) =>
    el?.dispatchEvent(
        new PointerEvent(type, {
            bubbles: true,
            composed: true,
            cancelable: true,
            button: 0,
            buttons: type === "pointerdown" ? 1 : 0,
            pointerId: id,
            pointerType: "mouse",
            isPrimary: true,
        }),
    );
document.addEventListener("leave-finished", () => {
    if (recOn) rec.mark("leave-finished");
});
const api = {
    counts,
    asks,
    open,
    detent,
    detents,
    rec,
    /** Two presses of one pointer on Clear in one task: down, up, down, up. */
    doublePress() {
        const el = document.querySelector('[data-c="clear"]');
        ptr("pointerdown", el, 1);
        ptr("pointerup", el, 1);
        ptr("pointerdown", el, 1);
        ptr("pointerup", el, 1);
        rec.mark("double-press");
    },
    /** Holds the page's thread for `ms`, from a task queued now. */
    busy(ms: number) {
        setTimeout(() => {
            rec.mark("busy");
            const end = performance.now() + ms;
            while (performance.now() < end);
            rec.mark("busy-end");
        }, 0);
    },
};
(window as unknown as { __c: unknown }).__c = api;
</script>

<template>
    <main class="c-page">
        <button type="button" data-c="open" class="c-open" @click="open = true">Open</button>
        <p v-for="i in 60" :key="i" class="c-line">Page line {{ i }}</p>
        <Dialog :open="open" :modal="modal" @update:open="onOpen">
            <SheetContent v-model:detent="detent" :side="side" :detents="detents" data-c="sheet">
                <DialogHeader data-c="header" class="c-head">
                    <DialogTitle data-c="title">Filters</DialogTitle>
                    <button type="button" data-c="clear" @click="counts.clear++">Clear 2</button>
                </DialogHeader>
                <div class="c-body" data-c="body">
                    <button type="button" data-c="act" class="c-act" @click="counts.act++">Act</button>
                    <select v-model="picked" data-c="select" class="c-select">
                        <option value="a">Alpha</option>
                        <option value="b">Beta</option>
                    </select>
                    <p v-for="i in 24" :key="i" class="c-row">Body row {{ i }}</p>
                </div>
                <DialogFooter data-c="foot">Foot</DialogFooter>
            </SheetContent>
        </Dialog>
    </main>
</template>

<style>
.c-page { padding: 16px; }
.c-open { min-block-size: 44px; min-inline-size: 80px; }
.c-line { margin: 0; padding: 8px 0; }
.c-row { margin: 0; padding: 6px 0; }
.c-head { display: flex; flex-direction: row; align-items: center; gap: 0.5rem; }
.c-head button { min-block-size: 44px; min-inline-size: 72px; }
.c-act { min-block-size: 44px; min-inline-size: 120px; }
.c-select { min-block-size: 44px; min-inline-size: 120px; margin-inline-start: 12px; }
</style>
