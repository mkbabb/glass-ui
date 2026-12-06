<script setup lang="ts">
// Round 2's double-click cell: a button that opens a confirm through a DialogTrigger (?via=trigger)
// or by setting `open` on its click (?via=click); ?dismiss=deliberate|free.
import { ref } from "vue";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@glass/components/dialog";
const q = new URLSearchParams(window.location.search);
const via = q.get("via") ?? "trigger";
const dismiss = (q.get("dismiss") ?? "deliberate") as "free" | "deliberate";
const open = ref(false);
window.__m = { state: () => ({ open: open.value, plate: !!document.querySelector('[data-slot="dialog-content"]') }) };
</script>

<template>
    <div class="m-page" data-ready style="padding: 160px">
        <Dialog v-model:open="open">
            <DialogTrigger v-if="via === 'trigger'" as-child>
                <button type="button" class="m-btn" data-seat>Delete</button>
            </DialogTrigger>
            <DialogContent :dismiss="dismiss">
                <DialogTitle>Delete the row?</DialogTitle>
                <DialogDescription>It cannot be undone.</DialogDescription>
            </DialogContent>
        </Dialog>
        <button v-if="via === 'click'" type="button" class="m-btn" data-seat @click="open = true">Delete</button>
    </div>
</template>
