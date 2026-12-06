<script setup lang="ts">
// The OS scheme flip on a page of glass: `useGlobalDark` on `auto` follows the system scheme, which the probe
// flips by emulation. Forty cards, a dock and a row of controls stand in for a site's page.
import { useGlobalDark } from "@glass/composables/dark/useGlobalDark";
import { Card, CardContent, CardHeader, CardTitle } from "@glass/components/card";
import { Button } from "@glass/components/button";
import { DockControl, GlassDock } from "@glass/components/dock";
import { Layers, Palette, Type } from "@lucide/vue";
const { isDark } = useGlobalDark({ initialValue: "auto" });
window.__m = { dark: () => isDark.value };
const cards = Array.from({ length: 40 }, (_, i) => i);
</script>

<template>
    <div class="m-page" data-ready>
        <GlassDock :collapse="false">
            <DockControl type="button" aria-label="Surfaces" :active="true"><Layers class="h-4 w-4" aria-hidden="true" /></DockControl>
            <DockControl type="button" aria-label="Colour"><Palette class="h-4 w-4" aria-hidden="true" /></DockControl>
            <DockControl type="button" aria-label="Type"><Type class="h-4 w-4" aria-hidden="true" /></DockControl>
        </GlassDock>
        <div style="display: grid; grid-template-columns: repeat(4, 280px); gap: 16px">
            <Card v-for="i in cards" :key="i">
                <CardHeader><CardTitle>Card {{ i }}</CardTitle></CardHeader>
                <CardContent>
                    <p>Body text on a glass card.</p>
                    <Button emphasis="quiet">Action</Button>
                </CardContent>
            </Card>
        </div>
    </div>
</template>
