<script setup lang="ts">
// One dock per load, by `mode` (main.ts). The page exposes `__set(i)` for the tabs and the
// pager, and the router for the links.
import { ref } from "vue";
import { RouterLink } from "vue-router";
import { GlassDock, DockControl } from "@glass/components/dock";
import { PagerDots } from "@glass/components/pager-dots";
import { Button } from "@glass/components/button";
import { Badge } from "@glass/components/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";

const mode = new URLSearchParams(window.location.search).get("mode") ?? "atlas";
const active = ref(1);
const step = ref(1);
const tab = ref(0);
const names = ["Schools", "Districts", "Libraries", "Tribal", "Consortia"];
const label = (i: number) => names[i] ?? `Slide ${i + 1}`;
(window as unknown as { __set: (i: number) => void }).__set = (i) => {
    if (mode === "tabs" || mode === "gregg" || mode === "tracker") tab.value = i;
    else active.value = i;
};
</script>

<template>
    <TooltipProvider>
    <main class="rm-page">
        <div v-if="mode === 'atlas'" class="rm-row">
            <GlassDock orientation="horizontal" :collapse="false" backdrop-mode="static" shape="pill" fit-content data-testid="dock">
                <Tooltip>
                    <TooltipTrigger as-child>
                        <Button emphasis="quiet" icon-only aria-label="Previous dashboard" data-testid="prev" :disabled="active === 0" @click="active--">
                            <svg class="size-4" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2" /></svg>
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side="top" :side-offset="8">Previous dashboard</TooltipContent>
                </Tooltip>
                <PagerDots v-model:active="active" :count="names.length" :slide-label="label" :ring="false" aria-label="Choose a dashboard" />
                <Tooltip>
                    <TooltipTrigger as-child>
                        <Button emphasis="quiet" icon-only aria-label="Next dashboard" data-testid="next" :disabled="active === names.length - 1" @click="active++">
                            <svg class="size-4" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" /></svg>
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side="top" :side-offset="8">Next dashboard</TooltipContent>
                </Tooltip>
            </GlassDock>
        </div>

        <div v-else-if="mode === 'link'" class="rm-row">
            <GlassDock :collapse="false" data-testid="dock">
                <RouterLink to="/" class="rm-link" data-testid="seat-home">Home</RouterLink>
                <RouterLink to="/about" class="rm-link" data-testid="seat-about">About</RouterLink>
                <PagerDots v-model:active="active" :count="names.length" :ring="false" aria-label="Choose a dashboard" />
            </GlassDock>
        </div>

        <div v-else-if="mode === 'composite' || mode === 'alone'" class="rm-row">
            <GlassDock :collapse="false" data-testid="dock">
                <RouterLink v-if="mode === 'composite'" to="/" class="rm-link" data-testid="seat-home">Home</RouterLink>
                <Button v-else emphasis="quiet" size="sm">Back</Button>
                <div role="group" aria-label="Steps" class="rm-steps">
                    <button v-for="i in 3" :key="i" type="button" class="rm-step" :aria-current="step === i - 1 ? 'step' : undefined" :data-testid="`step-${i - 1}`" @click="step = i - 1">{{ i }}</button>
                </div>
                <RouterLink v-if="mode === 'composite'" to="/about" class="rm-link" data-testid="seat-about">About</RouterLink>
            </GlassDock>
        </div>

        <div v-else-if="mode === 'wrap'" class="rm-row">
            <GlassDock :collapse="false" data-testid="dock">
                <div data-glass-dock-seat class="rm-wrap"><RouterLink to="/" class="rm-link" data-testid="seat-home">Home</RouterLink></div>
                <div data-glass-dock-seat class="rm-wrap"><RouterLink to="/about" class="rm-link" data-testid="seat-about">About</RouterLink></div>
                <PagerDots v-model:active="active" :count="names.length" :ring="false" aria-label="Choose a dashboard" />
            </GlassDock>
        </div>

        <div v-else-if="mode === 'pagerseat'" class="rm-row">
            <GlassDock orientation="horizontal" :collapse="false" backdrop-mode="static" shape="pill" fit-content data-testid="dock">
                <Button emphasis="quiet" icon-only aria-label="Previous dashboard" data-testid="prev" :disabled="active === 0" @click="active--">
                    <svg class="size-4" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2" /></svg>
                </Button>
                <PagerDots data-glass-dock-seat v-model:active="active" :count="names.length" :slide-label="label" :ring="false" aria-label="Choose a dashboard" />
                <Button emphasis="quiet" icon-only aria-label="Next dashboard" data-testid="next" :disabled="active === names.length - 1" @click="active++">
                    <svg class="size-4" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" /></svg>
                </Button>
            </GlassDock>
        </div>

        <div v-else-if="mode === 'pagerlink'" class="rm-row">
            <GlassDock :collapse="false" data-testid="dock">
                <RouterLink to="/" class="rm-link" data-testid="seat-home">Home</RouterLink>
                <RouterLink to="/about" class="rm-link" data-testid="seat-about">About</RouterLink>
                <PagerDots data-glass-dock-seat v-model:active="active" :count="names.length" :ring="false" aria-label="Choose a dashboard" />
            </GlassDock>
        </div>

        <div v-else-if="mode === 'nested'" class="rm-row">
            <GlassDock :collapse="false" data-testid="dock">
                <span class="rm-nest"><RouterLink to="/" class="rm-link" data-testid="seat-home">Home</RouterLink></span>
                <span class="rm-nest"><RouterLink to="/about" class="rm-link" data-testid="seat-about">About</RouterLink></span>
                <PagerDots v-model:active="active" :count="names.length" :ring="false" aria-label="Choose a dashboard" />
            </GlassDock>
        </div>

        <div v-else-if="mode === 'tabs'" class="rm-row">
            <GlassDock :collapse="false" data-testid="dock">
                <DockControl v-for="(t, i) in ['Map', 'Table', 'Notes']" :key="t" shape="tab" :aria-current="tab === i ? 'page' : undefined" :data-testid="`seat-${i}`" @click="tab = i">{{ t }}</DockControl>
            </GlassDock>
        </div>

        <div v-else-if="mode === 'gregg'" class="rm-row">
            <GlassDock shape="pill" :collapse="false" fit-content backdrop-mode="static" data-testid="dock">
                <div class="rm-group" role="group" aria-label="Jump to a section">
                    <DockControl v-for="(t, i) in ['When', 'Where', 'Records']" :key="t" shape="tab" :class="{ 'is-active': tab === i }" :aria-current="tab === i ? 'location' : undefined" :data-testid="`seat-${i}`" @click="tab = i">{{ t }}</DockControl>
                </div>
            </GlassDock>
        </div>

        <div v-else-if="mode === 'tracker'" class="rm-row">
            <GlassDock :collapse="false" fit-content data-testid="dock">
                <div class="contents" role="group" aria-label="Pages">
                    <DockControl v-for="(t, i) in ['Today', 'Venues', 'Decor']" :key="t" as="a" :href="`#/${t}`" shape="tab" :aria-current="tab === i ? 'page' : undefined" :data-testid="`seat-${i}`" @click.prevent="tab = i">{{ t }}</DockControl>
                </div>
            </GlassDock>
        </div>

        <div v-else class="rm-type">
            <Button size="sm" data-pr="button-sm">Compare</Button>
            <Badge size="sm" data-pr="badge-sm">by period</Badge>
            <div class="menu__label" data-pr="menu-label">Group</div>
            <span class="menu__shortcut" data-pr="menu-shortcut">⌘K</span>
            <span class="text-caption" data-pr="caption">Updated today</span>
        </div>
    </main>
    </TooltipProvider>
</template>

<style scoped>
.rm-page {
    min-block-size: 100vh;
    display: grid;
    place-items: end center;
    padding: 1.5rem 0.75rem 3rem;
}
.rm-row {
    display: flex;
    justify-content: center;
    inline-size: 100%;
}
.rm-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding-inline: 0.75rem;
    min-block-size: 2.25rem;
    border-radius: 999px;
}
.rm-group {
    display: inline-flex;
    gap: 0.25rem;
}
.rm-nest {
    display: inline-flex;
}
.rm-steps {
    display: inline-flex;
    gap: 0.25rem;
}
.rm-step {
    inline-size: 1.75rem;
    block-size: 1.75rem;
    border-radius: 999px;
}
/* The step list's own marker: a colour no glass token paints. */
.rm-step[aria-current="step"] {
    background-color: rgb(0, 128, 96);
    color: white;
}
.rm-type {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    align-items: center;
    place-self: start center;
}
</style>
