<script setup lang="ts">
import { nextTick, onMounted, ref } from "vue";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@glass/components/select";
import { Input } from "@glass/components/input";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuShortcut } from "@glass/components/menu";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@glass/components/tooltip";
import { Dialog, DialogContent, DialogTitle } from "@glass/components/dialog";
import { GlassDock, DockControl } from "@glass/components/dock";
import { Card } from "@glass/components/card";
import { Button } from "@glass/components/button";
import { Surface } from "@glass/components/surface";
import { SegmentedTabs } from "@glass/components/tabs";
import { Checkbox } from "@glass/components/checkbox";
import { Command, CommandInput, CommandList, CommandGroup, CommandItem, CommandShortcut } from "@glass/components/command";

const q = new URLSearchParams(location.search);
const scene = q.get("scene") ?? "plates";
const luma = q.get("luma");
for (const [k, v] of Object.entries(JSON.parse(q.get("vars") ?? "{}"))) document.documentElement.style.setProperty(k, v as string);
if (q.get("css")) document.head.append(Object.assign(document.createElement("style"), { textContent: q.get("css") }));
const RUNGS = ["glass-wash", "glass-quiet", "glass-resting", "glass-card", "glass-floating", "glass-overlay"];
const HUES: Record<string, string> = { fourier: "#bf4040", chebyshev: "#3d72b8", legendre: "#9545b8" };
const TINTS: Record<string, string> = { red: "#ff0000", yellow: "#ffff00", lime: "#00ff00", cyan: "#00ffff", blue: "#0000ff", magenta: "#ff00ff", black: "#000000", white: "#ffffff", bf4040: "#bf4040", b3d72b8: "#3d72b8", none: "" };
const hues = ref(Object.keys(TINTS));
const chips = ref(["bf4040", "b3d72b8", "p9545b8"]);
const sel = ref("normal");
const text = ref("1000ms");
const multi = ref(["fourier", "chebyshev", "legendre", "neutral"]);
const tab = ref("one");
const on = ref(true);
const open = ref(false);
onMounted(async () => {
    await nextTick();
    if (q.get("open") !== "0") open.value = true;
    await nextTick();
    (window as unknown as { __ready: boolean }).__ready = true;
});
const G = q.get("ground");
if (G) document.body.style.background = G;
</script>

