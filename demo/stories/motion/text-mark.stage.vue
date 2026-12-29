<script setup lang="ts">
// Text Mark's stage: the underline, its clear seat and the highlight, each on a line of
// real text. The first line sits two type rungs up and the rest one, so the mark is seen
// holding its proportion.
import { TextMark } from "@glass/components/text-mark";
</script>

<template>
    <div class="text-mark-stage">
        <div class="text-mark-line text-mark-line-lg">
            Who <TextMark>pays in</TextMark> gets connected
        </div>
        <div class="text-mark-line">
            Schools listed <TextMark seat="clear">by program</TextMark>
        </div>
        <div class="text-mark-line">
            The part that <TextMark shape="highlight">really matters</TextMark>
        </div>
    </div>
</template>

<style scoped>
.text-mark-stage {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    font-family: var(--font-display);
    color: var(--foreground);
}

.text-mark-line {
    font-size: calc(var(--type-body) * 1.618);
    line-height: 1.2;
}

.text-mark-line-lg {
    font-size: calc(var(--type-body) * 2.618);
    line-height: 1.05;
}

@container (inline-size < 34rem) {
    .text-mark-line {
        font-size: calc(var(--type-body) * 1.272);
    }
    .text-mark-line-lg {
        font-size: calc(var(--type-body) * 1.618);
    }
}

@container (inline-size < 22rem) {
    .text-mark-stage {
        gap: 0.75rem;
    }
    .text-mark-line {
        font-size: var(--type-body);
    }
    .text-mark-line-lg {
        font-size: calc(var(--type-body) * 1.272);
    }
}
</style>
