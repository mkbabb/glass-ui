<script setup lang="ts">
// MEASURE-14 part H.4 (RU-393 as amended R13-10): glass's own DarkModeToggle where a site keeps it, at the right of the
// page's top bar (one standard across pages), outside any dock, so a step of the face's own ramp is seen on the page.
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
</script>
<template>
    <header class="t14-bar" data-testid="t14-bar">
        <span class="t14-title">Reports</span>
        <DarkModeToggle data-testid="t14-toggle" />
    </header>
    <main class="t14-body"><p>The quarterly report for the north region, and its notes.</p></main>
</template>
<style>
.t14-bar { display: flex; align-items: center; justify-content: space-between; padding: 10px 20px; border-bottom: 1px solid color-mix(in oklab, currentColor 12%, transparent); }
.t14-title { font-weight: 600; }
.t14-body { padding: 20px; }
</style>
