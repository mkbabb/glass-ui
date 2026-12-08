<script setup lang="ts">
// The critic's corners: the room's corner on a small and a medium Card, floating and resting, each with a box
// inside that derives its corner from the relay.
import { Card, CardContent, CardHeader, CardTitle } from "@glass/components/card";
const nested = "display: block; block-size: 24px; margin-block-start: 8px; background: currentColor; opacity: 0.15; border-radius: max(var(--radius-floor), calc(var(--radius-ctx) - var(--radius-inset)))";
const cards = [
    { id: "sm-floating", size: "sm", tier: "floating" },
    { id: "md-floating", size: "md", tier: "floating" },
    { id: "sm-resting", size: "sm", tier: undefined },
    { id: "md-resting", size: "md", tier: undefined },
] as const;
</script>

<template>
    <div class="m-page" data-ready>
        <div class="m-behind">The page under the cards. The page under the cards. The page under the cards.</div>
        <div class="m-front" style="display: flex; flex-wrap: wrap; gap: 16px">
            <Card v-for="c in cards" :key="c.id" corner="room" :size="c.size" :tier="c.tier" :data-w="c.id" style="inline-size: 160px">
                <CardHeader><CardTitle>{{ c.id }}</CardTitle></CardHeader>
                <CardContent>Tray<span :data-w-nested="c.id" :style="nested" /></CardContent>
            </Card>
        </div>
    </div>
</template>
