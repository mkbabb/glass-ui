<script setup lang="ts">
// The 11.2.1 sheets lane's witness page (round 3: the critic's round-2 page with &capw; the
// round-3 critic adds &rows=<n>, the body's row count, 40 by default). One scenario per load, ?c=1&s=<scenario>:
//   bot       a bottom sheet with detents [0.3, 0.6, 0.9] at 0.6 (&nm=1 not modal,
//             &surface=opaque). Its header holds a title and Clear; the body holds Act, an
//             image (a native drag), and 40 rows that scroll.
//   drawer    atlas's phone drawer as it was filmed: not modal, detents [0.9, 1] at 0.9, the
//             plate capped at 90dvh, a body of 40 filter rows.
//   ha        Home Assistant's phone sheet: modal, opaque, detents [0.55, 1] at 0.55, a head
//             and one body scroller (in light DOM; the house mounts it in a shadow root).
//   side      a right sheet with detents [0.35, 0.7] at 0.7.
//   plain     a bottom sheet without detents (modal); plainside: a right one.
//   dialog    a modal Dialog.
//   selsheet  a Select (162 px trigger) inside a detented bottom sheet at its full rung.
//   selpop    a Select (146 px trigger) inside a Popover.
//   seldock   a Select in the page, with a GlassDock standing on the foot of the viewport.
//   slider    a Slider in the page.
// &field=1 puts a text field under Act. &off=1 sets the sheet's motion off. &open=1 opens at load. &paint=1 paints the plate solid blue and the frost sampler solid
// red, so a screenshot shows where each stands. &eatup=1 makes the page eat the next
// pointerup at the window (as a menu that keeps the release would).
// __c.rec.start() films every frame until __c.rec.stop().
import { computed, ref } from "vue";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { GlassDock, DockControl } from "@glass/components/dock";
import { Slider } from "@glass/components/slider";

const q = new URLSearchParams(window.location.search);
const s = q.get("s") ?? "bot";
const sheetScenes = ["bot", "drawer", "ha", "side", "plain", "plainside", "selsheet"];
const isSheet = sheetScenes.includes(s);
const modal = s === "drawer" ? false : !q.get("nm");
const side = s === "side" || s === "plainside" ? "right" : "bottom";
const ladders: Record<string, number[] | undefined> = {
    bot: [0.3, 0.6, 0.9],
    drawer: [0.9, 1],
    ha: [0.55, 1],
    side: [0.35, 0.7],
    selsheet: [0.55, 1],
};
const rests: Record<string, number> = { bot: 0.6, drawer: 0.9, ha: 0.55, side: 0.7, selsheet: 1 };
const detents = ladders[s];
// The critic's round 2: &rung=<n> seats the sheet on another rung; &cap=<css> sets the
// sheet's max-block-size as a site would (over the drawer's 90dvh too).
const detent = ref<number | null>(q.get("rung") ? Number(q.get("rung")) : (rests[s] ?? null));
if (q.get("cap")) {
    const style = document.createElement("style");
    style.textContent = `[data-slot="sheet-content"][data-c="sheet"] { max-block-size: ${q.get("cap")} !important; }`;
    document.head.append(style);
}
// Round 3: &capw=<css> sets a side sheet's max-inline-size as a site would.
if (q.get("capw")) {
    const style = document.createElement("style");
    style.textContent = `[data-slot="sheet-content"][data-c="sheet"] { max-inline-size: ${q.get("capw")} !important; }`;
    document.head.append(style);
}
const surface = (q.get("surface") ?? (s === "ha" ? "opaque" : "glass")) as "glass" | "opaque";
const open = ref(q.get("open") === "1");
const counts = ref({ clear: 0, act: 0, opens: 0 });
const picked = ref("Alpha");
const items = ["Alpha", "Beta", "Gamma", "Delta", "Epsilon", "Zeta"];
const volume = ref(40);

// &paint=2: the plate is a see-through blue, its content hidden, over a red sampler on a
// white page: plate over sampler is purple, the plate alone pale blue, the sampler alone red.
if (q.get("paint")) {
    const see = q.get("paint") === "2";
    const style = document.createElement("style");
    style.textContent = `
        [data-slot="sheet-content"] { background: ${see ? "rgba(0, 0, 255, 0.5)" : "rgb(0, 0, 255)"} !important; ${see ? "border: 0 !important; box-shadow: none !important; backdrop-filter: none !important;" : ""} }
        ${see ? '[data-slot="sheet-content"] * { visibility: hidden !important; } [data-slot="sheet-content"]::before, [data-slot="sheet-content"]::after { display: none !important; }' : ""}
        [data-slot="glass-graded-halo"] { background: rgb(255, 0, 0) !important; }
        .c-page { background: #fff !important; }
        ${see ? "[data-slot=modal-scrim] { background: transparent !important; }" : ""}`;
    document.head.append(style);
}
const motionOff = q.get("off") === "1";
const withField = q.get("field") === "1";
// The critic's header strip (&strip=1): a row of plain chips that scrolls sideways, no controls.
const withStrip = q.get("strip") === "1";
const rowCount = Number(q.get("rows") ?? 40);
if (q.get("eatup")) {
    const eat = (e: Event) => {
        if (!(window as unknown as { __eat?: boolean }).__eat) return;
        (window as unknown as { __eat?: boolean }).__eat = false;
        e.stopImmediatePropagation();
        rec.mark(`ate ${e.type}`);
    };
    window.addEventListener("pointerup", eat, true);
}
for (const type of ["contextmenu", "dragstart", "dragend", "pointerup", "pointercancel", "click"])
    document.addEventListener(type, () => recOn && rec.mark(type), true);

