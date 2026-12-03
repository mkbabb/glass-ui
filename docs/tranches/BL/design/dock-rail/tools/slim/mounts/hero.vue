<script setup lang="ts">
// The carousel lane's hero page (design/carousel/tools/app-extra/mounts/carousel-hero.vue),
// cut to its two contents: ?c=hero&content=webp|none. Atlas's home deck on glass's own
// Carousel: projection travel, v-model:active shared with PagerDots, a static pill dock with
// previous, the dots and next, the split layout from a 56rem stage.
import { ref } from "vue";
import { ChevronLeft, ChevronRight } from "@lucide/vue";
import { Carousel, CarouselContent, CarouselItem } from "@glass/components/carousel";
import { PagerDots } from "@glass/components/pager-dots";
import { GlassDock } from "@glass/components/dock";
import { Button } from "@glass/components/button";

const q = new URLSearchParams(location.search);
const content = q.get("content") === "none" ? "none" : "webp";
const projection = "travel";
const N = 8;
const imgs = import.meta.glob("../carousel-img/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const urls = Object.keys(imgs).sort().map((k) => imgs[k]!);
const slides = Array.from({ length: N }, (_, i) => ({ i, hue: 20 + i * 40, src: urls.length ? urls[i % urls.length] : "" }));
const active = ref(0);
</script>

<template>
    <div class="hero-stage" data-testid="hero-stage" data-ready :data-content="content">
        <Carousel
            v-model:active="active"
            aria-label="Dashboards"
            :projection="projection"
            class="hero-stage__carousel"
            data-testid="hero-carousel"
        >
            <template #default="{ deck }">
                <CarouselContent class="hero-stage__strip">
                    <CarouselItem v-for="s in slides" :key="s.i" :index="s.i" :label="`Slide ${s.i + 1}`">
                        <div class="hero-frame" :style="{ background: `hsl(${s.hue} 45% 90%)` }">
                            <img
                                v-if="content === 'webp'"
                                class="hero-img"
                                :src="s.src"
                                width="2880"
                                height="1800"
                                :loading="s.i === 0 ? 'eager' : 'lazy'"
                                :fetchpriority="s.i === 0 ? 'high' : 'auto'"
                                decoding="async"
                                alt=""
                            />
                            <span v-else class="hero-num">{{ s.i + 1 }}</span>
                        </div>
                    </CarouselItem>
                </CarouselContent>

                <div class="hero-stage__side">
                    <p class="hero-stage__caption">Slide {{ active + 1 }} of {{ N }}</p>
                    <div class="hero-stage__dock-row">
                        <GlassDock
                            orientation="horizontal"
                            :collapse="false"
                            backdrop-mode="static"
                            shape="pill"
                            fit-content
                            class="hero-stage__dock"
                            data-testid="hero-dock"
                        >
                            <Button
                                emphasis="quiet"
                                icon-only
                                aria-label="Previous"
                                class="hero-stage__chevron"
                                :disabled="!deck.canPrev.value"
                                data-testid="hero-prev"
                                @click="deck.prev()"
                            >
                                <ChevronLeft class="size-4" aria-hidden="true" />
                            </Button>
                            <PagerDots
                                v-model:active="active"
                                :count="slides.length"
                                :ring="false"
                                aria-label="Choose a slide"
                            />
                            <Button
                                emphasis="quiet"
                                icon-only
                                aria-label="Next"
                                class="hero-stage__chevron"
                                :disabled="!deck.canNext.value"
                                data-testid="hero-next"
                                @click="deck.next()"
                            >
                                <ChevronRight class="size-4" aria-hidden="true" />
                            </Button>
                        </GlassDock>
                    </div>
                </div>
            </template>
        </Carousel>
    </div>
</template>

<style scoped>
.hero-stage {
    container: hero-stage / inline-size;
    min-inline-size: 0;
    max-inline-size: 1240px;
    margin-inline: auto;
}
.hero-stage :deep(.hero-stage__strip) {
    --carousel-gutter: 2rem;
}
.hero-frame {
    color: inherit;
    display: grid;
    place-items: center;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    border-radius: 12px;
    border: 1px solid rgb(0 0 0 / 0.12);
}
.hero-img {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    object-fit: contain;
}
.hero-num {
    font: 600 4rem/1 ui-sans-serif, system-ui;
    opacity: 0.5;
}
.hero-stage__side {
    display: grid;
    gap: 1rem;
    padding-block-start: 0.75rem;
}
.hero-stage__caption {
    margin: 0;
    font: 600 1.1rem/1.3 ui-sans-serif, system-ui;
}
.hero-stage__dock-row {
    display: grid;
    justify-items: center;
}
@container hero-stage not (min-width: 56rem) {
    .hero-stage__chevron {
        display: none;
    }
}
@container hero-stage (min-width: 56rem) {
    .hero-stage__carousel {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 13rem;
        grid-template-rows: auto auto;
        column-gap: 1.75rem;
        row-gap: 1rem;
    }
    .hero-stage :deep(.hero-stage__strip) {
        grid-area: 1 / 1 / 2 / 2;
        min-inline-size: 0;
    }
    .hero-stage__side {
        display: contents;
    }
    .hero-stage__caption {
        grid-area: 1 / 2 / 2 / 3;
        align-self: start;
    }
    .hero-stage__dock-row {
        grid-area: 2 / 1 / 3 / 2;
    }
}
</style>
