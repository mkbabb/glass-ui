<script setup lang="ts">
// Round 6's page (repin-leave harness/r6): the round-5 critic's page, with
//   s=ctxsub     the same Export sub-menu on a ContextMenu over a button (modal=1 for a
//                modal one)
// The round-5 critic's page (critic5/app): round 5's page, with
//   s=menudialog&modal=0  the menu whose item opens a Dialog, non-modal (glass's default)
//   s=ctxdialog  a ContextMenu whose first item opens a Dialog
//   s=seldialog  a Select whose pick opens a Dialog (its change handler)
//   s=menusub    a DropdownMenu with an Export sub-menu (modal=1 for a modal one), as
//                colour's palette card menu cascades its export formats
// Round 5's page (repin-leave harness/r5): the round-4 critic's page, with
//   s=ctx       a ContextMenu over a button, opened by a contextmenu event while the
//               button has focus (as the ContextMenu key does)
//   s=dlgselect a Select inside a modal Dialog (opened with the "opendlg" button)
//   s=vpop      (with flow=1) a Popover placed against the consumer's own box, pinned
//               to the screen's top beside its trigger, as keyframes' easing picker is
// The round-4 critic's page: the round-3 critic's page, with
//   dock=1      (with flow=1) the trigger sits in a fixed bar over a page that scrolls,
//               as a fixed dock does
// The round-3 critic's page: round 2's page (one surface per load, ?s=<surface>) with
//   sticky=1    (with flow=1) the trigger sits in a sticky bar at the top of the page
//   sbox=1      the trigger sits in a sticky bar inside a scroll box, as a paper scroller
//   s=sheetpop  a bottom Sheet holding a modal Popover and a button of its own
//   select  an anchored Select;  menu  a DropdownMenu (modal=0 for a non-modal one)
//   pop     a click Popover (modal=1 for a modal one)
//   menudialog  a DropdownMenu whose item opens a Dialog in its select handler
// flow=1 puts the stage in a page that scrolls. A text field sits at the top of the
// page, and a plain button follows the trigger in tab order.
import { onMounted, ref, shallowRef } from "vue";
import { Button } from "@glass/components/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { ContextMenu, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@glass/components/menu";

const params = new URLSearchParams(window.location.search);
const s = params.get("s") ?? "select";
const modal = params.get("modal") === "1" || ((s === "menu" || s === "menudialog") && params.get("modal") !== "0");
const SUBS = ["PNG", "SVG", "CSS"];
const flow = params.get("flow") === "1";
const sticky = params.get("sticky") === "1";
const sbox = params.get("sbox") === "1";
const phone = params.get("phone") === "1";
const dock = params.get("dock") === "1";
const EASINGS = ["Linear", "Ease In", "Ease Out", "Ease In-Out", "Back In", "Back Out"];
const value = ref("Linear");
const dialogOpen = ref(false);
const sheetOpen = ref(false);
const sheetPresses = ref(0);

declare global {
    interface Window {
        __c2: { focus: { t: number; who: string }[]; picks: string[]; sheetPresses: () => number };
    }
}
window.__c2 = { focus: [], picks: [], sheetPresses: () => sheetPresses.value };
const who = (el: Element | null) =>
    !el ? "none" : el === document.body ? "body" : (el.getAttribute("data-testid") ?? `${el.tagName.toLowerCase()}:${el.getAttribute("role") ?? ""}:${(el.textContent ?? "").trim().slice(0, 12)}`);
document.addEventListener("focusin", (e) => window.__c2.focus.push({ t: performance.now(), who: who(e.target as Element) }), true);
function pick(item: string) {
    window.__c2.picks.push(item);
}
const pinned = shallowRef<{ getBoundingClientRect: () => DOMRect; contextElement: Element }>();
onMounted(() => {
    const t = document.querySelector('[data-testid="trigger"]');
    if (s !== "vpop" || !t) return;
    pinned.value = {
        getBoundingClientRect: () => {
            const r = t.getBoundingClientRect();
            return new DOMRect(r.left, 16, r.width, 0);
        },
        contextElement: t,
    };
});
function openDialog() {
    pick("delete");
    dialogOpen.value = true;
}
</script>

