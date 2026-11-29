<script setup lang="ts">
// The eighth critic's page (2026-11-28, on v11). Each cell holds a ConfiguratorLayer and reads
// what the wrapper's clip does in a way the earlier pages did not:
//   - g-paint-*: a red band as wide as a `p-0` body, moved 10 px past the layer's edge, in a
//     column with 16 px of room beside the layer, so a point or a pixel past the edge is still
//     inside the column: moved by a static transform, by a composited one (`will-change`), and
//     by a running Web Animation (the probe starts it), as keyframes' shake moves its well;
//   - g-paint-flush: the running animation in a 200 px column flush with the layer (the range);
//   - g-chip-room: a full-width selected Chip in a `p-0` body, with room beside the layer;
//   - g-focus: a button past the layer's edge, focused, and how much of it shows;
//   - g-io: an IntersectionObserver on a box in a closed layer and on a box past an open
//     layer's edge, the layer 200 px wide in a 400 px column;
//   - g-open: a closed layer of six rows, opened and closed by its trigger, read every frame;
//   - g-sticky: a sticky row in a layer in a 200 px tall scroller, and what a point on it hits.
import { ref } from "vue";
import { Chip } from "@glass/components/chip";
import { ConfiguratorLayer } from "@glass/components/configurator";

const chip = ref(true);
</script>

<template>
    <main class="c7-page">
        <section class="c7-col c7-room" data-testid="g-paint-static">
            <ConfiguratorLayer label="Static" :default-open="true" body-class="p-0">
                <div data-probe="band" class="c7-band" style="transform: translateX(10px)" />
            </ConfiguratorLayer>
        </section>
        <section class="c7-col c7-room" data-testid="g-paint-comp">
            <ConfiguratorLayer label="Composited" :default-open="true" body-class="p-0">
                <div data-probe="band" class="c7-band" style="transform: translateX(10px); will-change: transform" />
            </ConfiguratorLayer>
        </section>
        <section class="c7-col c7-room" data-testid="g-paint-anim">
            <ConfiguratorLayer label="Animated" :default-open="true" body-class="p-0">
                <div data-probe="band" class="c7-band" />
            </ConfiguratorLayer>
        </section>
        <section class="c7-col" data-testid="g-paint-flush">
            <ConfiguratorLayer label="Animated, flush" :default-open="true" body-class="p-0">
                <div data-probe="band" class="c7-band" />
            </ConfiguratorLayer>
        </section>
        <section class="c7-col c7-room" data-testid="g-chip-room">
            <ConfiguratorLayer label="Chip" :default-open="true" body-class="p-0">
                <Chip v-model="chip" mode="selectable" class="w-full">Students with disabilities</Chip>
            </ConfiguratorLayer>
        </section>
        <section class="c7-col" data-testid="g-focus">
            <ConfiguratorLayer label="Focus" :default-open="true">
                <button type="button" data-probe="near">Near</button>
                <div style="display: flex; inline-size: 300px; gap: 8px">
                    <span style="flex: 1 1 auto">A row of 300 px</span>
                    <button type="button" data-probe="far">Far</button>
                </div>
            </ConfiguratorLayer>
        </section>
        <section class="c7-wide" data-testid="g-io">
            <div style="inline-size: 200px">
                <ConfiguratorLayer label="Closed" :default-open="false">
                    <div data-probe="io-closed" style="block-size: 40px; border: 1px solid currentColor">in a closed layer</div>
                </ConfiguratorLayer>
                <ConfiguratorLayer label="Open" :default-open="true">
                    <div style="display: flex; inline-size: 300px; block-size: 40px">
                        <span style="flex: 0 0 240px">a row of 300 px</span>
                        <span data-probe="io-past" style="flex: 0 0 60px; border: 1px solid currentColor">past</span>
                    </div>
                </ConfiguratorLayer>
            </div>
        </section>
        <section class="c7-col" data-testid="g-open">
            <ConfiguratorLayer label="Opens" :default-open="false">
                <div v-for="i in 6" :key="i" style="block-size: 24px">Row {{ i }}</div>
            </ConfiguratorLayer>
            <div data-probe="below" style="block-size: 24px">below</div>
        </section>
        <section class="c7-col c7-tall" data-testid="g-sticky">
            <ConfiguratorLayer label="Sticky" :default-open="true">
                <div data-probe="sticky" style="position: sticky; top: 0; background: canvas; z-index: 1">Sticky row</div>
                <div v-for="i in 14" :key="i" style="block-size: 24px">Row {{ i }}</div>
            </ConfiguratorLayer>
        </section>
        <div class="c7-tail" aria-hidden="true" />
    </main>
</template>

<style>
.c7-page {
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: 32px;
    padding: 16px;
    overflow-x: clip;
    background: #fff;
}
.c7-col {
    inline-size: 200px;
    max-block-size: 360px;
    overflow-y: auto;
    background: #fff;
}
.c7-room {
    inline-size: 232px;
    padding-inline: 16px;
}
.c7-wide {
    inline-size: 400px;
    max-block-size: 360px;
    overflow-y: auto;
}
.c7-tall {
    max-block-size: none;
    block-size: 200px;
}
.c7-band {
    inline-size: 100%;
    block-size: 40px;
    background: rgb(200, 0, 0);
}
.c7-tail {
    block-size: 120vh;
}
</style>
