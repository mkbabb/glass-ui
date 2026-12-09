<script setup lang="ts">
// Depth's stage: the three placements of the depth sheet on glass's own pieces. A title
// behind and in front of a Blob, a figure with its caption on a plate, and a stage with
// its name behind the instrument and its value on it. The page writes where each scene
// sits; the sheet places everything inside one.
import { computed } from "vue";
import { Blob } from "@glass/components/blob";
import { Card } from "@glass/components/card";
import { useDepthBlob } from "../../chassis/depth/depth-blob";

export type DepthTravel = "set" | "half" | "still";

const props = withDefaults(defineProps<{ travel?: DepthTravel }>(), { travel: "set" });

// "half" lowers the lag, and the room with it. "still" is the form reduced motion shows:
// the room is kept, so the scene is as tall as it is with the travel, and nothing moves.
const sceneStyle = computed(() => (props.travel === "half" ? { "--depth-lag": "0.0625" } : undefined));
const blob = useDepthBlob();

// The stand-in instrument (glass ships none): a ring whose arc is the value.
const mbps = 412;
const R = 46;
const C = 2 * Math.PI * R;
</script>

<template>
    <div class="depth-stage" :data-travel="travel">
        <header class="depth depth-stage-title" data-depth-scene="title" :style="sceneStyle">
            <h2 class="depth-title"><span data-depth="behind">Liquid</span> <span data-depth="front">glass</span></h2>
            <Blob data-depth="figure" data-depth-lag class="depth-blob" :color="blob.color.value" :config="blob.config.value" />
        </header>

        <p class="depth-stage-prose">
            Body text sits at the page's own rate. One layer per scene trails the page as it
            scrolls, and never the words.
        </p>

        <figure class="depth depth-stage-figure" data-depth-scene="caption" :style="sceneStyle">
            <div data-depth="figure" class="depth-stage-frame">
                <div data-depth-lag="within" class="depth-stage-picture" role="img" aria-label="Slate blue light over a sand ground." />
            </div>
            <Card as="figcaption" data-depth="front" surface="opaque" class="depth-stage-caption">
                The picture trails inside its frame; the frame and this caption hold still.
            </Card>
        </figure>

        <section class="depth" data-depth-scene="stage" :style="sceneStyle" aria-labelledby="depth-stage-word">
            <h2 id="depth-stage-word" data-depth="behind" class="depth-title">download</h2>
            <svg data-depth="figure" class="depth-stage-dial" viewBox="0 0 100 100" aria-hidden="true">
                <circle class="depth-stage-dial-face" cx="50" cy="50" :r="R" />
                <circle class="depth-stage-dial-track" cx="50" cy="50" :r="R" />
                <circle
                    class="depth-stage-dial-arc"
                    cx="50"
                    cy="50"
                    :r="R"
                    :stroke-dasharray="`${C * (mbps / 1000)} ${C}`"
                    transform="rotate(-90 50 50)"
                />
            </svg>
            <p data-depth="front" class="depth-title">{{ mbps }} <abbr title="megabits per second">Mbps</abbr></p>
        </section>
    </div>
</template>

<style scoped>
.depth-stage {
    inline-size: 100%;
    padding-block: var(--sp-6);
}
/* "still": what reduced motion shows. The layer does not run and the picture fills its
   window; the scene keeps its room, which reads the lag, not the travel. */
.depth-stage[data-travel="still"] [data-depth-lag] {
    animation: none;
}
.depth-stage[data-travel="still"] .depth {
    --depth-travel: 0px;
}
.depth-stage-title {
    max-inline-size: 72rem;
    min-block-size: 100svh;
    margin-inline: auto;
}
.depth-stage-prose {
    max-inline-size: var(--measure-prose);
    margin: var(--sp-8) auto;
    padding-inline: var(--sp-4);
}
.depth-stage-figure {
    max-inline-size: min(44rem, 100% - 2rem);
    margin: 0 auto var(--sp-8);
}
.depth-stage-frame {
    border-radius: var(--radius-card, 1.25rem);
}
.depth-stage-picture {
    background:
        radial-gradient(60% 45% at 30% 28%, oklch(0.62 0.07 250), transparent),
        radial-gradient(70% 50% at 70% 85%, oklch(0.82 0.06 75), transparent),
        linear-gradient(170deg, oklch(0.5 0.06 255), oklch(0.78 0.05 80));
}
.depth-stage-caption {
    padding: 0.75rem 1rem;
}
.depth-stage-dial-face {
    fill: var(--card);
}
.depth-stage-dial-track {
    fill: none;
    stroke: color-mix(in oklab, var(--foreground) 14%, transparent);
    stroke-width: 6;
}
.depth-stage-dial-arc {
    fill: none;
    stroke: var(--primary);
    stroke-width: 6;
    stroke-linecap: round;
}
</style>
