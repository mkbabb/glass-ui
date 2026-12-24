<script setup lang="ts">
// FadingScroll in a padded box (`[data-testid=host]`), solid chips edge to edge so the
// feather reads by pixels. `which`:
//   x, y          a port that overflows on that axis
//   block         one max-content child in a block port (a code line)
//   fits          a port that fits
//   xstart, xend  one side alone (the other prop false)
//   full          a port given a width of 100% and, on y, a cap
//   flush         a port with its reach taken back (a margin of 0)
import { FadingScroll } from "@glass/components/fading-scroll";
defineProps<{ which: string }>();
</script>
<template>
    <div data-testid="host" class="f-host" :class="{ 'f-col': which === 'y' || which === 'ycap' }">
        <FadingScroll v-if="which === 'y'" axis="y" data-testid="port" class="f-y">
            <div v-for="n in 12" :key="n" class="f-row" />
        </FadingScroll>
        <FadingScroll v-else-if="which === 'ycap'" axis="y" data-testid="port" style="max-height: 150px; width: 100%">
            <div v-for="n in 12" :key="n" class="f-row" />
        </FadingScroll>
        <FadingScroll v-else-if="which === 'block'" axis="x" data-testid="port">
            <div class="f-line" />
        </FadingScroll>
        <FadingScroll
            v-else
            axis="x"
            data-testid="port"
            class="f-x"
            :style="which === 'full' ? { width: '100%' } : which === 'flush' ? { marginInline: 0 } : undefined"
            :fade-start="which !== 'xend'"
            :fade-end="which !== 'xstart'"
        >
            <div v-for="n in which === 'fits' ? 2 : 12" :key="n" class="f-chip" />
        </FadingScroll>
    </div>
</template>
<style>
main { padding: 0; margin: 0; }
.f-host { position: absolute; left: 40px; top: 60px; width: 300px; height: 240px; background: rgb(255 255 255); box-shadow: 0 0 0 40px rgb(255 255 255); display: block; }
.f-col { display: flex; flex-direction: column; }
.f-x { display: flex; scrollbar-width: none; }
.f-y { flex: 1 1 auto; min-height: 0; scrollbar-width: none; }
.f-chip { flex: 0 0 90px; height: 60px; background: rgb(20 20 20); }
.f-row { height: 60px; background: rgb(20 20 20); }
.f-line { width: max-content; inline-size: 1000px; height: 60px; background: rgb(20 20 20); }
</style>
