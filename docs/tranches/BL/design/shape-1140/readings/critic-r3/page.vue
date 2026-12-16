<script setup lang="ts">
// Critic round 3 page: menu rows and the relay at every plate, the Command inline and in a
// Dialog, a dock with its active seats and controls placed in it, Chips at every size, a
// square Avatar, and a subtree that sets the role tokens.
import { ref } from "vue";
import { Plus } from "@lucide/vue";
import { Card } from "@glass/components/card";
import { Button } from "@glass/components/button";
import { Chip } from "@glass/components/chip";
import { Avatar, AvatarFallback } from "@glass/components/avatar";
import { Input } from "@glass/components/input";
import { Textarea } from "@glass/components/textarea";
import { SegmentedTabs } from "@glass/components/tabs";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { Command, CommandGroup, CommandItem, CommandList } from "@glass/components/command";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { DockControl, GlassDock } from "@glass/components/dock";

const props = defineProps<{ which?: string }>();
const three = [{ value: "a", label: "Day" }, { value: "b", label: "Week" }, { value: "c", label: "Month" }];
const t1 = ref("a");
const t2 = ref("a");
const t3 = ref("a");
</script>

<template>
    <div class="grid gap-4" style="grid-template-columns: repeat(3, minmax(0, 16rem))">
        <div class="interactive-item" data-k="row-page" style="padding: 6px 10px">Row on the page</div>
        <Card data-k="card"><div class="interactive-item" data-k="row-card" style="padding: 6px 10px">Row in a card</div></Card>
        <Command class="glass-floating" data-k="cmd">
            <CommandList>
                <CommandGroup>
                    <CommandItem value="new" data-k="cmd-row">New file</CommandItem>
                    <CommandItem value="open">Open folder</CommandItem>
                </CommandGroup>
            </CommandList>
        </Command>
        <div class="flex flex-wrap gap-2 items-start">
            <Chip data-k="chip-md">Tag</Chip>
            <Chip size="xs" data-k="chip-xs">Tag</Chip>
            <Chip size="sm" data-k="chip-sm">Tag</Chip>
            <Chip size="lg" data-k="chip-lg">Tag</Chip>
            <Chip shape="pill" data-k="chip-pill">Pill</Chip>
            <Chip shape="pill" mode="selectable" data-k="chip-pill-sel">Pill</Chip>
            <Chip shape="cell" data-k="chip-cell">Cell</Chip>
        </div>
        <div class="flex gap-2 items-start">
            <Avatar shape="square" data-k="avatar-sq"><AvatarFallback>AB</AvatarFallback></Avatar>
            <Button data-k="btn">Save</Button>
            <Button size="icon" aria-label="Add" data-k="btn-icon"><Plus aria-hidden="true" /></Button>
        </div>
        <div class="sub-theme grid gap-2" data-k="sub">
            <Button data-k="sub-btn">Save</Button>
            <SegmentedTabs v-model="t1" :options="three" aria-label="Range" data-k="sub-tabs" />
            <Input model-value="Sub" aria-label="Sub" data-k="sub-input" />
            <Textarea model-value="Sub" aria-label="Sub area" data-k="sub-textarea" />
            <Card data-k="sub-card"><div style="padding: 8px">Card</div></Card>
        </div>
    </div>
    <div style="margin-block-start: 16px">
        <div v-if="props.which === 'dock'" data-k="dock-wrap" style="display: flex">
            <GlassDock :collapse="false" fit-content aria-label="Dock" data-k="dock">
                <DockControl :active="true" aria-label="On" data-k="dock-on"><Plus aria-hidden="true" /></DockControl>
                <DockControl :active="false" aria-label="Off" data-k="dock-off"><Plus aria-hidden="true" /></DockControl>
                <DockControl shape="tab" :active="true" data-k="dock-tab-on">Tab</DockControl>
                <SegmentedTabs v-model="t2" :options="three" aria-label="Range" data-k="dock-tabs" />
                <Input model-value="Field" aria-label="Field" style="inline-size: 8rem" data-k="dock-input" />
            </GlassDock>
        </div>
        <DropdownMenu v-if="props.which === 'menu'" :default-open="true">
            <DropdownMenuTrigger as-child><Button>Open</Button></DropdownMenuTrigger>
            <DropdownMenuContent><DropdownMenuItem data-k="menu-row">Duplicate</DropdownMenuItem><DropdownMenuItem>Rename</DropdownMenuItem></DropdownMenuContent>
        </DropdownMenu>
        <Popover v-if="props.which === 'popover'" :default-open="true">
            <PopoverTrigger as-child><Button>Open</Button></PopoverTrigger>
            <PopoverContent>
                <div class="interactive-item" data-k="row-pop" style="padding: 6px 10px">Row in a popover</div>
                <Input model-value="x" aria-label="In popover" data-k="pop-input" />
                <SegmentedTabs v-model="t3" :options="three" aria-label="Range" data-k="pop-tabs" />
                <Card data-k="pop-card"><Input model-value="y" aria-label="In card in popover" data-k="pop-card-input" /></Card>
            </PopoverContent>
        </Popover>
        <Dialog v-if="props.which === 'dialog'" :default-open="true">
            <DialogTrigger as-child><Button>Open</Button></DialogTrigger>
            <DialogContent>
                <DialogTitle>Dialog</DialogTitle>
                <DialogDescription>Rows in a dialog.</DialogDescription>
                <div class="interactive-item" data-k="row-dialog" style="padding: 6px 10px">Row in a dialog</div>
                <Command data-k="dlg-cmd">
                    <CommandList><CommandGroup><CommandItem value="a" data-k="dlg-cmd-row">Alpha</CommandItem></CommandGroup></CommandList>
                </Command>
            </DialogContent>
        </Dialog>
        <div v-if="props.which === 'select'" class="flex gap-8 items-start">
            <Select :default-open="true" model-value="a">
                <SelectTrigger aria-label="Fruit" style="inline-size: 10rem" data-k="sel-trigger"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="a" data-k="sel-row">Apple</SelectItem><SelectItem value="b">Pear</SelectItem></SelectContent>
            </Select>
        </div>
        <Dialog v-if="props.which === 'sheet'" :default-open="true">
            <DialogTrigger as-child><Button>Open</Button></DialogTrigger>
            <SheetContent side="right">
                <DialogTitle>Sheet</DialogTitle>
                <DialogDescription>Rows in a sheet.</DialogDescription>
                <div class="interactive-item" data-k="row-sheet" style="padding: 6px 10px">Row in a sheet</div>
            </SheetContent>
        </Dialog>
    </div>
</template>
