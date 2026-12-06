<script setup lang="ts">
// Round 2's off-screen Select cell: a Select with ?n options whose trigger sits ?top px down a page
// ?h px tall, named by a <label>. The probe scrolls the page, then opens the list by script.
import { ref } from "vue";
import { Label } from "@glass/components/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
const q = new URLSearchParams(location.search);
const n = Number(q.get("n") ?? 40);
const top = Number(q.get("top") ?? 48);
const h = Number(q.get("h") ?? 3000);
const items = Array.from({ length: n }, (_, i) => `Option ${i + 1}`);
const value = ref("Option 3");
const open = ref(false);
window.__m = { open: () => (open.value = true), close: () => (open.value = false) };
</script>

<template>
    <div data-ready :style="`position: relative; block-size: ${h}px`">
        <div :style="`position: absolute; inset-inline: 16px; top: ${top}px; display: grid; gap: 8px`">
            <Label for="y-sel">Country</Label>
            <Select v-model="value" v-model:open="open">
                <SelectTrigger id="y-sel" data-t>
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem v-for="it in items" :key="it" :value="it">{{ it }}</SelectItem>
                </SelectContent>
            </Select>
        </div>
    </div>
</template>
