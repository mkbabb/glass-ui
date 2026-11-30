<script setup lang="ts">
// Round 3's witness page: ?sp=3&m=dark|light&g=busy|plain. One ground per load. It is the
// round-2 critic's page (record/critic-r2/tools/app/Page.vue) with one row added: glass
// Buttons that hold a state, as atlas's readout drill, fourier's play toggle and its
// Filters popover trigger, and value.js's featured toggle do. Vue moves their state
// (window.__spBtn(on)); the menu trigger's aria-expanded is reka's. Every measured host
// carries a data-w name.
import { ref } from "vue";
import { Button } from "@glass/components/button";
import { GlassDock, DockControl } from "@glass/components/dock";
import { Slider } from "@glass/components/slider";
import { Switch } from "@glass/components/switch";
import { Card } from "@glass/components/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { vSpecular } from "@glass/composables/glass";
import { DockTrigger } from "@glass/components/dock/trigger";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@glass/components/menu";

const params = new URLSearchParams(window.location.search);
const ground = params.get("g") === "plain" ? "plain" : "busy";
const slider = ref([40]);
const hue = ref([30]);
const on = ref(true);
const view = ref("week");
const pick = ref("b");
const seats = [0, 1, 2, 3];
// Round 2: the selection and a mounted seat are reactive, so the state-light cells
// change them through Vue's own render (window.__spSelect(i), window.__spMount(on)).
const selected = ref(1);
const mounted = ref(false);
declare global {
    interface Window {
        __spSelect?: (i: number) => void;
        __spMount?: (on: boolean) => void;
    }
}
window.__spSelect = (i) => {
    selected.value = i;
};
window.__spMount = (on) => {
    mounted.value = on;
};
// Round 3: the held state of the toggle Buttons (window.__spBtn(on)).
const btnOn = ref(false);
(window as unknown as { __spBtn: (on: boolean) => void }).__spBtn = (on) => {
    btnOn.value = on;
};
// Critic round 2: a tab seat whose selection Vue moves (window.__crTab(on)).
const tabOn = ref(false);
(window as unknown as { __crTab: (on: boolean) => void }).__crTab = (on) => {
    tabOn.value = on;
};
</script>

