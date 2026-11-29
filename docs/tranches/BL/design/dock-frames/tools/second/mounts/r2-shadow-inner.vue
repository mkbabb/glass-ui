<script setup lang="ts">
import { GlassDock, DockControl } from "@glass/components/dock";
import { DockTrigger } from "@glass/components/dock/trigger";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from "@glass/components/menu";
import { Home, Search } from "@lucide/vue";
</script>

<template>
    <GlassDock data-testid="r2-shadow-dock" aria-label="shadow" collapse="open" collapsed-label="Open">
        <template #collapsed><Home class="h-4 w-4" aria-hidden="true" /></template>
        <DockControl aria-label="Home"><Home aria-hidden="true" /></DockControl>
        <DockControl aria-label="Search"><Search aria-hidden="true" /></DockControl>
        <DropdownMenu>
            <DockTrigger for="dropdown" data-testid="r2-menu-seat"><span class="text-small">Menu</span></DockTrigger>
            <DropdownMenuContent align="start" class="w-40" data-testid="r2-menu">
                <DropdownMenuItem>First</DropdownMenuItem>
                <DropdownMenuItem>Second</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    </GlassDock>
</template>