function onOpen(v: boolean) {
    open.value = v;
    if (v) counts.value.opens++;
    if (recOn) rec.mark(v ? "open" : "close");
}

type Box = { top: number; left: number; w: number; h: number } | null;
const k2 = (x: number) => Math.round(x * 100) / 100;
function box(sel: string): Box {
    const el = document.querySelector<HTMLElement>(sel);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { top: k2(r.top), left: k2(r.left), w: k2(r.width), h: k2(r.height) };
}
function opacity(sel: string): number | null {
    const el = document.querySelector<HTMLElement>(sel);
    return el ? k2(Number(getComputedStyle(el).opacity) * 1000) / 1000 : null;
}
function frame(t0: number) {
    const plate = document.querySelector<HTMLElement>('[data-slot="sheet-content"]');
    const body = document.querySelector<HTMLElement>('[data-c="body"]');
    const sel = document.querySelector<HTMLElement>('[data-slot="select-content"]');
    const dlg = document.querySelector<HTMLElement>('[data-slot="dialog-content"]');
    return {
        t: Math.round((performance.now() - t0) * 10) / 10,
        plate: box('[data-slot="sheet-content"]'),
        halo: box('[data-slot="glass-graded-halo"]'),
        op: opacity('[data-slot="sheet-content"]'),
        scrim: opacity('[data-slot="modal-scrim"]'),
        drag: plate?.hasAttribute("data-dragging") ?? false,
        list: body ? Math.round(body.scrollTop) : null,
        page: Math.round(window.scrollY),
        sel: sel ? { ...box('[data-slot="select-content"]')!, form: sel.dataset.form ?? "", state: sel.dataset.state ?? "" } : null,
        dlg: dlg ? { ...box('[data-slot="dialog-content"]')!, op: opacity('[data-slot="dialog-content"]') } : null,
    };
}
let recOut: ReturnType<typeof frame>[] = [];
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
        if (recOn) marks.push({ t: Math.round((performance.now() - recT0) * 10) / 10, what });
    },
    stop() {
        recOn = false;
        return { frames: recOut, marks: [...marks] };
    },
};
const api = {
    counts,
    open,
    detent,
    rec,
    frame: () => frame(performance.now()),
    eatNextUp() {
        (window as unknown as { __eat?: boolean }).__eat = true;
    },
    /** Sends a context menu or a native drag at `sel`, as the engine would; returns whether
     *  the page cancelled it. */
    send(type: "contextmenu" | "dragstart", sel: string) {
        const el = document.querySelector(sel);
        const e =
            type === "dragstart"
                ? new DragEvent("dragstart", { bubbles: true, cancelable: true, composed: true })
                : new MouseEvent("contextmenu", { bubbles: true, cancelable: true, composed: true, button: 0 });
        el?.dispatchEvent(e);
        return e.defaultPrevented;
    },
    /** The plate's computed position, its box, and the viewport. */
    fixed() {
        const el = document.querySelector<HTMLElement>('[data-slot="sheet-content"]');
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return {
            position: getComputedStyle(el).position,
            top: k2(r.top),
            bottom: k2(r.bottom),
            left: k2(r.left),
            right: k2(r.right),
            vw: innerWidth,
            vh: innerHeight,
            floor: getComputedStyle(el).minBlockSize,
        };
    },
    anims() {
        return document.getAnimations().map((a) => {
            const t = (a.effect as KeyframeEffect | null)?.target as HTMLElement | null;
            return { slot: t?.dataset?.slot ?? t?.className ?? "", start: a.startTime, current: a.currentTime, state: a.playState };
        });
    },
};
(window as unknown as { __c: unknown }).__c = api;
const sheetClass = computed(() => (s === "drawer" ? "c-cap" : undefined));
</script>

