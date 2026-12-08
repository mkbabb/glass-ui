<script setup lang="ts">
// The round-4 critic's detented sheet under a live weight: a bottom Sheet on the ladder [0.4, 0.7, 1], opened at
// ?from=default, moved by __m.set(weight). A title, a body line, a muted line.
import { ref } from "vue";
import { Dialog, DialogDescription, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
type W = "subtle" | "default" | "strong";
const q = new URLSearchParams(location.search);
const weight = ref<W>((q.get("from") ?? "default") as W);
const open = ref(true);
window.__m = { set: (w: unknown) => (weight.value = w as W) };
</script>

<template>
    <div class="m-page" data-ready>
        <Dialog v-model:open="open">
            <SheetContent side="bottom" :detents="[0.4, 0.7, 1]" :scrim="weight" data-w-plate>
                <DialogTitle data-w-title>Rename the layer</DialogTitle>
                <DialogDescription data-w-body>Give the layer a new name.</DialogDescription>
                <p class="text-muted-foreground" data-w-muted>Last renamed an hour ago.</p>
            </SheetContent>
        </Dialog>
    </div>
</template>
