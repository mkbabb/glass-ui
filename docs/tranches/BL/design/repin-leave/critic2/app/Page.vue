<script setup lang="ts">
// The round-2 critic's page: one surface per load, ?s=<surface>.
//   select  an anchored Select;  menu  a DropdownMenu (modal=0 for a non-modal one)
//   pop     a click Popover (modal=1 for a modal one)
//   menudialog  a DropdownMenu whose item opens a Dialog in its select handler
// flow=1 puts the stage in a page that scrolls. A text field sits at the top of the
// page, and a plain button follows the trigger in tab order.
import { ref } from "vue";
import { Button } from "@glass/components/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "select";
const modal = params.get("modal") === "1" || (s === "menu" && params.get("modal") !== "0") || (s === "menudialog");
const flow = params.get("flow") === "1";
const phone = params.get("phone") === "1";
const EASINGS = ["Linear", "Ease In", "Ease Out", "Ease In-Out", "Back In", "Back Out"];
const value = ref("Linear");
const dialogOpen = ref(false);

declare global {
    interface Window {
        __c2: { focus: { t: number; who: string }[]; picks: string[] };
    }
}
window.__c2 = { focus: [], picks: [] };
const who = (el: Element | null) =>
    !el ? "none" : el === document.body ? "body" : (el.getAttribute("data-testid") ?? `${el.tagName.toLowerCase()}:${el.getAttribute("role") ?? ""}:${(el.textContent ?? "").trim().slice(0, 12)}`);
document.addEventListener("focusin", (e) => window.__c2.focus.push({ t: performance.now(), who: who(e.target as Element) }), true);
function pick(item: string) {
    window.__c2.picks.push(item);
}
function openDialog() {
    pick("delete");
    dialogOpen.value = true;
}
</script>

<template>
    <div class="c2-page" :data-flow="flow ? '' : undefined" :data-phone="phone ? '' : undefined">
        <input data-testid="field" class="c2-field" placeholder="Search" />
        <template v-if="flow"><div v-for="i in 12" :key="'a' + i" class="c2-block">Row {{ i }}</div></template>
        <div class="c2-stage">
            <Select v-if="s === 'select'" v-model="value">
                <SelectTrigger data-testid="trigger" aria-label="Easing" class="c2-trigger">
                    <SelectValue placeholder="Easing" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem v-for="e in EASINGS" :key="e" :value="e">{{ e }}</SelectItem>
                </SelectContent>
            </Select>
            <DropdownMenu v-else-if="s === 'menu' || s === 'menudialog'" :modal="modal">
                <DropdownMenuTrigger as-child>
                    <Button data-testid="trigger" class="c2-trigger">Sections</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem v-if="s === 'menudialog'" data-testid="delete" @select="openDialog">Delete…</DropdownMenuItem>
                    <DropdownMenuItem v-for="e in EASINGS.slice(0, 4)" :key="e" @select="pick(e)">{{ e }}</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <Popover v-else-if="s === 'pop'" :modal="modal">
                <PopoverTrigger as-child>
                    <Button data-testid="trigger" class="c2-trigger">Filters</Button>
                </PopoverTrigger>
                <PopoverContent>
                    <div class="c2-pop">
                        <Button v-for="e in EASINGS.slice(0, 3)" :key="e" @click="pick(e)">{{ e }}</Button>
                    </div>
                </PopoverContent>
            </Popover>
            <button type="button" data-testid="next" class="c2-next">Next</button>
        </div>
        <Dialog v-if="s === 'menudialog'" v-model:open="dialogOpen">
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Delete the palette?</DialogTitle>
                    <DialogDescription>This cannot be undone.</DialogDescription>
                </DialogHeader>
                <Button data-testid="cancel" @click="dialogOpen = false">Cancel</Button>
            </DialogContent>
        </Dialog>
        <template v-if="flow"><div v-for="i in 24" :key="'b' + i" class="c2-block">Row {{ i }}</div></template>
        <output class="c2-status" data-testid="status" :data-value="value">{{ value }}</output>
    </div>
</template>

<style>
.c2-page {
    min-height: 100dvh;
    padding: 16px;
    background: linear-gradient(160deg, oklch(0.72 0.12 250), oklch(0.8 0.1 40));
}
.c2-field {
    display: block;
    width: 320px;
    height: 40px;
    padding: 0 12px;
}
.c2-block {
    height: 72px;
    margin-top: 12px;
    border-radius: 12px;
    background: oklch(1 0 0 / 0.35);
}
.c2-page[data-phone] .c2-field {
    position: fixed;
    left: 16px;
    top: 320px;
}
.c2-page[data-phone] .c2-stage {
    position: fixed;
    left: 16px;
    bottom: 96px;
}
.c2-page:not([data-flow]):not([data-phone]) .c2-stage {
    position: fixed;
    left: 480px;
    top: 200px;
}
.c2-page[data-flow] .c2-stage {
    margin: 24px 0;
}
.c2-stage {
    display: flex;
    gap: 12px;
    align-items: center;
}
.c2-trigger {
    min-width: 200px;
    height: 44px;
}
.c2-pop {
    display: grid;
    gap: 8px;
}
.c2-status {
    position: fixed;
    right: 16px;
    bottom: 24px;
}
</style>
