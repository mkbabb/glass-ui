<script setup lang="ts">
import { ref } from "vue";
import {
    SegmentedTabs,
    type SegmentedTabOption,
    type SegmentedTabsOrientation,
} from "@glass/components/tabs";
import StoryPage from "../../chassis/page/StoryPage.vue";
import StoryStage from "../../chassis/stage/StoryStage.vue";
import StageSwap from "../../chassis/variants/StageSwap.vue";
import StoryVariants from "../../chassis/variants/StoryVariants.vue";
import StoryVariantRow from "../../chassis/variants/StoryVariantRow.vue";
import StoryCode from "../../chassis/code/StoryCode.vue";
import TabsStage from "./tabs.stage.vue";

const orientation = ref<SegmentedTabsOrientation>("horizontal");

const doc = ref("notes");
const DOCS: SegmentedTabOption[] = [
    { label: "Notes", value: "notes", controls: "tabs-story-doc" },
    { label: "Specs", value: "specs", controls: "tabs-story-doc" },
    { label: "Logs", value: "logs", controls: "tabs-story-doc" },
];
const DOC_TEXT: Record<string, string> = {
    notes: "Three notes from this week.",
    specs: "Two specs, one in review.",
    logs: "The last run finished at 9:40.",
};

const snippet = `<script setup lang="ts">
import { ref } from "vue";
import { SegmentedTabs } from "@mkbabb/glass-ui/tabs";

const view = ref("grid");
const views = [
    { label: "Grid", value: "grid" },
    { label: "List", value: "list" },
];

const doc = ref("notes");
const docs = [
    { label: "Notes", value: "notes", controls: "doc-panel" },
    { label: "Specs", value: "specs", controls: "doc-panel" },
];
<\/script>

<template>
    <SegmentedTabs v-model="view" :options="views" aria-label="View" />

    <!-- Tabs: each option names the panel it shows -->
    <SegmentedTabs v-model="doc" :options="docs" variant="underline" aria-label="Document" />
    <div id="doc-panel" role="tabpanel" aria-label="Document">…</div>
</template>`;
</script>

<template>
    <StoryPage>
        <template #stage>
            <StoryStage size="fit">
                <StageSwap :swap-key="orientation">
                    <TabsStage :orientation="orientation" />
                </StageSwap>
            </StoryStage>
        </template>

        <template #variants>
            <StoryVariants>
                <StoryVariantRow
                    v-model="orientation"
                    label="Orientation"
                    :options="[
                        { value: 'horizontal', label: 'Horizontal' },
                        { value: 'vertical', label: 'Vertical' },
                    ]"
                />
                <StoryVariantRow label="Underline">
                    <div class="flex flex-col gap-2">
                        <SegmentedTabs
                            v-model="doc"
                            :options="DOCS"
                            variant="underline"
                            aria-label="Document"
                        />
                        <p id="tabs-story-doc" role="tabpanel" aria-label="Document" class="text-small text-muted-foreground">
                            {{ DOC_TEXT[doc] }}
                        </p>
                    </div>
                </StoryVariantRow>
            </StoryVariants>
        </template>

        <template #code>
            <StoryCode :code="snippet" />
        </template>
    </StoryPage>
</template>
