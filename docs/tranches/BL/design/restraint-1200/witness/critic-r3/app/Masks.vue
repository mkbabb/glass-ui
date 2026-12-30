<script setup lang="ts">
/* A glass control that a site paints itself, each with that site's own rules word for word. */
import { ref } from "vue";
import { Button } from "@glass/components/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
const liked = ref(false);
</script>
<template>
    <div style="display:flex; gap: 40px; flex-wrap: wrap">
        <Button emphasis="quiet" data-k="glass quiet">Plain</Button>
        <Button emphasis="quiet" icon-only class="btn-playback size-9 shrink-0 rounded-full" data-k="keyframes.js playback">R</Button>
        <div class="grades-page"><Button emphasis="quiet" data-k="sci-report quiet">Close</Button></div>
        <div class="grades-page"><Select><SelectTrigger data-k="sci-report select"><SelectValue placeholder="Pick" /></SelectTrigger><SelectContent><SelectItem value="a">A</SelectItem></SelectContent></Select></div>
        <Button emphasis="quiet" class="like-btn" :aria-pressed="liked" data-k="fourier like">12</Button>
        <Button emphasis="quiet" icon-only class="paper-search-action-btn" data-k="fourier clear">x</Button>
    </div>
</template>
<style scoped>
.like-btn { position: relative; min-height: 1.5rem; padding: 0.25rem 0.375rem; font-size: 0.8125rem; color: var(--muted-foreground); }
.like-btn:hover, .like-btn[aria-pressed="true"] { color: #c0392b; background: transparent; }
.paper-search-action-btn { display: flex; align-items: center; justify-content: center; padding: 0.15rem; border: none; background: none; color: var(--muted-foreground); cursor: pointer; }
.paper-search-action-btn:hover { color: var(--foreground); background: color-mix(in srgb, var(--muted) 50%, transparent); }
</style>
<style>
.btn-playback { transition: background var(--duration-fast, 150ms) var(--ease-standard); }
.btn-playback:hover { background: color-mix(in srgb, #7a4de0 12%, transparent); }
.grades-page { --grades-sunk: #eceae4; --grades-card: #fff; --grades-ink: #1c1a17; }
:where(.grades-page) .button[data-emphasis="quiet"]:hover:not(:disabled, [aria-disabled="true"]) { background: var(--grades-sunk); }
:where(.grades-page) [data-slot="select-trigger"] { background-color: var(--grades-card); background-image: none; color: var(--grades-ink); box-shadow: none; }
:where(.grades-page) [data-slot="select-trigger"]:hover:not(:disabled, [data-disabled]) { --control-surface-rim: var(--grades-ink); background-color: var(--grades-sunk); }
</style>
