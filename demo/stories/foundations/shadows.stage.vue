<script setup lang="ts">
// Shadows' stage: four real cards, one with its edge alone and one on each hard stamp.
import { Card, CardHeader, CardTitle } from "@glass/components/card";

const CASTS = [
    { cast: undefined, title: "Edge" },
    { cast: "var(--shadow-cartoon-sm)", title: "Small stamp" },
    { cast: "var(--shadow-cartoon-md)", title: "Medium stamp" },
    { cast: "var(--shadow-cartoon-lg)", title: "Large stamp" },
] as const;
</script>

<template>
    <div class="shadows-stage">
        <Card v-for="c in CASTS" :key="c.title" size="sm" class="shadows-card" :style="{ '--shadow-card': c.cast }">
            <CardHeader>
                <CardTitle as="h2">{{ c.title }}</CardTitle>
            </CardHeader>
        </Card>
    </div>
</template>

<style scoped>
.shadows-stage {
    display: grid;
    grid-template-columns: repeat(2, auto);
    justify-content: center;
    gap: var(--sp-6);
    padding: var(--sp-4);
}

.shadows-card {
    inline-size: 15rem;
    min-block-size: 9rem;
}

@container (inline-size < 36rem) {
    .shadows-stage {
        grid-template-columns: auto;
        gap: var(--sp-5);
    }
    .shadows-card {
        inline-size: 17rem;
        min-block-size: 6rem;
    }
}
</style>
