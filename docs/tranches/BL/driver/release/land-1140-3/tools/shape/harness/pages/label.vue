<script setup lang="ts">
// Part 3's label page: an open Select whose list has two groups, each with its label, for
// the group label's drawn size at each width.
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@glass/components/select";
</script>

<template>
    <Select :default-open="true" model-value="apple">
        <SelectTrigger aria-label="Produce" style="inline-size: 12rem"><SelectValue /></SelectTrigger>
        <SelectContent>
            <SelectGroup>
                <SelectLabel data-label="fruit">Fruit</SelectLabel>
                <SelectItem value="apple">Apple</SelectItem>
                <SelectItem value="pear">Pear</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
                <SelectLabel data-label="roots">Roots</SelectLabel>
                <SelectItem value="beet">Beet</SelectItem>
                <SelectItem value="carrot">Carrot</SelectItem>
            </SelectGroup>
        </SelectContent>
    </Select>
</template>
