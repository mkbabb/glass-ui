<script setup lang="ts">
// One open modal surface: ?kind=dialog|scroll|bottom|top|left|right|detent|cmd, ?scrim=subtle|default|strong,
// ?label=1 names it with ariaLabel instead of a visible title.
import { ref } from "vue";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { CommandDialog, CommandInput, CommandItem, CommandList } from "@glass/components/command";
const q = new URLSearchParams(location.search);
const kind = q.get("kind") ?? "dialog";
const scrim = (q.get("scrim") ?? "default") as "subtle" | "default" | "strong";
const label = q.get("label") === "1";
const open = ref(true);
const side = ["bottom", "top", "left", "right"].includes(kind) ? (kind as "bottom") : "bottom";
window.__m = { close: () => (open.value = false) };
</script>

<template>
    <div class="m-page" data-ready>
        <div class="m-behind">The page under the scrim. The page under the scrim. The page under the scrim.</div>
        <Dialog v-if="kind === 'dialog' || kind === 'scroll'" v-model:open="open">
            <DialogContent :scroll="kind === 'scroll'" :scrim="scrim" :aria-label="label ? 'Layers' : undefined" data-w-plate>
                <DialogTitle v-if="!label">Rename the layer</DialogTitle>
                <p v-for="n in kind === 'scroll' ? 30 : 2" :key="n">Line {{ n }} of the dialog's body.</p>
            </DialogContent>
        </Dialog>
        <Dialog v-else-if="kind !== 'cmd'" v-model:open="open">
            <SheetContent :side="side" :detents="kind === 'detent' ? [0.5, 1] : undefined" :scrim="scrim" :aria-label="label ? 'Layers' : undefined" data-w-plate>
                <DialogTitle v-if="!label">Layers</DialogTitle>
                <p>Background, Sketch, Ink.</p>
            </SheetContent>
        </Dialog>
        <CommandDialog v-else v-model:open="open" :scrim="scrim">
            <DialogTitle class="sr-only">Commands</DialogTitle>
            <CommandInput aria-label="Search" />
            <CommandList><CommandItem value="a">Open</CommandItem></CommandList>
        </CommandDialog>
    </div>
</template>
