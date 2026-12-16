<script setup lang="ts">
// The critic's round-2 attack page. A 56 px fixed bar is the viewport's inset; every
// latched unit carries data-unit="<i>" and sits `lead` px (1200) down the page.
//   alert    a glass Alert with v-latch and a button at its top: kept visible by its own
//            entrance, so it shows while it is out
//   child    the harness card with v-latch, holding a glass Timeline (its marks set
//            pointer-events: auto) and a button of its own with pointer-events: auto
//   focus    two cards, each with a button at its top: the second is tabbed to
//   share    a figure with v-latch that a site also watches through
//            useScrollLatch().observe, `order` first or later (after 400 ms)
//   throw    a unit whose site listener throws as it comes in, and a v-latch unit
//            beside it that comes in on the same frame
//   snap     one unit kept visible (its own opacity 0.85 in `utilities`)
import { onMounted, ref } from "vue";
import { useScrollLatch, vLatch } from "@glass/composables/motion/core";
import { Alert, AlertDescription, AlertTitle } from "@glass/components/alert";
import { Timeline } from "@glass/components/timeline";

const props = defineProps<{ params: URLSearchParams }>();
const p = props.params;
const which = p.get("which") ?? "alert";
const order = p.get("order") ?? "later";
const lead = Number(p.get("lead") ?? 1200);

useScrollLatch({ inset: 56 });
const latch = useScrollLatch();

declare global {
    interface Window {
        __marks: Array<{ state: string; first: boolean; t: number }>;
        __clicks: string[];
    }
}
window.__marks = [];
window.__clicks = [];
const fig = ref<HTMLElement | null>(null);
const thrower = ref<HTMLElement | null>(null);
const mark = (f: { state: string; first: boolean }) => window.__marks.push({ state: f.state, first: f.first, t: performance.now() });

if (which === "share" && order === "first") {
    onMounted(() => latch.observe(fig.value!, mark));
} else if (which === "share") {
    onMounted(() => setTimeout(() => latch.observe(fig.value!, mark), 400));
}
if (which === "throw") {
    onMounted(() =>
        latch.observe(thrower.value!, (f) => {
            mark(f);
            if (!f.first && f.state === "in") throw new Error("a site listener that throws");
        }),
    );
}

const SEGMENTS = [
    { key: "a", label: "First", state: "completed" as const },
    { key: "b", label: "Second", state: "active" as const, progress: 0.4 },
    { key: "c", label: "Third" },
];
const click = (name: string) => window.__clicks.push(name);
</script>

<template>
    <div class="latch-page">
        <header class="latch-bar">bar</header>
        <div :style="{ blockSize: `${lead}px` }" />
        <div class="latch-stack">
            <template v-if="which === 'alert'">
                <Alert v-latch data-unit="0" style="block-size: 200px">
                    <button type="button" class="atk-btn" data-btn @click="click('alert')">Dismiss</button>
                    <AlertTitle>An alert</AlertTitle>
                    <AlertDescription>Latched, with its own entrance.</AlertDescription>
                </Alert>
            </template>
            <template v-else-if="which === 'child'">
                <article v-latch class="latch-unit" data-unit="0" style="block-size: 400px">
                    <Timeline :segments="SEGMENTS" label="Steps" data-tl />
                </article>
                <article v-latch class="latch-unit" data-unit="1" style="block-size: 400px">
                    <button type="button" class="atk-btn" data-btn style="pointer-events: auto" @click="click('child')">
                        Open
                    </button>
                </article>
            </template>
            <template v-else-if="which === 'focus'">
                <article v-latch class="latch-unit" data-unit="0" style="block-size: 200px">
                    <button type="button" class="atk-btn" data-a>First card</button>
                </article>
                <article v-latch class="latch-unit" data-unit="1" style="block-size: 200px">
                    <button type="button" class="atk-btn" data-b>Second card</button>
                </article>
            </template>
            <template v-else-if="which === 'share'">
                <figure ref="fig" v-latch="'fade'" class="latch-figure" data-unit="0" />
            </template>
            <template v-else-if="which === 'throw'">
                <div class="atk-row">
                    <article ref="thrower" class="latch-unit" data-unit="0" style="block-size: 200px">site's own</article>
                    <article v-latch class="latch-unit" data-unit="1" style="block-size: 200px">v-latch</article>
                </div>
            </template>
            <template v-else>
                <article v-latch class="latch-unit latch-dim" data-unit="0" style="block-size: 200px">kept visible</article>
            </template>
        </div>
        <div style="block-size: 2400px" />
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
    block-size: 56px;
    z-index: 10;
    background: color-mix(in oklab, var(--background) 70%, transparent);
    backdrop-filter: blur(12px);
}
.latch-stack {
    display: flex;
    flex-direction: column;
    gap: 40px;
}
.atk-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
}
.latch-unit {
    box-sizing: border-box;
    border-radius: 16px;
    background: var(--card);
    color: var(--card-foreground);
    border: 1px solid var(--border);
    padding: 16px;
}
.atk-btn {
    display: block;
    block-size: 24px;
    font: inherit;
}
.latch-figure {
    margin: 0;
    block-size: 320px;
    border-radius: 16px;
    background: linear-gradient(135deg, var(--primary), var(--accent));
}
@layer utilities {
    .latch-dim {
        opacity: 0.85;
    }
}
</style>
