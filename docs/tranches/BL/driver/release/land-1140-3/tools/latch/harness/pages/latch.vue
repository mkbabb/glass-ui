<script setup lang="ts">
// The latch page. Every unit carries data-unit="<i>"; the bar is fixed (or sticky in the
// scroller) at the root's top, `bar` px tall, and is the root's inset.
//   cards     n units h px tall, 40 px apart, starting `lead` px (1200) down the page
//   tall      one unit 2.5 viewports tall, 1200 px down
//   glass     n glass Cards (options), h px tall, `lead` px down, and one more not latched
//   scroller  n units h px tall in a 600 px scroller, 800 px down inside it
//   long      a 390 px reading page: 40 units of three kinds (card, figure, text)
//   one       one 200 px unit, `lead` px down, in a variant `v`:
//               plain   the harness card
//               dim     its own opacity 0.85 in `@layer utilities`
//               inline  its own opacity 0.85 in a style attribute
//               alert   a glass Alert, whose entrance holds its opacity at 1
//               shift   its own translate, -40px 0, in `@layer utilities`
//   focus     two 200 px cards: a button at the foot of the first (data-a), one at the top
//             of the second (data-b)
//   share     a figure with v-latch="'fade'" that the page also watches through
//             useScrollLatch().observe, `order` first or later (after 400 ms)
//   throw     a row: a unit whose own listener throws as it comes in, and a v-latch card
//   child     a card holding a glass Timeline (its marks set pointer-events: auto), and a
//             card holding a button with pointer-events: auto of its own
//   curve     a row of two cards; the first sets `--spring-present` to a value that is
//             not a curve
//   deep      one card holding a chart of 3,000 marks (an SVG of circles)
//   held      part 3: three 200 px cards, the second with v-latch="{ kind, held }", its hold
//             set by `window.__hold(true | false)`; with `hold=ref` (round 2) the hold is a
//             ref inside a registration object the template does not unwrap, and the host
//             renders again at each `__hold` and at each `__render()`
// window.__marks lists what a page's own listener was told; window.__clicks the clicks.
import { onMounted, ref } from "vue";
import { useScrollLatch, vLatch } from "@glass/composables/motion/core";
import { Card } from "@glass/components/card";
import { Alert, AlertDescription, AlertTitle } from "@glass/components/alert";
import { Timeline } from "@glass/components/timeline";

const props = defineProps<{ params: URLSearchParams }>();
const p = props.params;
const which = p.get("which") ?? "cards";
const n = Number(p.get("n") ?? 3);
const h = Number(p.get("h") ?? 200);
const bar = Number(p.get("bar") ?? 56);
const kind = (p.get("kind") ?? "rise") as "rise" | "fade";
const v = p.get("v") ?? "plain";
const upward = p.get("upward") !== "0";
const lead = Number(p.get("lead") ?? 1200);
const tall = typeof window === "undefined" ? 2000 : Math.round(window.innerHeight * 2.5);

const port = ref<HTMLElement | null>(null);
if (which === "scroller") useScrollLatch({ root: port, inset: bar, upward });
else useScrollLatch({ inset: bar, upward });

const LONG = Array.from({ length: 40 }, (_, i) => (["card", "figure", "text"] as const)[i % 3]);

declare global {
    interface Window {
        __marks: Array<{ state: string; first: boolean }>;
        __clicks: string[];
    }
}
if (typeof window !== "undefined") {
    window.__marks = [];
    window.__clicks = [];
}
const own = useScrollLatch();
const fig = ref<HTMLElement | null>(null);
const thrower = ref<HTMLElement | null>(null);
const mark = (f: { state: string; first: boolean }) => window.__marks.push({ state: f.state, first: f.first });
if (which === "share") {
    const order = p.get("order") ?? "later";
    onMounted(() => (order === "first" ? own.observe(fig.value!, mark) : setTimeout(() => own.observe(fig.value!, mark), 400)));
}
if (which === "throw") {
    onMounted(() =>
        own.observe(thrower.value!, (f) => {
            mark(f);
            if (!f.first && f.state === "in") throw new Error("a page's listener that throws");
        }),
    );
}
const SEGMENTS = [
    { key: "a", label: "First", state: "completed" as const },
    { key: "b", label: "Second", state: "active" as const, progress: 0.4 },
    { key: "c", label: "Third" },
];
const click = (name: string) => window.__clicks.push(name);
const pinned = ref(false);
const hold = p.get("hold") ?? "bool";
const reg = { held: pinned };
const tick = ref(0);
if (typeof window !== "undefined") {
    const w = window as unknown as { __hold: (v: boolean) => void; __render?: () => void; __holdType: () => string };
    w.__hold = (v) => {
        pinned.value = v;
        if (hold === "ref") tick.value++;
    };
    if (hold === "ref") w.__render = () => tick.value++;
    w.__holdType = () => typeof pinned.value;
}
const MARKS = which === "deep" ? Array.from({ length: 3000 }, (_, i) => ({ x: (i % 75) * 8 + 4, y: Math.floor(i / 75) * 8 + 4 })) : [];
</script>

