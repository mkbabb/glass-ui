<script setup lang="ts">
// The critic's page: the build seat's one dock (six card seats, a folded summary, the capsule's
// theme and song with cap=1), plus pe=1 (the same two seats in #persistent-end instead, the
// folded twin) and stage=centred|end (the demo's own capsule stage, demo/stories/dock).
import { onMounted, ref, useTemplateRef } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
import { BedDouble, CalendarDays, Camera, Gift, MapPin, Music, UtensilsCrossed } from "@lucide/vue";
import CapsuleStage from "../../../demo/stories/dock/capsule.stage.vue";

const q = new URLSearchParams(location.search);
const cap = q.get("cap") === "1";
const pe = q.get("pe") === "1";
const stage = q.get("stage");
const collapse = (q.get("collapse") ?? "closed") as "open" | "closed";
const collapseProp = collapse === ("never" as string) ? false : collapse;
const on = (q.get("on") ?? "hover") as "hover" | "press";
const place = q.get("place") ?? "centred";
const nocol = q.get("nocol") === "1";
const vertical = q.get("orient") === "vertical";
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
    <div v-if="stage" class="stage-host" :data-ready="ready || undefined">
        <CapsuleStage :placement="stage === 'end' ? 'end' : 'centred'" />
    </div>
    <div v-else class="stage" :data-place="place" :data-orient="vertical ? 'vertical' : 'horizontal'" :data-ready="ready || undefined">
        <div class="row" data-testid="row">
            <GlassDock
                ref="d"
                :collapse="collapseProp"
                :expand-on="on"
                :orientation="vertical ? 'vertical' : 'horizontal'"
                fit-content
                aria-label="Cards, day and night, and the song"
                collapsed-label="Open the dock"
            >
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
    justify-content: flex-end;
    inline-size: min(100%, 400px);
}
.stage[data-place="end"] .row .glass-dock {
    margin-inline: auto 0;
}
</style>