<template>
    <div class="c2-page" :data-flow="flow ? '' : undefined" :data-phone="phone ? '' : undefined" :data-sbox="sbox ? '' : undefined" :data-dock="dock ? '' : undefined">
        <input data-testid="field" class="c2-field" placeholder="Search" />
        <template v-if="flow && !sticky && !dock"><div v-for="i in 12" :key="'a' + i" class="c2-block">Row {{ i }}</div></template>
        <div :class="sbox ? 'c3-box' : undefined" data-testid="box">
            <div :class="sticky || sbox ? 'c3-bar' : undefined">
                <div class="c2-stage">
                    <Select v-if="s === 'select' || s === 'seldialog'" v-model="value" @update:model-value="s === 'seldialog' && openDialog()">
                        <SelectTrigger data-testid="trigger" aria-label="Easing" class="c2-trigger">
                            <SelectValue placeholder="Easing" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem v-for="e in EASINGS" :key="e" :value="e">{{ e }}</SelectItem>
                        </SelectContent>
                    </Select>
                    <component :is="s === 'ctxsub' ? ContextMenu : DropdownMenu" v-else-if="s === 'menusub' || s === 'ctxsub'" :modal="modal">
                        <DropdownMenuTrigger as-child>
                            <Button data-testid="trigger" class="c2-trigger">Palette</Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuItem @select="pick('Rename')">Rename</DropdownMenuItem>
                            <DropdownMenuSub>
                                <DropdownMenuSubTrigger data-testid="subtrigger">Export</DropdownMenuSubTrigger>
                                <DropdownMenuSubContent>
                                    <DropdownMenuItem v-for="e in SUBS" :key="e" :data-testid="'sub-' + e" @select="pick(e)">{{ e }}</DropdownMenuItem>
                                </DropdownMenuSubContent>
                            </DropdownMenuSub>
                            <DropdownMenuItem @select="pick('Delete')">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                    </component>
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
                    <Button v-else-if="s === 'sheetpop'" data-testid="opensheet" @click="sheetOpen = true">Open sheet</Button>
                    <ContextMenu v-else-if="s === 'ctx' || s === 'ctxdialog'">
                        <DropdownMenuTrigger as-child>
                            <button type="button" data-testid="trigger" class="c2-trigger">Canvas</button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuItem v-if="s === 'ctxdialog'" data-testid="delete" @select="openDialog">Delete…</DropdownMenuItem>
                            <DropdownMenuItem v-for="e in EASINGS.slice(0, 4)" :key="e" @select="pick(e)">{{ e }}</DropdownMenuItem>
                        </DropdownMenuContent>
                    </ContextMenu>
                    <Button v-else-if="s === 'dlgselect'" data-testid="opendlg" @click="dialogOpen = true">Open dialog</Button>
                    <Popover v-else-if="s === 'vpop'">
                        <PopoverTrigger as-child>
                            <Button data-testid="trigger" class="c2-trigger">Easing</Button>
                        </PopoverTrigger>
                        <PopoverContent :reference="pinned">
                            <div class="c2-pop">
                                <Button v-for="e in EASINGS.slice(0, 3)" :key="e" @click="pick(e)">{{ e }}</Button>
                            </div>
                        </PopoverContent>
                    </Popover>
                    <button type="button" data-testid="next" class="c2-next">Next</button>
                </div>
            </div>
            <template v-if="sticky || sbox"><div v-for="i in 30" :key="'s' + i" class="c2-block">Row {{ i }}</div></template>
        </div>
        <Dialog v-if="s === 'menudialog' || s === 'ctxdialog' || s === 'seldialog'" v-model:open="dialogOpen">
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Delete the palette?</DialogTitle>
                    <DialogDescription>This cannot be undone.</DialogDescription>
                </DialogHeader>
                <Button data-testid="cancel" @click="dialogOpen = false">Cancel</Button>
            </DialogContent>
        </Dialog>
        <Dialog v-if="s === 'dlgselect'" v-model:open="dialogOpen">
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Curve</DialogTitle>
                    <DialogDescription>A Select inside a modal Dialog.</DialogDescription>
                </DialogHeader>
                <Select v-model="value">
                    <SelectTrigger data-testid="trigger" aria-label="Easing" class="c2-trigger">
                        <SelectValue placeholder="Easing" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem v-for="e in EASINGS" :key="e" :value="e">{{ e }}</SelectItem>
                    </SelectContent>
                </Select>
            </DialogContent>
        </Dialog>
        <Dialog v-if="s === 'sheetpop'" v-model:open="sheetOpen">
            <SheetContent side="bottom">
                <DialogTitle>Filters sheet</DialogTitle>
                <DialogDescription>A sheet with a modal popover in it.</DialogDescription>
                <div class="c3-sheetrow">
                    <Popover modal>
                        <PopoverTrigger as-child>
                            <Button data-testid="trigger">Kind</Button>
                        </PopoverTrigger>
                        <PopoverContent>
                            <div class="c2-pop">
                                <Button v-for="e in EASINGS.slice(0, 3)" :key="e" @click="pick(e)">{{ e }}</Button>
                            </div>
                        </PopoverContent>
                    </Popover>
                    <Button data-testid="sheetaction" @click="sheetPresses += 1">Sheet action</Button>
                </div>
            </SheetContent>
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
.c2-page:not([data-flow]):not([data-phone]):not([data-sbox]) .c2-stage {
    position: fixed;
    left: 480px;
    top: 200px;
}
.c2-page[data-flow] .c2-stage {
    margin: 24px 0;
}
.c2-page[data-dock] .c2-stage {
    position: fixed;
    left: 480px;
    top: 200px;
    margin: 0;
    z-index: 5;
}
.c3-bar {
    position: sticky;
    top: 0;
    z-index: 5;
    padding: 8px 0;
    background: oklch(0.95 0.02 250);
}
.c3-box {
    height: 560px;
    margin-top: 16px;
    overflow: auto;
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
.c3-sheetrow {
    display: flex;
    gap: 12px;
    padding: 16px 0 48px;
}
.c2-status {
    position: fixed;
    right: 16px;
    bottom: 24px;
}
</style>
