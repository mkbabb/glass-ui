<script setup lang="ts">
// Row 141 (LF-17): the light glass Dialog's words over a light page, read off the painted
// plate. The page behind it carries cards, words and a photo-like gradient, as a dashboard does.
import { onMounted, ref } from "vue";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { Separator } from "@glass/components/separator";
import { Button } from "@glass/components/button";
const open = ref(true);
onMounted(() => {
    window.__m = { open: () => open.value };
});
</script>
<template>
    <div class="m-page d-back" data-ready>
        <div v-for="n in 6" :key="n" class="glass-resting d-card">
            <strong>Card {{ n }}</strong>
            <p>Lights in the kitchen, the hall and the porch.</p>
        </div>
        <Dialog v-model:open="open">
            <DialogContent id="d-plate">
                <DialogHeader>
                    <DialogTitle id="d-title">Living room</DialogTitle>
                    <DialogDescription id="d-desc">Three lights and a fan are on.</DialogDescription>
                </DialogHeader>
                <p id="d-muted" class="text-muted-foreground">Last changed four minutes ago.</p>
                <Separator id="d-sep" label="Scenes" />
                <p id="d-body">Evening, reading and away.</p>
                <DialogFooter>
                    <Button emphasis="secondary" @click="open = false">Close</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    </div>
</template>
<style>
.d-back { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; padding: 32px; }
.d-card { padding: 20px; border-radius: 20px; }
</style>
