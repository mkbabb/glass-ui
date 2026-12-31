<script setup lang="ts">
import { computed, ref } from "vue";
import { Circle, Sparkles } from "@lucide/vue";
import { Chip } from "@glass/components/chip";
import StoryPage from "../../chassis/page/StoryPage.vue";
import StoryStage from "../../chassis/stage/StoryStage.vue";
import StoryVariants from "../../chassis/variants/StoryVariants.vue";
import StoryVariantRow from "../../chassis/variants/StoryVariantRow.vue";
import StoryCode from "../../chassis/code/StoryCode.vue";
import ChipStage from "./chip.stage.vue";

// A removed chip has faded when it says so. Its seat stays empty for a pause, so nothing
// beside it moves, then the chip fades back.
const removed = ref<"draft" | "year" | null>(null);
let timer = 0;
function remove(which: "draft" | "year"): void {
    removed.value = which;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => (removed.value = null), 1600);
}

const schools = ref({ Elementary: true, Middle: true, High: false });
const allSchools = computed<boolean | "indeterminate">({
    get: () => {
        const on = Object.values(schools.value);
        return on.every(Boolean) ? true : on.some(Boolean) ? "indeterminate" : false;
    },
    set: (on) => {
        schools.value = { Elementary: on === true, Middle: on === true, High: on === true };
    },
});

const snippet = `<Chip v-model="fourier" selectable tone="var(--viz-fourier)">
    Fourier
</Chip>
<Chip removable remove-label="Remove filter" @remove="remove">
    Draft
</Chip>`;
</script>

<template>
    <StoryPage>
        <template #stage>
            <StoryStage size="fit">
                <ChipStage />
            </StoryStage>
        </template>

        <template #variants>
            <StoryVariants>
                <StoryVariantRow label="Kinds">
                    <Chip>Static</Chip>
                    <Chip action>Run</Chip>
                    <Chip selectable disabled>Disabled</Chip>
                    <span
                        class="chip-seat"
                        :data-removed="removed === 'draft' || undefined"
                        :inert="removed === 'draft'"
                    >
                        <Chip
                            removable
                            remove-label="Remove the draft filter"
                            @remove="remove('draft')"
                        >
                            Draft
                        </Chip>
                    </span>
                    <span
                        class="chip-seat"
                        :data-removed="removed === 'year' || undefined"
                        :inert="removed === 'year'"
                    >
                        <Chip
                            selectable
                            removable
                            remove-label="Remove 2024"
                            @remove="remove('year')"
                        >
                            2024
                        </Chip>
                    </span>
                </StoryVariantRow>
                <StoryVariantRow label="A group">
                    <Chip v-model="allSchools" selectable sign>Schools</Chip>
                    <Chip v-for="(_, name) in schools" :key="name" v-model="schools[name]" selectable>
                        {{ name }}
                    </Chip>
                </StoryVariantRow>
                <StoryVariantRow label="Shapes">
                    <Chip shape="cell">
                        <Circle class="size-5" aria-hidden="true" />
                        <span>Cell</span>
                    </Chip>
                    <Chip shape="icon" role="img" aria-label="Icon">
                        <Sparkles class="size-4" aria-hidden="true" />
                    </Chip>
                </StoryVariantRow>
            </StoryVariants>
        </template>

        <template #code>
            <StoryCode :code="snippet" />
        </template>
    </StoryPage>
</template>

<style scoped>
.chip-seat {
    display: inline-flex;
    transition: opacity var(--duration-fast) var(--ease-out);
}
.chip-seat[data-removed] {
    opacity: 0;
    transition: none;
}
</style>
