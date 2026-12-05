<script setup lang="ts">
// The witness page: one dock over the tree's own src. Six card seats and a folded summary;
// cap=1 adds the capsule's two seats (the theme switch and the song). Query keys:
//   cap=1        the capsule;  pe=1 the same two seats in #persistent-end instead
//   collapse     open | closed | never (a dock that never folds, the tracker's)
//   on           hover | press;  place centred | end (a 400 px row, the dock at its end)
//   nocol=1      no #collapsed;  rtl=1 right to left;  orient=vertical
//   bm=static    the invitation's static backdrop mode
//   stage=centred|end   the demo's own capsule stage (demo/stories/dock), where the tree has it
import { defineAsyncComponent, onMounted, ref, useTemplateRef, type Component } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
import { Slider } from "@glass/components/slider";
import { BedDouble, CalendarDays, Camera, Gift, MapPin, Music, UtensilsCrossed } from "@lucide/vue";

const stages = import.meta.glob("../../demo/stories/dock/capsule.stage.vue");
const stageLoader = Object.values(stages)[0];
const CapsuleStage = stageLoader
    ? defineAsyncComponent(stageLoader as () => Promise<{ default: Component }>)
    : null;

const q = new URLSearchParams(location.search);
const cap = q.get("cap") === "1";
const pe = q.get("pe") === "1";
const stage = q.get("stage");
const collapse = q.get("collapse") ?? "closed";
const collapseProp = collapse === "never" ? false : (collapse as "open" | "closed");
const on = (q.get("on") ?? "hover") as "hover" | "press";
const place = q.get("place") ?? "centred";
const nocol = q.get("nocol") === "1";
const vertical = q.get("orient") === "vertical";
const bm = (q.get("bm") ?? "live") as "live" | "static";
// grp=0|1: tab seats with words, wrapped (1) or not (0) in a `contents` group as the tracker's
// pages are (the round-3 critic's).
const grp = q.get("grp");
// slider=1: a slider in the run, after the seats (the critic's, round 4): its hold is the one
// that lights the dock's grasp register.
const slider = q.get("slider") === "1";
const level = ref([40]);
const WORDS: Record<string, string> = { day: "The day", place: "The place", food: "Food", photos: "Photographer", gifts: "Gifts", stay: "Stay" };
if (q.get("rtl") === "1") document.documentElement.dir = "rtl";
const SEATS = [
    { id: "day", icon: CalendarDays },
    { id: "place", icon: MapPin },
    { id: "food", icon: UtensilsCrossed },
    { id: "photos", icon: Camera },
    { id: "gifts", icon: Gift },
    { id: "stay", icon: BedDouble },
];
const current = ref("day");
const playing = ref(false);
const d = useTemplateRef<InstanceType<typeof GlassDock>>("d");
(window as unknown as { __dock: unknown }).__dock = {
    expand: () => d.value?.expand(),
    collapse: () => d.value?.collapse(),
};
const ready = ref(false);
onMounted(() => requestAnimationFrame(() => (ready.value = true)));
</script>

<template>
    <div v-if="stage && CapsuleStage" class="stage-host" :data-ready="ready || undefined">
        <component :is="CapsuleStage" :placement="stage === 'end' ? 'end' : 'centred'" />
    </div>
    <div v-else class="stage" :data-place="place" :data-orient="vertical ? 'vertical' : 'horizontal'" :data-ready="ready || undefined">
        <div class="row" data-testid="row">
            <GlassDock
                ref="d"
                :collapse="collapseProp"
                :expand-on="on"
                :orientation="vertical ? 'vertical' : 'horizontal'"
                fit-content
                :backdrop-mode="bm"
                aria-label="Cards, day and night, and the song"
                collapsed-label="Open the dock"
            >
                <div v-if="grp === '1'" class="contents" role="group" aria-label="Pages">
                    <DockControl v-for="s in SEATS" :key="s.id" shape="tab" :data-seat="s.id" :aria-current="current === s.id ? 'page' : undefined" @click="current = s.id">
                        <span class="inline-flex items-center gap-2 whitespace-nowrap"><component :is="s.icon" class="h-4 w-4" aria-hidden="true" /><span>{{ WORDS[s.id] }}</span></span>
                    </DockControl>
                </div>
                <template v-else-if="grp === '0'">
                    <DockControl v-for="s in SEATS" :key="s.id" shape="tab" :data-seat="s.id" :aria-current="current === s.id ? 'page' : undefined" @click="current = s.id">
                        <span class="inline-flex items-center gap-2 whitespace-nowrap"><component :is="s.icon" class="h-4 w-4" aria-hidden="true" /><span>{{ WORDS[s.id] }}</span></span>
                    </DockControl>
                </template>
                <template v-else>
                <DockControl
                    v-for="s in SEATS"
                    :key="s.id"
                    :data-seat="s.id"
                    :aria-label="s.id"
                    :aria-current="current === s.id ? 'page' : undefined"
                    @click="current = s.id"
                >
                    <component :is="s.icon" class="h-4 w-4" aria-hidden="true" />
                </DockControl>
                </template>
                <Slider v-if="slider" v-model="level" class="w-32" aria-label="Level" data-seat="level" />
                <template v-if="!nocol" #collapsed>
                    <CalendarDays class="h-4 w-4" aria-hidden="true" />
                </template>
                <template v-if="cap" #capsule>
                    <DarkModeToggle data-glass-dock-seat data-seat="theme" size="dock" />
                    <DockControl data-seat="song" aria-label="Song" :aria-pressed="playing" @click="playing = !playing">
                        <Music class="h-4 w-4" aria-hidden="true" />
                    </DockControl>
                </template>
                <template v-if="pe" #persistent-end>
                    <DarkModeToggle data-glass-dock-seat data-seat="theme" size="dock" />
                    <DockControl data-seat="song" aria-label="Song" :aria-pressed="playing" @click="playing = !playing">
                        <Music class="h-4 w-4" aria-hidden="true" />
                    </DockControl>
                </template>
            </GlassDock>
        </div>
    </div>
</template>

<style>
body {
    margin: 0;
}
.stage-host {
    block-size: 100vh;
    display: grid;
}
.stage {
    box-sizing: border-box;
    min-block-size: 100vh;
    display: grid;
    place-items: end center;
    padding: 24px 16px;
    background: repeating-linear-gradient(135deg, color-mix(in srgb, var(--foreground) 22%, transparent) 0 6px, transparent 6px 12px);
}
.row {
    display: flex;
    justify-content: center;
    inline-size: 100%;
}
.stage[data-orient="vertical"] { place-items: center start; }
.stage[data-orient="vertical"] .row { inline-size: auto; block-size: 80vh; flex-direction: column; justify-content: center; }
.stage[data-place="end"] .row {
    inline-size: min(100%, 400px);
}
.stage[data-place="end"] .row .glass-dock {
    margin-inline: auto 0;
}
</style>
