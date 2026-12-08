<script setup lang="ts">
// A page button under a dock's reserve: a fixed wrapper wider than the dock it holds, its clear
// margin over the button. ?name=dock-reserve|reserve picks the attribute.
const name = new URLSearchParams(location.search).get("name") ?? "dock-reserve";
const clicks: string[] = [];
window.__m = { clicks: () => clicks };
</script>

<template>
    <div class="m-page" data-ready>
        <button type="button" data-w-under style="position: fixed; inset-block-end: 40px; inset-inline-start: 100px; inline-size: 200px; block-size: 60px" @click="clicks.push('under')">Under</button>
        <div
            v-bind="{ [`data-${name}`]: '' }"
            data-w-wrap
            style="position: fixed; inset-inline: 0; inset-block-end: 0; block-size: 160px; display: grid; place-items: center"
            @click="clicks.push('wrap')"
        >
            <div class="glass-dock" data-w-dock style="inline-size: 240px; block-size: 56px; background: #888" @click.stop="clicks.push('dock')" />
        </div>
    </div>
</template>
