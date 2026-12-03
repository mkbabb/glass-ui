<script setup lang="ts">
// A tall page whose scroll drives two rims: the inset pill and the border stroke on a
// rounded host. The value is the page's scroll fraction, set on each scroll event, as a
// page that ties the rim to its scroll does.
import { onBeforeUnmount, onMounted, ref } from "vue";
import { ScrollProgressRim } from "@glass/components/scroll-progress-rim";

const value = ref(0);
const read = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    value.value = max > 0 ? scrollY / max : 0;
};
onMounted(() => {
    addEventListener("scroll", read, { passive: true });
    read();
});
onBeforeUnmount(() => removeEventListener("scroll", read));
</script>

<template>
    <div class="rim-page" data-ready>
        <div class="rim-bar">
            <ScrollProgressRim :value="value" data-testid="rim-inset" class="rim-inset" />
            <div class="rim-host">
                <ScrollProgressRim :value="value" edge="border" data-testid="rim-border" />
            </div>
        </div>
    </div>
</template>

<style scoped>
.rim-page {
    block-size: 9000px;
}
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
