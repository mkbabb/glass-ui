<script setup lang="ts">
// A labelled Select with N options (?n=18), its trigger at the top, middle or bottom (?at=); with
// ?nested=1 its trigger holds an icon button.
import { ref } from "vue";
import { Label } from "@glass/components/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Button } from "@glass/components/button";
import { Pencil } from "@lucide/vue";
const q = new URLSearchParams(location.search);
const n = Number(q.get("n") ?? 18);
const at = q.get("at") ?? "top";
const items = Array.from({ length: n }, (_, i) => `Option ${i + 1}`);
const value = ref("Option 3");
const open = ref(false);
window.__m = { open: () => (open.value = true), close: () => (open.value = false), value: () => value.value };
</script>

<template>
    <div class="m-page" data-ready :style="at === 'bottom' ? 'align-content: end' : at === 'middle' ? 'align-content: center' : ''">
        <div class="grid gap-2" style="inline-size: 100%">
            <Label for="w-sel">Country</Label>
            <Select v-model="value" v-model:open="open">
                <SelectTrigger id="w-sel" data-t>
                    <SelectValue />
                    <Button v-if="q.get('nested')" emphasis="quiet" size="sm" icon-only aria-label="Edit" data-nested as="span"><Pencil aria-hidden="true" /></Button>
                </SelectTrigger>
                <SelectContent>
                    <SelectItem v-for="it in items" :key="it" :value="it">{{ it }}</SelectItem>
                </SelectContent>
            </Select>
        </div>
    </div>
</template>
