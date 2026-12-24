<script setup lang="ts">
// Rings that ease, on their sites' own lines. `was` is the site's rule today, `now` its rule after the letter,
// `cut` the transition moved to outline-color with no outline at rest, which must read as a cut.
// Home Assistant master, frontend/src/tiles/css/device.css:102-108, on glass's Slider, whose track eases its outline's colour by itself.
// value.js val-431, SpectrumCanvas.vue:315-322. gaggle site-r-w6, dashboard/proto/F3/style.css:37-50.
import { Slider } from "@glass/components/slider";
const rows = ["value", "gaggle"], forms = ["was", "now", "cut"];
</script>
<template>
    <div style="display: grid; gap: 40px; padding: 40px">
        <template v-for="r in rows" :key="r">
            <div v-for="f in forms" :key="f" :class="`${r}-${f}`" :data-e="`${r}-${f}`" tabindex="0" role="img" :aria-label="`${r} ${f}`" />
        </template>
        <div v-for="f in ['now', 'cut']" :key="f" :data-e="`home-assistant-${f}`"><Slider :class="`rail ha-${f}`" variant="spectrum" data-unset :model-value="[50]" :aria-label="`rail ${f}`" /></div>
    </div>
</template>
<style>
[class^="value-"] { block-size: 60px; border-radius: var(--radius-xl); contain: layout; color: rgb(200 0 200); }
[class^="gaggle-"] { position: relative; block-size: 44px; border-radius: 8px; color: rgb(200 0 200); }

.value-was { transition: box-shadow var(--duration-fast) var(--ease-standard); }
.value-was:focus-visible { outline: none; box-shadow: var(--focus-ring-shadow); }
.gaggle-was { outline: none; transition: box-shadow var(--duration-instant) var(--ease-out); }
.gaggle-was:focus-visible { box-shadow: var(--focus-ring-shadow); transition-duration: var(--duration-fast); }

.value-now {
    outline: var(--focus-ring-width) solid transparent;
    outline-offset: var(--focus-ring-offset);
    transition: outline-color var(--duration-fast) var(--ease-standard);
}
.value-now:focus-visible { outline-color: var(--focus-ring-color); }
.gaggle-now {
    outline: var(--focus-ring-width) solid transparent;
    outline-offset: var(--focus-ring-offset);
    transition: outline-color var(--duration-instant) var(--ease-out);
}
.gaggle-now:focus-visible { outline-color: var(--focus-ring-color); transition-duration: var(--duration-fast); }
@media (forced-colors: active) {
    .value-now:not(:focus-visible), .gaggle-now:not(:focus-visible) { outline-style: none; }
}

.value-cut { transition: outline-color var(--duration-fast) var(--ease-standard); }
.value-cut:focus-visible { outline: var(--focus-ring-width) solid var(--focus-ring-color); outline-offset: var(--focus-ring-offset); }
.gaggle-cut { transition: outline-color var(--duration-instant) var(--ease-out); }
.gaggle-cut:focus-visible { outline: var(--focus-ring-width) solid var(--focus-ring-color); outline-offset: var(--focus-ring-offset); }

[data-e^="home-"] { color: rgb(200 0 200); }
.rail[data-variant="spectrum"][data-unset] .slider-thumb { opacity: 0; }
.ha-now[data-variant="spectrum"][data-unset] .slider-track { outline: var(--focus-ring-width) solid transparent; outline-offset: var(--focus-ring-offset); }
.ha-now[data-variant="spectrum"][data-unset]:has(:focus-visible) .slider-track { outline-color: var(--focus-ring-color); }
@media (forced-colors: active) {
    .ha-now[data-variant="spectrum"][data-unset]:not(:has(:focus-visible)) .slider-track { outline-style: none; }
}
.ha-cut[data-variant="spectrum"][data-unset]:has(:focus-visible) .slider-track { outline: var(--focus-ring-width) solid var(--focus-ring-color); outline-offset: var(--focus-ring-offset); }
</style>
