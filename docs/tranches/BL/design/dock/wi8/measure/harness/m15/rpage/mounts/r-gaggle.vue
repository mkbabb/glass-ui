<script setup lang="ts">
// gaggle's report dock at site-r-w6 fde26852, with its search as one more face of the crossfade it already has (RU-469,
// C14-4): DockMain.vue (:120-200, the dock, its run's wrapper, the crossfade of the time and the List's faces, the capsule
// whose search seat turns to a close, the theme's own button), PageDock.vue (:60-110, the page's counted hold, the keys, the
// lazy part loaded at idle) and DockSearch.vue (:120-165, the bar: its glyph, field, Escape, a press outside), on
// styles/dock.css's rules for them. What changes from gaggle's source is the letter's steps and nothing else:
//   the wrapper loses :inert, :aria-hidden and both fadeRun calls; the slot and its Transition go; the crossfade's active
//   face is "search" while the search is up; the bar's width stands on its own box (it stood on .dock-search-field).
// The bar stays mounted from its first opening, since a leaving face paints until it has gone; it takes the focus when it
// becomes the active face. `?form=wrapped` is the plant (the wrapper still inert while the search is up: C14-4's fault).
// `?kept=1` mounts the bar before its first opening; `?cap=keep` leaves the theme's button in the capsule while the search is up.
// `?shadow=root` keeps gaggle's box-shadow on the root, folded and open; `override` moves both values to
// --shadow-dock-override on the dock. window.__search() is the seat's press; window.__state() prints the page's state.
import { computed, defineAsyncComponent, nextTick, onMounted, onScopeDispose, ref } from "vue";
import { GlassDock, DockControl, DockCrossfade, DockLayer, DockSeparator } from "@glass/components/dock";
import { ChevronLeft, ChevronRight, Moon, Search, X } from "@lucide/vue";
const q = new URLSearchParams(location.search);
const wrapped = q.get("form") === "wrapped", override = q.get("shadow") === "override";
const capKeep = q.get("cap") === "keep";
const small = window.innerWidth < 1024, narrow = window.innerWidth < 768;
const coarse = matchMedia("(pointer: coarse)").matches;
const face = ref("day"); const LEVELS = [["Day", "day"], ["Week", "week"], ["Month", "month"], ["All", "run"]];
const place = "Tue Dec 8";
const dock = ref<{ expanded: boolean; expand(): void; keepOpen(): void; release(): void; $el: HTMLElement } | null>(null);
const DockSearch = defineAsyncComponent(() => import("./gaggle-search.vue"));
const searching = ref(false), kept = ref(q.get("kept") === "1"); const held = ref(false);
function hold(on: boolean) { const d = dock.value; if (held.value === on || !d) return; held.value = on; if (on) { d.keepOpen(); if (!d.expanded) d.expand(); } else d.release(); }
function openSearch() { if (searching.value) return; hold(true); kept.value = true; searching.value = true; }
async function closeSearch(restore: boolean) {
    if (!searching.value) return;
    searching.value = false; await nextTick(); await nextTick();
    if (restore) dock.value?.$el.querySelector<HTMLElement>("[data-seat='search']")?.focus();
    hold(false);
}
const toggle = () => void (searching.value ? closeSearch(true) : openSearch());
Object.assign(window, { __search: toggle, __state: () => ({ searching: searching.value, focus: document.activeElement?.getAttribute("data-seat") ?? document.activeElement?.className ?? null, value: document.querySelector<HTMLInputElement>(".r-search__field")?.value ?? null }) });
const pre = () => void import("./gaggle-search.vue"); onMounted(() => { const i = window.requestIdleCallback; if (i) i(pre, { timeout: 4000 }); else requestAnimationFrame(() => requestAnimationFrame(pre)); });
function onKey(e: KeyboardEvent) { const t = e.target as HTMLElement | null; if (e.key !== "/" || (t && /^(INPUT|TEXTAREA)$/.test(t.tagName))) return; e.preventDefault(); openSearch(); }
onMounted(() => addEventListener("keydown", onKey)); onScopeDispose(() => removeEventListener("keydown", onKey));
const active = computed(() => (searching.value ? "search" : "time"));
</script>
<template>
    <nav class="r-dock-seat" aria-label="Dates" :data-small="small || undefined" data-testid="row">
        <div class="r-dock-col">
            <GlassDock ref="dock" data-testid="dock" class="r-dock" :class="override ? 'r-dock--override' : 'r-dock--root'" shape="pill" collapse="open" anchor="center" :expand-on="coarse ? 'press' : 'hover'" fit-content backdrop-mode="live" run="plain" aria-label="Dates and levels" :collapsed-label="`Show the dates and levels, at ${place}`" :data-searching="searching || undefined">
                <template #collapsed><span class="r-fold" data-testid="face"><span class="r-fold__place">{{ place }}</span></span></template>
                <div class="r-dock-run" :inert="(wrapped && searching) || undefined" :aria-hidden="(wrapped && searching) || undefined">
                    <DockCrossfade :active="active" class="r-faces">
                        <DockLayer id="time" label="Dates and levels">
                            <template v-if="!small"><DockControl v-for="[w, v] in LEVELS" :key="v" shape="tab" :aria-current="face === v || undefined" @click="face = v"><span class="dock-word">{{ w }}</span></DockControl><DockSeparator /></template>
                            <DockControl v-else shape="tab" data-seat="level" aria-label="Level: Day"><span class="dock-word">Day</span></DockControl>
                            <span class="r-dock-steps" role="group" aria-label="Step the day">
                                <DockControl aria-label="Earlier day" data-seat="prev"><ChevronLeft :size="18" /></DockControl>
                                <span class="r-seat r-place">{{ place }}</span>
                                <DockControl aria-label="Later day" data-seat="next"><ChevronRight :size="18" /></DockControl>
                            </span>
                        </DockLayer>
                        <DockLayer id="search" label="Search items and days"><DockSearch v-if="kept" :up="searching" @close="closeSearch" /></DockLayer>
                    </DockCrossfade>
                </div>
                <template #capsule>
                    <DockControl :aria-label="searching ? 'Close the search' : 'Search items and days'" :aria-expanded="searching" data-seat="search" @click="toggle"><X v-if="searching" :size="18" /><Search v-else :size="18" /></DockControl>
                    <button v-if="!narrow && (!searching || capKeep)" type="button" class="dark-mode-toggle-button r-theme" data-size="dock" aria-label="Switch between light and dark" data-seat="theme" data-glass-dock-seat><Moon :size="20" :stroke-width="1.75" /></button>
                </template>
            </GlassDock>
        </div>
    </nav>
