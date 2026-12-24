<script setup lang="ts">
// atlas's dock of rows in one plate, DockPlate.vue at be90b8da copied whole (its script :31-108, template and style), with
// its site tokens named here (--radius-surface 10px, --radius-plate-control 6px, --dock-paper, --dock-paper-shadow on
// --shadow-dock-collapsed as tokens/elevation.css:21 has it). `?spring=0` takes atlas's own height spring out: the second
// row mounts and leaves at its whole height, and the dock's own glide is what is read. `?shadow=override` writes the
// shadow as --shadow-dock-override on the plate's dock and takes the root's box-shadow out, the form the letter asks for.
// The phone (under 768 px): Find, the middle seat, Filters and Menu, the Filters seat leaving and coming back by
// DockPhoneBar.vue's own `turn` (its width, minimum and pads to nothing with its fade, 420 ms in and 75 ms out on the dock's curve, motion/rule.ts dockLine).
// `?wide=always`: the counter-form, the plates' width at 100 % through a travel too (atlas gives it only at :not([data-morphing])).
// window.__second(on), window.__filters(on).
import { computed, onBeforeUnmount, ref, useTemplateRef, watch } from "vue";
import { GlassDock, DockControl, DockSeparator } from "@glass/components/dock";
import { springPreset } from "@glass/composables/motion/spring/springPresets";
import { useSpring } from "@glass/composables/motion/spring/useSpring";
import { ChevronDown, ListFilter, Map as MapIcon, Menu, Search, SlidersHorizontal } from "@lucide/vue";
const q = new URLSearchParams(location.search);
const own = q.get("spring") !== "0", override = q.get("shadow") === "override";
const wide = q.get("wide") === "always";
const phone = window.innerWidth < 768;
const second = ref(q.get("second") === "1"), filters = ref(true);
Object.assign(window, { __second: (on: boolean) => void (second.value = on), __filters: (on: boolean) => void (filters.value = on) });
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const dock = springPreset("dock");
const spring = useSpring(() => (second.value ? 1 : 0), { response: dock.response, dampingFraction: dock.dampingFraction, initial: second.value ? 1 : 0 });
const t = computed(() => (own ? Math.min(Math.max(spring.value.value, 0), 1) : second.value ? 1 : 0));
const lingering = ref(false); let linger: ReturnType<typeof setTimeout> | null = null;
watch(second, (on) => { if (linger) clearTimeout(linger); linger = null; lingering.value = !on && reduced; if (lingering.value) linger = setTimeout(() => void (lingering.value = false), 120); });
const mounted = computed(() => second.value || t.value > 1e-3 || lingering.value);
const rowHeight = ref(0); const secondRow = useTemplateRef<HTMLElement>("secondRow"); let observer: ResizeObserver | null = null;
watch(secondRow, (el) => {
    observer?.disconnect(); observer = null; if (!el) return;
    rowHeight.value = el.offsetHeight;
    observer = new ResizeObserver(([entry]) => { rowHeight.value = entry?.borderBoxSize?.[0]?.blockSize ?? el.offsetHeight; });
    observer.observe(el);
}, { flush: "post" });
const secondStyle = computed(() => !own ? {} : reduced
    ? { blockSize: second.value || lingering.value ? `${rowHeight.value}px` : "0px", opacity: second.value ? 1 : 0 }
    : { blockSize: `${t.value * rowHeight.value}px`, opacity: t.value });
