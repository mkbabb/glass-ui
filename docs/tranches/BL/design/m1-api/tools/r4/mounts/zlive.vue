<script setup lang="ts">
// Round 4: the critic's live weight (ylive) with motion off, the path where no spring writes the plate's
// transition: a Dialog or a right Sheet (?kind=dialog|right) opened at
// ?from=default, moved by __m.set(weight). A title, a body line, a muted line and a blank stretch of plate.
import { ref } from "vue";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
type W = "subtle" | "default" | "strong";
const q = new URLSearchParams(location.search);
const kind = q.get("kind") ?? "dialog";
const weight = ref<W>((q.get("from") ?? "default") as W);
const open = ref(true);
window.__m = { set: (w: unknown) => (weight.value = w as W) };
</script>

<template>
    <div class="m-page" data-ready>
        <Dialog v-model:open="open">
            <DialogContent v-if="kind === 'dialog'" motion="off" :scrim="weight" data-w-plate style="inline-size: 420px">
                <DialogTitle data-w-title>Rename the layer</DialogTitle>
                <DialogDescription data-w-body>Give the layer a new name.</DialogDescription>
                <p class="text-muted-foreground" data-w-muted>Last renamed an hour ago.</p>
                <div data-w-blank style="block-size: 64px"></div>
            </DialogContent>
            <SheetContent v-else side="right" motion="off" :scrim="weight" data-w-plate>
                <DialogTitle data-w-title>Rename the layer</DialogTitle>
                <DialogDescription data-w-body>Give the layer a new name.</DialogDescription>
                <p class="text-muted-foreground" data-w-muted>Last renamed an hour ago.</p>
                <div data-w-blank style="block-size: 64px; inline-size: 200px"></div>
            </SheetContent>
        </Dialog>
    </div>
</template>
