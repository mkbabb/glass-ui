<script setup lang="ts">
// The sheet-rows build seat's round-2 page, from the round-1 critic's: one scenario per
// load, ?c=1&s=<scenario>. Round 2 adds __c.hold(n) and __c.closeAt(n) on s=rev.
//   s=head   a modal bottom sheet, detents [0.3, 0.6, 0.9] at 0.6, open at load. Its
//            DialogHeader is the region's first child and holds a title, a <button> (Clear),
//            a component whose <button> is in its open shadow root, and a div role=button.
//   s=wheel&k=<side|det>  a long page and a NON-modal sheet, opened by the Open button: a right
//            sheet (side) or a bottom sheet with detents [0.3, 0.6, 0.9] at 0.9 (det). It holds
//            a header, a sideways strip, a list of 40 rows with no overscroll-behavior of its
//            own, a textarea and a foot.
//   s=ha     Home Assistant's phone sheet: a modal bottom sheet, detents [0.55, 1] at 0.55,
//            closed at load; __c.openWrite(n) opens it and, n frames later, writes the
//            ladder [0.3, 1] and the detent 0.3, as HA's fit does while its body lays out.
//   s=rev    a modal bottom sheet, detents [0.3, 0.6, 0.9] at 0.6, closed at load:
//            __c.film(plan) opens and closes it on a plan and films every frame.
import { ref } from "vue";
import { Button } from "@glass/components/button";
import { Dialog, DialogFooter, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const q = new URLSearchParams(window.location.search);
const s = q.get("s") ?? "head";
const k = q.get("k") ?? "side";

const open = ref(s === "head");
const modal = s !== "wheel";
const side = s === "wheel" && k === "side";
const detents = ref<number[] | undefined>(
    s === "ha" ? [0.55, 1] : side ? undefined : [0.3, 0.6, 0.9],
);
const detent = ref<number | null>(s === "ha" ? 0.55 : s === "wheel" ? 0.9 : 0.6);
const counts = ref({ clear: 0, shadow: 0, role: 0 });

type Frame = { t: number; scrim: number | null; top: number | null; h: number | null; present: boolean };
function frame(t0: number): Frame {
    const plate = document.querySelector<HTMLElement>('[data-slot="sheet-content"]');
    const scrim = document.querySelector<HTMLElement>(".bg-overlay-scrim");
    const r = plate?.getBoundingClientRect();
    return {
        t: Math.round(performance.now() - t0),
        scrim: scrim ? Number(getComputedStyle(scrim).opacity) : null,
        top: r ? Math.round(r.top * 100) / 100 : null,
        h: r ? Math.round(r.height * 100) / 100 : null,
        present: !!plate,
    };
}
/** Films every frame for `ms` while `steps` run at their frame counts. */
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
const api = {
    counts,
    open,
    detent,
    detents,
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
    // a mouse press on the title at frame n of the open, let go 24 frames later
    grab: (n: number) => {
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
        return film(
            [
                { at: 0, run: () => (open.value = true) },
                { at: n, run: () => press("pointerdown", document.querySelector('[data-c="title"]')) },
                { at: n + 24, run: () => press("pointerup", document.querySelector('[data-slot="sheet-content"]')) },
            ],
            1400,
        );
    },
    // a press on Clear (a control) at frame n of the open, let go 10 frames later
    hold: (n: number) => {
        const press = (type: string, el: Element | null) =>
            el?.dispatchEvent(
                new PointerEvent(type, {
                    bubbles: true,
                    composed: true,
                    button: 0,
                    buttons: type === "pointerdown" ? 1 : 0,
                    pointerId: 2,
                    pointerType: "mouse",
                    isPrimary: true,
                }),
            );
        return film(
            [
                { at: 0, run: () => (open.value = true) },
                { at: n, run: () => press("pointerdown", document.querySelector('[data-c="clear"]')) },
                { at: n + 10, run: () => press("pointerup", document.querySelector('[data-c="clear"]')) },
            ],
            1400,
        );
    },
    // a press and a click on the close at frame n of the open
    closeAt: (n: number) => {
        const x = () => document.querySelector<HTMLElement>('[data-slot="dialog-close"]');
        const press = (type: string) =>
            x()?.dispatchEvent(
                new PointerEvent(type, {
                    bubbles: true,
                    composed: true,
                    button: 0,
                    buttons: type === "pointerdown" ? 1 : 0,
                    pointerId: 3,
                    pointerType: "mouse",
                    isPrimary: true,
                }),
            );
        return film(
            [
                { at: 0, run: () => (open.value = true) },
                { at: n, run: () => press("pointerdown") },
                {
                    at: n + 2,
                    run: () => {
                        press("pointerup");
                        x()?.click();
                    },
                },
            ],
            1200,
        );
    },
    // plan: [[frame, true|false], ...]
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
        <Dialog v-model:open="open" :modal="modal">
            <SheetContent
                v-model:detent="detent"
                :side="side ? 'right' : 'bottom'"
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
                <div v-if="s === 'wheel'" class="c-wbody">
                    <div class="c-strip" data-c="strip">
                        <span v-for="i in 30" :key="i" class="c-chip">Chip {{ i }}</span>
                    </div>
                    <div class="c-list" data-c="list">
                        <p v-for="i in 40" :key="i" class="c-row">List row {{ i }}</p>
                    </div>
                    <textarea data-c="area" rows="3">Notes</textarea>
                </div>
                <div v-else class="c-body" data-c="body">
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
.c-rbtn { min-block-size: 44px; min-inline-size: 60px; display: inline-flex; align-items: center; cursor: pointer; }
.c-wbody { display: flex; flex-direction: column; gap: 8px; min-block-size: 0; overflow: visible; overscroll-behavior: auto; }
.c-strip { overflow-x: auto; overflow-y: hidden; white-space: nowrap; overscroll-behavior: auto; }
.c-chip { display: inline-block; padding: 6px 12px; }
.c-list { max-block-size: 260px; overflow-y: auto; overscroll-behavior: auto; }
</style>