onBeforeUnmount(() => { observer?.disconnect(); spring.dispose(); });
const CURVE = getComputedStyle(document.documentElement).getPropertyValue("--spring-dock").trim() || "ease-out";
function turn(e: Element, entering: boolean, done: () => void): void {
    const el = e as HTMLElement; if (!entering) el.inert = true;
    const cs = getComputedStyle(el);
    const shut = { inlineSize: "0px", minInlineSize: "0px", paddingInlineStart: "0px", paddingInlineEnd: "0px", opacity: 0 };
    const open = { inlineSize: `${el.getBoundingClientRect().width}px`, minInlineSize: "0px", paddingInlineStart: cs.paddingInlineStart, paddingInlineEnd: cs.paddingInlineEnd, opacity: 1 };
    el.style.overflow = "clip";
    const a = el.animate(reduced ? (entering ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }]) : entering ? [shut, open] : [open, shut], { duration: reduced ? 120 : entering ? 420 : 75, easing: reduced ? "linear" : CURVE, fill: entering ? "none" : "forwards" });
    a.onfinish = () => { el.style.overflow = ""; done(); };
}
</script>
<template>
    <div class="a-dock" :class="wide && 'a-wide'" :data-phone="phone || undefined" data-testid="row">
        <GlassDock data-testid="dock" class="dock-glass" :class="{ 'dock-glass--override': override }" shape="rounded" :collapse="false" run="plain" backdrop-mode="static">
            <div class="dock-glass__rows">
                <GlassDock class="dock-glass__row dock-glass__row--first" shape="rounded" :collapse="false" run="plain" backdrop-mode="static" role="group" aria-label="This page">
                    <DockControl shape="tab" aria-label="Find"><Search /><span class="dock-word">Find</span></DockControl>
                    <template v-if="!phone">
                        <DockControl v-for="v in ['Statewide', 'Schools and districts']" :key="v" shape="tab" :aria-current="v !== 'Statewide' ? 'page' : undefined"><span class="dock-word">{{ v }}</span></DockControl>
                        <DockSeparator />
                    </template>
                    <DockControl v-else shape="tab" class="a-where" aria-label="View"><span class="dock-word">Schools and districts</span><ChevronDown /></DockControl>
                    <Transition :css="false" @enter="(e, d) => turn(e, true, d)" @leave="(e, d) => turn(e, false, d)">
                        <DockControl v-if="filters" shape="tab" aria-label="Filters" data-seat="filters"><ListFilter /><span class="dock-word">Filters</span></DockControl>
                    </Transition>
                    <DockControl aria-label="Menu"><Menu /></DockControl>
                </GlassDock>
                <div v-if="mounted" class="dock-glass__second" :data-open="second ? '' : undefined" :data-reduced="reduced ? '' : undefined" :style="secondStyle" :inert="!second || undefined">
                    <div ref="secondRow" class="dock-glass__second-row">
                        <GlassDock class="dock-glass__row dock-glass__row--second" shape="rounded" :collapse="false" run="plain" backdrop-mode="static" role="group" aria-label="This figure">
                            <DockControl aria-label="Map"><MapIcon /></DockControl>
                            <DockControl shape="tab" aria-label="Year"><span class="dock-word">Year 2025-26</span></DockControl>
                            <DockControl shape="tab" aria-label="Show"><span class="dock-word">Show</span></DockControl>
                            <DockControl aria-label="More controls"><SlidersHorizontal /></DockControl>
                        </GlassDock>
                    </div>
                </div>
            </div>
        </GlassDock>
    </div>
</template>
<style>
.a-dock { --radius-surface: 10px; --radius-plate-control: 6px; --dock-paper: var(--card); --dock-paper-rim: 0 0 0 1px var(--glass-border-dock); --dock-paper-shadow: var(--dock-paper-rim), var(--shadow-dock-collapsed); inline-size: min(100%, 760px); }
.a-dock[data-phone] { position: fixed; inset-inline: 16px; inset-block-end: 16px; inline-size: auto; }
.a-dock[data-phone] .a-where { flex: 1 1 auto; min-inline-size: 0; overflow: hidden; }
.dock-glass.glass-dock {
    --radius-dock: var(--radius-surface); --dock-padding-block: 0px; --dock-padding-inline: 0px; --dock-control-size: 2.75rem; --dock-control-radius: var(--radius-plate-control);
    --dock-control-hover-bg: color-mix(in oklab, var(--foreground) 7%, transparent);
    margin-inline: 0; pointer-events: auto; color: var(--card-foreground, var(--foreground)); font-size: 1rem;
}
.dock-glass.glass-dock:not(.dock-glass--override) { box-shadow: var(--glass-rim-top, 0 0 #0000), var(--glass-rim-bottom, 0 0 #0000), var(--dock-paper-shadow); }
.dock-glass--override.glass-dock { --shadow-dock-override: var(--dock-paper-shadow); }
.dock-glass.glass-dock > .dock-plate { background: var(--dock-paper); }
.dock-glass__rows { display: flex; flex: 1 1 auto; flex-direction: column; min-inline-size: 0; }
.dock-glass__row > .dock-plate { display: none; }
.dock-glass__row.glass-dock { --radius-dock: 0px; --dock-padding-block: 0.25rem; --dock-padding-inline: 0.25rem; margin-inline: 0; box-shadow: none; }
.dock-glass.glass-dock:not([data-morphing]), .dock-glass__row.glass-dock:not([data-morphing]) { inline-size: 100%; }
.a-wide .dock-glass.glass-dock, .a-wide .dock-glass__row.glass-dock { inline-size: 100%; }
.dock-glass__row--second.glass-dock { --dock-padding-block: 0px; }
.dock-glass__row :where(.dock-layers) > .dock-run { gap: 0.25rem; align-items: center; }
.dock-glass__row .dock-separator { --dock-separator-height: 1.5rem; margin-inline: 0.25rem; }
.dock-glass .dock-run-mark { display: none; }
.dock-glass__row--first.glass-dock { min-block-size: 3.375rem; }
.dock-glass__row--second.glass-dock { min-block-size: 2.75rem; }
.dock-glass__second { overflow: clip; }
.dock-glass__second[data-reduced] { transition: opacity 120ms linear; }
@starting-style { .dock-glass__second[data-reduced] { opacity: 0; } }
.dock-glass__second-row { display: grid; padding-block-end: 0.25rem; border-block-start: 1px solid color-mix(in oklab, var(--foreground) 12%, transparent); }
.dock-glass :focus-visible { outline-offset: -2px; }
</style>
