<script setup lang="ts">
// Radii's stage: each corner glass draws, by its token, as one filled shape, at natural size. The fill is
// mixed from the ink, so the corner reads against the stage plate in both themes.

const RUNGS = [
    { cls: "rounded-mark", label: "Mark, 8" },
    { cls: "rounded-pill", label: "Pill, 16" },
    { cls: "rounded-surface", label: "Surface, 20" },
    { cls: "rounded-[calc(var(--radius-surface)+var(--radius-mark))]", label: "Room, 28" },
    { cls: "rounded-control", label: "Control", wide: true },
] as const;
</script>

<template>
    <div class="radii-stage">
        <figure v-for="r in RUNGS" :key="r.cls" class="radii-cell">
            <div :class="[r.cls, 'radii-plate', { 'radii-plate--wide': 'wide' in r }]" />
            <figcaption>{{ r.label }}</figcaption>
        </figure>
    </div>
</template>

<style scoped>
.radii-stage {
    display: grid;
    grid-template-columns: repeat(5, auto);
    justify-content: center;
    align-items: end;
    gap: var(--sp-5);
}

.radii-cell {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--sp-2);
    margin: 0;
}

.radii-cell figcaption {
    font-size: var(--text-small, 0.875rem);
    color: var(--foreground);
}

.radii-plate {
    inline-size: 6rem;
    block-size: 6rem;
    background-color: color-mix(in srgb, var(--foreground) 55%, transparent);
}

.radii-plate--wide {
    inline-size: 9rem;
    block-size: 4rem;
}

@container (inline-size < 60rem) {
    .radii-stage {
        grid-template-columns: repeat(3, auto);
    }
}

@container (inline-size < 26rem) {
    .radii-stage {
        grid-template-columns: repeat(2, auto);
        gap: var(--sp-4);
    }
    .radii-plate {
        inline-size: 4.5rem;
        block-size: 4.5rem;
    }
    .radii-plate--wide {
        inline-size: 7rem;
        block-size: 3rem;
    }
}
</style>
