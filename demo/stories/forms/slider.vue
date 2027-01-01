<script setup lang="ts">
import { ref } from "vue";
import { Slider } from "@glass/components/slider";
import StoryPage from "../../chassis/page/StoryPage.vue";
import StoryStage from "../../chassis/stage/StoryStage.vue";
import StoryVariants from "../../chassis/variants/StoryVariants.vue";
import StoryVariantRow from "../../chassis/variants/StoryVariantRow.vue";
import StoryCode from "../../chassis/code/StoryCode.vue";
import SliderStage from "./slider.stage.vue";

const range = ref([20, 70]);
const scores = ref([30, 75]);
/** How many fall in each of 24 equal steps from 0 to 100. */
const COUNTS = [1, 1, 2, 3, 3, 5, 6, 9, 11, 14, 18, 20, 23, 24, 22, 23, 19, 15, 12, 8, 6, 4, 2, 1];
const BARS = COUNTS.map((count, i) => ({
    at: ((i + 0.5) / COUNTS.length) * 100,
    height: `${(count / Math.max(...COUNTS)) * 100}%`,
}));
const hue = ref([55]);
const colors = ref([5]);
const detail = ref([1]);
const LEVELS = ["Low", "Medium", "High"];
const spectrumTrack = {
    "--glass-slider-track-background":
        "linear-gradient(to right, var(--viz-fourier), var(--viz-legendre), var(--viz-chebyshev))",
};

const snippet = `<script setup lang="ts">
import { ref } from "vue";
import { Slider } from "@mkbabb/glass-ui/slider";

const volume = ref([42]);
<\/script>

<template>
    <Slider v-model="volume" :max="100" aria-label="Volume" />
</template>`;
</script>

<template>
    <StoryPage>
        <template #stage>
            <StoryStage size="fit">
                <SliderStage />
            </StoryStage>
        </template>

        <template #variants>
            <StoryVariants>
                <StoryVariantRow label="Kinds">
                    <Slider v-model="range" class="slider-row-item" :max="100" aria-label="Range" />
                    <Slider
                        v-model="hue"
                        class="slider-row-item"
                        variant="spectrum"
                        :max="100"
                        :style="spectrumTrack"
                        aria-label="Spectrum"
                    />
                </StoryVariantRow>
                <StoryVariantRow label="Distribution">
                    <Slider v-model="scores" class="slider-row-item" :max="100" aria-label="Scores">
                        <template #plot="{ values }">
                            <span
                                v-for="bar in BARS"
                                :key="bar.at"
                                class="slider-bar"
                                :data-out="bar.at < values[0] || bar.at > values[1] || undefined"
                                :style="{ blockSize: bar.height }"
                            />
                        </template>
                    </Slider>
                </StoryVariantRow>
                <StoryVariantRow label="Stops">
                    <Slider v-model="colors" stops :min="1" :max="12" aria-label="Colors" />
                    <Slider
                        v-model="detail"
                        stops
                        :max="2"
                        :value-text="(value) => LEVELS[value]"
                        aria-label="Detail"
                    >
                        <template #word="{ value }">{{ LEVELS[value] }}</template>
                    </Slider>
                </StoryVariantRow>
            </StoryVariants>
        </template>

        <template #code>
            <StoryCode :code="snippet" />
        </template>
    </StoryPage>
</template>

<style scoped>
.slider-row-item {
    inline-size: 16rem;
}

.slider-bar {
    flex: 1;
    margin-inline: 1px;
    border-radius: 2px 2px 0 0;
    background: currentColor;
    transition: opacity var(--duration-fast) var(--ease-standard);
}

.slider-bar[data-out] {
    opacity: 0.3;
}
</style>