<template>
    <div class="latch-page" :data-which="which">
        <template v-if="which !== 'scroller'">
            <header class="latch-bar" :style="{ blockSize: `${bar}px` }">bar</header>
            <div v-if="which !== 'long'" :style="{ blockSize: `${lead}px` }" />
            <div v-if="which === 'one'" class="latch-stack">
                <Alert v-if="v === 'alert'" v-latch="kind" data-unit="0" style="block-size: 200px">
                    <AlertTitle>An alert</AlertTitle>
                    <AlertDescription>Latched, with its own entrance.</AlertDescription>
                </Alert>
                <article
                    v-else
                    v-latch="kind"
                    class="latch-unit"
                    :class="{ 'latch-dim': v === 'dim', 'latch-shift': v === 'shift' }"
                    data-unit="0"
                    :style="{ blockSize: '200px', ...(v === 'inline' ? { opacity: 0.85 } : {}) }"
                >
                    unit ({{ v }})
                </article>
            </div>
            <div v-else-if="which === 'cards'" class="latch-stack">
                <article v-for="i in n" :key="i" v-latch="kind" class="latch-unit" :data-unit="i - 1" :style="{ blockSize: `${h}px` }">
                    unit {{ i }}
                </article>
            </div>
            <div v-else-if="which === 'held'" class="latch-stack">
                <article v-latch="kind" class="latch-unit" data-unit="0" style="block-size: 200px">unit 1</article>
                <article v-if="hold === 'ref'" v-latch="{ kind, held: reg.held }" :data-tick="tick" class="latch-unit" data-unit="1" style="block-size: 200px">
                    <button type="button" class="latch-btn" data-btn @click="click('held')">held unit</button>
                </article>
                <article v-else v-latch="{ kind, held: pinned }" class="latch-unit" data-unit="1" style="block-size: 200px">
                    <button type="button" class="latch-btn" data-btn @click="click('held')">held unit</button>
                </article>
                <article v-latch="kind" class="latch-unit" data-unit="2" style="block-size: 200px">unit 3</article>
            </div>
            <div v-else-if="which === 'focus'" class="latch-stack">
                <article v-latch class="latch-unit latch-col" data-unit="0" style="block-size: 200px">
                    <button type="button" class="latch-btn" data-a>First card</button>
                </article>
                <article v-latch class="latch-unit" data-unit="1" style="block-size: 200px">
                    <button type="button" class="latch-btn" data-b>Second card</button>
                </article>
            </div>
            <div v-else-if="which === 'share'" class="latch-stack">
                <figure ref="fig" v-latch="'fade'" class="latch-figure" data-unit="0" />
            </div>
            <div v-else-if="which === 'throw'" class="latch-stack latch-row">
                <article ref="thrower" class="latch-unit" data-unit="0" style="block-size: 200px">its own listener</article>
                <article v-latch class="latch-unit" data-unit="1" style="block-size: 200px">v-latch</article>
            </div>
            <div v-else-if="which === 'child'" class="latch-stack">
                <article v-latch class="latch-unit" data-unit="0" style="block-size: 400px">
                    <Timeline :segments="SEGMENTS" label="Steps" data-tl />
                </article>
                <article v-latch class="latch-unit" data-unit="1" style="block-size: 400px">
                    <button type="button" class="latch-btn" data-btn style="pointer-events: auto" @click="click('own')">Open</button>
                </article>
            </div>
            <div v-else-if="which === 'curve'" class="latch-stack latch-row">
                <article v-latch class="latch-unit" data-unit="0" style="block-size: 200px; --spring-present: not-a-curve">a curve set wrong</article>
                <article v-latch class="latch-unit" data-unit="1" style="block-size: 200px">beside it</article>
            </div>
            <div v-else-if="which === 'deep'" class="latch-stack">
                <figure v-latch="'fade'" class="latch-unit" data-unit="0" style="margin: 0">
                    <svg viewBox="0 0 600 320" width="600" height="320" data-chart>
                        <circle v-for="(m, i) in MARKS" :key="i" :cx="m.x" :cy="m.y" r="3" fill="currentColor" />
                    </svg>
                </figure>
            </div>
            <div v-else-if="which === 'tall'" class="latch-stack">
                <article v-latch="kind" class="latch-unit" data-unit="0" :style="{ blockSize: `${tall}px` }">tall unit</article>
            </div>
            <div v-else-if="which === 'glass'" class="latch-stack" role="listbox" aria-label="Cards">
                <Card v-for="i in n" :key="i" v-latch="kind" role="option" :data-unit="i - 1" :style="{ blockSize: `${h}px` }">
                    <div style="padding: 16px">glass card {{ i }}</div>
                </Card>
                <Card role="option" data-ref="" :style="{ blockSize: `${h}px` }">
                    <div style="padding: 16px">the same card, not latched</div>
                </Card>
            </div>
            <div v-else class="latch-stack latch-long" :style="{ paddingBlockStart: `${bar + 16}px` }">
                <template v-for="(k, i) in LONG" :key="i">
                    <Card v-if="k === 'card'" v-latch :data-unit="i" style="block-size: 180px">
                        <div style="padding: 16px">card {{ i }}</div>
                    </Card>
                    <figure v-else-if="k === 'figure'" v-latch="'fade'" class="latch-figure" :data-unit="i" />
                    <p v-else v-latch class="latch-text" :data-unit="i">
                        A block of text that comes in with its neighbours as the page is read, and
                        goes out once it is wholly out of view. {{ i }}
                    </p>
                </template>
            </div>
            <div style="block-size: 2400px" />
        </template>
        <div v-else ref="port" class="latch-port">
            <header class="latch-bar latch-bar--sticky" :style="{ blockSize: `${bar}px` }">bar</header>
            <div style="block-size: 800px" />
            <div class="latch-stack">
                <article v-for="i in n" :key="i" v-latch="kind" class="latch-unit" :data-unit="i - 1" :style="{ blockSize: `${h}px` }">
                    unit {{ i }}
                </article>
            </div>
            <div style="block-size: 1200px" />
        </div>
    </div>
