<script setup lang="ts">
// The tracker's dock, rebuilt from ~/Documents/wedding-venue-scout/dashboard/src/components/NavDock.vue as it stood
// at 02:03 on 2026-12-02 (glass-ui 11.1.3): a GlassDock fixed at the foot, collapse="closed", fit-content, a hover
// opening it under a fine pointer and a press under a coarse one, the folded face the current section's icon and
// name, eight seats, and the persistent end a DockSeparator, a Search button and the DarkModeToggle. The round-1
// critic's page with these variants added:
//   eo=hover|press  forces that expand-on on any pointer
//   start=1         a leading persistent region (a Menu seat and a separator)
//   rtl=1           dir=rtl on the dock
//   search=1        the Search button in the persistent end (counts presses on data-searches)
//   tip=1           the seats and Search inside glass Tooltips under a TooltipProvider at 250 ms, as NavDock.vue
//                   and the tracker's App.vue set them (implies search=1)
//   zoom=<k>        a CSS zoom on the dock's fixed wrapper, an ancestor of the dock
//   orient=v        a vertical dock at the left edge, centred
// window.__dock is the dock's instance (expand, collapse).
import { computed, onBeforeUnmount, onMounted, ref, type Component } from "vue";
import { Camera, Flower2, Heart, Landmark, ListChecks, MessagesSquare, Search, UtensilsCrossed, Wallet } from "@lucide/vue";
import { DockControl, DockSeparator, GlassDock } from "@glass/components/dock";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";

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
const current = ref(SECTIONS.some((s) => s.id === q.get("cur")) ? q.get("cur")! : "today");
const tip = q.get("tip") === "1";
const search = tip || q.get("search") === "1";
const eo = q.get("eo");
const start = q.get("start") === "1";
const rtl = q.get("rtl") === "1";
const zoom = q.get("zoom");
const vertical = q.get("orient") === "v";
const starts = ref(0);
const searches = ref(0);
const here = computed(() => SECTIONS.find((s) => s.id === current.value) ?? SECTIONS[0]);
const dock = ref<InstanceType<typeof GlassDock> | null>(null);

const coarse = ref(false);
const isDesktop = ref(false);
let mqlPointer: MediaQueryList | null = null;
let mqlDesk: MediaQueryList | null = null;
const onPointer = (e: MediaQueryList | MediaQueryListEvent) => (coarse.value = e.matches);
const onDesk = (e: MediaQueryList | MediaQueryListEvent) => (isDesktop.value = e.matches);
onMounted(() => {
    (window as unknown as { __dock: unknown }).__dock = dock.value;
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
const expandOn = computed(() => (eo === "hover" || eo === "press" ? eo : coarse.value ? "press" : "hover"));
const paragraphs = Array.from({ length: 40 }, (_, i) => i);
const navStyle = computed(() => {
    const parts: string[] = [];
    if (zoom) parts.push(`zoom:${zoom}`);
    if (vertical) parts.push("inset:0 auto 0 12px;flex-direction:column;justify-content:center;align-items:flex-start;padding:0");
    return parts.join(";");
});
</script>

<template>
    <TooltipProvider :delay-duration="250">
        <main class="w-page">
            <h1 class="w-title">The tracker's dock</h1>
            <p v-for="i in paragraphs" :key="i" class="w-para">Paragraph {{ i + 1 }}: text under the dock, so the plate has a backdrop.</p>
        </main>
        <nav class="hq-dock" aria-label="Sections" :style="navStyle">
            <GlassDock
                ref="dock"
                class="hq-dock__shell"
                :data-searches="searches"
                :data-sill="!isDesktop || undefined"
                collapse="closed"
                fit-content
                :orientation="vertical ? 'vertical' : 'horizontal'"
                :expand-on="expandOn"
                :dir="rtl ? 'rtl' : undefined"
                :data-starts="starts"
                collapsed-label="Show every section"
            >
                <template #collapsed>
                    <span class="hq-dock__summary">
                        <component :is="here.icon" class="hq-dock__icon" aria-hidden="true" />
                        <span v-if="!vertical">{{ here.label }}</span>
                    </span>
                </template>
                <div class="contents" role="group" aria-label="Pages">
                    <template v-for="s in SECTIONS" :key="s.id">
                        <Tooltip v-if="tip" :disabled="isDesktop">
                            <TooltipTrigger as-child>
                                <DockControl
                                    as="a"
                                    :href="`#/${s.id}`"
                                    :shape="isDesktop && !vertical ? 'tab' : 'icon'"
                                    :aria-current="s.id === current ? 'page' : undefined"
                                    :aria-label="isDesktop && !vertical ? undefined : s.label"
                                    :data-seat="s.id"
                                    @click.prevent="current = s.id"
                                >
                                    <span class="hq-dock__face">
                                        <component :is="s.icon" class="hq-dock__icon" aria-hidden="true" />
                                        <span v-if="isDesktop && !vertical">{{ s.label }}</span>
                                    </span>
                                </DockControl>
                            </TooltipTrigger>
                            <TooltipContent side="top">{{ s.label }}</TooltipContent>
                        </Tooltip>
                        <DockControl
                            v-else
                            as="a"
                            :href="`#/${s.id}`"
                            :shape="isDesktop && !vertical ? 'tab' : 'icon'"
                            :aria-current="s.id === current ? 'page' : undefined"
                            :aria-label="isDesktop && !vertical ? undefined : s.label"
                            :data-seat="s.id"
                            @click.prevent="current = s.id"
                        >
                            <span class="hq-dock__face">
                                <component :is="s.icon" class="hq-dock__icon" aria-hidden="true" />
                                <span v-if="isDesktop && !vertical">{{ s.label }}</span>
                            </span>
                        </DockControl>
                    </template>
                </div>
                <template v-if="start" #persistent>
                    <DockControl aria-label="Menu" data-seat="menu" @click="starts++">
                        <Search class="hq-dock__icon" aria-hidden="true" />
                    </DockControl>
                    <DockSeparator />
                </template>
                <template #persistent-end>
                    <DockSeparator />
                    <Tooltip v-if="tip">
                        <TooltipTrigger as-child>
                            <DockControl aria-label="Search" data-seat="search" @click="searches++">
                                <Search class="hq-dock__icon" aria-hidden="true" />
                            </DockControl>
                        </TooltipTrigger>
                        <TooltipContent side="top">Search</TooltipContent>
                    </Tooltip>
                    <DockControl v-else-if="search" aria-label="Search" data-seat="search" @click="searches++">
                        <Search class="hq-dock__icon" aria-hidden="true" />
                    </DockControl>
                    <DarkModeToggle size="dock" class="hq-sky" />
                </template>
            </GlassDock>
        </nav>
    </TooltipProvider>
</template>
