<script setup lang="ts">
// The tracker's dock as it stood at 18:04 on 2026-12-02 (~/Documents/wedding-venue-scout/dashboard/src/components/
// NavDock.vue, glass-ui 11.1.3): two GlassDocks in one centred row at the foot, 8px apart. The pages' dock mounts open
// (collapse="open"), fit-content, a hover opening it under a fine pointer and a press under a coarse one, the folded
// face the current page's icon and name, eight seats in a role="group" wrapper, no persistent end. The capsule beside
// it never folds (:collapse="false"), fit-content, and holds a Search button (it counts its presses on the capsule's
// data-searches) and the DarkModeToggle. Tooltips, the search field and the coloured icons are left out.
// Query: fold=closed mounts the pages' dock folded. window.__dock is the pages' dock's instance.
import { computed, onBeforeUnmount, onMounted, ref, type Component } from "vue";
import { Camera, Flower2, Heart, Landmark, ListChecks, MessagesSquare, Search, UtensilsCrossed, Wallet } from "@lucide/vue";
import { DockControl, GlassDock } from "@glass/components/dock";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";

interface Entry {
    id: string;
    label: string;
    icon: Component;
}
const SECTIONS: Entry[] = [
    { id: "today", label: "Today", icon: Heart },
    { id: "venues", label: "Venues", icon: Landmark },
    { id: "budget", label: "Budget", icon: Wallet },
    { id: "decor", label: "Decor", icon: Flower2 },
    { id: "food", label: "Food", icon: UtensilsCrossed },
    { id: "photographer", label: "Photographer", icon: Camera },
    { id: "threads", label: "Messages", icon: MessagesSquare },
    { id: "checklist", label: "Checklist", icon: ListChecks },
];
const q = new URLSearchParams(location.search);
const current = ref("today");
const folded = q.get("fold") === "closed";
const searches = ref(0);
const here = computed(() => SECTIONS.find((s) => s.id === current.value) ?? SECTIONS[0]);
const dock = ref<InstanceType<typeof GlassDock> | null>(null);
const coarse = ref(false);
const wide = ref(false);
let mqlPointer: MediaQueryList | null = null;
let mqlWide: MediaQueryList | null = null;
const onPointer = (e: MediaQueryList | MediaQueryListEvent) => (coarse.value = e.matches);
const onWide = (e: MediaQueryList | MediaQueryListEvent) => (wide.value = e.matches);
onMounted(() => {
    (window as unknown as { __dock: unknown }).__dock = dock.value;
    mqlPointer = window.matchMedia("(pointer: coarse)");
    mqlWide = window.matchMedia("(min-width: 1120px)");
    onPointer(mqlPointer);
    onWide(mqlWide);
    mqlPointer.addEventListener("change", onPointer);
    mqlWide.addEventListener("change", onWide);
});
onBeforeUnmount(() => {
    mqlPointer?.removeEventListener("change", onPointer);
    mqlWide?.removeEventListener("change", onWide);
});
const paragraphs = Array.from({ length: 40 }, (_, i) => i);
</script>

<template>
    <main class="w-page">
        <h1 class="w-title">The tracker's pair of docks</h1>
        <p v-for="i in paragraphs" :key="i" class="w-para">Paragraph {{ i + 1 }}: text under the docks.</p>
    </main>
    <nav class="hq-dock hq-pair" aria-label="Sections">
        <GlassDock
            ref="dock"
            class="hq-dock__shell"
            :data-sill="!wide || undefined"
            :collapse="folded ? 'closed' : 'open'"
            fit-content
            :expand-on="coarse ? 'press' : 'hover'"
            collapsed-label="Show every section"
        >
            <template #collapsed>
                <span class="hq-dock__summary">
                    <component :is="here.icon" class="hq-dock__icon" aria-hidden="true" />
                    <span>{{ here.label }}</span>
                </span>
            </template>
            <div class="contents" role="group" aria-label="Pages">
                <DockControl
                    v-for="s in SECTIONS"
                    :key="s.id"
                    as="a"
                    :href="`#/${s.id}`"
                    :shape="wide ? 'tab' : 'icon'"
                    :aria-current="s.id === current ? 'page' : undefined"
                    :aria-label="wide ? undefined : s.label"
                    :data-seat="s.id"
                    @click.prevent="current = s.id"
                >
                    <span class="hq-dock__face">
                        <component :is="s.icon" class="hq-dock__icon" aria-hidden="true" />
                        <span v-if="wide">{{ s.label }}</span>
                    </span>
                </DockControl>
            </div>
        </GlassDock>
        <GlassDock class="hq-dock__side" :collapse="false" fit-content :data-searches="searches" aria-label="Search and day or night">
            <DockControl aria-label="Search" data-seat="search" @click="searches++">
                <Search class="hq-dock__icon" aria-hidden="true" />
            </DockControl>
            <DarkModeToggle size="dock" class="hq-sky" />
        </GlassDock>
    </nav>
</template>
