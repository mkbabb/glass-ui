<script setup lang="ts">
// The hint cells' page, one section per `which`:
//   plain    two triggers side by side over a pressable mark the hints lie on
//   sides    a trigger per side, for the gap
//   toolbar  two rows of icon buttons, each with a hint on top, rows 4 px apart
//   column   a column of icon-button rows, each with a hint below, rows 4 px apart
//   capped   a trigger pinned at the viewport's foot with a hint long enough to reach its cap
//   moving   an open hint on a thumb that the witness moves under a row of triggers
//   pager    named pager dots
// window.__hint holds the page's counters and the moving thumb's driver.
import { onMounted, reactive, ref } from "vue";
import { Bold, Italic, Underline, Strikethrough, Link, Image, List, Quote } from "@lucide/vue";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import { Button } from "@glass/components/button";
import { PagerDots } from "@glass/components/pager-dots";

defineProps<{ which: string }>();

const state = reactive({ under: 0, presses: {} as Record<string, number> });
const press = (k: string) => (state.presses[k] = (state.presses[k] ?? 0) + 1);
const upper = [
    { k: "u1", icon: Bold, label: "Bold" },
    { k: "u2", icon: Italic, label: "Italic" },
    { k: "u3", icon: Underline, label: "Underline" },
    { k: "u4", icon: Strikethrough, label: "Strike" },
];
const lower = [
    { k: "l1", icon: Link, label: "Insert a link to another page" },
    { k: "l2", icon: Image, label: "Insert an image from your files" },
    { k: "l3", icon: List, label: "Start a bulleted list" },
    { k: "l4", icon: Quote, label: "Quote the selected text" },
];
const rows = [1, 2, 3, 4].map((n) => ({ k: `r${n}`, label: `Row ${n}: open the row's details` }));
const long = Array.from(
    { length: 40 },
    (_, i) => `Line ${i + 1} of a hint that runs past its height, so its tail scrolls.`,
).join(" ");

// The moving thumb: the witness drives it a few pixels a frame, as a scrub does.
const thumb = ref<HTMLElement | null>(null);
const thumbX = ref(0);
const caretOpen = ref(false);
const pager = ref(0);

declare global {
    interface Window {
        __hint?: {
            state: typeof state;
            moveThumb: (to: number, step: number) => Promise<void>;
            openCaret: () => void;
        };
    }
}

