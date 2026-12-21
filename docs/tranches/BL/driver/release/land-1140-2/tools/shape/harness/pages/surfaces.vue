<script setup lang="ts">
// The surfaces: a card, a room card, an opaque-surface card and a toast always; one
// overlay open at a time by `which` (dialog, sheet, popover, menu, select, hint).
// Round 2 adds the plates that hold their blur at their own element (a deep Card, a veil
// Card, a deep Surface, the primary Button, which is deep, and the secondary one), and
// the focus cells: a `.glass-card` holding a button, a Card under the 11.2.1 changelog's
// focus rule, and a Card under value.js's embed rule (EmbedPicker.vue:110-114, at
// value.js origin/master b447e4304), copied verbatim but for `:deep()`.
import { onMounted } from "vue";
import { Card } from "@glass/components/card";
import { Surface } from "@glass/components/surface";
import { Button } from "@glass/components/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import { Toaster, toast } from "@glass/components/toast";

const props = defineProps<{ which?: string }>();
onMounted(() => {
    toast({ title: "Saved", description: "The figure was saved." });
});
</script>

<template>
    <TooltipProvider>
        <div class="grid gap-4" style="grid-template-columns: repeat(3, minmax(0, 14rem))">
            <Card data-cell="card"><div style="padding: 12px">Card</div></Card>
            <Card corner="room" data-cell="card-room"><div style="padding: 12px">Room</div></Card>
            <Card surface="opaque" data-cell="card-opaque"><div style="padding: 12px">Opaque</div></Card>
            <div data-glass="opaque" data-cell="div-switch"><Card data-cell="card-under-div"><div style="padding: 12px">Under a div switch</div></Card></div>
            <Card deep data-cell="card-deep"><div style="padding: 12px">Deep</div></Card>
            <Card surface="veil" data-cell="card-veil"><div style="padding: 12px">Veil</div></Card>
            <Surface tier="floating" deep data-cell="surface-deep" style="padding: 12px; border-radius: var(--radius-surface)">Deep surface</Surface>
            <div class="glass-card" data-cell="glass-card" style="padding: 12px"><button type="button" data-cell="glass-card-button">Open</button></div>
            <Card class="hook-card" data-cell="card-hook"><div style="padding: 12px"><button type="button" class="hook-open" data-cell="card-hook-button">Open</button></div></Card>
            <div class="embed-picker"><Card class="picker-plate" data-cell="card-embed"><div style="padding: 12px">Embed</div></Card></div>
            <div><Button emphasis="primary" data-cell="button-primary">Primary</Button> <Button data-cell="button-secondary">Secondary</Button></div>
        </div>
        <div style="margin-block-start: 16px">
            <Dialog v-if="props.which === 'dialog'" :default-open="true">
                <DialogTrigger as-child><Button>Open</Button></DialogTrigger>
                <DialogContent>
                    <DialogTitle>Dialog</DialogTitle>
                    <DialogDescription>A light glass dialog.</DialogDescription>
                    <Card data-cell="card-in-dialog"><div style="padding: 8px">Nested card</div></Card>
                    <div data-cell="relay-in-dialog" style="block-size: 24px; border: 1px solid currentColor; border-radius: max(var(--radius-floor), calc(var(--radius-ctx) - var(--radius-inset)))" />
                </DialogContent>
            </Dialog>
            <Dialog v-if="props.which === 'sheet'" :default-open="true">
                <DialogTrigger as-child><Button>Open</Button></DialogTrigger>
                <SheetContent side="right" scrim="strong">
                    <DialogTitle>Sheet</DialogTitle>
                    <DialogDescription>A strong-scrim sheet.</DialogDescription>
                </SheetContent>
            </Dialog>
            <Popover v-if="props.which === 'popover'" :default-open="true">
                <PopoverTrigger as-child><Button>Open</Button></PopoverTrigger>
                <PopoverContent>A popover's body.</PopoverContent>
            </Popover>
            <DropdownMenu v-if="props.which === 'menu'" :default-open="true">
                <DropdownMenuTrigger as-child><Button>Open</Button></DropdownMenuTrigger>
                <DropdownMenuContent><DropdownMenuItem>Duplicate</DropdownMenuItem><DropdownMenuItem>Rename</DropdownMenuItem></DropdownMenuContent>
            </DropdownMenu>
            <Select v-if="props.which === 'select'" :default-open="true" model-value="a">
                <SelectTrigger aria-label="Fruit" style="inline-size: 10rem"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="a">Apple</SelectItem><SelectItem value="b">Pear</SelectItem><SelectItem value="c">Plum</SelectItem></SelectContent>
            </Select>
            <Tooltip v-if="props.which === 'hint'" :default-open="true">
                <TooltipTrigger as-child><Button>Hover</Button></TooltipTrigger>
                <TooltipContent>A hint</TooltipContent>
            </Tooltip>
        </div>
        <Toaster />
    </TooltipProvider>
</template>

<style>
/* The 11.2.1 changelog's rule for a Card that keeps its focus lift. */
.hook-card:has(.hook-open:focus-visible) {
    --card-cast-rung: var(--glass-shadow-floating);
}
/* value.js's embed rule. */
.embed-picker .picker-plate.card {
    --glass-under-shadow-default: none;
    --card-cast-rung: none;
    --shadow-card: var(--shadow-sm);
}
</style>
