<script setup lang="ts">
import "./styles.css";
import { onBeforeUnmount, onMounted } from "vue";
import { cn } from "../_shared/class-names";
import { useCarousel } from "./useCarousel";
import type { WithClassAsProps } from "./types";

/* CarouselContent — the strip, on the platform's own scroll-snap.
   There is no track transform here and no engine holding one: the members ARE the
   scroll content, `scroll-snap-type: … mandatory` is the snap, and the inertia is
   the platform's. `scroll-snap-stop: always` is what keeps a fast flick from
   skipping three members — a tween engine has to re-implement that, and does not.

   ONE ELEMENT, not two. The engine required a viewport whose ONLY child was a
   track it could transform; nothing transforms a track any more, so the strip
   scrolls and lays out the members itself and the wrapper is gone.

   THE PROJECTION RUNS ON TWO CLOCKS (LAW 1), both in the stylesheet. The SCALE is a
   function of the scroll position, so the platform draws it from a view timeline;
   nothing here writes per scroll frame (a scale written per frame made WebKit snap a
   trackpad scroll back). The OPACITY is a CSS transition on `[data-state]`, a fired
   clock on a governed spring.

   NO INTERIOR LAG. The content rides its member. A lag written from the scroll's
   velocity swung its whole ceiling in one frame and stepped the content backwards
   against its member through every settle.

   THE PARTICIPATION FLAG (I4b / #29). In `"window"` projection only the ACTIVE
   member projects and the neighbours do not move. */

const props = defineProps<WithClassAsProps>();

const { viewport, setCount, orientation, projection } = useCarousel();

let observer: MutationObserver | null = null;

function members(): HTMLElement[] {
    const el = viewport.value;
    return el ? (Array.from(el.children) as HTMLElement[]) : [];
}

function syncCount(): void {
    setCount(members().length);
}

onMounted(() => {
    syncCount();
    const el = viewport.value;
    if (el && typeof MutationObserver !== "undefined") {
        observer = new MutationObserver(syncCount);
        observer.observe(el, { childList: true });
    }
});
onBeforeUnmount(() => {
    observer?.disconnect();
    observer = null;
});
</script>

<template>
    <div
        ref="viewport"
        data-slot="carousel-content"
        :data-orientation="orientation"
        :data-projection="projection"
        :class="cn('carousel-strip', props.class)"
    >
        <slot />
    </div>
</template>
