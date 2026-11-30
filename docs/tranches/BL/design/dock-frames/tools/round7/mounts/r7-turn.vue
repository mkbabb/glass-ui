<script setup lang="ts">
// The deck's page turn as its stylesheet writes it, with no deck script: two slides on a
// turn stage, swapped by the probe (window.__r7.turn()), so the slide's transform can be
// read every frame. At a portrait viewport the stylesheet's flat-push arm applies.
import "@glass/components/deck/styles/index.css";
import { ref } from "vue";

const first = ref(true);
(window as unknown as { __r7: unknown }).__r7 = { turn: () => (first.value = !first.value) };
</script>

<template>
    <div class="r7-turn" data-r2-ready style="position: fixed; inset: 0">
        <div class="deck-stage" data-register="turn" style="position: absolute; inset: 0">
            <div class="deck-slide" data-r7="a" :data-state="first ? 'active' : 'prev'">One</div>
            <div class="deck-slide" data-r7="b" :data-state="first ? 'next' : 'active'">Two</div>
        </div>
    </div>
</template>