</template>

<style>
html,
body {
    margin: 0;
}
.latch-page {
    padding-inline: 24px;
}
.latch-bar {
    position: fixed;
    inset-block-start: 0;
    inset-inline: 0;
    z-index: 10;
    background: color-mix(in oklab, var(--background) 70%, transparent);
    backdrop-filter: blur(12px);
}
.latch-bar--sticky {
    position: sticky;
}
.latch-stack {
    display: flex;
    flex-direction: column;
    gap: 40px;
}
.latch-unit {
    box-sizing: border-box;
    border-radius: 16px;
    background: var(--card);
    color: var(--card-foreground);
    border: 1px solid var(--border);
    padding: 16px;
}
.latch-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
}
.latch-col {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
}
.latch-btn {
    display: block;
    block-size: 24px;
    font: inherit;
}
.latch-port {
    position: relative;
    block-size: 600px;
    overflow-y: auto;
    margin-block-start: 100px;
}
.latch-figure {
    margin: 0;
    block-size: 320px;
    border-radius: 16px;
    background: linear-gradient(135deg, var(--primary), var(--accent));
}
.latch-text {
    margin: 0;
    font-size: 16px;
    line-height: 1.5;
}
@layer utilities {
    .latch-dim {
        opacity: 0.85;
    }
    .latch-shift {
        translate: -40px 0;
    }
}
</style>
