<script setup lang="ts">
// The critic's narrowing palette: an inline Command over eight rows in one group, its list sized by its rows.
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@glass/components/command";
const places = [
    "Durham Public Schools",
    "Wake Forest Charter Academy",
    "Wake County Public School System",
    "Wakefield Elementary",
    "Orange County Schools",
    "Chapel Hill Carrboro City Schools",
    "Johnston County Schools",
    "Raleigh Charter High School",
];
</script>

<template>
    <div class="m-page" data-ready style="inline-size: 420px">
        <Command data-w-cmd>
            <CommandInput aria-label="Search places" />
            <CommandList>
                <CommandEmpty>No match</CommandEmpty>
                <CommandGroup heading="Places">
                    <CommandItem v-for="p in places" :key="p" :value="p">{{ p }}</CommandItem>
                </CommandGroup>
            </CommandList>
        </Command>
    </div>
</template>