<template>
    <main class="sp-page" :data-ground="ground">
        <section class="sp-row">
            <GlassDock :collapse="false" fit-content aria-label="Seats" data-w="dock">
                <DockControl
                    v-for="i in seats"
                    :key="i"
                    :active="i === selected"
                    :aria-label="`Seat ${i}`"
                    :data-w="i === 0 ? 'seat' : i === 1 ? 'seat-selected' : undefined"
                >
                    <svg class="sp-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="7" />
                    </svg>
                </DockControl>
                <DockControl v-if="mounted" :active="true" aria-label="Mounted seat" data-w="seat-mounted">
                    <svg class="sp-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="7" />
                    </svg>
                </DockControl>
            </GlassDock>
        </section>

        <section class="sp-row">
            <Button icon-only aria-label="Icon" data-w="icon">
                <svg class="sp-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5v14" />
                </svg>
            </Button>
            <Button emphasis="primary" data-w="primary">Primary</Button>
            <Button emphasis="quiet" data-w="quiet">Quiet</Button>
            <Button data-w="btn-secondary">Secondary</Button>
            <Button emphasis="primary" tone="destructive" data-w="btn-destructive">Delete</Button>
        </section>

        <section class="sp-row">
            <Button emphasis="secondary" size="sm" :aria-pressed="btnOn" data-w="btn-toggle">
                Compare
            </Button>
            <Button
                emphasis="secondary"
                icon-only
                :aria-pressed="btnOn"
                aria-label="Play"
                data-w="btn-toggle-icon"
            >
                <svg class="sp-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M8 5l11 7-11 7z" />
                </svg>
            </Button>
            <Button emphasis="primary" :aria-pressed="btnOn" data-w="btn-toggle-primary">
                Pinned
            </Button>
            <DropdownMenu>
                <DropdownMenuTrigger as-child>
                    <Button emphasis="secondary" size="sm" data-w="btn-menu">Filters</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                    <DropdownMenuItem>Newest</DropdownMenuItem>
                    <DropdownMenuItem>Oldest</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </section>

        <section class="sp-row">
            <GlassDock :collapse="false" fit-content aria-label="Tabs" data-w="dock2">
                <DockControl shape="tab" :active="tabOn" data-w="tab-seat">Tab</DockControl>
                <DropdownMenu>
                    <DockTrigger for="dropdown" data-w="dd-trigger">File</DockTrigger>
                    <DropdownMenuContent align="start">
                        <DropdownMenuItem>Export</DropdownMenuItem>
                        <DropdownMenuItem>Print</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </GlassDock>
            <div class="glass-floating sp-pane-sm" data-dragging data-w="dragging"></div>
        </section>

        <section class="sp-row">
            <div class="sp-slider" data-w="slider">
                <Slider v-model="slider" :min="0" :max="100" aria-label="Level" />
            </div>
            <div class="sp-slider" data-w="spectrum">
                <Slider v-model="hue" variant="spectrum" :min="0" :max="100" aria-label="Hue" />
            </div>
            <Switch v-model="on" aria-label="On" data-w="switch" />
        </section>

        <section class="sp-row">
            <div class="sp-trigger">
                <Select v-model="pick">
                    <SelectTrigger data-w="select" aria-label="Pick">
                        <SelectValue placeholder="Pick" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="a">Alpha</SelectItem>
                        <SelectItem value="b">Bravo</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <ToggleGroup v-model="view" type="single" aria-label="View">
                <ToggleGroupItem value="day" data-w="tile">Day</ToggleGroupItem>
                <ToggleGroupItem value="week" data-w="tile-on">Week</ToggleGroupItem>
            </ToggleGroup>
        </section>

        <section class="sp-row">
            <Card class="sp-card" data-w="card">
                <div class="sp-card-body">A card</div>
            </Card>
            <Card class="sp-card" :selected="true" data-w="card-selected">
                <div class="sp-card-body">A selected card</div>
            </Card>
        </section>

        <section class="sp-row">
            <!-- atlas's StoryCard (src/editorial/StoryCard.vue, story-card.ts): quiet, opaque. -->
            <Card class="sp-card" tier="quiet" surface="opaque" data-w="card-atlas">
                <div class="sp-card-body">atlas story card</div>
            </Card>
            <!-- Home Assistant's plate (frontend/src/tiles/plate_card.ts): resting, static. -->
            <Card class="sp-card" as="section" backdrop-mode="static" data-w="card-ha">
                <div class="sp-card-body">Home Assistant plate</div>
            </Card>
        </section>

        <section class="sp-row">
            <div class="glass-resting sp-pane" data-w="pane"></div>
            <div v-specular class="glass-resting glass-specular-track sp-pane" data-w="armed"></div>
        </section>
    </main>
</template>

<style>
.sp-page {
    min-height: 100vh;
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 20px;
}
.sp-page[data-ground="busy"] {
    background: repeating-linear-gradient(
        45deg,
        #c2410c 0 14px,
        #fbbf24 14px 28px,
        #7c2d12 28px 42px
    );
}
.dark .sp-page[data-ground="busy"] {
    background: repeating-linear-gradient(
        45deg,
        #431407 0 14px,
        #78350f 14px 28px,
        #1c1917 28px 42px
    );
}
.sp-page[data-ground="plain"] {
    background: var(--background);
}
.sp-row {
    display: flex;
    gap: 20px;
    align-items: center;
    flex-wrap: wrap;
}
.sp-glyph {
    width: 20px;
    height: 20px;
}
.sp-slider {
    width: 240px;
}
.sp-trigger {
    width: 180px;
}
.sp-card {
    width: 320px;
    height: 200px;
}
.sp-card-body {
    padding: 16px;
}
.sp-pane-sm {
    width: 160px;
    height: 100px;
    border-radius: 20px;
}
.sp-pane {
    width: 320px;
    height: 240px;
    border-radius: 24px;
}
</style>
