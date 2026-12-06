<script setup lang="ts">
// A Select with N options whose trigger sits at ?top=<px> on a page ?tall=1 makes 300vh high.
import { ref } from "vue";
import { Label } from "@glass/components/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
const q = new URLSearchParams(location.search);
const n = Number(q.get("n") ?? 40);
const top = Number(q.get("top") ?? 48);
const items = Array.from({ length: n }, (_, i) => `Option ${i + 1}`);
const value = ref("Option 3");
const open = ref(false);
window.__m = { open: () => (open.value = true), close: () => (open.value = false) };
</script>

<template>
    <div data-ready :style="`position: relative; min-block-size: ${q.get('tall') ? '300vh' : '100vh'}`">
        <div :style="`position: absolute; inset-inline: 16px; top: ${top}px; display: grid; gap: 8px`">
            <Label for="x-sel">Country</Label>
            <Select v-model="value" v-model:open="open">
                <SelectTrigger id="x-sel" data-t><SelectValue /></SelectTrigger>
                <SelectContent>
                    <SelectItem v-for="it in items" :key="it" :value="it">{{ it }}</SelectItem>
                </SelectContent>
            </Select>
        </div>
    </div>
</template>
