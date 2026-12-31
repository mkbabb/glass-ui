<script setup lang="ts">
// Three figures, each with its tools dock at the end of its header. The table seat
// stays; the rest opens on a press only, so a pointer passing over opens none. Each
// figure is a line of its eight quarters; Table view cross-fades it to the last four.
import { reactive } from "vue";
import { ChevronDown, Download, Maximize2, MoreHorizontal, SlidersHorizontal, Table2 } from "@lucide/vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import DockGround from "./_parts/DockGround.vue";
import { arms } from "./_parts/arms";
import { Card, CardContent, CardTitle } from "@glass/components/card";

withDefaults(defineProps<{ face?: "handle" | "words" }>(), { face: "handle" });

const FIGURES = ["Revenue", "Headcount", "Churn"] as const;
// Eight quarters of each figure; the table view lists the last four.
const SERIES: Record<(typeof FIGURES)[number], number[]> = {
    Revenue: [32, 41, 38, 52, 61, 58, 70, 76],
    Headcount: [12, 13, 15, 15, 18, 20, 21, 24],
    Churn: [8, 7, 9, 6, 5, 6, 4, 4],
};
const QUARTERS = ["Q1", "Q2", "Q3", "Q4"];
const table = reactive<Record<string, boolean>>({});

// The line's points on a 70 by 28 board: one step per quarter, scaled to the largest
// value, with a point of air above and below.
const points = (values: readonly number[]): string => {
    const max = Math.max(...values, 1e-9);
    return values.map((v, i) => `${i * 10},${(27 - (v / max) * 26).toFixed(2)}`).join(" ");
};
</script>

<template>
    <div class="figures">
        <Card v-for="f in FIGURES" :key="f" size="sm" class="figure" :data-behind="arms.behind">
            <!-- These docks stand on a card, so what can stand behind one stands in each card. -->
            <DockGround />
            <div class="figure-head">
                <CardTitle as="h3" class="figure-title text-body">{{ f }}</CardTitle>
                <div class="figure-dock">
                    <GlassDock
                        collapse="closed"
                        expand-on="press"
                        fit-content
                        :collapsed-label="`Tools for ${f}`"
                        :aria-label="`${f} tools`"
                    >
                        <template #collapsed>
                            <Transition name="fade" mode="out-in">
                                <MoreHorizontal v-if="face === 'handle'" class="h-4 w-4" aria-hidden="true" />
                                <span v-else class="figure-words text-small">
                                    Tools <ChevronDown class="h-3 w-3" aria-hidden="true" />
                                </span>
                            </Transition>
                        </template>

                        <DockControl aria-label="Options"><SlidersHorizontal aria-hidden="true" /></DockControl>
                        <DockControl aria-label="Download"><Download aria-hidden="true" /></DockControl>
                        <DockControl aria-label="Enlarge"><Maximize2 aria-hidden="true" /></DockControl>

                        <template #persistent-end>
                            <DockControl data-fill
                                aria-label="Table view"
                                :active="table[f] ? true : undefined"
                                :aria-pressed="!!table[f]"
                                @click="table[f] = !table[f]"
                            >
                                <Table2 aria-hidden="true" />
                            </DockControl>
                        </template>
                    </GlassDock>
                </div>
            </div>
            <CardContent class="figure-body">
                <Transition name="fade" mode="out-in">
                    <dl v-if="table[f]" class="figure-rows text-small tabular-nums">
                        <div v-for="(q, i) in QUARTERS" :key="q" class="figure-row">
                            <dt>{{ q }}</dt>
                            <dd>{{ SERIES[f][4 + i] }}</dd>
                        </div>
                    </dl>
                    <div v-else class="figure-chart">
                        <svg
                            class="figure-line"
                            role="img"
                            :aria-label="`${f} by quarter`"
                            viewBox="0 0 70 28"
                            preserveAspectRatio="none"
                        >
                            <polyline :points="points(SERIES[f])" />
                        </svg>
                    </div>
                </Transition>
            </CardContent>
        </Card>
    </div>
</template>

<style scoped>
.figures {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-content: center;
    gap: var(--sp-4);
    box-sizing: border-box;
    block-size: 100%;
    min-inline-size: 18rem;
    padding: var(--sp-5);
}

@container (inline-size < 48rem) {
    .figures {
        grid-template-columns: minmax(0, 1fr);
        gap: var(--sp-3);
        padding: var(--sp-3);
    }
}

.figure {
    position: relative;
}
.figure:not([data-behind="page"]) :is(.figure-title, .figure-body) {
    visibility: hidden;
}

.figure-head {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--sp-3);
    padding: var(--sp-3) var(--sp-3) 0 var(--sp-4);
}

.figure-title {
    min-inline-size: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}

.figure-words {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    padding-inline: 0.5rem;
}

.figure-chart {
    block-size: 7rem;
}

.figure-line {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    overflow: visible;
}

.figure-line polyline {
    fill: none;
    stroke: var(--foreground);
    stroke-width: 2;
    stroke-linejoin: round;
    stroke-linecap: round;
    vector-effect: non-scaling-stroke;
}

.figure-rows {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-content: center;
    gap: var(--sp-2) var(--sp-4);
    block-size: 7rem;
    margin: 0;
    color: var(--foreground);
}

.figure-row {
    display: flex;
    justify-content: space-between;
    gap: var(--sp-2);
}

.figure-row dd {
    margin: 0;
}

@container (inline-size < 48rem) {
    .figure-chart,
    .figure-rows {
        block-size: 2.5rem;
    }
    .figure-rows {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: var(--sp-2);
    }
}

/* The dock centres itself in its own box; a box sized to it holds it at the end. */
.figure-dock {
    display: flex;
    flex: none;
}
</style>
