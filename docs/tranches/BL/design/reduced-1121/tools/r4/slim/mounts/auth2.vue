<script setup lang="ts">
// Round 2: glass's own reduced fades the fallback zeroed (row 13): a deck's turn, a staff's busy breath
// and a liquid entrance. The probe turns the deck, mounts the entrance and reads the breath.
import { ref } from "vue";
import { DeckSlide, DeckStage, useDeck } from "@glass/components/deck";
import { MusicStaff } from "@glass/components/music-staff";
const deck = useDeck(2);
const shown = ref(false);
window.__m = {
    turn: () => deck.next(),
    enter: () => (shown.value = true),
    wait: () => undefined,
};
</script>

<template>
    <div class="m-page m-col" data-ready>
        <div style="inline-size: 480px">
            <DeckStage :deck="deck" register="turn" aria-label="Slides">
                <DeckSlide :index="0" data-slide="0"><div class="m-figure">One</div></DeckSlide>
                <DeckSlide :index="1" data-slide="1"><div class="m-figure">Two</div></DeckSlide>
            </DeckStage>
        </div>
        <div style="inline-size: 480px"><MusicStaff mode="loading" data-staff /></div>
        <div v-if="shown" class="liquid-enter m-box" data-le>An entrance</div>
    </div>
</template>
