<script setup lang="ts">
// The critic's return-focus cell (row 118): a Tooltip on the button that opens a Dialog. The Dialog's
// own Done button closes it, which hands focus back to the trigger.
import { ref } from "vue";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@glass/components/dialog";
import { DialogTrigger } from "@glass/components/dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
const open = ref(false);
const tip = ref(false);
window.__m = { state: () => ({ dialog: open.value, tip: tip.value, active: document.activeElement?.getAttribute("data-k") ?? document.activeElement?.tagName }) };
</script>

<template>
    <div class="m-page" data-ready style="padding-block-start: 120px">
        <button type="button" class="m-btn" data-k="before">Before</button>
        <TooltipProvider :delay-duration="0">
            <Dialog v-model:open="open">
                <Tooltip v-model:open="tip">
                    <TooltipTrigger as-child>
                        <DialogTrigger as-child><button type="button" class="m-btn" data-t data-k="trigger">Settings</button></DialogTrigger>
                    </TooltipTrigger>
                    <TooltipContent data-tip>Opens the settings</TooltipContent>
                </Tooltip>
                <DialogContent>
                    <DialogTitle>Settings</DialogTitle>
                    <DialogDescription>Nothing to set.</DialogDescription>
                    <DialogClose as-child><button type="button" class="m-btn" data-close data-k="close">Done</button></DialogClose>
                </DialogContent>
            </Dialog>
        </TooltipProvider>
    </div>
</template>
