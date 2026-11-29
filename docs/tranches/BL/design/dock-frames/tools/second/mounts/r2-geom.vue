<script setup lang="ts">
// Eight folded docks: summary empty or filled, horizontal or vertical, pill or rounded,
// each with a persistent seat. The probe reads their boxes on both trees; the trace
// presses DOM insertions against them.
import { GlassDock, DockControl } from "@glass/components/dock";
import { Home, Search, Star } from "@lucide/vue";

const CELLS = (["horizontal", "vertical"] as const).flatMap((orientation) =>
    (["pill", "rounded"] as const).flatMap((shape) =>
        [false, true].map((filled) => ({ orientation, shape, filled, id: `${orientation}-${shape}-${filled ? "filled" : "empty"}` })),
    ),
);
</script>

<template>
    <div class="r2-geom" data-r2-ready>
        <div v-for="c in CELLS" :key="c.id" class="r2-cell">
            <GlassDock
                :orientation="c.orientation"
                :shape="c.shape"
                collapse="closed"
                collapsed-label="Open"
                :aria-label="c.id"
                :data-testid="`r2-geom-${c.id}`"
            >
                <template #persistent>
                    <DockControl aria-label="Home" data-testid="r2-pers"><Home aria-hidden="true" /></DockControl>
                </template>
                <template v-if="c.filled" #collapsed>
                    <Star class="h-4 w-4" aria-hidden="true" />
                </template>
                <DockControl aria-label="Search"><Search aria-hidden="true" /></DockControl>
                <DockControl aria-label="Star"><Star aria-hidden="true" /></DockControl>
            </GlassDock>
        </div>
    </div>
</template>

<style scoped>
.r2-geom {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 32px;
    padding: 48px;
}
.r2-cell {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    min-block-size: 220px;
}
</style>
