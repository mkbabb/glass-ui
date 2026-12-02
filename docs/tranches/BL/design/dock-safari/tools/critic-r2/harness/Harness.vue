<script setup lang="ts">
// The critic's witness page (round 2): round 1's, with the tracker's eight sections
// (NavDock.vue at 19:21) as the default seat count of the tracker's and the demo's
// placements, and the tracker's 24 px lift on a coarse pointer (harness.css). Round 1's
// notes follow. The build seat's two placements and faces, plus three it did not read:
//   place=tracker|demo   as tools/harness (NavDock.vue's .hq-dock, the demo's pager dock)
//   place=rail           a vertical dock in a fixed box at the top left, sized by the dock,
//                        under glass's own cap (--dock-max-block-size: min(80vh, 48rem))
//   place=seat           a horizontal dock in a fixed box held by one inline inset (sized by
//                        the dock, as daraksha's ControlsSeat), the root capped at
//                        calc(100vw - 32px)
//   zoom=<n>             an ancestor CSS zoom on the dock's box
// Query also: collapse=open|closed  desk=1  seats=<n>  expand=press|hover
import { computed, ref, type Component } from "vue";
import { Camera, Flower2, Heart, Landmark, ListChecks, MessagesSquare, UtensilsCrossed, Wallet } from "@lucide/vue";
import { DockControl, DockSeparator, GlassDock } from "@glass/components/dock";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";

const q = new URLSearchParams(location.search);
const place = q.get("place") ?? "tracker";
const desk = q.get("desk") === "1";
const vertical = place === "rail";
const collapse = (q.get("collapse") === "open" ? "open" : "closed") as "open" | "closed";
const expandOn = (q.get("expand") ?? (desk ? "hover" : "press")) as "press" | "hover";
const zoom = q.get("zoom");
const count = Number(q.get("seats") ?? (place === "rail" ? 12 : place === "seat" ? 20 : 8));

const ICONS: Component[] = [Heart, Landmark, Wallet, Flower2, UtensilsCrossed, Camera, MessagesSquare, ListChecks];
const LABELS = ["Today", "Venues", "Budget", "Flowers and decor", "Food", "Photographer", "Messages", "Checklist"];
const seats = computed(() =>
    Array.from({ length: count }, (_, i) => ({
        id: `s${i}`,
        label: LABELS[i % LABELS.length],
        icon: ICONS[i % ICONS.length],
    })),
);
const current = ref("s0");
const here = computed(() => seats.value.find((s) => s.id === current.value) ?? seats.value[0]);

const dock = ref<InstanceType<typeof GlassDock> | null>(null);
(window as unknown as { __dock: typeof dock }).__dock = dock;

const navClass = {
    tracker: "sh-tracker-dock",
    demo: "sh-demo-dock",
    rail: "cr-rail",
    seat: "cr-seat",
}[place] ?? "sh-tracker-dock";
const paragraphs = Array.from({ length: 40 }, (_, i) => i);
</script>

<template>
    <div :class="place === 'demo' ? 'sh-shell' : 'sh-page'">
        <main :class="place === 'demo' ? 'sh-scroller' : undefined">
            <h1 class="sh-title">Dock witness</h1>
            <p v-for="i in paragraphs" :key="i" class="sh-para">
                Paragraph {{ i + 1 }}. Text under the dock so the plate has a backdrop.
            </p>
        </main>
        <nav :class="navClass" :style="zoom ? { zoom } : undefined" aria-label="Sections">
            <GlassDock
                ref="dock"
                class="sh-shell-dock"
                :orientation="vertical ? 'vertical' : 'horizontal'"
                :data-sill="desk || vertical ? undefined : ''"
                :collapse="collapse"
                fit-content
                :expand-on="expandOn"
                collapsed-label="Show every section"
            >
                <template #collapsed>
                    <span class="sh-summary">
                        <component :is="here.icon" class="sh-icon" aria-hidden="true" />
                        <span v-if="!vertical">{{ here.label }}</span>
                    </span>
                </template>

                <DockControl
                    v-for="s in seats"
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
