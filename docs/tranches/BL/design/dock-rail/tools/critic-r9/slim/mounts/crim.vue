<script setup lang="ts">
// The critic's rim page: a page `h` px tall (default 3000) whose scroll drives an inset rim
// and a border rim, as the build seat's rim page does at 9000 px. A shorter page makes each
// scroll frame a larger share of the sweep, as a short route or a per-section progress does.
import { onBeforeUnmount, onMounted, ref } from "vue";
import { ScrollProgressRim } from "@glass/components/scroll-progress-rim";

const h = Number(new URLSearchParams(location.search).get("h") ?? 3000);
const value = ref(0);
const read = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    value.value = max > 0 ? scrollY / max : 0;
};
onMounted(() => {
    addEventListener("scroll", read, { passive: true });
    read();
});
// The round-7 critic: a page that writes the ring's value from its own animation-frame loop,
// asking for its next frame before it writes (n writes of `step`), with no scroll.
(window as unknown as { __crim: unknown }).__crim = {
    loop: (n: number, step: number, done: () => void) => {
        let k = 0;
        const tick = () => {
            if (k < n) requestAnimationFrame(tick);
            else return done();
            k++;
            value.value = Math.min(1, value.value + step);
        };
        requestAnimationFrame(tick);
    },
};
onBeforeUnmount(() => removeEventListener("scroll", read));
</script>

<template>
    <div class="rim-page" :style="{ blockSize: `${h}px` }" data-ready>
        <div class="rim-bar">
            <ScrollProgressRim :value="value" data-testid="rim-inset" class="rim-inset" />
            <div class="rim-host">
                <ScrollProgressRim :value="value" edge="border" data-testid="rim-border" />
            </div>
        </div>
    </div>
</template>

<style scoped>
.rim-bar {
    position: fixed;
    inset-block-start: 24px;
    inset-inline: 48px;
    display: grid;
    gap: 24px;
}
.rim-inset {
    block-size: 12px;
}
.rim-host {
    position: relative;
    block-size: 56px;
    border-radius: 9999px;
}
</style>