</template>
<style>
:root { --elev: 0 18px 40px -16px oklch(0.35 0.03 60 / 0.35); --ink: var(--foreground); --ink-muted: oklch(0.4699 0.0303 59.35); --r-place-w: 8.5rem; }
.r-dock-seat { position: fixed; z-index: 5; inset-inline: 0; inset-block-end: 12px; pointer-events: none; }
.r-dock-col { box-sizing: border-box; display: flex; align-items: center; justify-content: center; inline-size: 100%; margin-inline: auto; padding-inline: 1.5rem; }
.r-dock-col > * { pointer-events: auto; }
@media (max-width: 767px) { .r-dock-col { padding-inline: 8px; } }
.r-dock.r-dock { margin-inline: 0; --dock-density-comfortable-padding-block: 1px; --dock-density-comfortable-padding-inline: 4px; --dock-density-comfortable-control-size: 2.75rem; --dock-density-comfortable-layer-height: 2.75rem; --dock-ring-reserve: 0px; }
.r-dock-seat .r-dock.r-dock { --dock-density-comfortable-gap: 0px; }
.r-dock-seat .r-dock.glass-dock { --glass-level: 0.15; --dock-plate-collapsed-tier: var(--glass-veil-overlay); --dock-plate-expanded-tier: var(--glass-veil-overlay); }
.r-dock-seat .r-dock--root.glass-dock { box-shadow: var(--elev); }
:root:not(.dark) .r-dock-seat .r-dock--root.glass-dock.collapsed { box-shadow: 0 0 0 1px color-mix(in oklab, var(--ink) 16%, transparent), 0 4px 14px color-mix(in oklab, var(--ink) 16%, transparent), var(--elev); }
.r-dock-seat .r-dock--override.glass-dock { --shadow-dock-override: var(--elev); }
:root:not(.dark) .r-dock-seat .r-dock--override.glass-dock.collapsed { --shadow-dock-override: 0 0 0 1px color-mix(in oklab, var(--ink) 16%, transparent), 0 4px 14px color-mix(in oklab, var(--ink) 16%, transparent), var(--elev); }
.r-dock-run { display: flex; align-items: center; gap: 0.125rem; }
.r-dock-seat .dock-separator { margin-inline: 0; }
.r-dock-seat .r-seat { display: inline-flex; align-items: center; white-space: nowrap; line-height: 1; font-size: 0.875rem; }
.r-faces.dock-crossfade { justify-items: center; }
.r-faces.dock-crossfade > .dock-face > .dock-face-content { justify-content: center; gap: 0.125rem; }
.r-dock-steps { display: inline-flex; align-items: center; justify-content: space-between; inline-size: calc(2 * 1.75rem + var(--r-place-w)); }
.r-dock-seat :is([data-seat="prev"], [data-seat="next"]) { min-inline-size: 1.75rem; inline-size: 1.75rem; }
.r-dock-seat .r-place { display: inline-grid; justify-items: center; inline-size: var(--r-place-w); min-inline-size: 0; font-weight: 600; }
.r-dock-seat[data-small] :is([data-seat="prev"], [data-seat="next"]) { min-inline-size: 44px; inline-size: 44px; }
.r-dock-seat[data-small] .r-dock-steps { inline-size: calc(2 * 44px + var(--r-place-w)); }
.r-fold { display: inline-flex; align-items: center; padding-inline: 0.5rem; white-space: nowrap; font-size: 0.875rem; font-weight: 600; }
.r-fold__place { display: inline-grid; min-inline-size: var(--r-place-w); justify-items: center; }
.r-theme.dark-mode-toggle-button > svg { fill: none; }
.r-search { display: flex; align-items: center; gap: 0.625rem; block-size: 44px; padding-inline: 0.875rem 0.5rem; border-radius: 999px; box-sizing: border-box; }
@media (min-width: 768px) { .r-search { min-inline-size: 26.25rem; } }
@media (max-width: 767px) { .r-search { min-inline-size: calc(100vw - 6rem); } }
.r-search:focus-within { outline: 1.5px solid var(--ink-muted); outline-offset: -3px; }
.r-search__glyph { flex: none; color: var(--ink-muted); }
.r-search__field { flex: 1 1 auto; min-inline-size: 0; border: 0; background: none; color: var(--ink); font: inherit; font-size: 0.9375rem; outline: none; appearance: none; }
</style>
