<script setup lang="ts">
// The close glyph's page: an open Dialog (or a Sheet, `?c=rows-dialog&sheet=1`). With
// `glyph=<length>` the page sets `--ui-glyph` on the root, as a host raises its Button
// glyphs, and the close glyph should follow it. A Button beside the text shows the
// control height the comfort scale gives on a touch screen.
import { Button } from "@glass/components/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";

const q = new URLSearchParams(location.search);
const glyph = q.get("glyph");
if (glyph) document.documentElement.style.setProperty("--ui-glyph", glyph);
const sheet = q.get("sheet") === "1";
</script>

<template>
    <Dialog :default-open="true">
        <SheetContent v-if="sheet" side="right" data-testid="plate">
            <DialogTitle>A sheet</DialogTitle>
            <DialogDescription>Its close glyph reads the glyph token.</DialogDescription>
        </SheetContent>
        <DialogContent v-else data-testid="plate">
            <DialogTitle>A dialog</DialogTitle>
            <DialogDescription>Its close glyph reads the glyph token.</DialogDescription>
            <Button data-testid="scale-button">Save</Button>
        </DialogContent>
    </Dialog>
</template>
