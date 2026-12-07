<script setup lang="ts">
// The capsule: day and night and the music ride inside the folded dock, and stand off its
// end in a capsule of their own while it is open. A press on either is a press inside the
// dock, so the dock stays open and nothing moves. Where the pair sits is the page's CSS:
// centred, the folded dock is centred and the capsule's seats travel to it; held at the
// end of its row, the capsule stays put and the folded dock rests where it stands.
import { computed, ref } from "vue";
import { CalendarDays, Camera, Gift, MapPin, Music, UtensilsCrossed } from "@lucide/vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
import DockScene from "./_parts/DockScene.vue";
import ScenePage from "./_parts/ScenePage.vue";

withDefaults(defineProps<{ placement?: "centred" | "end" }>(), { placement: "centred" });

const CARDS = [
    { id: "day", label: "The day", icon: CalendarDays, rows: ["Doors at four", "Dinner at six", "Dancing until late"] },
    { id: "place", label: "The place", icon: MapPin, rows: ["The hall on the green", "Parking behind it", "A short walk from the inn"] },
    { id: "food", label: "The food", icon: UtensilsCrossed, rows: ["Three courses", "A vegetarian table", "Cake at nine"] },
    { id: "photos", label: "Photos", icon: Camera, rows: ["Bring yours", "Share them after", "One album for all"] },
    { id: "gifts", label: "Gifts", icon: Gift, rows: ["Your company", "Nothing more", "Truly"] },
] as const;

const card = ref<string>("day");
const current = computed(() => CARDS.find((c) => c.id === card.value) ?? CARDS[0]);
const playing = ref(false);
</script>

<template>
    <DockScene place="bottom">
        <template #context>
            <ScenePage shape="column" :title="current.label">
                <Transition name="fade" mode="out-in">
                    <ul :key="card" class="capsule-rows">
                        <li v-for="row in current.rows" :key="row">{{ row }}</li>
                    </ul>
                </Transition>
            </ScenePage>
        </template>

        <div class="capsule-row" :data-placement="placement">
            <GlassDock
                collapse="open"
                fit-content
                aria-label="Cards, day and night, and the music"
                :collapsed-label="`Open the dock. On top: ${current.label}`"
            >
                <DockControl
                    v-for="c in CARDS"
                    :key="c.id"
                    :aria-label="c.label"
                    :aria-current="card === c.id ? 'page' : undefined"
                    @click="card = c.id"
                >
                    <component :is="c.icon" class="h-4 w-4" aria-hidden="true" />
                </DockControl>

                <template #collapsed>
                    <component :is="current.icon" class="h-4 w-4" aria-hidden="true" />
                </template>

                <template #capsule>
                    <DarkModeToggle data-glass-dock-seat size="dock" />
                    <DockControl aria-label="Music" :aria-pressed="playing" @click="playing = !playing">
                        <Music class="h-4 w-4" aria-hidden="true" />
                    </DockControl>
                </template>
            </GlassDock>
        </div>
    </DockScene>
</template>

<style scoped>
.capsule-rows {
    display: grid;
    gap: var(--sp-3);
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: var(--type-body);
    line-height: var(--type-leading-body);
    color: var(--foreground);
}

/* Centred: the dock centres itself in its row, folded and open. */
.capsule-row {
    display: flex;
    justify-content: center;
    inline-size: 100%;
}

/* Held at the end: the dock sits at the end of a row at least as wide as the open pair
   (five cards and the capsule: 462 px), so the capsule stands still through a fold and
   the folded dock rests beside where it stood. The dock's own auto margins would centre
   it, so it keeps only the leading one, which takes the row's free space. */
.capsule-row[data-placement="end"] {
    inline-size: min(100%, 30rem);
}

.capsule-row[data-placement="end"] :deep(.glass-dock) {
    margin-inline: auto 0;
}
</style>
