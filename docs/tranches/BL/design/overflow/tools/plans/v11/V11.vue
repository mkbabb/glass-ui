<script setup lang="ts">
// v11's own cells (2026-11-28), beside the earlier pages. Each holds a ConfiguratorLayer
// whose edge decides what the scroller around it can pan:
//   - v-ring-flush: a full-width field with glass's focus ring, in a body set to `p-0`, in a
//     200 px scroller flush with the layer (does a clip margin for the ring's reach add range?);
//   - v-ring-room: the same layer in a scroller with 16 px of inline padding, so the ring's
//     reach past the layer lies inside the scroller (is the ring cut at the layer's edge?);
//   - v-chip-flush: a full-width selected Chip in a `p-0` body, flush in a 200 px scroller;
//   - v-rail: keyframes' Keyframes pane in its desktop rail, from keyframes' source: a
//     FadingScroll column port (`.controls-surface`), the `.rail-fill` chain with its rules
//     (the region and the wrapper as flex columns), the body `flex grow flex-col space-y-0
//     p-0` and the code well the probe shakes;
//   - v-closed: a closed layer holding a 300 px box in a 200 px column, then opened.
import { ref } from "vue";
import { Chip } from "@glass/components/chip";
import { ConfiguratorLayer } from "@glass/components/configurator";
import { FadingScroll } from "@glass/components/fading-scroll";

const chip = ref(true);
</script>

<template>
    <main class="v11-page">
        <section class="v11-col" data-testid="v-ring-flush">
            <ConfiguratorLayer label="Ring, flush" :default-open="true" body-class="p-0">
                <input data-probe="field" class="focus-ring v11-field" value="A field as wide as the body" aria-label="Flush field" />
            </ConfiguratorLayer>
        </section>
        <section class="v11-col v11-col--room" data-testid="v-ring-room">
            <ConfiguratorLayer label="Ring, room" :default-open="true" body-class="p-0">
                <input data-probe="field" class="focus-ring v11-field" value="A field as wide as the body" aria-label="Field with room" />
            </ConfiguratorLayer>
        </section>
        <section class="v11-col" data-testid="v-chip-flush">
            <ConfiguratorLayer label="Chip, flush" :default-open="true" body-class="p-0">
                <Chip v-model="chip" mode="selectable" class="w-full">Students with disabilities</Chip>
            </ConfiguratorLayer>
        </section>
        <div class="v11-rail" data-testid="v-rail">
            <FadingScroll axis="y" class="v11-surface">
                <section class="panel-content rail-fill min-w-0" aria-label="Spring Keyframes">
                    <ConfiguratorLayer
                        class="rail-fill"
                        label="Spring Keyframes"
                        :default-open="true"
                        actions-when="always"
                        body-class="flex grow flex-col space-y-0 p-0"
                    >
                        <div data-probe="well" class="rail-fill relative v11-well">well</div>
                    </ConfiguratorLayer>
                </section>
            </FadingScroll>
        </div>
        <section class="v11-col" data-testid="v-closed">
            <ConfiguratorLayer label="Closed" :default-open="false">
                <div data-probe="box" class="v11-box">300 px</div>
            </ConfiguratorLayer>
            <div data-probe="below" class="v11-below">below</div>
        </section>
        <div class="v11-tail" aria-hidden="true" />
    </main>
</template>

<style>
.v11-page {
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: 32px;
    padding: 16px;
    overflow-x: clip;
}
.v11-col {
    inline-size: 200px;
    max-block-size: 360px;
    overflow-y: auto;
}
.v11-col--room {
    inline-size: 232px;
    padding-inline: 16px;
}
.v11-field {
    display: block;
    inline-size: 100%;
    block-size: 32px;
}
.v11-rail {
    display: flex;
    flex-direction: column;
    inline-size: 300px;
    block-size: 360px;
}
/* keyframes' ControlsPaneWrapper.css, as it stands on its origin/master. */
.v11-surface {
    flex: 0 1 auto;
    min-block-size: 0;
    overscroll-behavior: contain;
    display: flex;
    flex-direction: column;
}
.v11-surface:has(.rail-fill) {
    flex-grow: 1;
}
.v11-surface .rail-fill {
    flex: 1 0 auto;
    display: flex;
    flex-direction: column;
}
.v11-surface .rail-fill > [role="region"][data-state="open"] {
    flex: 1 0 auto;
}
.v11-surface .rail-fill > [role="region"] > div {
    display: flex;
    flex-direction: column;
}
.v11-well {
    min-block-size: 200px;
    background: color-mix(in oklab, currentColor 10%, transparent);
}
.v11-box {
    inline-size: 300px;
    block-size: 36px;
    border: 1px solid currentColor;
}
.v11-below {
    block-size: 24px;
}
.v11-tail {
    block-size: 120vh;
}
</style>
