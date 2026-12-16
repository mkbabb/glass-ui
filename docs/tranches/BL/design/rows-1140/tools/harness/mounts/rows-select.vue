<script setup lang="ts">
// The list page: a Select of five options and one of twelve, each in its own field near
// the top of the page. A short list opens at its trigger at any width; a long one takes
// the sheet form on a narrow screen.
import { ref } from "vue";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";

const lists = [
    { id: "short", n: 5 },
    { id: "long", n: 12 },
];
const values = ref<Record<string, string>>({ short: "1", long: "1" });
</script>

<template>
    <div data-testid="select-page" style="display: grid; gap: 1.5rem; padding: 2rem 1rem; max-inline-size: 24rem">
        <Select v-for="l in lists" :key="l.id" v-model="values[l.id]">
            <SelectTrigger :aria-label="`${l.n} options`" :data-testid="`select-${l.id}`">
                <SelectValue />
            </SelectTrigger>
            <SelectContent :data-testid="`list-${l.id}`">
                <SelectItem v-for="i in l.n" :key="i" :value="String(i)">Option {{ i }}</SelectItem>
            </SelectContent>
        </Select>
    </div>
</template>
