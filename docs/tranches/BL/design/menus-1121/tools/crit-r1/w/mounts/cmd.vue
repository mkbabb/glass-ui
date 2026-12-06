<script setup lang="ts">
// A CommandDialog over a tall page: 120 rows, row 93 chosen (?sel=93); with ?inline=1, a Command in the page.
import { ref } from "vue";
import { Command, CommandDialog, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import { DialogDescription, DialogTitle } from "@glass/components/dialog";
const q = new URLSearchParams(location.search);
const rows = Array.from({ length: Number(q.get("n") ?? 120) }, (_, i) => `Item ${i + 1}`);
const open = ref(false);
const value = ref<string>(`Item ${q.get("sel") ?? 93}`);
window.__m = { open: () => (open.value = true), close: () => (open.value = false) };
</script>

<template>
    <div class="m-page m-tall" data-ready>
        <p>The page under the palette.</p>
        <Command v-if="q.get('inline')" v-model="value" class="glass-floating" style="inline-size: 320px" data-inline>
            <CommandInput placeholder="Find an item" aria-label="Find an item" />
            <CommandList data-list style="max-block-size: 240px">
                <CommandItem v-for="r in rows" :key="r" :value="r" :data-row="r">{{ r }}</CommandItem>
            </CommandList>
        </Command>
        <CommandDialog v-else v-model:open="open" v-model="value">
            <DialogTitle class="sr-only">Find</DialogTitle>
            <DialogDescription class="sr-only">Find an item.</DialogDescription>
            <CommandInput placeholder="Find an item" aria-label="Find an item" />
            <CommandList data-list>
                <CommandItem v-for="r in rows" :key="r" :value="r" :data-row="r">{{ r }}</CommandItem>
            </CommandList>
        </CommandDialog>
    </div>
</template>
