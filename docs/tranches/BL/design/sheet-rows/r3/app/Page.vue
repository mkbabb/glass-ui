<script setup lang="ts">
// The round-3 build seat's page, from the round-2 critic's: one scenario per load,
// ?c=1&s=<scenario>. &refuse=1 makes the host refuse a close the sheet asks for (a release
// toward the edge) until __c.refuse.value is set false; every `leave-finished` is marked.
//   s=head   a modal bottom sheet, detents [0.3, 0.6, 0.9] at 0.6, open at load (closed with
//            &closed=1). Its DialogHeader is the region's first child: a title, a <button>
//            (Clear), a component whose <button> is in its open shadow root, a div role=button.
//            The body holds rows and a <button> (Act).
//   s=sdet   a modal side sheet with detents [0.35, 0.7] at 0.7 (&side=left|right), closed.
//   s=wheel&k=<side|det|nest>  a long page and a NON-modal sheet opened by the Open button:
//            a right sheet (side), a detented bottom sheet at 0.9 (det), or a right sheet whose
//            body is an outer scroller holding an inner list (nest).
//   s=ha     Home Assistant's phone sheet, detents [0.55, 1] at 0.55, closed; openWrite(n).
//   s=rev    a modal bottom sheet, detents [0.3, 0.6, 0.9] at 0.6, closed: film(plan).
// __c.rec.start() films every frame (the plate's box and the scrim's opacity) until
// __c.rec.stop(), so real input from the probe can run beside it.
import { ref } from "vue";
import { Button } from "@glass/components/button";
import { Dialog, DialogFooter, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const q = new URLSearchParams(window.location.search);
const s = q.get("s") ?? "head";
const k = q.get("k") ?? "side";
const sideQ = (q.get("side") ?? "right") as "left" | "right";

const open = ref(s === "head" && !q.get("closed"));
const modal = s !== "wheel";
const plainSide = s === "wheel" && (k === "side" || k === "nest");
const sheetSide = s === "sdet" ? sideQ : plainSide ? "right" : "bottom";
const detents = ref<number[] | undefined>(
    s === "ha" ? [0.55, 1] : s === "sdet" ? [0.35, 0.7] : plainSide ? undefined : [0.3, 0.6, 0.9],
);
const detent = ref<number | null>(s === "ha" ? 0.55 : s === "sdet" ? 0.7 : s === "wheel" ? 0.9 : 0.6);
const counts = ref({ clear: 0, shadow: 0, role: 0, body: 0 });
const refuse = ref(q.get("refuse") === "1");
const asks = ref(0);
function onOpen(v: boolean) {
    if (!v) asks.value += 1;
    if (!v && refuse.value) return;
    open.value = v;
}
const leaves: number[] = [];

type Frame = { t: number; scrim: number | null; top: number | null; left: number | null; w: number | null; h: number | null; present: boolean };
function frame(t0: number): Frame {
    const plate = document.querySelector<HTMLElement>('[data-slot="sheet-content"]');
    const scrim = document.querySelector<HTMLElement>(".bg-overlay-scrim");
    const r = plate?.getBoundingClientRect();
    const k2 = (x: number) => Math.round(x * 100) / 100;
    return {
        t: Math.round((performance.now() - t0) * 10) / 10,
        scrim: scrim ? Number(getComputedStyle(scrim).opacity) : null,
        top: r ? k2(r.top) : null,
        left: r ? k2(r.left) : null,
        w: r ? k2(r.width) : null,
        h: r ? k2(r.height) : null,
        present: !!plate,
    };
}
function film(steps: { at: number; run: () => void }[], ms: number): Promise<Frame[]> {
    return new Promise((done) => {
        const out: Frame[] = [];
        const t0 = performance.now();
        let n = 0;
        const tick = () => {
            for (const st of steps)
                if (st.at === n)
                    try {
                        st.run();
                    } catch (e) {
                        (window as unknown as { __cStepError?: string }).__cStepError = String(e);
                    }
            out.push(frame(t0));
            n += 1;
            if (performance.now() - t0 < ms) requestAnimationFrame(tick);
            else done(out);
        };
        requestAnimationFrame(tick);
    });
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
const press = (type: string, el: Element | null) =>
    el?.dispatchEvent(
        new PointerEvent(type, {
            bubbles: true,
            composed: true,
            button: 0,
            buttons: type === "pointerdown" ? 1 : 0,
            pointerId: 1,
            pointerType: "mouse",
            isPrimary: true,
        }),
    );
document.addEventListener("leave-finished", () => {
    leaves.push(performance.now());
    if (recOn) rec.mark("leave-finished");
});
const api = {
    counts,
    refuse,
    asks,
    leaves,
    open,
    detent,
    detents,
    rec,
    write: (d: number[], at: number) => {
        detents.value = d;
        detent.value = at;
        rec.mark("write");
    },
    openWrite: (n: number) =>
        film(
            [
                { at: 0, run: () => (open.value = true) },
                {
                    at: n,
                    run: () => {
                        detents.value = [0.3, 1];
                        detent.value = 0.3;
                    },
                },
            ],
            1400,
        ),
    grab: (n: number) =>
        film(
            [
                { at: 0, run: () => (open.value = true) },
                { at: n, run: () => press("pointerdown", document.querySelector('[data-c="title"]')) },
                { at: n + 24, run: () => press("pointerup", document.querySelector('[data-slot="sheet-content"]')) },
            ],
            1400,
        ),
    film: (plan: [number, boolean][], ms: number) =>
        film(plan.map(([at, v]) => ({ at, run: () => (open.value = v) })), ms),
};
(window as unknown as { __c: unknown }).__c = api;

if (!customElements.get("c-shadow-btn"))
    customElements.define(
        "c-shadow-btn",
        class extends HTMLElement {
            connectedCallback() {
                if (this.shadowRoot) return;
                const root = this.attachShadow({ mode: "open" });
                root.innerHTML =
                    '<style>button{min-block-size:44px;min-inline-size:60px;font:inherit}</style><button type="button">Shadow</button>';
                root.querySelector("button")!.addEventListener("click", () => {
                    counts.value.shadow += 1;
                });
            }
        },
    );
</script>

<template>
    <main class="c-page">
        <Button data-c="open" @click="open = true">Open</Button>
        <p v-for="i in 80" :key="i" class="c-line">Page line {{ i }}</p>
        <Dialog :open="open" :modal="modal" @update:open="onOpen">
            <SheetContent
                v-model:detent="detent"
                :side="sheetSide"
                :detents="detents"
                data-c="sheet"
            >
                <DialogHeader data-c="header" class="c-head">
                    <DialogTitle data-c="title">Filters</DialogTitle>
                    <button type="button" data-c="clear" @click="counts.clear++">Clear 2</button>
                    <c-shadow-btn v-if="s === 'head'" data-c="sbtn" />
                    <div
                        v-if="s === 'head'"
                        role="button"
                        tabindex="0"
                        data-c="rbtn"
                        class="c-rbtn"
                        @click="counts.role++"
                    >
                        Reset
                    </div>
                </DialogHeader>
                <div v-if="s === 'wheel' && k !== 'nest'" class="c-wbody">
                    <div class="c-strip" data-c="strip">
                        <span v-for="i in 30" :key="i" class="c-chip">Chip {{ i }}</span>
                    </div>
                    <div class="c-list" data-c="list">
                        <p v-for="i in 40" :key="i" class="c-row">List row {{ i }}</p>
                    </div>
                    <textarea data-c="area" rows="3">Notes</textarea>
                </div>
                <div v-else-if="s === 'wheel'" class="c-outer" data-c="outer">
                    <p v-for="i in 30" :key="'a' + i" class="c-row">Outer row {{ i }}</p>
                    <div class="c-inner" data-c="inner">
                        <p v-for="i in 20" :key="i" class="c-row">Inner row {{ i }}</p>
                    </div>
                    <p v-for="i in 2" :key="'b' + i" class="c-row">Outer row {{ i + 30 }}</p>
                </div>
                <div v-else class="c-body" data-c="body">
                    <button type="button" data-c="bbtn" class="c-bbtn" @click="counts.body++">Act</button>
                    <p v-for="i in 24" :key="i" class="c-row">Body row {{ i }}</p>
                </div>
                <DialogFooter data-c="foot">Foot</DialogFooter>
            </SheetContent>
        </Dialog>
    </main>
</template>

<style>
.c-page { padding: 16px; }
.c-line { margin: 0; padding: 8px 0; }
.c-row { margin: 0; padding: 6px 0; }
.c-head { display: flex; flex-direction: row; align-items: center; gap: 0.5rem; }
.c-head button { min-block-size: 44px; min-inline-size: 60px; }
.c-bbtn { min-block-size: 44px; min-inline-size: 120px; }
.c-rbtn { min-block-size: 44px; min-inline-size: 60px; display: inline-flex; align-items: center; cursor: pointer; }
.c-wbody { display: flex; flex-direction: column; gap: 8px; min-block-size: 0; overflow: visible; overscroll-behavior: auto; }
.c-strip { overflow-x: auto; overflow-y: hidden; white-space: nowrap; overscroll-behavior: auto; }
.c-chip { display: inline-block; padding: 6px 12px; }
.c-list { max-block-size: 260px; overflow-y: auto; overscroll-behavior: auto; }
.c-outer { max-block-size: 420px; overflow-y: auto; overscroll-behavior: auto; }
.c-inner { max-block-size: 150px; overflow-y: auto; overscroll-behavior: auto; border: 1px solid; }
</style>
