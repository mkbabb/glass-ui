<script setup lang="ts">
// The demo's own Command stage rows (demo/stories/containers/_parts/CommandRows.vue), inline, as the demo mounts them.
import { ref } from "vue";
import { Command, CommandInput, CommandList } from "@glass/components/command";
import CommandRows from "../../demo/stories/containers/_parts/CommandRows.vue";
const q = ref("");
</script>

<template>
    <div class="m-page" data-ready style="inline-size: 420px">
        <Command data-w-cmd>
            <CommandInput v-model="q" aria-label="Search commands" />
            <CommandList><CommandRows :query="q" /></CommandList>
        </Command>
    </div>
</template>
