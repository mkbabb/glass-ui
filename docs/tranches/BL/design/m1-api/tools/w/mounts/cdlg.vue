<script setup lang="ts">
// The critic's chip cell: a surface with a header, as a site writes one. ?kind=dialog|bottom|top|left|right
import { ref } from "vue";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
const q = new URLSearchParams(location.search);
const kind = q.get("kind") ?? "dialog";
const open = ref(true);
const side = (["bottom", "top", "left", "right"].includes(kind) ? kind : "bottom") as "bottom";
</script>

<template>
    <div class="m-page" data-ready>
        <Dialog v-if="kind === 'dialog'" v-model:open="open">
            <DialogContent data-w-plate>
                <DialogHeader>
                    <DialogTitle>Rename the layer</DialogTitle>
                    <DialogDescription>Give the layer a new name.</DialogDescription>
                </DialogHeader>
                <p>Body text of the dialog.</p>
            </DialogContent>
        </Dialog>
        <Dialog v-else v-model:open="open">
            <SheetContent :side="side" data-w-plate>
                <DialogHeader>
                    <DialogTitle>Layers</DialogTitle>
                    <DialogDescription>Background, Sketch, Ink.</DialogDescription>
                </DialogHeader>
                <p>Body text of the sheet.</p>
            </SheetContent>
        </Dialog>
    </div>
</template>
