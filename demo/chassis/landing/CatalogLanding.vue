<script setup lang="ts">
// `/`: the front door. One title scene, "Glass" behind the Blob and "UI" in front of
// it, the Blob trailing the page as the catalog rises under it; one line; a card per
// section. The heading takes no route label: a view-transition name on it would make
// it a stacking context, and both words would land on one side of the Blob.
import { Blob } from "@glass/components/blob";
import SectionPreviewCard from "./SectionPreviewCard.vue";
import { CATEGORIES } from "../../stories/manifest";
import { resolveCategoryTile } from "./storyTile";
import { useDepthBlob } from "../depth/depth-blob";

const blob = useDepthBlob();
</script>

<template>
    <article class="optical-bench w-full">
        <div class="story-hero">
            <header class="depth landing-scene" data-depth-scene="title" data-story-header>
                <h1 data-story-title class="depth-title"><span data-depth="behind">Glass</span> <span data-depth="front">UI</span></h1>
                <Blob data-depth="figure" data-depth-lag class="depth-blob" :color="blob.color.value" :config="blob.config.value" />
            </header>
            <p class="story-hero-lede">Warm glass components, each shown live.</p>
            <section aria-label="Component categories" class="story-card-grid">
                <SectionPreviewCard
                    v-for="category in CATEGORIES"
                    :key="category.id"
                    :to="`/${category.id}`"
                    :title="category.title"
                    :tile="resolveCategoryTile(category)"
                />
            </section>
        </div>
    </article>
</template>

<style scoped>
/* The scene is 62.5 % of its width tall; the width is capped to keep it in one view.
   It is sized, not stretched: its auto margins centre it, and a container sized by its
   content would be zero wide. */
.landing-scene {
    inline-size: 100%;
    max-inline-size: 72rem;
    min-block-size: 100svh;
    margin-inline: auto;
}
</style>
