<script setup lang="ts">
import { ref } from "vue";
import { Bold, Italic, Underline } from "@lucide/vue";
import { Slider } from "@glass/components/slider";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import StoryPage from "../../chassis/page/StoryPage.vue";
import StoryStage from "../../chassis/stage/StoryStage.vue";
import StoryVariants from "../../chassis/variants/StoryVariants.vue";
import StoryVariantRow from "../../chassis/variants/StoryVariantRow.vue";
import StoryCode from "../../chassis/code/StoryCode.vue";
import ToggleStage from "./toggle.stage.vue";

const marks = ref<string[]>(["bold"]);

const spring = ref("smooth");
const SPRINGS = [
    { value: "smooth", name: "Smooth", settings: "0.5 s, damping 0.86" },
    { value: "snappy", name: "Snappy", settings: "0.3 s, damping 0.9" },
    { value: "bouncy", name: "Bouncy", settings: "0.6 s, damping 0.5" },
    { value: "gentle", name: "Gentle", settings: "0.9 s, damping 1" },
];

const light = ref("evening");
const LIGHTS = [
    { value: "evening", name: "Evening", settings: "Warm, all rooms" },
    { value: "reading", name: "Reading", settings: "Neutral, one lamp" },
];
const levels = ref<Record<string, number[]>>({ evening: [35], reading: [80] });

const reply = ref("yes");

const snippet = `<ToggleGroup v-model="view" type="single" aria-label="Calendar view">
    <ToggleGroupItem value="day">Day</ToggleGroupItem>
    <ToggleGroupItem value="week">Week</ToggleGroupItem>
    <ToggleGroupItem value="month">Month</ToggleGroupItem>
</ToggleGroup>

<!-- Tiles: options of more than one row -->
<ToggleGroup v-model="spring" type="single" shape="cell" aria-label="Spring" class="grid grid-cols-2">
    <ToggleGroupItem v-for="s in springs" :key="s.value" :value="s.value">
        <span>{{ s.name }}</span>
        <span class="text-caption text-muted-foreground">{{ s.settings }}</span>
    </ToggleGroupItem>
</ToggleGroup>`;
</script>

<template>
    <StoryPage>
        <template #stage>
            <StoryStage size="fit">
                <ToggleStage />
            </StoryStage>
        </template>

        <template #variants>
            <StoryVariants>
                <StoryVariantRow label="Multiple">
                    <ToggleGroup v-model="marks" type="multiple" aria-label="Text style">
                        <ToggleGroupItem value="bold" aria-label="Bold">
                            <Bold class="h-4 w-4" aria-hidden="true" />
                        </ToggleGroupItem>
                        <ToggleGroupItem value="italic" aria-label="Italic">
                            <Italic class="h-4 w-4" aria-hidden="true" />
                        </ToggleGroupItem>
                        <ToggleGroupItem value="underline" aria-label="Underline">
                            <Underline class="h-4 w-4" aria-hidden="true" />
                        </ToggleGroupItem>
                    </ToggleGroup>
                </StoryVariantRow>
                <StoryVariantRow label="Tiles">
                    <ToggleGroup v-model="spring" type="single" shape="cell" aria-label="Spring" class="grid w-full max-w-md grid-cols-2">
                        <ToggleGroupItem v-for="s in SPRINGS" :key="s.value" :value="s.value">
                            <span>{{ s.name }}</span>
                            <span class="text-caption text-muted-foreground">{{ s.settings }}</span>
                        </ToggleGroupItem>
                    </ToggleGroup>
                </StoryVariantRow>
                <StoryVariantRow label="Tiles with a slider">
                    <ToggleGroup v-model="light" type="single" shape="cell" aria-label="Lighting" class="grid w-full max-w-md">
                        <div v-for="l in LIGHTS" :key="l.value" class="grid grid-cols-2 items-center gap-3">
                            <ToggleGroupItem :value="l.value">
                                <span>{{ l.name }}</span>
                                <span class="text-caption text-muted-foreground">{{ l.settings }}</span>
                            </ToggleGroupItem>
                            <Slider v-model="levels[l.value]" :min="0" :max="100" :aria-label="`${l.name} brightness`" />
                        </div>
                    </ToggleGroup>
                </StoryVariantRow>
                <StoryVariantRow label="One line">
                    <ToggleGroup v-model="reply" type="single" shape="line" aria-label="Reply" class="w-56">
                        <ToggleGroupItem value="yes">Accepts, with a guest and children</ToggleGroupItem>
                        <ToggleGroupItem value="no">Declines</ToggleGroupItem>
                    </ToggleGroup>
                </StoryVariantRow>
                <StoryVariantRow label="States">
                    <ToggleGroup model-value="eu" type="single" invalid aria-label="Region">
                        <ToggleGroupItem value="us">US</ToggleGroupItem>
                        <ToggleGroupItem value="eu">EU</ToggleGroupItem>
                    </ToggleGroup>
                    <ToggleGroup model-value="fast" type="single" disabled aria-label="Speed">
                        <ToggleGroupItem value="fast">Fast</ToggleGroupItem>
                        <ToggleGroupItem value="slow">Slow</ToggleGroupItem>
                    </ToggleGroup>
                </StoryVariantRow>
            </StoryVariants>
        </template>

        <template #code>
            <StoryCode :code="snippet" />
        </template>
    </StoryPage>
</template>