<template>
    <main style="padding: 20px">
        <!-- Each ink of a plate is painted as a solid swatch, so its colour is read off pixels. -->
        <template v-if="scene === 'plates'">
            <div style="display: grid; grid-template-columns: repeat(auto-fill, 150px); gap: 20px">
                <div v-for="r in RUNGS" :key="r" :class="r" :data-probe="r" class="plate" :style="luma ? { '--glass-backdrop-luma': luma } : {}">
                    <i class="ink fg" /><i class="ink muted" /><i class="ink strong" /><i class="ink edge" />
                </div>
                <div class="glass-floating plate" data-probe="floating-dense" style="--glass-veil-tier: var(--glass-bound)">
                    <i class="ink fg" /><i class="ink muted" /><i class="ink strong" /><i class="ink edge" />
                </div>
                <Surface tier="floating" class="plate" data-probe="surface-dense" style="--glass-veil-tier: var(--glass-bound)">
                    <i class="ink fg" /><i class="ink muted" /><i class="ink strong" /><i class="ink edge" />
                </Surface>
            </div>
        </template>
        <template v-else-if="scene === 'field'">
            <section class="fieldrow" data-where="page">
                <Select v-model="sel"><SelectTrigger class="w-full" aria-label="a" data-probe="trigger-page"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="normal">Normal</SelectItem></SelectContent></Select>
                <Input v-model="text" aria-label="b" data-probe="input-page" />
            </section>
            <Card class="fieldrow" style="padding: 20px">
                <Select v-model="sel"><SelectTrigger class="w-full" aria-label="c" data-probe="trigger-card"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="normal">Normal</SelectItem></SelectContent></Select>
                <Input v-model="text" aria-label="d" data-probe="input-card" />
            </Card>
            <section class="glass-floating fieldrow" style="padding: 20px">
                <Select v-model="sel"><SelectTrigger class="w-full" aria-label="e" data-probe="trigger-pane"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="normal">Normal</SelectItem></SelectContent></Select>
                <Input v-model="text" aria-label="f" data-probe="input-pane" />
            </section>
            <section class="dark" style="background: var(--background); padding: 20px; width: 340px">
                <Select v-model="sel"><SelectTrigger class="w-full" aria-label="g" data-probe="trigger-island"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="normal">Normal</SelectItem></SelectContent></Select>
                <Input v-model="text" aria-label="h" data-probe="input-island" style="margin-top: 16px" />
            </section>
        </template>
        <template v-else-if="scene === 'menu'">
            <DropdownMenu v-model:open="open">
                <DropdownMenuTrigger as-child><button type="button">Commands</button></DropdownMenuTrigger>
                <DropdownMenuContent style="width: 280px" data-probe="plate">
                    <DropdownMenuItem data-probe="row-0">First<DropdownMenuShortcut data-probe="quiet">Cmd K</DropdownMenuShortcut></DropdownMenuItem>
                    <DropdownMenuItem data-probe="row-1">Second</DropdownMenuItem>
                    <DropdownMenuItem data-probe="row-2">Third</DropdownMenuItem>
                    <DropdownMenuItem data-probe="row-red" class="text-destructive">Delete it</DropdownMenuItem>
                    <DropdownMenuItem data-probe="row-red2"><span class="text-destructive" data-probe="red-in">Clear it</span></DropdownMenuItem>
                    <div style="padding: 8px"><i class="ink fg" /><i class="ink muted" /><i class="ink strong" /><i class="ink accent" /></div>
                </DropdownMenuContent>
            </DropdownMenu>
        </template>
        <template v-else-if="scene === 'select'">
            <Select v-model="sel" v-model:open="open">
                <SelectTrigger aria-label="a" style="width: 260px"><SelectValue /></SelectTrigger>
                <SelectContent data-probe="plate">
                    <SelectItem value="normal" data-probe="row-0">Normal<template #description><small class="text-muted-foreground" data-probe="quiet">as is</small></template></SelectItem>
                    <SelectItem value="reverse" data-probe="row-1">Reverse</SelectItem>
                    <SelectItem value="both" data-probe="row-2">Both</SelectItem>
                </SelectContent>
            </Select>
        </template>
        <template v-else-if="scene === 'popover'">
            <Popover v-model:open="open">
                <PopoverTrigger as-child><button type="button" data-probe="anchor">Open</button></PopoverTrigger>
                <PopoverContent aria-label="p" data-probe="plate"><div style="height: 180px"><i class="ink fg" /><i class="ink muted" /><i class="ink strong" /></div></PopoverContent>
            </Popover>
        </template>
        <template v-else-if="scene === 'tooltip'">
            <TooltipProvider><Tooltip :open="open">
                <TooltipTrigger as-child><button type="button" style="margin-top: 80px">Hint</button></TooltipTrigger>
                <TooltipContent side="bottom" data-probe="plate"><div style="width: 160px; height: 40px"><i class="ink fg" /><i class="ink muted" /><i class="ink strong" /></div></TooltipContent>
            </Tooltip></TooltipProvider>
        </template>
        <template v-else-if="scene === 'cmd'">
            <div class="glass-floating" style="width: 420px"><Command><CommandInput placeholder="Find" data-probe="cmd-input" /><CommandList><CommandGroup heading="All">
                <CommandItem value="one" data-probe="c0">One<CommandShortcut>Cmd K</CommandShortcut></CommandItem>
                <CommandItem value="two" data-probe="c1">Two<small data-probe="c1n" style="margin-inline-start: 1rem; color: var(--muted-foreground)">a site's own word</small><CommandShortcut data-probe="c1s">Cmd J</CommandShortcut></CommandItem>
            </CommandGroup></CommandList></Command></div>
        </template>
        <template v-else-if="scene === 'host'">
            <!-- A site's pane that seats its own ink and field fill, as value.js does on .pane-wrapper. -->
            <section class="glass-resting pane-host" style="padding: 20px; width: 340px; display: grid; gap: 16px">
                <Input v-model="text" aria-label="i" data-probe="h-input" />
                <Select v-model="sel"><SelectTrigger class="w-full" aria-label="a" data-probe="h-trigger"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="normal">Normal</SelectItem></SelectContent></Select>
                <ToggleGroup v-model="multi" type="multiple" aria-label="t"><ToggleGroupItem value="off" data-probe="h-off" style="min-width: 140px">Off now</ToggleGroupItem></ToggleGroup>
            </section>
        </template>
        <template v-else-if="scene === 'danger'">
            <Popover v-model:open="open">
                <PopoverTrigger as-child><button type="button">Open</button></PopoverTrigger>
                <PopoverContent aria-label="p" data-probe="plate" style="width: 300px"><p data-probe="err" class="text-destructive">This field is required</p><div style="height: 120px"><p data-probe="link" style="color: var(--primary)">Read more</p><Button emphasis="quiet" tone="destructive" data-probe="qd">Delete it now</Button></div></PopoverContent>
            </Popover>
        </template>
        <template v-else-if="scene === 'island'">
            <div :class="q.get('inner') ?? ''" style="display: grid; grid-template-columns: repeat(4, 150px); gap: 20px">
                <div v-for="r in RUNGS" :key="r" :class="r" :data-probe="r" class="plate"><i class="ink fg" /><i class="ink muted" /></div>
                <div class="glass-resting plate" data-probe="dock-rung" style="--glass-veil-tier: var(--glass-veil-dock)"><i class="ink fg" /><i class="ink muted" /></div>
                <div class="plate" data-probe="plate-token" style="background: var(--glass-plate-quiet)"><i class="ink fg" /><i class="ink muted" /></div>
            </div>
        </template>
        <template v-else-if="scene === 'docks'">
            <div :class="q.get('inner') ?? ''" data-probe="dock-host" style="position: fixed; left: 60px; top: 60px"><GlassDock :collapse="false" :class="q.get('own') ?? ''" data-probe="dock"><DockControl aria-label="Home">Home</DockControl><DockControl aria-label="Next slide">Next slide</DockControl></GlassDock></div>
        </template>
        <template v-else-if="scene === 'dialog'">
            <Dialog v-model:open="open">
                <DialogContent data-probe="plate"><DialogTitle>Title</DialogTitle><div style="height: 160px"><i class="ink fg" /><i class="ink muted" /><i class="ink strong" /></div></DialogContent>
            </Dialog>
        </template>
        <template v-else-if="scene === 'toggle'">
            <ToggleGroup v-model="multi" type="multiple" aria-label="bases" style="gap: 12px">
                <ToggleGroupItem v-for="(hex, key) in HUES" :key="key" :value="key" :data-probe="`tint-${key}`" :data-hex="hex" :style="{ '--toggle-tint': hex, minWidth: '150px' }">{{ key }}<i class="ink fg" style="background: currentColor" /></ToggleGroupItem>
                <ToggleGroupItem value="neutral" data-probe="tint-none" style="min-width: 150px">neutral<i class="ink fg" style="background: currentColor" /></ToggleGroupItem>
                <ToggleGroupItem value="off" data-probe="off" style="min-width: 150px">off</ToggleGroupItem>
            </ToggleGroup>
        </template>
        <template v-else-if="scene === 'tints'"><ToggleGroup v-model="hues" type="multiple" aria-label="tints" style="gap: 10px"><ToggleGroupItem v-for="(hex, key) in TINTS" :key="key" :value="key" :data-probe="`t-${key}`" :style="hex ? { '--toggle-tint': hex, minWidth: '120px' } : { minWidth: '120px' }">{{ key }}</ToggleGroupItem></ToggleGroup></template>
        <template v-else-if="scene === 'seated'">
            <Popover v-model:open="open">
                <PopoverTrigger as-child><button type="button">Open</button></PopoverTrigger>
                <PopoverContent aria-label="p" style="width: 330px"><ToggleGroup v-model="hues" type="multiple" aria-label="tints" style="gap: 10px"><ToggleGroupItem v-for="(hex, key) in TINTS" :key="key" :value="key" :data-probe="`t-${key}`" :style="hex ? { '--toggle-tint': hex, minWidth: '120px' } : { minWidth: '120px' }">{{ key }}</ToggleGroupItem></ToggleGroup></PopoverContent>
            </Popover>
        </template>
        <template v-else-if="scene === 'chips'">
            <!-- fourier's own rule for its pressed choosers, web/src/style.css, on a Card. -->
            <Card style="padding: 20px; width: 340px"><ToggleGroup v-model="chips" type="multiple" size="sm" aria-label="c" style="gap: 10px"><ToggleGroupItem v-for="(hex, key) in { bf4040: '#bf4040', b3d72b8: '#3d72b8', p9545b8: '#9545b8' }" :key="key" :value="key" class="hue-chip" :data-probe="`chip-${key}`" :style="{ '--chip-hue': hex, minWidth: '120px' }">{{ key }}</ToggleGroupItem></ToggleGroup></Card>
        </template>
        <template v-else-if="scene === 'fills'">
            <Button emphasis="secondary" data-probe="s1" style="margin-bottom: 20px">On the page</Button>
            <div style="--glass-capsule-fill: #2244cc; margin-bottom: 20px"><Button emphasis="primary" data-probe="inherit">Inherit</Button></div>
            <div style="background: #000; padding: 10px; width: 340px; display: flex; gap: 20px"><Button emphasis="secondary" data-probe="veil" style="--glass-veil-tier: 0.3; --button-hover-veil: 0.4">Veil step</Button><Button emphasis="secondary" data-probe="veil0" style="--glass-veil-tier: 0.3">Veil rest</Button></div>
            <Card style="padding: 20px; width: 360px; display: grid; gap: 14px; margin-top: 20px">
                <Button emphasis="primary" data-probe="n1">Save it now</Button><Button emphasis="secondary" data-probe="n2">Open it now</Button>
                <Button emphasis="primary" tone="destructive" data-probe="d1">Delete it now</Button><Button emphasis="secondary" tone="destructive" data-probe="d2">Delete it now</Button>
            </Card>
        </template>
        <template v-else-if="scene === 'parts'">
            <Card style="padding: 20px; width: 340px; display: grid; gap: 16px">
                <SegmentedTabs v-model="tab" :options="[{ value: 'one', label: 'One' }, { value: 'two', label: 'Two' }, { value: 'three', label: 'Three' }]" aria-label="t" data-probe="tabs" />
                <div style="display: flex; gap: 12px"><Button emphasis="primary" data-probe="btn">Save</Button><Button tone="destructive" data-probe="btn-del">Delete</Button><Button emphasis="secondary" data-probe="btn-2">Open</Button></div>
                <Checkbox v-model="on" aria-label="x" data-probe="check" />
                <div style="background: color-mix(in oklab, var(--tier-featured) 12%, transparent); height: 40px" data-probe="wash"><i class="ink featured" /><i class="ink saved" /></div>
                <div style="height: 30px" data-probe="cardground"><i class="ink featured" /><i class="ink saved" /></div>
            </Card>
        </template>
    </main>
</template>

<style>
.hue-chip[data-state="on"] {
    background-color: color-mix(in srgb, var(--chip-hue) 12%, transparent);
    color: color-mix(in oklab, var(--chip-hue) 75%, var(--foreground));
}
.hue-chip[data-state="on"]:hover:not(:disabled) {
    background-color: color-mix(in srgb, var(--chip-hue) 16%, transparent);
}
.pane-host { --foreground: var(--host-ink); --input-on-glass: color-mix(in oklab, var(--background) 14%, transparent); color: var(--foreground); }
</style>
