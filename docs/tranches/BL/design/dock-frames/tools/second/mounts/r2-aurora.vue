<script setup lang="ts">
// An Aurora inside a Transition: the probe hides it (a 600 ms leave) and shows it again.
import { ref } from "vue";
import { Aurora } from "@glass/components/aurora";

const show = ref(true);
(window as unknown as { __r2: unknown }).__r2 = {
    hide: () => (show.value = false),
    show: () => (show.value = true),
};
</script>

<template>
    <div class="r2-au" data-r2-ready>
        <Transition name="r2fade">
            <Aurora v-if="show" class="r2-aurora" data-testid="r2-aurora" />
        </Transition>
    </div>
</template>

<style>
.r2-au {
    position: relative;
    inline-size: 480px;
    block-size: 320px;
    margin: 48px;
}
.r2-aurora {
    position: absolute;
    inset: 0;
}
.r2fade-leave-active {
    transition: opacity 600ms linear;
}
.r2fade-leave-to {
    opacity: 0;
}
</style>