onMounted(() => {
    window.__hint = {
        state,
        openCaret: () => (caretOpen.value = true),
        moveThumb: (to, step) =>
            new Promise<void>((done) => {
                const tick = () => {
                    const d = to - thumbX.value;
                    if (Math.abs(d) <= step) {
                        thumbX.value = to;
                        done();
                        return;
                    }
                    thumbX.value += Math.sign(d) * step;
                    requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            }),
    };
});
</script>

<template>
    <TooltipProvider>
        <section v-if="which === 'plain'" class="h-plain">
            <div data-testid="under" class="h-under" @click="state.under++">a mark under the hints</div>
            <div class="h-pair">
                <Tooltip>
                    <TooltipTrigger as-child>
                        <Button data-testid="a" @click="press('a')">Alpha</Button>
                    </TooltipTrigger>
                    <TooltipContent data-testid="hint-a">Alpha's hint</TooltipContent>
                </Tooltip>
                <Tooltip>
                    <TooltipTrigger as-child>
                        <Button data-testid="b" @click="press('b')">Beta</Button>
                    </TooltipTrigger>
                    <TooltipContent data-testid="hint-b">Beta's hint</TooltipContent>
                </Tooltip>
            </div>
        </section>

        <section v-else-if="which === 'sides'" class="h-sides">
            <Tooltip v-for="side in ['top', 'right', 'bottom', 'left'] as const" :key="side">
                <TooltipTrigger as-child>
                    <Button :data-testid="`side-${side}`">{{ side }}</Button>
                </TooltipTrigger>
                <TooltipContent :side="side" :data-testid="`hint-${side}`">The {{ side }} hint</TooltipContent>
            </Tooltip>
        </section>

        <section v-else-if="which === 'toolbar'" class="h-toolbar">
            <div v-for="(row, r) in [upper, lower]" :key="r" class="h-tools">
                <Tooltip v-for="t in row" :key="t.k">
                    <TooltipTrigger as-child>
                        <Button icon-only emphasis="quiet" :aria-label="t.label" :data-testid="t.k" @click="press(t.k)">
                            <component :is="t.icon" />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent :data-testid="`hint-${t.k}`">{{ t.label }}</TooltipContent>
                </Tooltip>
            </div>
        </section>

        <section v-else-if="which === 'column'" class="h-column">
            <div v-for="row in rows" :key="row.k" class="h-row">
                <Tooltip>
                    <TooltipTrigger as-child>
                        <Button icon-only emphasis="quiet" :aria-label="row.label" :data-testid="row.k" @click="press(row.k)">
                            <List />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom" :data-testid="`hint-${row.k}`">{{ row.label }}</TooltipContent>
                </Tooltip>
                <span>{{ row.label }}</span>
            </div>
        </section>

        <section v-else-if="which === 'capped'" class="h-capped">
            <Tooltip>
                <TooltipTrigger as-child>
                    <Button data-testid="capped">A long hint</Button>
                </TooltipTrigger>
                <TooltipContent data-testid="hint-capped">{{ long }}</TooltipContent>
            </Tooltip>
        </section>

        <section v-else-if="which === 'moving'" class="h-moving">
            <div class="h-tools">
                <Tooltip v-for="t in upper" :key="t.k">
                    <TooltipTrigger as-child>
                        <Button icon-only emphasis="quiet" :aria-label="t.label" :data-testid="t.k" @click="press(t.k)">
                            <component :is="t.icon" />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent :data-testid="`hint-${t.k}`">{{ t.label }}</TooltipContent>
                </Tooltip>
            </div>
            <div class="h-track">
                <div ref="thumb" data-testid="thumb" class="h-thumb" :style="{ translate: `${thumbX}px 0` }" />
            </div>
            <Tooltip :open="caretOpen">
                <TooltipContent
                    data-testid="hint-caret"
                    side="top"
                    :side-offset="6"
                    :reference="thumb ?? undefined"
                    update-position-strategy="always"
                    aria-hidden="true"
                >
                    0:42
                </TooltipContent>
            </Tooltip>
        </section>

        <section v-else-if="which === 'pager'" class="h-pager">
            <PagerDots v-model:active="pager" :count="5" :slide-label="(i: number) => `Slide ${i + 1}`" />
        </section>
    </TooltipProvider>
</template>

<style>
.h-plain {
    position: relative;
    margin: 200px auto 0;
    width: 480px;
}
.h-under {
    position: absolute;
    inset: -72px 0 auto;
    height: 64px;
    display: grid;
    place-items: center;
    border-radius: 12px;
    background: color-mix(in oklab, currentColor 6%, transparent);
}
.h-pair {
    display: flex;
    justify-content: center;
    gap: 160px;
}
.h-sides {
    display: grid;
    grid-template-columns: repeat(4, auto);
    justify-content: center;
    gap: 200px;
    margin-top: 220px;
}
.h-toolbar {
    margin: 220px auto 0;
    width: fit-content;
    display: grid;
    gap: 4px;
}
.h-tools {
    display: flex;
    gap: 4px;
}
.h-column {
    margin: 80px auto 0;
    width: fit-content;
    display: grid;
    gap: 4px;
}
.h-row {
    display: flex;
    align-items: center;
    gap: 12px;
}
.h-capped {
    position: fixed;
    inset: auto 0 12px;
    display: flex;
    justify-content: center;
}
.h-moving {
    margin: 220px auto 0;
    width: 480px;
    display: grid;
    gap: 6px;
}
.h-moving .h-tools {
    justify-content: flex-end;
}
.h-track {
    position: relative;
    height: 16px;
    border-radius: 8px;
    background: color-mix(in oklab, currentColor 10%, transparent);
}
.h-thumb {
    position: absolute;
    top: 0;
    left: 0;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: currentColor;
}
.h-pager {
    margin: 260px auto 0;
    width: fit-content;
}
</style>
