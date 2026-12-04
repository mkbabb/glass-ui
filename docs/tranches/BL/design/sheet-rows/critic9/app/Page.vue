<script setup lang="ts">
// The round-7 critic's page: round 6's (r6/app/Page.vue) with the link's click counted, and
// two page habits: &nodrag=1 cancels every dragstart (a page that keeps its images and links
// from the native drag), &noctx=1 cancels every contextmenu (a page with its own menu). Both
// are bubble-phase listeners on the document, as a page's own handlers are.
// Round 6's page: the round-5 critic's (critic5/app/Page.vue) with a link in the body, for a
// native drag. That page is the round-4 critic's, with the frost sampler filmed and the
// reopen hooks: &relf=1 reopens in the sheet's own leave-finished, &remo=1 once the plate has
// left the document. One scenario per load, ?c=1&s=<scenario>.
//   s=bot   a bottom sheet with detents [0.3, 0.6, 0.9] at 0.6, closed (&nm=1 not modal).
//           Its DialogHeader holds a title and a <button> Clear; the body holds a <button>
//           Act, a native <select>, a link, and rows.
//   s=side  a right sheet with detents [0.35, 0.7] at 0.7, closed (&nm=1 not modal), the
//           same head and body.
//   &open=1 opens at load.
//   &uoh=1  the Dialog root is given :unmount-on-hide="false" (a public prop of Dialog).
//   &refuse=no|park|later  as the round-3 critic's page.
// __c.rec.start() films every frame (the plate's box, the scrim's computed opacity and its
// animations, the plate's animations' play state) until __c.rec.stop().
import { ref } from "vue";
import { Dialog, DialogFooter, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const q = new URLSearchParams(window.location.search);
const s = q.get("s") ?? "bot";
const modal = !q.get("nm");
const uoh = q.get("uoh") === "1";
const side = s === "side" ? "right" : "bottom";
const detents = ref<number[]>(s === "side" ? [0.35, 0.7] : [0.3, 0.6, 0.9]);
const detent = ref<number | null>(s === "side" ? 0.7 : 0.6);
const open = ref(q.get("open") === "1");
const refuse = q.get("refuse") ?? "";
const after = Number(q.get("after") ?? "150");
const counts = ref({ clear: 0, act: 0, link: 0 });
if (q.get("nodrag")) document.addEventListener("dragstart", (e) => e.preventDefault());
if (q.get("noctx")) document.addEventListener("contextmenu", (e) => e.preventDefault());
// The round-9 critic's habits. &ctxbtn=1: Clear cancels its own contextmenu (a target-phase
// handler, as `@contextmenu.prevent` on a control). &ctxwin=cancel: a window capture listener,
// added at load and so before any the sheet adds, cancels every contextmenu and stops it there;
// &ctxwin=stop stops it there without cancelling it.
const ctxwin = q.get("ctxwin");
if (ctxwin)
    window.addEventListener(
        "contextmenu",
        (e) => {
            if (ctxwin === "cancel") e.preventDefault();
            e.stopImmediatePropagation();
        },
        true,
    );
function onClearCtx(e: MouseEvent) {
    if (q.get("ctxbtn")) e.preventDefault();
}
function onLink(e: MouseEvent) {
    e.preventDefault();
    counts.value.link++;
}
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
    scrimAnims: number;
    top: number | null;
    left: number | null;
    w: number | null;
    h: number | null;
    present: boolean;
    play: string;
    op: number | null;
    halo: number | null;
    haloAnims: number;
};
const k2 = (x: number) => Math.round(x * 100) / 100;
function haloEl() {
    return document.querySelector<HTMLElement>('[data-slot="glass-graded-halo"]');
}
function scrimEl() {
    return document.querySelector<HTMLElement>(".bg-overlay-scrim");
}
function frame(t0: number): Frame {
    const plate = document.querySelector<HTMLElement>('[data-slot="sheet-content"]');
    const scrim = scrimEl();
    const r = plate?.getBoundingClientRect();
    const anims = plate?.getAnimations?.() ?? [];
    return {
        t: Math.round((performance.now() - t0) * 10) / 10,
        scrim: scrim ? k2(Number(getComputedStyle(scrim).opacity) * 1000) / 1000 : null,
        scrimAnims: scrim?.getAnimations?.().length ?? -1,
        top: r ? k2(r.top) : null,
        left: r ? k2(r.left) : null,
        w: r ? k2(r.width) : null,
        h: r ? k2(r.height) : null,
        present: !!plate,
        play: anims.map((a) => a.playState).join(","),
        op: plate ? k2(Number(getComputedStyle(plate).opacity) * 1000) / 1000 : null,
        halo: haloEl() ? k2(side === "right" ? haloEl()!.getBoundingClientRect().left : haloEl()!.getBoundingClientRect().top) : null,
        haloAnims: haloEl()?.getAnimations?.().length ?? -1,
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
    stop() {
        recOn = false;
        return { frames: recOut, marks: [...marks] };
    },
};
const reopen = { relf: q.get("relf") === "1", remo: q.get("remo") === "1", armed: false };
document.addEventListener("leave-finished", () => {
    if (recOn) rec.mark("leave-finished");
    if (reopen.relf && reopen.armed) {
        reopen.armed = false;
        if (recOn) rec.mark("reopen");
        open.value = true;
    }
});
new MutationObserver(() => {
    if (!reopen.remo || !reopen.armed) return;
    if (document.querySelector('[data-slot="sheet-content"]')) return;
    reopen.armed = false;
    if (recOn) rec.mark("reopen");
    open.value = true;
}).observe(document.body, { childList: true, subtree: true });
const api = {
    reopen,
    counts,
    asks,
    open,
    detent,
    detents,
    rec,
    /** Two presses of one pointer on Clear in one task: down, up, down, up. */
    doublePress() {
        const el = document.querySelector('[data-c="clear"]');
        for (const type of ["pointerdown", "pointerup", "pointerdown", "pointerup"])
            el?.dispatchEvent(
                new PointerEvent(type, {
                    bubbles: true,
                    composed: true,
                    cancelable: true,
                    button: 0,
                    buttons: type === "pointerdown" ? 1 : 0,
                    pointerId: 1,
                    pointerType: "mouse",
                    isPrimary: true,
                }),
            );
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
    /** The scrim as it stands: whether it is in the document and shown, its computed and
     *  inline opacity, and its animations (play state, fill). */
    scrim() {
        const el = scrimEl();
        if (!el) return null;
        return {
            shown: getComputedStyle(el).display !== "none",
            opacity: Number(getComputedStyle(el).opacity),
            inline: el.style.opacity,
            anims: (el.getAnimations?.() ?? []).map(
                (a) => `${a.playState}/${(a.effect as KeyframeEffect | null)?.getTiming().fill}`,
            ),
        };
    },
    halo() {
        const el = haloEl();
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { top: k2(r.top), left: k2(r.left), h: k2(r.height), w: k2(r.width), anims: (el.getAnimations?.() ?? []).length, pin: el.style.top || el.style.left ? `${el.style.top}/${el.style.left}` : "" };
    },
    plate() {
        const el = document.querySelector<HTMLElement>('[data-slot="sheet-content"]');
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return {
            top: k2(r.top),
            left: k2(r.left),
            h: k2(r.height),
            w: k2(r.width),
            anims: (el.getAnimations?.() ?? []).map((a) => a.playState),
        };
    },
};
(window as unknown as { __c: unknown }).__c = api;
</script>

<template>
    <main class="c-page">
        <button type="button" data-c="open" class="c-open" @click="open = true">Open</button>
        <p v-for="i in 60" :key="i" class="c-line">Page line {{ i }}</p>
        <Dialog :open="open" :modal="modal" :unmount-on-hide="uoh ? false : undefined" @update:open="onOpen">
            <SheetContent v-model:detent="detent" :side="side" :detents="detents" data-c="sheet">
                <DialogHeader data-c="header" class="c-head">
                    <DialogTitle data-c="title">Filters</DialogTitle>
                    <button type="button" data-c="clear" @click="counts.clear++" @contextmenu="onClearCtx">Clear 2</button>
                </DialogHeader>
                <div class="c-body" data-c="body">
                    <button type="button" data-c="act" class="c-act" @click="counts.act++">Act</button>
                    <select v-model="picked" data-c="select" class="c-select">
                        <option value="a">Alpha</option>
                        <option value="b">Beta</option>
                    </select>
                    <a href="#row-1" data-c="link" class="c-link" @click="onLink">Row link</a>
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
.c-link { display: inline-block; padding: 12px; margin-inline-start: 12px; }
</style>
