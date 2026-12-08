<script setup lang="ts">
// The critic's plate: a Dialog over a white page with a title, a body line and a muted line, ?scrim=subtle|default|strong.
import { ref } from "vue";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@glass/components/dialog";
const q = new URLSearchParams(location.search);
const scrim = (q.get("scrim") ?? "default") as "subtle" | "default" | "strong";
const open = ref(true);
</script>

<template>
    <div class="m-page" data-ready>
        <Dialog v-model:open="open">
            <DialogContent :scrim="scrim" data-w-plate style="inline-size: 420px">
                <DialogTitle data-w-title>Rename the layer</DialogTitle>
                <DialogDescription data-w-body>Give the layer a new name.</DialogDescription>
                <p class="text-muted-foreground" data-w-muted>Last renamed an hour ago.</p>
                <div data-w-blank style="block-size: 64px"></div>
            </DialogContent>
        </Dialog>
    </div>
</template>
