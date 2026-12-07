<script setup lang="ts">
// The round 4 critic's cells.
// dlg (?dlg=1): a destructive quiet Button (off and on) and a destructive text Button on the glass Dialog's
//      plate, over cards as a dashboard draws them (as dialog.vue does).
// dlg2 (?dlg=2): the same, with a site's confirm footer: a neutral text Cancel and a destructive Button at
//      the default (secondary) emphasis, as value.js's delete dialogs draw them.
// dps: a live destructive primary and secondary Button on the page and on a light card (?dlg unset), and
//      a destructive primary in the Dialog's confirm footer (dlg2).
// fc: forced colours, a quiet toggle that is on beside one that is off (t-dq-tog flipped on, t-dq-off).
// tw: frame-by-frame ink and fill of quiet, secondary and text Buttons as a pointer enters, presses and
//      leaves, and as aria-pressed flips; on the page and on a light card.
import { onMounted, ref } from "vue";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { Button } from "@glass/components/button";

const mode = new URLSearchParams(window.location.search).get("dlg");
const dlg = mode === "1" || mode === "2";
const open = ref(dlg);
onMounted(() => {
    window.__m = {
        flip: (id: unknown) => {
            const b = document.getElementById(String(id))!;
            b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
        },
    };
});
</script>
<template>
    <div class="m-page" :class="dlg && 'c4-back'" data-ready>
        <template v-if="dlg">
            <div v-for="n in 6" :key="n" class="glass-resting c4-dcard">
                <strong>Card {{ n }}</strong>
                <p>Lights in the kitchen, the hall and the porch.</p>
            </div>
        </template>
        <template v-else>
            <div class="c4-row">
                <Button id="t-dq-off" emphasis="quiet" tone="destructive" style="inline-size: 9rem">Delete page</Button>
                <Button id="t-dq-tog" emphasis="quiet" tone="destructive" aria-pressed="false" style="inline-size: 9rem">Mute page</Button>
                <Button id="t-nq-off" emphasis="quiet" style="inline-size: 9rem">Pin page</Button>
                <Button id="t-sec" emphasis="secondary" style="inline-size: 9rem">Save page</Button>
                <Button id="t-dt" emphasis="text" tone="destructive">Remove page</Button>
            </div>
            <div class="c4-row">
                <Button id="t-dp" emphasis="primary" tone="destructive" style="inline-size: 9rem">Erase page</Button>
                <Button id="t-ds" emphasis="secondary" tone="destructive" style="inline-size: 9rem">Clear page</Button>
            </div>
            <div class="glass-resting c4-card">
                <Button id="c-dq-off" emphasis="quiet" tone="destructive" style="inline-size: 9rem">Delete card</Button>
                <Button id="c-dt" emphasis="text" tone="destructive">Remove card</Button>
                <Button id="c-dp" emphasis="primary" tone="destructive" style="inline-size: 9rem">Erase card</Button>
                <Button id="c-ds" emphasis="secondary" tone="destructive" style="inline-size: 9rem">Clear card</Button>
            </div>
        </template>
        <Dialog v-if="dlg" v-model:open="open">
            <DialogContent id="d-plate">
                <DialogHeader>
                    <DialogTitle>Living room</DialogTitle>
                    <DialogDescription>Three lights and a fan are on.</DialogDescription>
                </DialogHeader>
                <div class="c4-row">
                    <Button id="d-dq-off" emphasis="quiet" tone="destructive" style="inline-size: 9rem">Delete scene</Button>
                    <Button id="d-dq-on" emphasis="quiet" tone="destructive" aria-pressed="true" style="inline-size: 9rem">Mute scene</Button>
                    <Button id="d-dt" emphasis="text" tone="destructive">Remove scene</Button>
                </div>
                <DialogFooter v-if="mode === '2'">
                    <Button id="d-tc" emphasis="text">Cancel</Button>
                    <Button id="d-ds" tone="destructive">Delete scene</Button>
                    <Button id="d-dp" emphasis="primary" tone="destructive">Erase scene</Button>
                </DialogFooter>
                <DialogFooter v-else>
                    <Button emphasis="secondary">Close</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    </div>
</template>
<style>
.c4-row { display: flex; flex-wrap: wrap; gap: 24px; align-items: center; padding: 24px; }
.c4-card { display: flex; flex-wrap: wrap; gap: 24px; align-items: center; padding: 28px; border-radius: 24px; margin: 8px 24px; }
.c4-back { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; padding: 32px; }
.c4-dcard { padding: 20px; border-radius: 20px; }
</style>
