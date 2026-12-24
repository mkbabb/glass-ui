<script setup lang="ts">
import { ref } from "vue";
import { ContextMenu, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuShortcut, DropdownMenuTrigger } from "@glass/components/menu";
import { Command, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@glass/components/command";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@glass/components/select";
import { Slider } from "@glass/components/slider";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
const picked = ref(""); const v = ref([0]); const r = ref([20, 80]);
Object.assign(window, { __picked: () => picked.value, __v: () => [...v.value] });
</script>
<template>
    <ContextMenu><DropdownMenuTrigger as-child><div data-probe="region" tabindex="0" class="border p-6">Region <button data-probe="inner">Row action</button></div></DropdownMenuTrigger>
        <DropdownMenuContent aria-label="Region actions"><DropdownMenuItem @select="picked = 'copy'">Copy</DropdownMenuItem><DropdownMenuItem @select="picked = 'cut'">Cut</DropdownMenuItem></DropdownMenuContent></ContextMenu>
    <ContextMenu><DropdownMenuTrigger data-probe="off" disabled>Off</DropdownMenuTrigger><DropdownMenuContent aria-label="Off actions"><DropdownMenuItem>No</DropdownMenuItem></DropdownMenuContent></ContextMenu>
    <DropdownMenu><DropdownMenuTrigger data-probe="drop">Drop</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuLabel data-probe="mlabel">Edit</DropdownMenuLabel><DropdownMenuItem>Paste <DropdownMenuShortcut data-probe="mshort">P</DropdownMenuShortcut></DropdownMenuItem></DropdownMenuContent></DropdownMenu>
    <Command><CommandInput placeholder="Find" aria-label="Find" /><CommandList><CommandGroup heading="Places"><CommandItem value="raleigh">Raleigh <CommandShortcut data-probe="cshort">R</CommandShortcut></CommandItem></CommandGroup></CommandList></Command>
    <p class="text-caption" data-probe="caption">A caption</p>
    <Slider v-for="s in (['sm', 'md', 'lg'] as const)" :key="s" :data-probe="`sl-${s}`" :size="s" :aria-label="`Size ${s}`" v-model="v" :expand="s !== 'lg'" />
    <Slider data-probe="sl-range" aria-label="Years" v-model="r" />
    <Slider data-probe="sl-spec" variant="spectrum" size="sm" aria-label="Hue" v-model="v" />
    <Slider data-probe="sl-vert" orientation="vertical" aria-label="Tall" class="h-40" v-model="v" />
    <Select default-value="long"><SelectTrigger data-probe="st" aria-label="County" class="w-56"><SelectValue /></SelectTrigger><SelectContent><SelectGroup><SelectLabel data-probe="slabel">Counties</SelectLabel><SelectItem value="long">Mecklenburg County, southern Piedmont</SelectItem></SelectGroup></SelectContent></Select>
    <Select default-value="a"><SelectTrigger data-probe="st-class" aria-label="Short" class="h-auto min-h-8 w-40 site-mark"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="a">Wake</SelectItem></SelectContent></Select>
    <Dialog><DialogTrigger data-probe="dlg">Dialog</DialogTrigger><DialogContent><DialogTitle>Share</DialogTitle><DialogDescription>Send a link.</DialogDescription><button>Ok</button></DialogContent></Dialog>
    <Dialog><DialogTrigger data-probe="sheet">Sheet</DialogTrigger><SheetContent><DialogTitle>Filters</DialogTitle><DialogDescription>Narrow the list.</DialogDescription><button>Ok</button></SheetContent></Dialog>
    <Popover><PopoverTrigger data-probe="pop">Popover</PopoverTrigger><PopoverContent aria-label="Layers"><button>Ok</button></PopoverContent></Popover>
</template>
