<script setup lang="ts">
// The Card rows' page: a ruled Card (its README's recipe, an inner rule on `::after`
// whose corner reads the radius relay) at the card's corner and at the room's, on the
// page and inside a parent that publishes its own corner on the relay as a Dialog
// does, and a row at the card's pad that derives its corner from the relay.
import { Card, CardContent } from "@glass/components/card";

const cards = [
    { id: "md", corner: undefined, size: "md" },
    { id: "sm", corner: undefined, size: "sm" },
    { id: "room", corner: "room", size: "md" },
    { id: "room-sm", corner: "room", size: "sm" },
] as const;
</script>

<template>
    <div class="rows-card">
        <section data-testid="on-page" class="rows-card__grid">
            <Card
                v-for="c in cards"
                :key="c.id"
                :corner="c.corner"
                :size="c.size"
                class="ruled"
                :data-testid="`card-${c.id}`"
            >
                <CardContent>
                    <div class="row" :data-testid="`row-${c.id}`">{{ c.id }}</div>
                </CardContent>
            </Card>
        </section>
        <section data-testid="in-relay" class="rows-card__grid relay">
            <Card
                v-for="c in cards"
                :key="c.id"
                :corner="c.corner"
                :size="c.size"
                class="ruled"
                :data-testid="`relay-card-${c.id}`"
            >
                <CardContent>
                    <div class="row" :data-testid="`relay-row-${c.id}`">{{ c.id }} in a dialog's relay</div>
                </CardContent>
            </Card>
        </section>
    </div>
</template>

<style scoped>
.rows-card {
    display: grid;
    gap: 2rem;
}
.rows-card__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr));
    gap: 1rem;
}
/* What a Dialog publishes on the relay (DialogContent.vue): its corner and its pad. */
.relay {
    --radius-ctx: var(--radius-3xl);
    --radius-inset: var(--space-family);
    padding: 1.25rem;
    border-radius: var(--radius-ctx);
    outline: 1px dashed color-mix(in oklab, var(--foreground) 30%, transparent);
}
/* The ruled Card: an inner rule 6 px in, its corner the card's less that inset. */
.ruled {
    --rule-inset: 6px;
    min-block-size: 7rem;
}
.ruled::after {
    content: "";
    position: absolute;
    inset: var(--rule-inset);
    border: 1px solid color-mix(in oklab, var(--foreground) 35%, transparent);
    border-radius: max(var(--radius-floor), calc(var(--radius-ctx) - var(--rule-inset)));
    pointer-events: none;
}
/* A row at the card's pad, concentric with the card across it. */
.row {
    padding: 0.5rem 0.75rem;
    border-radius: max(var(--radius-floor), calc(var(--radius-ctx) - var(--radius-inset)));
    background: color-mix(in oklab, var(--foreground) 8%, transparent);
}
</style>
