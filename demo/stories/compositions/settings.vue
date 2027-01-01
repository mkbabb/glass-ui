<script setup lang="ts">
import StoryPage from "../../chassis/page/StoryPage.vue";
import StoryStage from "../../chassis/stage/StoryStage.vue";
import StoryCode from "../../chassis/code/StoryCode.vue";
import SettingsStage from "./settings.stage.vue";

const snippet = `const tabs = [
    { value: "alerts", label: "Alerts", controls: "settings" },
    { value: "reading", label: "Reading", controls: "settings" },
];

<Card>
    <CardContent>
        <SegmentedTabs v-model="tab" :options="tabs" variant="underline" aria-label="Settings" />
        <div id="settings" role="tabpanel" aria-label="Settings">
            <LabeledSwitch v-model="emailAlerts" label="Email alerts" layout="horizontal" />
            <LabeledSwitch v-model="digest" label="Weekly digest" layout="horizontal" />
        </div>
    </CardContent>
</Card>`;
</script>

<template>
    <StoryPage>
        <template #stage>
            <StoryStage size="tall">
                <SettingsStage />
            </StoryStage>
        </template>

        <template #code>
            <StoryCode :code="snippet" />
        </template>
    </StoryPage>
</template>
