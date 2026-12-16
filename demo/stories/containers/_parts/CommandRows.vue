<script setup lang="ts">
// The palette's rows. Command ranks them by the query and marks the letters it matched;
// the keys beside a label are not part of what the query finds.
import type { Component } from "vue";
import {
    FilePlus,
    FolderOpen,
    GitBranch,
    Moon,
    Search,
    Settings,
    Sun,
    User,
    X,
} from "@lucide/vue";
import { CommandEmpty, CommandItem, CommandShortcut } from "@glass/components/command";

const emit = defineEmits<{ run: [id: string] }>();

interface Row {
    id: string;
    label: string;
    icon: Component;
    keys?: string;
}

const ROWS: Row[] = [
    { id: "new", label: "New file", icon: FilePlus, keys: "⌘N" },
    { id: "open", label: "Open folder", icon: FolderOpen, keys: "⌘O" },
    { id: "search", label: "Search everywhere", icon: Search, keys: "⌘K" },
    { id: "branch", label: "Switch branch", icon: GitBranch },
    { id: "light", label: "Light theme", icon: Sun },
    { id: "dark", label: "Dark theme", icon: Moon },
    { id: "account", label: "Account settings", icon: User, keys: "⌘," },
    { id: "general", label: "General settings", icon: Settings },
    { id: "close", label: "Close tab", icon: X, keys: "⌘W" },
];
</script>

<template>
    <CommandEmpty>No commands match.</CommandEmpty>
    <CommandItem v-for="row in ROWS" :key="row.id" :value="row.id" @select="emit('run', row.id)">
        <component :is="row.icon" class="command-row-icon" aria-hidden="true" />
        <span>{{ row.label }}</span>
        <CommandShortcut v-if="row.keys">{{ row.keys }}</CommandShortcut>
    </CommandItem>
</template>

<style scoped>
.command-row-icon {
    inline-size: 1rem;
    block-size: 1rem;
    margin-inline-end: var(--sp-2);
}
</style>
