<script setup lang="ts">
// The witness page: a GlassDock at the foot of the screen, placed as the wedding tracker
// places it (NavDock.vue as of 16:05: a fixed nav, bottom calc(14px + the inset), 24px on a
// coarse pointer) or as glass's demo places its pager dock (demo/shell/dock-nav.css: the
// end of a 100dvh grid cell, padding-bottom 0.75rem + the inset). Query:
//   place=tracker|demo   collapse=closed|open   desk=1   expand=press|hover
//   pitches=<n>   cur=<section id>   pad=<the folded face's inline padding>
// The phone face is NavDock.vue's below 768px: the eight sections as icon seats, no More
// menu, the `data-sill` shell with `--dock-open-pitches: 1`. `desk=1` is its face from
// 768px: eight tab seats with an icon and a name, no sill. The folded face is the current
// section's icon and name, padded 14px / 10px as the tracker pads it. The persistent end
// holds a DockSeparator and the DarkModeToggle, as in the tracker.
import { computed, ref, type Component } from "vue";
import {
    Camera,
    Flower2,
    Heart,
    Landmark,
    ListChecks,
    MessagesSquare,
    UtensilsCrossed,
    Wallet,
} from "@lucide/vue";
import { DockControl, DockSeparator, GlassDock } from "@glass/components/dock";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";

const q = new URLSearchParams(location.search);
const place = q.get("place") === "demo" ? "demo" : "tracker";
const desk = q.get("desk") === "1";
const collapse = (q.get("collapse") === "open" ? "open" : "closed") as "open" | "closed";
const expandOn = (q.get("expand") ?? (desk ? "hover" : "press")) as "press" | "hover";
const pitches = q.get("pitches");
const pad = q.get("pad");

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
const current = ref(SECTIONS.some((s) => s.id === q.get("cur")) ? q.get("cur")! : "today");
const here = computed(() => SECTIONS.find((s) => s.id === current.value) ?? SECTIONS[0]);

const dock = ref<InstanceType<typeof GlassDock> | null>(null);
(window as unknown as { __dock: typeof dock }).__dock = dock;

const paragraphs = Array.from({ length: 40 }, (_, i) => i);
</script>

<template>
    <div :class="place === 'demo' ? 'sh-shell' : 'sh-page'">
        <main :class="place === 'demo' ? 'sh-scroller' : undefined">
            <h1 class="sh-title">Dock on a phone</h1>
            <p v-for="i in paragraphs" :key="i" class="sh-para" :data-para="i">
                Paragraph {{ i + 1 }}. The page under the dock carries text so the screen
                scrolls the way the tracker's sections do, and so the plate has a backdrop.
            </p>
        </main>
        <nav
            :class="place === 'demo' ? 'sh-demo-dock' : 'sh-tracker-dock'"
            :style="pad ? { '--sh-summary-pad': pad } : undefined"
            aria-label="Sections"
        >
            <GlassDock
                ref="dock"
                class="sh-shell-dock"
                :data-sill="desk ? undefined : ''"
                :style="pitches ? { '--dock-open-pitches': pitches } : undefined"
                :collapse="collapse"
                fit-content
                :expand-on="expandOn"
                collapsed-label="Show every section"
            >
                <template #collapsed>
                    <span class="sh-summary">
                        <component :is="here.icon" class="sh-icon" aria-hidden="true" />
                        <span>{{ here.label }}</span>
                    </span>
                </template>

                <DockControl
                    v-for="s in SECTIONS"
                    :key="s.id"
                    as="a"
                    :href="`#/${s.id}`"
                    :shape="desk ? 'tab' : 'icon'"
                    :aria-current="s.id === current ? 'page' : undefined"
                    :aria-label="desk ? undefined : s.label"
                    :data-seat="s.id"
                    @click.prevent="current = s.id"
                >
                    <span class="sh-face">
                        <component :is="s.icon" class="sh-icon" aria-hidden="true" />
                        <span v-if="desk">{{ s.label }}</span>
                    </span>
                </DockControl>

                <template #persistent-end>
                    <DockSeparator />
                    <DarkModeToggle size="dock" />
                </template>
            </GlassDock>
        </nav>
    </div>
</template>
