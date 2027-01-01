<script setup lang="ts">
// Type-only; vitest never mounts it, `npm run typecheck` checks it through
// tsconfig.test.json. A template under `strictTemplates` refuses a prop a component
// doesn't have, so a page that still writes the removed `selected` or `shape="cell"`
// fails its own check here. The first Card is what a site writes in its place.
import { ref } from "vue";

import { Card } from "@glass/components/card";
import { Chip } from "@glass/components/chip";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";

const plan = ref("team");
</script>

<!-- @strictTemplates true -->

<template>
    <ToggleGroup :model-value="plan" type="single" shape="cell">
        <ToggleGroupItem value="team">Team</ToggleGroupItem>
    </ToggleGroup>
    <Card size="sm" />
    <!-- @vue-expect-error a Card has no selected state -->
    <Card :selected="plan === 'team'" />
    <!-- @vue-expect-error a tile is a ToggleGroup's, not a Chip's -->
    <Chip shape="cell" />
</template>
