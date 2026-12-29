<script setup lang="ts">
import { nextTick, onMounted, ref } from "vue";
import { Command, CommandInput, CommandList, CommandGroup, CommandItem, CommandShortcut } from "@glass/components/command";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuShortcut } from "@glass/components/menu";
import { CommandDialog } from "@glass/components/command";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { Button } from "@glass/components/button";
import { Input } from "@glass/components/input";
import { Card } from "@glass/components/card";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { SegmentedTabs } from "@glass/components/tabs";
import { Aurora } from "@glass/components/aurora";
import Items from "./Items.vue";
const q = new URLSearchParams(location.search), scene = q.get("scene");
const WORDS = ["primary", "destructive", "info", "success", "warning", "muted-foreground"];
const HOSTS = ["glass-wash", "glass-quiet", "glass-card", "glass-floating", "glass-overlay"];
const EM = ["primary", "secondary"] as const, TO = ["neutral", "destructive"] as const;
const open = ref(false), tab = ref("a"), text = ref("Some words"), none = ref("");
onMounted(async () => { await nextTick(); open.value = true; await nextTick(); (window as any).__ready = true; });
const G = q.get("ground"); if (G) document.body.style.background = G;
</script>
<template>
  <main style="padding: 20px">
    <div v-if="scene === 'cmds'" style="display: grid; grid-template-columns: repeat(auto-fill, 300px); gap: 16px">
      <Command v-for="h in HOSTS" :key="h" :class="h" style="height: auto"><CommandInput placeholder="Find" /><CommandList><CommandGroup heading="All">
        <CommandItem v-for="w in WORDS" :key="w" :value="w" :data-row="w"><span :data-t="`cmd ${h}|${w}`" :style="{ color: `var(--${w})` }">Word</span><span :data-t="`cmd ${h}|own`">Own</span><CommandShortcut :data-t="`cmd ${h}|shortcut`">Cmd K</CommandShortcut></CommandItem>
      </CommandGroup></CommandList></Command>
    </div>
    <Dialog v-else-if="scene === 'cmdsheet'" v-model:open="open"><SheetContent side="bottom" :detents="[0.7, 1]"><DialogTitle>Title</DialogTitle><Command style="height: auto; width: 320px"><CommandInput placeholder="Find" /><CommandList><CommandGroup heading="All">
        <CommandItem v-for="w in WORDS" :key="w" :value="w" :data-row="w"><span :data-t="`cmd sheet|${w}`" :style="{ color: `var(--${w})` }">Word</span><span :data-t="`cmd sheet|own`">Own</span><CommandShortcut :data-t="`cmd sheet|shortcut`">Cmd K</CommandShortcut></CommandItem>
      </CommandGroup></CommandList></Command></SheetContent></Dialog>
    <CommandDialog v-else-if="scene === 'cmddialog'" v-model:open="open"><DialogTitle>Title</DialogTitle><CommandInput placeholder="Find" /><CommandList><CommandGroup heading="All">
        <CommandItem v-for="w in WORDS" :key="w" :value="w" :data-row="w" @select.prevent><span :data-t="`cmd dialog|${w}`" :style="{ color: `var(--${w})` }">Word</span><span :data-t="`cmd dialog|own`">Own</span></CommandItem>
      </CommandGroup></CommandList></CommandDialog>
    <DropdownMenu v-else-if="scene === 'opaquemenu' || scene === 'menu' || scene === 'firmmenu'" v-model:open="open"><DropdownMenuTrigger as-child><button type="button">Open</button></DropdownMenuTrigger>
      <DropdownMenuContent style="width: 320px" :data-surface="scene === 'opaquemenu' ? 'opaque' : undefined" :data-plate="scene === 'firmmenu' ? 'firm' : undefined"><DropdownMenuItem v-for="(w, i) in WORDS" :key="w" :data-row="w" :aria-current="q.get('cur') ? 'page' : undefined" @select.prevent><span :data-t="`${scene}|${w}`" :style="{ color: `var(--${w})` }">Word</span><span :data-t="`${scene}|own`">Own</span><DropdownMenuShortcut :data-t="`${scene}|shortcut`">Cmd K</DropdownMenuShortcut></DropdownMenuItem></DropdownMenuContent></DropdownMenu>
    <template v-else-if="scene === 'stand'">
      <div style="display: grid; grid-template-columns: repeat(auto-fill, 230px); gap: 16px">
        <div v-for="h in ['page', ...HOSTS]" :key="h" :class="h === 'page' ? '' : h" style="padding: 14px; display: grid; grid-template-columns: 90px 90px; gap: 10px">
          <template v-for="t in TO" :key="t"><Button v-for="e in EM" :key="e" size="sm" :emphasis="e" :tone="t" :data-b="`${h}|${t}|${e}`">Save it</Button></template></div></div>
    </template>
    <Popover v-else-if="scene === 'standpop'" v-model:open="open"><PopoverTrigger as-child><button type="button">Open</button></PopoverTrigger><PopoverContent aria-label="p" style="inline-size: 260px"><div style="padding: 14px; display: grid; grid-template-columns: 90px 90px; gap: 10px"><template v-for="t in TO" :key="t"><Button v-for="e in EM" :key="e" size="sm" :emphasis="e" :tone="t" :data-b="`popover|${t}|${e}`">Save it</Button></template></div></PopoverContent></Popover>
    <div v-else-if="scene === 'parts'" style="display: grid; grid-template-columns: repeat(auto-fill, 300px); gap: 16px">
      <div v-for="h in ['page', ...HOSTS]" :key="h" :class="h === 'page' ? '' : h" style="padding: 12px; display: grid; gap: 10px">
        <Input v-model="text" aria-label="a" :data-f="`${h}|value`" /><Input v-model="none" placeholder="Holder" aria-label="b" :data-f="`${h}|placeholder`" /><Input v-model="text" aria-invalid="true" aria-label="c" :data-f="`${h}|invalid`" /><Input v-model="none" placeholder="Holder" aria-invalid="true" aria-label="d" :data-f="`${h}|invalid placeholder`" />
        <SegmentedTabs v-model="tab" :options="[{ value: 'a', label: 'Aa' }, { value: 'b', label: 'Bb' }]" aria-label="t" :data-tabs="h" />
      </div></div>
    <div v-else-if="scene === 'aurora'" style="position: fixed; inset: 0"><Aurora style="width: 600px; height: 400px" data-a /></div>
    <div v-else-if="scene === 'items'" style="display: grid; grid-template-columns: repeat(auto-fill, 430px); gap: 16px"><div v-for="h in HOSTS" :key="h" :class="h" style="padding: 10px"><Items :host="h" /></div></div>
  </main>
</template>
