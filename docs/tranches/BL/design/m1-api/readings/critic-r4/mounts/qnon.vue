<script setup lang="ts">
// The round-4 critic's non-modal detented sheet, the shape of keyframes.js's phone controls pane: a bottom Sheet
// on the ladder [0.4, 0.7, 1] under <Dialog :modal="false">, the page live beside it. A title, a body line, a
// muted line.
import { ref } from "vue";
import { Dialog, DialogDescription, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
const open = ref(true);
window.__m = { set: () => undefined };
</script>

<template>
    <div class="m-page" data-ready>
        <Dialog v-model:open="open" :modal="false">
            <SheetContent side="bottom" :detents="[0.4, 0.7, 1]" data-w-plate>
                <DialogTitle data-w-title>Controls</DialogTitle>
                <DialogDescription data-w-body>The easing and the duration.</DialogDescription>
                <p class="text-muted-foreground" data-w-muted>Last changed an hour ago.</p>
            </SheetContent>
        </Dialog>
    </div>
</template>
