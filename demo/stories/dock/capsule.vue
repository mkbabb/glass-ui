<script setup lang="ts">
import { ref } from "vue";
import StoryPage from "../../chassis/page/StoryPage.vue";
import StoryStage from "../../chassis/stage/StoryStage.vue";
import StoryVariants from "../../chassis/variants/StoryVariants.vue";
import StoryVariantRow from "../../chassis/variants/StoryVariantRow.vue";
import StoryCode from "../../chassis/code/StoryCode.vue";
import CapsuleStage from "./capsule.stage.vue";

const placement = ref<"centred" | "end">("centred");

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
</GlassDock>

<!-- Held at the end: the capsule stays put through a fold. -->
<style>
.dock-row { display: flex; }
.dock-row .glass-dock { margin-inline: auto 0; }
</style>`;
</script>

<template>
    <StoryPage>
        <template #stage>
            <StoryStage size="tall" field>
                <CapsuleStage :placement="placement" />
            </StoryStage>
        </template>

        <template #variants>
            <StoryVariants>
                <StoryVariantRow
                    v-model="placement"
                    label="Placement"
                    :options="[
                        { value: 'centred', label: 'Centred' },
                        { value: 'end', label: 'Held at the end' },
                    ]"
                />
            </StoryVariants>
        </template>

        <template #code>
            <StoryCode :code="snippet" />
        </template>
    </StoryPage>
</template>
