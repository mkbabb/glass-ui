<script setup lang="ts">
// The ninth critic's page (2026-11-28, on v12). Each cell holds a ConfiguratorLayer and reads
// what the region's row does when the layer's width or state changes in a way the earlier
// pages did not:
//   - h-widen: an open layer laid out at 200 px from load, its column widened to 360 px;
//   - h-nested: a layer inside a layer, the column narrowed from 360 to 200 px;
//   - h-open-narrow: a closed layer opened by its trigger, its column narrowed while the
//     reveal runs;
//   - h-reverse: a closed layer of six rows, opened and then closed again while it opens;
//   - h-rail: keyframes' rail shape (the `.rail-fill` chain, the region `flex: 1 0 auto` and
//     the wrapper a flex column), its 300 px pane narrowed to 200 px;
//   - h-bounded: keyframes' bounded shape (the layer a flex column, the region
//     `min-block-size: 0`, an inner port that scrolls), its pane narrowed from 300 to 200 px.
import { ConfiguratorLayer } from "@glass/components/configurator";
import MixedBody from "../__crit5/MixedBody.vue";

const PROSE =
    "A sentence long enough to wrap across several lines in a narrow pane, so the body grows taller when the pane narrows and shorter when it widens again.";
</script>

<template>
    <main class="c8-page">
        <section class="c8-col" data-testid="h-widen" style="inline-size: 200px">
            <ConfiguratorLayer label="Widens" :default-open="true"><MixedBody strip /></ConfiguratorLayer>
        </section>
        <section class="c8-col" data-testid="h-nested" style="inline-size: 360px">
            <ConfiguratorLayer label="Outer" :default-open="true">
                <ConfiguratorLayer label="Inner" :default-open="true"><MixedBody strip /></ConfiguratorLayer>
            </ConfiguratorLayer>
        </section>
        <section class="c8-col" data-testid="h-open-narrow" style="inline-size: 360px">
            <ConfiguratorLayer label="Opens" :default-open="false"><MixedBody strip /></ConfiguratorLayer>
        </section>
        <section class="c8-col" data-testid="h-reverse" style="inline-size: 200px">
            <ConfiguratorLayer label="Reverses" :default-open="false">
                <div v-for="i in 6" :key="i" style="block-size: 24px">Row {{ i }}</div>
            </ConfiguratorLayer>
        </section>
        <section class="c8-port" data-testid="h-rail">
            <section class="c8-rail-fill min-w-0">
                <ConfiguratorLayer label="Rail" :default-open="true" class="c8-rail-fill" body-class="flex grow flex-col space-y-0 p-0">
                    <div class="c8-rail-fill c8-well" data-probe="well">
                        <p style="margin: 0">{{ PROSE }}</p>
                    </div>
                </ConfiguratorLayer>
            </section>
        </section>
        <section class="c8-bport" data-testid="h-bounded">
            <ConfiguratorLayer label="Bounded" :default-open="true" class="c8-bounded" body-class="flex flex-col max-h-full min-h-0">
                <div class="c8-inner" data-probe="inner">
                    <p v-for="i in 6" :key="i" style="margin: 0 0 8px">{{ PROSE }}</p>
                </div>
            </ConfiguratorLayer>
        </section>
        <div class="c8-tail" />
    </main>
</template>

<style>
.c8-page {
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: 32px;
    padding: 16px;
    overflow-x: clip;
}
.c8-col {
    transition: none;
}
.c8-port {
    display: flex;
    flex-direction: column;
    inline-size: 300px;
    block-size: 360px;
    overflow-y: auto;
}
.c8-port .c8-rail-fill {
    flex: 1 0 auto;
    display: flex;
    flex-direction: column;
}
.c8-port .c8-rail-fill > [role="region"][data-state="open"] {
    flex: 1 0 auto;
}
.c8-port .c8-rail-fill > [role="region"] > div {
    display: flex;
    flex-direction: column;
}
.c8-well {
    position: relative;
    border: 1px solid currentColor;
}
.c8-bport {
    display: flex;
    flex-direction: column;
    inline-size: 300px;
    block-size: 260px;
}
.c8-bounded {
    display: flex;
    flex-direction: column;
    min-block-size: 0;
}
.c8-bounded > [role="region"] {
    min-block-size: 0;
}
.c8-inner {
    min-block-size: 0;
    overflow-y: auto;
}
.c8-tail {
    block-size: 120vh;
}
</style>
