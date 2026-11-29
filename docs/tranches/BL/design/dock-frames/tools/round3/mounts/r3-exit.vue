<script setup lang="ts">
// A Dialog and a side Sheet with no detents, each opened and closed by the probe
// (window.__r3), so their exits can be read on a page that paints slowly.
import { ref } from "vue";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const dialog = ref(false);
const sheet = ref(false);
(window as unknown as { __r3: unknown }).__r3 = {
    dialog: (open: boolean) => (dialog.value = open),
    sheet: (open: boolean) => (sheet.value = open),
};
</script>

<template>
    <div class="r3-exit" data-r2-ready>
        <p>Exit clocks</p>
        <Dialog v-model:open="dialog">
            <DialogContent data-testid="r3-dialog">
                <DialogHeader>
                    <DialogTitle>Rename workspace</DialogTitle>
                    <DialogDescription>Pick a name your team will recognise.</DialogDescription>
                </DialogHeader>
            </DialogContent>
        </Dialog>
        <Dialog v-model:open="sheet">
            <SheetContent side="right" data-testid="r3-sheet">
                <DialogHeader>
                    <DialogTitle>Details</DialogTitle>
                    <DialogDescription>Changes save when you close the sheet.</DialogDescription>
                </DialogHeader>
            </SheetContent>
        </Dialog>
    </div>
</template>

<style scoped>
.r3-exit {
    padding: 48px;
}
</style>
