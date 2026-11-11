<script setup lang="ts">
// The marks: the rule and the band set with the type, the strike and the ring by hand.
import { ref } from "vue";
import StoryPage from "../../chassis/page/StoryPage.vue";
import StorySection from "../../chassis/section/StorySection.vue";
import { Button } from "@glass/components/button";
import { HandMark } from "@glass/components/handmark";

const drawn = ref<{ play: () => void } | null>(null);
function replay() {
    drawn.value?.play();
}
</script>

<template>
    <StoryPage>
        <!-- Three rungs of the one type ladder, so the mark can be seen holding its
             proportion rather than asserted to. -->
        <StorySection
            heading="The marks"
            label="underline"
            blurb="A straight rule under the phrase that is the subject, exactly as wide as the words, broken where a descender drops through it. The words stay real, selectable text."
        >
            <div
                class="paper-grain-overlay flex flex-col gap-5 rounded-card border bg-card p-5 font-display text-foreground"
            >
                <p class="text-[calc(var(--type-body)*2.618)] leading-[1.05]">
                    Who <HandMark>pays in</HandMark> gets connected
                </p>
                <p class="text-[calc(var(--type-body)*1.618)] leading-[1.2]">
                    Who <HandMark>pays in</HandMark> gets connected
                </p>
                <p class="text-[var(--type-body)] leading-[1.5]">
                    Who <HandMark>pays in</HandMark> gets connected
                </p>
            </div>
        </StorySection>

        <StorySection
            label="strike"
            blurb="A line drawn through a word, the way you would cross one out by hand. The struck words are marked up as struck, so the meaning survives without the mark."
        >
            <div
                class="paper-grain-overlay rounded-card border bg-card p-5 font-display text-foreground"
            >
                <p class="text-[calc(var(--type-body)*1.618)] leading-[1.2]">
                    The deadline is <HandMark shape="strike">Friday</HandMark> Monday
                </p>
            </div>
        </StorySection>

        <StorySection
            label="circle"
            blurb="A loose, overshooting loop around a word — the way a hand circles the number that matters. Circle a word, not a phrase: past a word or two the gesture stops reading as a circle."
        >
            <div
                class="paper-grain-overlay rounded-card border bg-card p-5 font-display text-foreground"
            >
                <p class="text-[calc(var(--type-body)*1.618)] leading-[1.2]">
                    Up <HandMark shape="circle">threefold</HandMark> since spring
                </p>
            </div>
        </StorySection>

        <StorySection
            label="highlight"
            blurb="A flat band behind one phrase, in the page's focal ink at a light strength. The text over it keeps its own colour."
        >
            <div
                class="paper-grain-overlay flex flex-col gap-3 rounded-card border bg-card p-5 font-display text-foreground"
            >
                <p class="text-[calc(var(--type-body)*1.618)] leading-[1.2]">
                    The part that
                    <HandMark shape="highlight">Hpqjy really matters</HandMark>
                    here
                </p>
                <p class="text-[calc(var(--type-body)*1.618)] leading-[1.2]">
                    Any colour:
                    <HandMark shape="highlight" color="oklch(0.62 0.17 18)">a route's own ink</HandMark>
                </p>
            </div>
        </StorySection>

        <StorySection
            label="set in IBM Plex Sans"
            blurb="The rule reads the face it sits under, so it seats the same distance below the baseline in any font. It is never wider than the words, and a wrapped phrase gets one rule per line."
        >
            <div
                data-story="plex"
                class="hm-plex paper-grain-overlay flex flex-col gap-5 rounded-card border bg-card p-5 text-foreground"
            >
                <p data-size="28">
                    Funding by <HandMark>school year</HandMark> since 2016
                </p>
                <p data-size="42">
                    Who holds the <HandMark>total</HandMark>
                </p>
                <p data-size="64">
                    The <HandMark>share</HandMark> rose
                </p>
                <p data-wrap>
                    <HandMark>connected schools</HandMark>
                </p>
                <p data-band>
                    Most of the money went to
                    <HandMark shape="highlight">fiber construction</HandMark>
                    in rural districts.
                </p>
            </div>
        </StorySection>

        <StorySection
            label="the draw"
            blurb="Each mark draws in once, left to right, when it scrolls into view, then holds still. Replay it whenever you like."
        >
            <div
                class="paper-grain-overlay flex flex-col gap-5 rounded-card border bg-card p-5"
            >
                <p
                    class="font-display text-[calc(var(--type-body)*2.618)] leading-[1.05] text-foreground"
                >
                    A <HandMark ref="drawn">drawn</HandMark> line
                </p>
                <div>
                    <Button @click="replay">Replay</Button>
                </div>
            </div>
        </StorySection>
    </StoryPage>
</template>

<style>
/* The demo's own copy of the packaged Plex face (`styles/font-files` ships it to
   consumers), so this story can show the rule under a second face. */
@font-face {
    font-family: "IBM Plex Sans";
    font-style: normal;
    font-weight: 100 700;
    font-display: swap;
    src: url("@glass/fonts/ibm-plex-sans/ibm-plex-sans-latin.woff2") format("woff2");
}
.hm-plex {
    font-family: "IBM Plex Sans", system-ui, sans-serif;
}
/* The rule is measured at fixed pixel sizes, so these specimens are set in px. */
.hm-plex [data-size="28"] { font-size: 28px; line-height: 1.15; }
.hm-plex [data-size="42"] { font-size: 42px; line-height: 1.1; }
.hm-plex [data-size="64"] { font-size: 64px; line-height: 1.05; }
.hm-plex [data-wrap] { max-width: 9ch; font-size: 42px; line-height: 1.1; }
.hm-plex [data-band] { font-size: 22px; line-height: 1.5; }
</style>
