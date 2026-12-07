<script setup lang="ts">
import StoryPage from "../../chassis/page/StoryPage.vue";
import StoryStage from "../../chassis/stage/StoryStage.vue";
import StoryCode from "../../chassis/code/StoryCode.vue";
import CapsuleStage from "./capsule.stage.vue";

const snippet = `<GlassDock collapse="open" fit-content aria-label="Cards, day and night, and the music">
    <DockControl
        v-for="c in cards"
        :key="c.id"
        :aria-label="c.label"
        :aria-current="c.id === card ? 'page' : undefined"
        @click="card = c.id"
    >
        <component :is="c.icon" />
    </DockControl>
    <template #collapsed>
        <component :is="current.icon" />
    </template>
    <template #capsule>
        <DarkModeToggle data-glass-dock-seat size="dock" />
        <DockControl aria-label="Music" :aria-pressed="playing" @click="playing = !playing">
            <Music />
        </DockControl>
    </template>
</GlassDock>`;
</script>

<template>
    <StoryPage>
        <template #stage>
            <StoryStage size="tall" field>
                <CapsuleStage />
            </StoryStage>
        </template>

        <template #code>
            <StoryCode :code="snippet" />
        </template>
    </StoryPage>
</template>
