<script setup lang="ts">
// The sixth critic's page (2026-11-28, on v9). Each cell holds open ConfiguratorLayers whose
// rows shrink to the layer at 11.1.1, in a container the earlier pages did not read: a 200 px
// column with all four rows in one layer; a column that narrows from 360 to 200 px while
// open; a layer inside a layer; a layer as a flex item, in a grid `auto` column and in a
// fit-content box (all sized by content); a layer bounded in height as keyframes' bounded
// panes are; a closed layer holding a 300 px box; and the open 300 px box for reference.
import { ConfiguratorLayer, ConfiguratorRow } from "@glass/components/configurator";
import MixedBody from "./MixedBody.vue";
</script>

<template>
    <main class="c5-page">
        <section class="c5-col" data-testid="m-col200">
            <ConfiguratorLayer label="Mixed" :default-open="true"><MixedBody strip /></ConfiguratorLayer>
        </section>
        <section class="c5-col c5-shrink" data-testid="m-shrink">
            <ConfiguratorLayer label="Shrinks" :default-open="true"><MixedBody strip /></ConfiguratorLayer>
        </section>
        <section class="c5-col" data-testid="m-nested">
            <ConfiguratorLayer label="Outer" :default-open="true">
                <ConfiguratorLayer label="Inner" :default-open="true"><MixedBody strip /></ConfiguratorLayer>
            </ConfiguratorLayer>
        </section>
        <section class="c5-flexrow" data-testid="m-flexrow">
            <div style="flex: 1 1 0%"><ConfiguratorLayer label="Flex item" :default-open="true"><MixedBody /></ConfiguratorLayer></div>
            <div style="flex: none; inline-size: 160px; block-size: 24px; border: 1px dashed currentColor" />
        </section>
        <section class="c5-gridauto" data-testid="m-gridauto">
            <ConfiguratorLayer label="Auto column" :default-open="true"><MixedBody /></ConfiguratorLayer>
            <div style="block-size: 24px; border: 1px dashed currentColor" />
        </section>
        <section class="c5-fit" data-testid="m-fit">
            <ConfiguratorLayer label="Fit content" :default-open="true"><MixedBody /></ConfiguratorLayer>
        </section>
        <section class="c5-bounded" data-testid="m-bounded">
            <ConfiguratorLayer label="Bounded" :default-open="true" class="c5-bounded-layer" body-class="flex flex-col max-h-full min-h-0">
                <div data-probe="port" class="flex min-h-0 flex-col gap-5" style="overflow-y: auto">
                    <ConfiguratorRow v-for="i in 8" :key="i" :label="`Specular intensity ${i}`" sub="the catch-light" name="--glass-specular-intensity-hover">
                        <div style="block-size: 8px" />
                    </ConfiguratorRow>
                </div>
            </ConfiguratorLayer>
        </section>
        <section class="c5-col" data-testid="m-closed-wide">
            <ConfiguratorLayer label="Closed" :default-open="false">
                <div style="inline-size: 300px; block-size: 36px; border: 1px solid currentColor">300 px</div>
            </ConfiguratorLayer>
        </section>
        <section class="c5-col" data-testid="m-wide">
            <ConfiguratorLayer label="Wide" :default-open="true">
                <div style="inline-size: 300px; block-size: 36px; border: 1px solid currentColor">300 px</div>
            </ConfiguratorLayer>
        </section>
        <div class="c5-tail" aria-hidden="true" />
    </main>
</template>

<style>
.c5-page {
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: 32px;
    padding: 16px;
    overflow-x: clip;
}
.c5-col {
    inline-size: 200px;
    max-block-size: 360px;
    overflow-y: auto;
}
.c5-shrink {
    inline-size: 360px;
    transition: inline-size 400ms linear;
}
.c5-flexrow {
    display: flex;
    gap: 8px;
    inline-size: 360px;
}
.c5-gridauto {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 8px;
    inline-size: 360px;
}
.c5-fit {
    inline-size: fit-content;
    max-inline-size: 220px;
}
.c5-bounded {
    display: flex;
    flex-direction: column;
    inline-size: 220px;
    block-size: 260px;
    overflow-y: auto;
}
.c5-bounded-layer {
    display: flex;
    flex-direction: column;
    min-block-size: 0;
}
.c5-bounded-layer > [role="region"] {
    min-block-size: 0;
}
.c5-tail {
    block-size: 120vh;
}
</style>
