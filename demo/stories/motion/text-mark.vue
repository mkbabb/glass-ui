<script setup lang="ts">
import StoryPage from "../../chassis/page/StoryPage.vue";
import StoryStage from "../../chassis/stage/StoryStage.vue";
import StoryCode from "../../chassis/code/StoryCode.vue";
import TextMarkStage from "./text-mark.stage.vue";

const snippet = `<script setup lang="ts">
import { TextMark } from "@mkbabb/glass-ui/text-mark";
<\/script>

<template>
    <p>Who <TextMark>pays in</TextMark> gets connected</p>
    <p>The part that <TextMark shape="highlight">really matters</TextMark></p>
</template>`;
</script>

<template>
    <StoryPage>
        <template #stage>
            <StoryStage size="fit">
                <TextMarkStage />
            </StoryStage>
        </template>

        <template #code>
            <StoryCode :code="snippet" />
        </template>
    </StoryPage>
</template>
