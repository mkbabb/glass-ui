<script setup lang="ts">
// The critic's Command-in-a-Popover cell (the combobox shape): 120 rows, row ?sel= chosen, the Command
// mounting as the Popover's panel opens, inside the panel's entrance.
import { ref } from "vue";
import { Command, CommandInput, CommandItem, CommandList } from "@glass/components/command";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
const q = new URLSearchParams(location.search);
const rows = Array.from({ length: 120 }, (_, i) => `Item ${i + 1}`);
const value = ref<string>(`Item ${q.get("sel") ?? 93}`);
const open = ref(false);
window.__m = { open: () => (open.value = true), close: () => (open.value = false) };
</script>

<template>
    <div class="m-page" data-ready>
        <Popover v-model:open="open">
            <PopoverTrigger as-child><button type="button" class="m-btn" data-t>Pick an item</button></PopoverTrigger>
            <PopoverContent data-panel style="inline-size: 300px">
                <Command v-model="value">
                    <CommandInput placeholder="Find an item" aria-label="Find an item" />
                    <CommandList data-list style="max-block-size: 240px">
                        <CommandItem v-for="r in rows" :key="r" :value="r" :data-row="r">{{ r }}</CommandItem>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    </div>
</template>
