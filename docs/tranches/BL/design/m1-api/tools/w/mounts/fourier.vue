<script setup lang="ts">
// A FourierField; every `unpainted` it sends is counted in window.__events.
import { FourierField } from "@glass/components/fourier-field";
const events: unknown[] = [];
(window as unknown as { __events: unknown[] }).__events = events;
function onUnpainted(status: unknown) {
    events.push(JSON.parse(JSON.stringify(status, (_k, v) => (v instanceof Error ? String(v) : v))));
}
</script>

<template>
    <div class="m-page" data-ready style="block-size: 100vh">
        <div style="inline-size: 480px; block-size: 320px; position: relative">
            <FourierField :interactive="false" data-w-field @unpainted="onUnpainted" />
        </div>
    </div>
</template>
