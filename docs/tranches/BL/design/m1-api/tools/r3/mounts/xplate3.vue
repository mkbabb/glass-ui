<script setup lang="ts">
// The plate under each scrim weight: a Dialog, or a right or bottom Sheet (?kind=dialog|right|bottom), with a title,
// a body line, a muted line and a blank stretch of plate, ?scrim=subtle|default|strong.
import { ref } from "vue";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
const q = new URLSearchParams(location.search);
const scrim = (q.get("scrim") ?? "default") as "subtle" | "default" | "strong";
const kind = q.get("kind") ?? "dialog";
const open = ref(true);
</script>

<template>
    <div class="m-page" data-ready>
        <Dialog v-model:open="open">
            <DialogContent v-if="kind === 'dialog'" :scrim="scrim" data-w-plate style="inline-size: 420px">
                <DialogTitle data-w-title>Rename the layer</DialogTitle>
                <DialogDescription data-w-body>Give the layer a new name.</DialogDescription>
                <p class="text-muted-foreground" data-w-muted>Last renamed an hour ago.</p>
                <div data-w-blank style="block-size: 64px"></div>
            </DialogContent>
            <SheetContent v-else :side="kind as 'right' | 'bottom'" :scrim="scrim" data-w-plate>
                <DialogTitle data-w-title>Rename the layer</DialogTitle>
                <DialogDescription data-w-body>Give the layer a new name.</DialogDescription>
                <p class="text-muted-foreground" data-w-muted>Last renamed an hour ago.</p>
                <div data-w-blank style="block-size: 64px; inline-size: 200px"></div>
            </SheetContent>
        </Dialog>
    </div>
</template>
