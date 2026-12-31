<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from "vue";
import { css, onTheme, readGround, sameGround, solveInks, type GroundColours, type GroundInks } from "../grounds/law";
import type { Fit } from "./groundField";
import { LINK_SPACINGS } from "./evenField";
import { spacedField, stillEdges, type StillPoint } from "./stillField";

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
   hairlines, both `non-scaling-stroke`, so neither thickens with the box.

   Given a `spacing`, it is the live field held still: the places are thinned to that many px,
   in the order given, and drawn in the box's own px, three sizes of dot as filled circles, in
   the inks the ground law gives (`../grounds/law`). It then needs its box, so it paints once
   mounted, and again when the box or the theme changes. */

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
        /** How the field meets its box: whole (`meet`), filled and cropped (`slice`), or stretched to its shape (`fill`). */
        fit?: Fit;
        /** Px between places. A place stays if none kept before it stands within this. */
        spacing?: number;
    }>(),
    { link: 0.045, degree: 3, fit: "meet" },
);

const field = computed(() => stillEdges(props.nodes, props.aspect, props.link, props.degree));
const ratio = computed(() => (props.fit === "fill" ? "none" : `xMidYMid ${props.fit}`));

const svg = useTemplateRef<SVGSVGElement>("svg");
const box = ref({ w: 0, h: 0, dot: 4 });
const inks = ref<{ ink: string; at: GroundInks } | null>(null);
const spaced = computed(() =>
    props.spacing && box.value.w && inks.value
        ? spacedField(props.nodes, {
              ...box.value,
              spacing: props.spacing,
              reach: LINK_SPACINGS * props.spacing,
              degree: props.degree,
              aspect: props.aspect,
              fit: props.fit,
          })
        : null,
);
let gone: (() => void)[] = [];
const drop = (): void => gone.splice(0).forEach((run) => run());
function hear(): void {
    drop();
    const el = svg.value;
    const host = el?.parentElement;
    if (!props.spacing || !el || !host) return;
    let last: GroundColours | null = null;
    const read = (): void => {
        const c = readGround(host);
        if (!sameGround(last, c)) inks.value = { ink: css(c.ink), at: solveInks(c) };
        last = c;
        const dot = Number.parseFloat(getComputedStyle(el).getPropertyValue("--constellation-node-size"));
        box.value = { ...box.value, dot: dot || 4 };
    };
    read();
    const { width: w, height: h } = el.getBoundingClientRect();
    box.value = { ...box.value, w, h };
    gone.push(onTheme(read));
    if (typeof ResizeObserver === "undefined") return;
    const sizes = new ResizeObserver(([entry]) => {
        const { width, height } = entry!.contentRect;
        if (width !== box.value.w || height !== box.value.h) box.value = { ...box.value, w: width, h: height };
    });
    sizes.observe(el);
    gone.push(() => sizes.disconnect());
}
onMounted(hear);
watch(() => !!props.spacing, hear, { flush: "post" });
onBeforeUnmount(drop);
</script>

<template>
    <svg
        v-if="spacing"
        ref="svg"
        data-slot="still-constellation"
        class="still-constellation"
        aria-hidden="true"
        focusable="false"
    >
        <template v-if="spaced && inks">
            <path
                v-for="(d, k) in spaced.links"
                :key="`l${k}`"
                :d="d"
                fill="none"
                :stroke="inks.ink"
                :stroke-opacity="(inks.at.link * (k + 0.5)) / spaced.links.length"
            />
            <path
                v-for="(d, k) in spaced.dots"
                :key="`d${k}`"
                :d="d"
                :fill="inks.ink"
                :fill-opacity="inks.at.node[k]"
            />
        </template>
    </svg>
    <svg
        v-else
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
