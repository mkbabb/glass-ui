<script setup lang="ts">
import { computed } from "vue";
import { sampleEvenly, stillEdges, type StillPoint } from "./stillField";

/* StillConstellation — real positions and the hairlines between near neighbours,
   painted once as one SVG.

   It is the constellation's STILL register: no canvas, no GPU context, no frame loop,
   no pointer response. It is not a data-graph renderer either: it draws places and
   proximity, nothing else, and it is decorative (`aria-hidden`). The edges follow the
   same falloff law as the live lattice (`edgeAlpha`), capped at `degree` per point,
   bucketed into three paths, so
   the DOM is four paths whatever the point count.

   Colour comes from `--constellation-node` and `--constellation-edge` (both default to
   `currentColor`); the consumer dims them to texture. Nodes are 2.5 px round caps and
   edges 1 px hairlines, both `non-scaling-stroke`, so neither thickens with the box. */

const props = withDefaults(
    defineProps<{
        /** The points, in the unit square. */
        nodes: readonly StillPoint[];
        /** The field's own width / height. */
        aspect: number;
        /** The link reach, as a fraction of the width. */
        link?: number;
        /** The most hairlines one point keeps, nearest first, so a dense cluster reads
            as a mesh rather than a knot. */
        degree?: number;
        /** How the field meets its box: whole (`meet`) or filled and cropped (`slice`). */
        fit?: "meet" | "slice";
        /** The most points drawn. Given more, the field samples them evenly. The paint
            is one svg and four paths whatever the count; the cap bounds the edge scan
            and the path length. */
        maxNodes?: number;
    }>(),
    { link: 0.045, degree: 3, fit: "meet" },
);

const field = computed(() =>
    stillEdges(sampleEvenly(props.nodes, props.maxNodes), props.aspect, props.link, props.degree),
);
const ratio = computed(() => `xMidYMid ${props.fit}`);
</script>

<template>
    <svg
        data-slot="still-constellation"
        class="still-constellation"
        :viewBox="`0 0 ${field.width} ${field.height}`"
        :preserveAspectRatio="ratio"
        aria-hidden="true"
        focusable="false"
    >
        <path
            v-for="(d, k) in field.edges"
            :key="k"
            :d="d"
            :stroke-opacity="field.weights[k]"
            class="still-constellation__edges"
        />
        <path :d="field.nodes" class="still-constellation__nodes" />
    </svg>
</template>

<style scoped>
@layer components {
    .still-constellation {
        display: block;
        inline-size: 100%;
        block-size: 100%;
        overflow: visible;
        pointer-events: none;
    }
    .still-constellation__edges {
        fill: none;
        stroke: var(--constellation-edge, currentColor);
        stroke-width: 1;
        vector-effect: non-scaling-stroke;
    }
    .still-constellation__nodes {
        fill: none;
        stroke: var(--constellation-node, currentColor);
        stroke-width: 2.5;
        stroke-linecap: round;
        vector-effect: non-scaling-stroke;
    }
}
</style>
