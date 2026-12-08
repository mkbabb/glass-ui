<script setup lang="ts">
// The critic's long palette: ?n rows (default 400) in one group, an inline Command.
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@glass/components/command";
const q = new URLSearchParams(location.search);
const n = Number(q.get("n") ?? 400);
const A = ["Wake", "Durham", "Orange", "Chapel", "Raleigh", "Cary", "Apex", "Garner", "Holly", "Fuquay", "Morrisville", "Knightdale"];
const B = ["County", "Public", "Charter", "Academy", "Elementary", "Middle", "High", "Magnet", "Montessori", "Early College"];
const C = ["School", "Schools", "Center", "Campus", "Program"];
const rows = Array.from({ length: n }, (_, i) => `${A[i % A.length]} ${B[Math.floor(i / A.length) % B.length]} ${C[i % C.length]} ${i}`);
</script>

<template>
    <div class="m-page" data-ready style="inline-size: 480px">
        <Command data-w-cmd>
            <CommandInput aria-label="Search" />
            <CommandList>
                <CommandEmpty>No match</CommandEmpty>
                <CommandGroup heading="Places">
                    <CommandItem v-for="r in rows" :key="r" :value="r">{{ r }}</CommandItem>
                </CommandGroup>
            </CommandList>
        </Command>
    </div>
</template>
