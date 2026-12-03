<script setup lang="ts">
// The tracker's dock, rebuilt from ~/Documents/wedding-venue-scout/dashboard/src/components/NavDock.vue as it
// stood on 2026-12-02 (glass-ui 11.1.3): a GlassDock fixed at the foot, collapse="closed", fit-content, a hover
// opening it under a fine pointer and a press under a coarse one, the folded face the current section's icon and
// name, eight seats (tabs from 768px, icons below, the `data-sill` shell), and the persistent end a DockSeparator
// and the DarkModeToggle in the tracker's glyphs. The couple's mark is a Heart here. `search=1` is NavDock.vue as it
// stood at 02:03: the seats in a `role="group"` wrapper, and a Search button between the separator and the switch
// (it counts its presses on the root's `data-searches`); the tooltips and the search field are left out.
// Query: cur=<section id>, search=1.
import { computed, onBeforeUnmount, onMounted, ref, type Component } from "vue";
import { Camera, Flower2, Heart, Landmark, ListChecks, MessagesSquare, Search, UtensilsCrossed, Wallet } from "@lucide/vue";
import { DockControl, DockSeparator, GlassDock } from "@glass/components/dock";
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
    { id: "decor", label: "Flowers and decor", icon: Flower2 },
    { id: "food", label: "Food", icon: UtensilsCrossed },
    { id: "photographer", label: "Photographer", icon: Camera },
    { id: "threads", label: "Messages", icon: MessagesSquare },
    { id: "checklist", label: "Checklist", icon: ListChecks },
];
const q = new URLSearchParams(location.search);
const current = ref(SECTIONS.some((s) => s.id === q.get("cur")) ? q.get("cur")! : "today");
const search = q.get("search") === "1";
// Critic variants: eo=hover forces a hover-mode dock on any pointer; start=1 adds a leading persistent region; rtl=1 sets dir=rtl on the dock.
const eo = q.get("eo");
const start = q.get("start") === "1";
const rtl = q.get("rtl") === "1";
const starts = ref(0);
const searches = ref(0);
const here = computed(() => SECTIONS.find((s) => s.id === current.value) ?? SECTIONS[0]);

const coarse = ref(false);
const isDesktop = ref(false);
let mqlPointer: MediaQueryList | null = null;
let mqlDesk: MediaQueryList | null = null;
const onPointer = (e: MediaQueryList | MediaQueryListEvent) => (coarse.value = e.matches);
const onDesk = (e: MediaQueryList | MediaQueryListEvent) => (isDesktop.value = e.matches);
onMounted(() => {
    mqlPointer = window.matchMedia("(pointer: coarse)");
    mqlDesk = window.matchMedia("(min-width: 768px)");
    onPointer(mqlPointer);
    onDesk(mqlDesk);
    mqlPointer.addEventListener("change", onPointer);
    mqlDesk.addEventListener("change", onDesk);
});
onBeforeUnmount(() => {
    mqlPointer?.removeEventListener("change", onPointer);
    mqlDesk?.removeEventListener("change", onDesk);
});
const paragraphs = Array.from({ length: 40 }, (_, i) => i);
</script>

<template>
    <main class="w-page">
        <h1 class="w-title">The tracker's dock</h1>
        <p v-for="i in paragraphs" :key="i" class="w-para">Paragraph {{ i + 1 }}: text under the dock, so the plate has a backdrop.</p>
    </main>
    <nav class="hq-dock" aria-label="Sections">
        <GlassDock
            class="hq-dock__shell"
            :data-searches="searches"
            :data-sill="!isDesktop || undefined"
            collapse="closed"
            fit-content
            :expand-on="eo === 'hover' ? 'hover' : coarse ? 'press' : 'hover'"
            :dir="rtl ? 'rtl' : undefined"
            :data-starts="starts"
            collapsed-label="Show every section"
        >
            <template #collapsed>
                <span class="hq-dock__summary">
                    <component :is="here.icon" class="hq-dock__icon" aria-hidden="true" />
                    <span>{{ here.label }}</span>
                </span>
            </template>
            <div v-if="search" class="contents" role="group" aria-label="Pages">
                <DockControl
                    v-for="s in SECTIONS"
                    :key="s.id"
                    as="a"
                    :href="`#/${s.id}`"
                    :shape="isDesktop ? 'tab' : 'icon'"
                    :aria-current="s.id === current ? 'page' : undefined"
                    :aria-label="isDesktop ? undefined : s.label"
                    :data-seat="s.id"
                    @click.prevent="current = s.id"
                >
                    <span class="hq-dock__face">
                        <component :is="s.icon" class="hq-dock__icon" aria-hidden="true" />
                        <span v-if="isDesktop">{{ s.label }}</span>
                    </span>
                </DockControl>
            </div>
            <template v-else>
                <DockControl
                    v-for="s in SECTIONS"
                    :key="s.id"
                    as="a"
                    :href="`#/${s.id}`"
                    :shape="isDesktop ? 'tab' : 'icon'"
                    :aria-current="s.id === current ? 'page' : undefined"
                    :aria-label="isDesktop ? undefined : s.label"
                    :data-seat="s.id"
                    @click.prevent="current = s.id"
                >
                    <span class="hq-dock__face">
                        <component :is="s.icon" class="hq-dock__icon" aria-hidden="true" />
                        <span v-if="isDesktop">{{ s.label }}</span>
                    </span>
                </DockControl>
            </template>
            <template v-if="start" #persistent>
                <DockControl aria-label="Menu" data-seat="menu" @click="starts++">
                    <Search class="hq-dock__icon" aria-hidden="true" />
                </DockControl>
                <DockSeparator />
            </template>
            <template #persistent-end>
                <DockSeparator />
                <DockControl v-if="search" aria-label="Search" data-seat="search" @click="searches++">
                    <Search class="hq-dock__icon" aria-hidden="true" />
                </DockControl>
                <DarkModeToggle size="dock" class="hq-sky" />
            </template>
        </GlassDock>
    </nav>
</template>