<template>
    <main class="c-page">
        <button type="button" data-c="open" class="c-open" @click="onOpen(true)">Open</button>
        <p v-for="i in 60" :key="i" class="c-line">Page line {{ i }}</p>

        <Dialog v-if="isSheet" :open="open" :modal="modal" @update:open="onOpen">
            <SheetContent
                v-model:detent="detent"
                :side="side"
                :detents="detents"
                :surface="surface"
                :motion="motionOff ? 'off' : undefined"
                :class="sheetClass"
                data-c="sheet"
            >
                <DialogHeader data-c="header" class="c-head">
                    <DialogTitle data-c="title">Filters</DialogTitle>
                    <button type="button" data-c="clear" @click="counts.clear++">Clear 2</button>
                    <div v-if="withStrip" data-c="strip" class="c-strip"><span v-for="i in 12" :key="i" class="c-chip">Chip {{ i }}</span></div>
                </DialogHeader>
                <div class="c-body" data-c="body">
                    <template v-if="s === 'selsheet'">
                        <Select v-model="picked">
                            <SelectTrigger data-c="trigger" class="c-trig162"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem v-for="it in items" :key="it" :value="it" :data-c="`item-${it}`">{{ it }}</SelectItem>
                            </SelectContent>
                        </Select>
                    </template>
                    <button type="button" data-c="act" class="c-act" @click="counts.act++">Act</button>
                    <input v-if="withField" data-c="field" class="c-field" aria-label="Name" />
                    <img data-c="img" class="c-img" alt="A swatch" :src="'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns=&quot;http://www.w3.org/2000/svg&quot; width=&quot;96&quot; height=&quot;48&quot;><rect width=&quot;96&quot; height=&quot;48&quot; fill=&quot;%23c84&quot;/></svg>')" />
                    <p v-for="i in rowCount" :key="i" class="c-row" :data-c="`row-${i}`">Body row {{ i }}</p>
                </div>
                <DialogFooter data-c="foot">Foot</DialogFooter>
            </SheetContent>
        </Dialog>

        <Dialog v-if="s === 'dialog'" :open="open" @update:open="onOpen">
            <DialogContent data-c="dialog" :motion="motionOff ? 'off' : undefined">
                <DialogHeader><DialogTitle>Settings</DialogTitle></DialogHeader>
                <p>A modal dialog's body.</p>
                <button type="button" data-c="act" class="c-act" @click="counts.act++">Act</button>
            </DialogContent>
        </Dialog>

        <div v-if="s === 'selpop'" class="c-fixed-top">
            <Popover>
                <PopoverTrigger as-child><button type="button" data-c="poptrig" class="c-act">Options</button></PopoverTrigger>
                <PopoverContent data-c="pop">
                    <p>Measure</p>
                    <Select v-model="picked">
                        <SelectTrigger data-c="trigger" class="c-trig146"><SelectValue /></SelectTrigger>
                        <SelectContent>
                            <SelectItem v-for="it in items" :key="it" :value="it" :data-c="`item-${it}`">{{ it }}</SelectItem>
                        </SelectContent>
                    </Select>
                </PopoverContent>
            </Popover>
        </div>

        <div v-if="s === 'seldock'" class="c-fixed-top">
            <Select v-model="picked">
                <SelectTrigger data-c="trigger" class="c-trig162"><SelectValue /></SelectTrigger>
                <SelectContent>
                    <SelectItem v-for="it in items" :key="it" :value="it" :data-c="`item-${it}`">{{ it }}</SelectItem>
                </SelectContent>
            </Select>
        </div>
        <nav v-if="s === 'seldock'" class="c-footdock" data-c="footdock">
            <GlassDock orientation="horizontal" fit-content :collapse="false">
                <DockControl type="button" aria-label="One">1</DockControl>
                <DockControl type="button" aria-label="Two">2</DockControl>
                <DockControl type="button" aria-label="Three">3</DockControl>
            </GlassDock>
        </nav>

        <div v-if="s === 'slider'" class="c-fixed-top c-slider">
            <Slider v-model="volume" :max="100" aria-label="Volume" data-c="slider" />
        </div>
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
.c-field { display: block; min-block-size: 44px; inline-size: 240px; }
.c-img { display: block; margin: 12px 0; inline-size: 96px; block-size: 48px; }
.c-trig162 { inline-size: 162px; }
.c-trig146 { inline-size: 146px; }
.c-cap { max-block-size: 90dvh; }
.c-strip { display: flex; gap: 8px; overflow-x: auto; min-inline-size: 0; flex: 1 1 0; padding: 8px 4px; }
.c-chip { flex: none; padding: 8px 14px; border-radius: 999px; background: rgba(0,0,0,0.08); white-space: nowrap; }
.c-fixed-top { position: fixed; top: 72px; left: 16px; z-index: 5; }
.c-slider { inline-size: 320px; }
.c-footdock { position: fixed; inset-inline: 0; bottom: 8px; display: flex; justify-content: center; z-index: 5; }
</style>
