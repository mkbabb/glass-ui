<script setup lang="ts">
// An inline Command over five rows in two groups.
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@glass/components/command";
const places = ["Durham Public Schools", "Wake Forest Charter Academy", "Wake County Public School System", "Wakefield Elementary"];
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
                <CommandGroup heading="Terms">
                    <CommandItem value="ada">Average daily attendance</CommandItem>
                </CommandGroup>
            </CommandList>
        </Command>
    </div>
</template>
