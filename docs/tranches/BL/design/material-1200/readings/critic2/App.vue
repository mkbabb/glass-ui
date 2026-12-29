<script setup lang="ts">
import { nextTick, onMounted, ref } from "vue";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { Dialog, DialogTitle } from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@glass/components/menu";
import { Button } from "@glass/components/button";
import { Badge } from "@glass/components/badge";
import { Chip } from "@glass/components/chip";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import Items from "./Items.vue";
const q = new URLSearchParams(location.search), scene = q.get("scene") ?? "hosts";
const open = ref(false);
if (q.get("ground")) document.body.style.background = q.get("ground")!;
onMounted(async () => { await nextTick(); open.value = true; await nextTick(); (window as any).__ready = true; });
const HOSTS = ["glass-wash", "glass-quiet", "glass-card", "glass-floating", "glass-overlay"];
</script>
<template><main style="padding:12px">
<div v-if="scene === 'hosts'" style="display:grid;grid-template-columns:repeat(3,440px);gap:16px"><div v-for="h in HOSTS" :key="h" :class="h" style="padding:14px"><Items :host="h" /></div></div>
<Popover v-else-if="scene === 'popover'" v-model:open="open"><PopoverTrigger as-child><button>o</button></PopoverTrigger><PopoverContent aria-label="p" style="width:440px;max-inline-size:none;inline-size:440px"><Items host="popover" /></PopoverContent></Popover>
<Dialog v-else-if="scene === 'sheet'" v-model:open="open"><SheetContent side="bottom" :detents="[0.6, 1]"><DialogTitle>T</DialogTitle><div style="width:440px;padding:8px"><Items host="sheet" /></div></SheetContent></Dialog>
<DropdownMenu v-else-if="scene === 'menu'" v-model:open="open"><DropdownMenuTrigger as-child><button>o</button></DropdownMenuTrigger><DropdownMenuContent style="width:280px"><DropdownMenuItem v-for="t in ['primary','destructive','info','success','warning','muted-foreground']" :key="t" :data-p="`row|${t}`"><span :data-t="`menu|row-${t}`" :style="{color:`var(--${t})`}">Word {{ t }}</span></DropdownMenuItem></DropdownMenuContent></DropdownMenu>
</main></template>
<style>.word{font-weight:600}</style>
