<script setup lang="ts">
// Critic round 2, row 03: a tw-animate exit that names no fade on an element that stays mounted (its state
// variant is the reka pattern, `data-[state=closed]:animate-out`, with a slide), and a Presence-like one that
// leaves at `animationend`. `run` closes both and reads their opacity each frame.
import { ref } from "vue";
import { frames } from "./frames";
const state = ref<"open" | "closed">("open");
const present = ref(true);
const read = () =>
    Object.fromEntries(
        ["stays", "leaves"].map((id) => {
            const el = document.querySelector(`[data-o="${id}"]`);
            return [id, el ? getComputedStyle(el).opacity : null];
        }),
    );
window.__m = {
    run: async () => {
        const reading = frames(read, 420);
        await new Promise((r) => setTimeout(r, 40));
        state.value = "closed";
        return { rows: await reading };
    },
};
</script>

<template>
    <div class="m-page" data-ready>
        <div :data-state="state" data-o="stays" class="m-box data-[state=closed]:animate-out data-[state=closed]:slide-out-to-top-4">A strip that stays, its state closed</div>
        <div v-if="present" :data-state="state" data-o="leaves" class="m-box data-[state=closed]:animate-out data-[state=closed]:slide-out-to-top-4" @animationend="present = false">A strip that leaves at its animation's end</div>
    </div>
</template>
