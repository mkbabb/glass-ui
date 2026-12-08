<script setup lang="ts">
// A floating Card at the room's corner over text, a plain Card beside it, and a Card whose title size is
// set on it. Inside each of the first two, a box that derives its corner from the relay, as a nested
// surface does (theme/radius.css).
import { Card, CardContent, CardHeader, CardTitle } from "@glass/components/card";
const nested = "display: block; block-size: 24px; margin-block-start: 8px; background: currentColor; opacity: 0.15; border-radius: max(var(--radius-floor), calc(var(--radius-ctx) - var(--radius-inset)))";
</script>

<template>
    <div class="m-page" data-ready>
        <div class="m-behind">The page under the floating card. The page under the floating card.</div>
        <div class="m-front" style="display: flex; gap: 24px">
            <Card corner="room" tier="floating" data-w="room" style="inline-size: 280px">
                <CardHeader><CardTitle data-w-title="room">Room</CardTitle></CardHeader>
                <CardContent>A tray over the page.<span data-w-nested="room" :style="nested" /></CardContent>
            </Card>
            <Card data-w="plain" style="inline-size: 280px">
                <CardHeader><CardTitle data-w-title="plain">Plain</CardTitle></CardHeader>
                <CardContent>A card in the page.<span data-w-nested="plain" :style="nested" /></CardContent>
            </Card>
            <Card data-w="sized" style="inline-size: 280px; --type-card-title: 30px">
                <CardHeader><CardTitle data-w-title="sized">Sized</CardTitle></CardHeader>
                <CardContent>Its title reads 30px.</CardContent>
            </Card>
        </div>
    </div>
</template>
