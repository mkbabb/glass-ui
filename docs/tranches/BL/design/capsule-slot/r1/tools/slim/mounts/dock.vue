<script setup lang="ts">
// One dock: six card seats, a folded summary, and with cap=1 the capsule (the theme and a
// song). place=end holds the dock at the end of a row the width of the open pair, with the
// host's own CSS; centred leaves the dock's auto margins to centre it.
import { onMounted, ref, useTemplateRef } from "vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
import { BedDouble, CalendarDays, Camera, Gift, MapPin, Music, UtensilsCrossed } from "@lucide/vue";

const q = new URLSearchParams(location.search);
const cap = q.get("cap") === "1";
const collapse = (q.get("collapse") ?? "closed") as "open" | "closed";
const on = (q.get("on") ?? "hover") as "hover" | "press";
const place = q.get("place") ?? "centred";
const vertical = q.get("orient") === "vertical";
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
    <div class="stage" :data-place="place" :data-orient="vertical ? 'vertical' : 'horizontal'" :data-ready="ready || undefined">
        <div class="row" data-testid="row">
            <GlassDock
                ref="d"
                :collapse="collapse"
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
                <template #collapsed>
                    <CalendarDays class="h-4 w-4" aria-hidden="true" />
                </template>
                <template v-if="cap" #capsule>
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
.stage {
    box-sizing: border-box;
    min-block-size: 100vh;
    display: grid;
    place-items: end center;
    padding: 24px 16px;
    background: repeating-linear-gradient(135deg, color-mix(in srgb, var(--foreground) 6%, transparent) 0 12px, transparent 12px 24px);
}
.stage[data-orient="vertical"] {
    place-items: center start;
}
.row {
    display: flex;
    justify-content: center;
    inline-size: 100%;
}
.stage[data-orient="vertical"] .row {
    inline-size: auto;
    block-size: 80vh;
    flex-direction: column;
    justify-content: center;
}
/* Held at the end: the dock at the end of a row about the open pair's width. */
.stage[data-place="end"] .row {
    justify-content: flex-end;
    inline-size: min(100%, 400px);
}
.stage[data-place="end"] .row .glass-dock {
    margin-inline: auto 0;
}
</style>
