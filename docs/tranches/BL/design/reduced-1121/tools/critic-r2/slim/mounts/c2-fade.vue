<script setup lang="ts">
// Critic round 2, row 06: glass's own Vue fade (`<Transition name="fade">`, styles/transitions.css, whose
// reduced arm keeps it as a 0.1 s fade by an `!important` duration) around a member of the controls' family
// (a control surface, an `.interactive-item`, a menu row) and around a plain box. `run` shows all four, then
// hides them, reading each one's opacity every frame.
import { ref } from "vue";
import { frames } from "./frames";
const show = ref(false);
const IDS = ["cs", "ii", "mr", "plain"] as const;
const read = () =>
    Object.fromEntries(
        IDS.map((id) => {
            const el = document.querySelector(`[data-f="${id}"]`);
            if (!el) return [id, null];
            const cs = getComputedStyle(el);
            return [id, { opacity: cs.opacity, property: cs.transitionProperty, duration: cs.transitionDuration }];
        }),
    );
window.__m = {
    run: async () => {
        const enter = frames(read, 360);
        await new Promise((r) => setTimeout(r, 40));
        show.value = true;
        const a = await enter;
        await new Promise((r) => setTimeout(r, 200));
        const leave = frames(read, 360);
        await new Promise((r) => setTimeout(r, 40));
        show.value = false;
        const b = await leave;
        return { enter: a, leave: b };
    },
};
</script>

<template>
    <div class="m-page" data-ready>
        <Transition name="fade"><div v-if="show" class="control-surface m-box" data-f="cs">control surface</div></Transition>
        <Transition name="fade"><button v-if="show" class="interactive-item m-btn" data-f="ii">interactive item</button></Transition>
        <Transition name="fade"><div v-if="show" class="glass-menu-row m-box" data-f="mr">menu row</div></Transition>
        <Transition name="fade"><div v-if="show" class="m-box" data-f="plain">plain box</div></Transition>
    </div>
</template>
