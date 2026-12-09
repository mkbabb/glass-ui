<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import StoryPage from "../../chassis/page/StoryPage.vue";
import StoryStage from "../../chassis/stage/StoryStage.vue";
import StoryVariants from "../../chassis/variants/StoryVariants.vue";
import StoryVariantRow from "../../chassis/variants/StoryVariantRow.vue";
import StoryCode from "../../chassis/code/StoryCode.vue";
import StageSwap from "../../chassis/variants/StageSwap.vue";
import DepthStage, { type DepthTravel } from "./depth.stage.vue";

// Each amount is its own address (`?travel=half`, `?travel=still`), so the three can be
// opened, shared and compared by scrolling. A switch between them goes through the
// stage's cross-fade, its height travelling with it.
const route = useRoute();
const router = useRouter();
const AMOUNTS = ["set", "half", "still"] as const;
const travel = computed<DepthTravel>({
    get: () => {
        const q = route.query.travel;
        return (AMOUNTS as readonly string[]).includes(q as string) ? (q as DepthTravel) : "set";
    },
    set: (next) => {
        void router.replace({ query: { ...route.query, travel: next === "set" ? undefined : next } });
    },
});

const TRAVEL: { value: DepthTravel; label: string }[] = [
    { value: "set", label: "As set" },
    { value: "half", label: "Half" },
    { value: "still", label: "Still" },
];

const snippet = `<header class="depth" data-depth-scene="title">
    <h2><span data-depth="behind">Liquid</span> <span data-depth="front">glass</span></h2>
    <Blob data-depth="figure" data-depth-lag :config="blobConfig" />
</header>`;
</script>

<template>
    <StoryPage>
        <template #stage>
            <StoryStage size="fit">
                <StageSwap :swap-key="travel">
                    <DepthStage :travel="travel" />
                </StageSwap>
            </StoryStage>
        </template>

        <template #variants>
            <StoryVariants>
                <StoryVariantRow v-model="travel" label="Travel" :options="TRAVEL" />
            </StoryVariants>
        </template>

        <template #code>
            <StoryCode :code="snippet" />
        </template>
    </StoryPage>
</template>
