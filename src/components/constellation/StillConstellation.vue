<script setup lang="ts">
import { computed } from "vue";
import { stillEdges, type StillPoint } from "./stillField";

/* StillConstellation: real positions and the hairlines between near neighbours, painted
   once as one SVG.

   It is the constellation's still register: no canvas, no GPU context, no frame loop, no
   transition and no pointer response. It draws places and proximity, nothing else, and
   it is decorative (`aria-hidden`). The edges follow the live lattice's falloff law
   (`edgeAlpha`), capped at `degree` a point and bucketed into three paths, so the DOM is
   four paths whatever the point count.

   The ink is the host's. Edges take `--constellation-edge`, else the host's text colour,
   so a host dims the hairlines with its own `color`; the buckets' weights multiply that
   ink and nothing else. Nodes take `--constellation-node`, which the root sets to the live
   lattice's node tone in both schemes. Nodes are 2.5 px round caps and edges 1 px
   hairlines, both `non-scaling-stroke`, so neither thickens with the box. */

const props = withDefaults(
    defineProps<{
        /** The points, in the unit square. */
        nodes: readonly StillPoint[];
        /** The field's own width over its height. */
        aspect: number;
        /** The link reach, as a share of the width. */
        link?: number;
        /** The most hairlines one point keeps, nearest first, so a dense cluster reads
            as a mesh rather than a knot. */
        degree?: number;
        /** How the field meets its box: whole (`meet`) or filled and cropped (`slice`). */
        fit?: "meet" | "slice";
    }>(),
    { link: 0.045, degree: 3, fit: "meet" },
);

const field = computed(() => stillEdges(props.nodes, props.aspect, props.link, props.degree));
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
@layer components.glass {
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
