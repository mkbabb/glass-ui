<script setup lang="ts">
// The sites page (round 3): one of each control and surface the letters name, read under a
// site's own lines (entry.ts, site=<name>). Its parts follow the round-2 critic's page
// (readings/critic-r2/page.vue), with an inline Command added for its rows. `ha` puts
// Home Assistant's class `sheet` on DialogContent and SheetContent. One overlay is open
// at a time, by `which`.
import { ref, onMounted } from "vue";
import { Plus } from "@lucide/vue";
import { Button } from "@glass/components/button";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { SegmentedTabs } from "@glass/components/tabs";
import { Input } from "@glass/components/input";
import { Textarea } from "@glass/components/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Chip } from "@glass/components/chip";
import { Badge } from "@glass/components/badge";
import { Checkbox } from "@glass/components/checkbox";
import { Card } from "@glass/components/card";
import { Command, CommandGroup, CommandItem, CommandList } from "@glass/components/command";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import { Toaster, toast } from "@glass/components/toast";

const props = defineProps<{ which?: string; ha?: boolean }>();
const three = [
    { value: "a", label: "Day" },
    { value: "b", label: "Week" },
    { value: "c", label: "Month" },
];
const tab = ref("b");
const tg = ref("b");
const sel = ref("a");
onMounted(() => {
    if (props.which === "toast") toast({ title: "Saved", description: "Saved." });
});
</script>

<template>
    <TooltipProvider>
        <div class="flex flex-wrap items-center gap-3">
            <Button size="xs" data-k="btn-xs">Xs</Button>
            <Button size="sm" data-k="btn-sm">Small</Button>
            <Button data-k="btn-md">Medium</Button>
            <Button size="lg" data-k="btn-lg">Large</Button>
            <Button emphasis="quiet" icon-only aria-label="Add" data-k="btn-icon"><Plus aria-hidden="true" /></Button>
            <ToggleGroup v-model="tg" type="single" aria-label="Mode" data-k="tg">
                <ToggleGroupItem value="a">Alpha</ToggleGroupItem>
                <ToggleGroupItem value="b">Beta</ToggleGroupItem>
            </ToggleGroup>
            <SegmentedTabs v-model="tab" :options="three" aria-label="Range" data-k="tabs" />
            <Input model-value="Medium" aria-label="Medium" style="inline-size: 10rem" data-k="input" />
            <Textarea model-value="Notes" rows="2" aria-label="Notes" style="inline-size: 12rem" data-k="textarea" />
            <Select v-model="sel">
                <SelectTrigger aria-label="Pick" style="inline-size: 9rem" data-k="trigger"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="a">Apple</SelectItem><SelectItem value="b">Pear</SelectItem></SelectContent>
            </Select>
            <Chip data-k="chip">Default chip</Chip>
            <Chip shape="pill" data-k="chip-pill">Pill chip</Chip>
            <Badge data-k="badge">Count 3</Badge>
            <Checkbox :model-value="true" aria-label="Check" data-k="checkbox" />
            <button type="button" class="data-table-sort" data-k="sort" style="inline-size: 8rem">Name</button>
            <div class="glass-well" data-k="well" style="inline-size: 6rem; block-size: 2.5rem"></div>
        </div>
        <div class="grid gap-3" style="grid-template-columns: repeat(2, 16rem); margin-block-start: 16px">
            <Card data-k="card"><div style="padding: 12px">Card</div></Card>
            <Command class="glass-floating" data-k="cmd">
                <CommandList>
                    <CommandGroup>
                        <CommandItem value="new">New file</CommandItem>
                        <CommandItem value="open">Open folder</CommandItem>
                    </CommandGroup>
                </CommandList>
            </Command>
        </div>
        <div style="margin-block-start: 16px">
            <Dialog v-if="props.which === 'dialog'" :default-open="true">
                <DialogTrigger as-child><Button>Open</Button></DialogTrigger>
                <DialogContent :class="props.ha ? 'sheet' : undefined">
                    <DialogTitle>Dialog</DialogTitle><DialogDescription>Body.</DialogDescription>
                </DialogContent>
            </Dialog>
            <Dialog v-if="props.which === 'sheet'" :default-open="true">
                <DialogTrigger as-child><Button>Open</Button></DialogTrigger>
                <SheetContent side="bottom" :class="props.ha ? 'sheet' : undefined">
                    <DialogTitle>Sheet</DialogTitle><DialogDescription>Body.</DialogDescription>
                </SheetContent>
            </Dialog>
            <Popover v-if="props.which === 'popover'" :default-open="true">
                <PopoverTrigger as-child><Button>Open</Button></PopoverTrigger>
                <PopoverContent>Popover body. <Input model-value="x" aria-label="In popover" data-k="pop-input" /></PopoverContent>
            </Popover>
            <DropdownMenu v-if="props.which === 'menu'" :default-open="true">
                <DropdownMenuTrigger as-child><Button>Open</Button></DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem>Duplicate</DropdownMenuItem>
                    <DropdownMenuItem>Rename</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <Select v-if="props.which === 'select'" :default-open="true" model-value="a">
                <SelectTrigger aria-label="Fruit" style="inline-size: 10rem"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="a">Apple</SelectItem><SelectItem value="b">Pear</SelectItem></SelectContent>
            </Select>
            <Tooltip v-if="props.which === 'hint'" :default-open="true">
                <TooltipTrigger as-child><Button>Hover</Button></TooltipTrigger>
                <TooltipContent>A hint</TooltipContent>
            </Tooltip>
        </div>
        <Toaster />
    </TooltipProvider>
</template>
