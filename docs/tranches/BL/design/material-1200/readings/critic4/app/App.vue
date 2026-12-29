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
import { Alert, AlertDescription } from "@glass/components/alert";
import { Toast, ToastDescription } from "@glass/components/toast";
import { ToastProvider, ToastViewport as ToastRootViewport } from "reka-ui";
import { SheetContent } from "@glass/components/sheet";
import { Surface } from "@glass/components/surface";
import { SegmentedTabs } from "@glass/components/tabs";
import { Checkbox } from "@glass/components/checkbox";
import { Badge } from "@glass/components/badge";
import { DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent, DropdownMenuGroup } from "@glass/components/menu";
import { NumberField, NumberFieldInput } from "@glass/components/number-field";
import { PopoverContent as PC } from "@glass/components/popover";
import Items from "./Items.vue";
import RowWords from "./RowWords.vue";
import { Textarea } from "@glass/components/textarea";
import { Command, CommandInput, CommandList, CommandGroup, CommandItem, CommandShortcut, CommandDialog } from "@glass/components/command";

const q = new URLSearchParams(location.search);
const scene = q.get("scene") ?? "plates";
const luma = q.get("luma");
for (const [k, v] of Object.entries(JSON.parse(q.get("vars") ?? "{}"))) document.documentElement.style.setProperty(k, v as string);
if (q.get("css")) document.head.append(Object.assign(document.createElement("style"), { textContent: q.get("css") }));
const RUNGS = ["glass-wash", "glass-quiet", "glass-resting", "glass-card", "glass-floating", "glass-overlay"];
const open = ref(false);
const menuName = `${q.get("solid") ? "solid " : q.get("firm") ? "firm " : ""}menu${q.get("cur") ? ", current page" : ""}`;
const WORD_RUNGS = ["glass-wash", "glass-quiet", "glass-card", "glass-floating", "glass-overlay"], WORDS = ["primary", "destructive", "info", "success", "warning", "muted-foreground"];
const TONES = ["success", "warning", "info", "destructive"] as const;
(window as unknown as { __close: () => void }).__close = () => { open.value = false; };
const VJ = "--glass-veil-tier: 0.14"; // value.js's certified pane: a thin plate a site asked for
const EDGES = ["wash", "quiet", "resting", "floating", "overlay"].map((n) => ({ n, c: `glass-${n}`, s: "" })).concat([{ n: "pane-thin", c: "glass-resting", s: VJ }]).flatMap((e) => [{ ...e, ref: false }, { ...e, ref: true }]);
const HUES: Record<string, string> = { fourier: "#bf4040", chebyshev: "#3d72b8", legendre: "#9545b8" };
const TINTS: Record<string, string> = { red: "#ff0000", yellow: "#ffff00", lime: "#00ff00", cyan: "#00ffff", blue: "#0000ff", magenta: "#ff00ff", black: "#000000", white: "#ffffff", bf4040: "#bf4040", b3d72b8: "#3d72b8", none: "" };
const hues = ref(Object.keys(TINTS));
const chips = ref(["bf4040", "b3d72b8", "p9545b8"]);
const sel = ref("normal");
const text = ref("1000ms");
const multi = ref(["fourier", "chebyshev", "legendre", "neutral"]);
const tab = ref("one");
const on = ref(true);
onMounted(async () => {
    await nextTick();
    if (q.get("open") !== "0") open.value = true;
    await nextTick();
    (window as unknown as { __ready: boolean }).__ready = true;
});
if (scene === "page") onMounted(() => {
    const c = document.getElementById("field") as HTMLCanvasElement, g = c.getContext("2d")!;
    const step = (now: number) => { g.clearRect(0, 0, 1200, 500); for (let i = 0; i < 60; i++) { g.fillStyle = `hsl(${i * 6} 60% 50% / 0.6)`; g.beginPath(); g.arc(600 + 500 * Math.sin(now / 900 + i), 250 + 200 * Math.cos(now / 700 + i * 1.7), 18, 0, 7); g.fill(); } requestAnimationFrame(step); };
    requestAnimationFrame(step);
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
                <Select v-model="sel"><SelectTrigger aria-label="a" data-probe="trigger-page"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="normal">Normal</SelectItem></SelectContent></Select>
                <Input v-model="text" aria-label="b" data-probe="input-page" />
            </section>
            <Card class="fieldrow" style="padding: 20px">
                <Select v-model="sel"><SelectTrigger aria-label="c" data-probe="trigger-card"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="normal">Normal</SelectItem></SelectContent></Select>
                <Input v-model="text" aria-label="d" data-probe="input-card" />
            </Card>
            <section class="glass-floating fieldrow" style="padding: 20px">
                <Select v-model="sel"><SelectTrigger aria-label="e" data-probe="trigger-pane"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="normal">Normal</SelectItem></SelectContent></Select>
                <Input v-model="text" aria-label="f" data-probe="input-pane" />
            </section>
            <section class="dark" style="background: var(--background); padding: 20px; width: 340px">
                <Select v-model="sel"><SelectTrigger aria-label="g" data-probe="trigger-island"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="normal">Normal</SelectItem></SelectContent></Select>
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
                <Select v-model="sel"><SelectTrigger aria-label="a" data-probe="h-trigger"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="normal">Normal</SelectItem></SelectContent></Select>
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
        <!-- A Card the size of the page, its content moving: a canvas drawn whole every frame and forty turning tiles. -->
        <template v-else-if="scene === 'page'">
            <div style="position: fixed; inset: 0; background: radial-gradient(circle at 20% 20%, #e8b98a, transparent 60%), radial-gradient(circle at 80% 70%, #8ab0d8, transparent 60%), var(--background)" />
            <component :is="q.get('card') === '0' ? 'div' : Card" :backdrop-mode="q.get('mode') ?? 'live'" data-probe="page-card" :style="`position: fixed; inset: 24px; padding: 24px; ${q.get('cs') ?? ''}`">
                <canvas id="field" width="1200" height="500" style="width: 100%; height: 60%" />
                <div style="display: flex; flex-wrap: wrap; gap: 10px"><i v-for="n in 40" :key="n" class="turn" /></div>
            </component>
        </template>
        <!-- One white line just inside each plate's leading edge on black; the reference samples past every edge and is clipped back. -->
        <template v-else-if="scene === 'edge'">
            <div style="position: fixed; inset: 0; background: #000" />
            <template v-for="(e, i) in EDGES" :key="i">
                <i :style="{ position: 'fixed', left: `${62 + (i % 4) * 330}px`, top: `${20 + Math.floor(i / 4) * 170}px`, width: '2px', height: '150px', background: '#fff' }" />
                <div v-if="!e.ref" :class="e.c" :data-probe="`edge-${e.n}`" :style="`position:fixed;left:${60 + (i % 4) * 330}px;top:${20 + Math.floor(i / 4) * 170}px;width:240px;height:150px;border:0;box-shadow:none;border-radius:0;${e.s}`" />
                <div v-else :data-probe="`edge-${e.n}-ref`" :style="`position:fixed;left:${60 + (i % 4) * 330}px;top:${20 + Math.floor(i / 4) * 170}px;width:240px;height:150px;overflow:hidden`"><div :class="e.c" :style="`position:absolute;inset:-64px;border:0;box-shadow:none;border-radius:0;${e.s}`" /></div>
            </template>
        </template>
        <!-- Stripes behind a set of lenses, each in the host named. -->
        <template v-else-if="scene === 'lens'">
            <div style="position: fixed; inset: 0; background: repeating-linear-gradient(90deg, #6a00c8 0 12px, #ffd400 12px 24px)" />
            <div style="position: relative; display: grid; grid-template-columns: repeat(3, 220px); gap: 24px">
                <div class="glass-resting lens" data-probe="bare" />
                <div class="glass-resting lens" data-probe="half" style="--glass-level: 0.5" />
                <div class="glass-resting lens" data-probe="thin" style="--glass-veil-tier: 0.5" />
                <div class="glass-resting host"><div class="glass-quiet lens" data-probe="in-plate" /></div>
                <div class="glass-floating host"><div class="glass-quiet lens" data-probe="in-floating" /></div>
                <div data-surface="opaque" class="glass-resting host"><div class="glass-quiet lens" data-probe="in-opaque" /></div>
                <div class="glass-opaque host"><div class="glass-quiet lens" data-probe="in-solid" /></div>
                <div class="fading-scroll fading-scroll--y host"><div class="glass-quiet lens" data-probe="in-fade" /></div>
                <div class="glass-resting glass-deep lens" data-probe="deep" />
            </div>
        </template>
        <template v-else-if="scene === 'well'">
            <div style="background: #000; padding: 20px; width: 300px" data-probe="host-black"><Input v-model="text" aria-label="b" data-probe="well-black" placeholder="Name" /></div>
            <div style="background: #fff; padding: 20px; width: 300px"><Input v-model="text" aria-label="b" data-probe="well-white" placeholder="Name" /></div>
            <Card style="padding: 20px; width: 300px; margin-top: 20px" data-probe="well-card"><Input v-model="text" aria-label="b" data-probe="well-in-card" placeholder="Name" /></Card>
        </template>
        <!-- Every coloured word on every rung, and the same in a menu's highlighted row in 'overwords'. -->
        <template v-else-if="scene === 'words'">
            <div style="display: grid; grid-template-columns: repeat(5, 230px); gap: 16px">
                <div v-for="c in WORD_RUNGS" :key="c" :class="c" :data-probe="c" style="padding: 16px; display: grid; gap: 12px">
                    <span v-for="w in WORDS" :key="w" :data-probe="`${c}|${w}`" :style="{ color: `var(--${w})` }">{{ w }} words</span>
                </div>
            </div>
            <p data-probe="sel" style="width: 340px; margin-top: 16px; color: var(--muted-foreground)">Selected words on the page</p>
        </template>
        <!-- The tones as glass draws them: an Alert's glyph, a Toast's glyph, words and rim. -->
        <template v-else-if="scene === 'tones'">
            <ToastProvider>
                <div style="display: grid; grid-template-columns: repeat(4, 280px); gap: 16px">
                    <Alert v-for="tone in TONES" :key="tone" :tone="tone" :data-probe="`alert|${tone}`"><i class="mark" :data-probe="`alert|${tone}|mark`" style="background: var(--tone)" /><AlertDescription :data-probe="`alert|${tone}|words`">Quiet words here</AlertDescription></Alert>
                </div>
                <ToastRootViewport style="position: fixed; left: 20px; top: 200px; display: grid; grid-template-columns: repeat(4, 280px); gap: 16px; list-style: none; margin: 0; padding: 0">
                    <Toast v-for="tone in TONES" :key="tone" :tone="tone" :duration="1e6" :open="true" :data-probe="`toast|${tone}`"><div><i class="mark" :data-probe="`toast|${tone}|mark`" style="background: var(--tone)" /><ToastDescription :data-probe="`toast|${tone}|words`">Quiet words here</ToastDescription></div></Toast>
                </ToastRootViewport>
            </ToastProvider>
        </template>
        <!-- A Toast that closes on `window.__close()`, and a pane whose own rung has a blur, as a site would wear the recipe. -->
        <template v-else-if="scene === 'exit'">
            <ToastProvider>
                <Toast v-model:open="open" :duration="1e6" data-probe="toast"><ToastDescription>Going</ToastDescription></Toast>
                <ToastRootViewport style="position: fixed; left: 20px; top: 20px; width: 320px; list-style: none; margin: 0; padding: 0" />
            </ToastProvider>
            <div class="glass-resting glass-vaporize" :data-state="open ? 'open' : 'closed'" data-probe="pane" style="position: fixed; left: 20px; top: 140px; width: 320px; padding: 20px"><b>Going too</b></div>
        </template>
        <template v-else-if="scene === 'sheetwords'">
            <Dialog v-model:open="open"><SheetContent side="bottom" :detents="[0.5, 1]" data-probe="plate"><DialogTitle>Title</DialogTitle><div style="display: grid; gap: 12px; padding: 16px"><span v-for="w in WORDS" :key="w" :data-probe="`sheet|${w}`" :style="{ color: `var(--${w})` }">{{ w }} words</span></div></SheetContent></Dialog>
        </template>
        <!-- Every control's label on every host: hosts.mjs. -->
        <template v-else-if="scene === 'c-menu'">
<DropdownMenu v-model:open="open"><DropdownMenuTrigger as-child><button type="button">Open</button></DropdownMenuTrigger><DropdownMenuContent style="width: 320px" :data-surface="q.get('solid') ? 'opaque' : undefined"><DropdownMenuItem v-for="w in ['primary','destructive','info','warning']" :key="w" data-row @select.prevent><span :data-fill="`${q.get('solid') ? 'solid' : 'glass'} menu|${w}`" :style="{ background: `var(--${w})`, color: `var(--${w}-foreground)`, padding: '4px 10px' }">Fill</span><span :data-word="`${q.get('solid') ? 'solid' : 'glass'} menu|${w}`" :style="{ color: `var(--${w})` }">Word</span></DropdownMenuItem>
<DropdownMenuGroup><DropdownMenuCheckboxItem :model-value="true" data-row @select.prevent><span data-word="check|destructive" style="color: var(--destructive)">Word</span></DropdownMenuCheckboxItem></DropdownMenuGroup>
<DropdownMenuRadioGroup model-value="a"><DropdownMenuRadioItem value="a" data-row @select.prevent><span data-word="radio|primary" style="color: var(--primary)">Word</span></DropdownMenuRadioItem></DropdownMenuRadioGroup>
<DropdownMenuItem data-row aria-current="page" disabled><span data-word="disabled current|primary" style="color: var(--primary)">Word</span></DropdownMenuItem></DropdownMenuContent></DropdownMenu></template>
<template v-else-if="scene === 'c-badge' && q.get('at') === 'menu'"><DropdownMenu v-model:open="open"><DropdownMenuTrigger as-child><button type="button">Open</button></DropdownMenuTrigger><DropdownMenuContent style="width: 420px" :data-surface="q.get('solid') ? 'opaque' : undefined"><DropdownMenuItem v-for="v in ['default','secondary','outline']" :key="v" data-row @select.prevent><Badge v-for="t in ['neutral','destructive','success','warning','info']" :key="t" :variant="v as any" :tone="t as any" :data-fill="`${q.get('at')} Badge|${v} ${t}`">Beta</Badge></DropdownMenuItem></DropdownMenuContent></DropdownMenu></template>
<template v-else-if="scene === 'c-badge'"><CommandDialog v-model:open="open"><DialogTitle>Title</DialogTitle><CommandInput placeholder="Find" /><CommandList><CommandGroup heading="All"><CommandItem v-for="v in ['default','secondary','outline']" :key="v" :value="v" data-row @select.prevent><Badge v-for="t in ['neutral','destructive','success','warning','info']" :key="t" :variant="v as any" :tone="t as any" :data-fill="`${q.get('at')} Badge|${v} ${t}`">Beta</Badge></CommandItem></CommandGroup></CommandList></CommandDialog></template>
<template v-else-if="scene === 'c-palette'"><CommandDialog v-model:open="open"><DialogTitle>Title</DialogTitle><CommandInput placeholder="Find" /><CommandList><CommandGroup heading="All"><CommandItem v-for="w in ['primary','destructive','info','warning']" :key="w" :value="w" data-row @select.prevent><span :data-fill="`palette|${w}`" :style="{ background: `var(--${w})`, color: `var(--${w}-foreground)`, padding: '4px 10px' }">Fill</span><span :data-word="`palette|${w}`" :style="{ color: `var(--${w})` }">Word</span></CommandItem></CommandGroup></CommandList></CommandDialog></template>
<template v-else-if="scene === 'c-card'"><Command class="glass-card" style="height: auto; width: 340px"><CommandInput placeholder="Find" /><CommandList><CommandGroup heading="All"><CommandItem v-for="w in ['primary','destructive','info','warning']" :key="w" :value="w" data-row><span :data-fill="`command on card|${w}`" :style="{ background: `var(--${w})`, color: `var(--${w}-foreground)`, padding: '4px 10px' }">Fill</span><span :data-word="`command on card|${w}`" :style="{ color: `var(--${w})` }">Word</span></CommandItem></CommandGroup></CommandList></Command></template>
<template v-else-if="scene === 'c-fields'"><div v-for="h in ['page','glass-wash','glass-quiet','glass-card','glass-floating','glass-overlay']" :key="h" :class="h === 'page' ? '' : h" style="display: inline-grid; width: 300px; padding: 12px; gap: 10px; margin: 6px"><input class="input-pill" placeholder="Holder" aria-invalid="true" :data-f="`${h}|input-pill placeholder`"><NumberField><NumberFieldInput placeholder="Holder" aria-invalid="true" :data-f="`${h}|number placeholder`" /></NumberField><Select><SelectTrigger aria-label="s" aria-invalid="true" :data-sel="`${h}|select holder`"><SelectValue placeholder="Pick" /></SelectTrigger></Select></div></template>
<template v-else-if="scene === 'c-popfield'"><Popover v-model:open="open"><PopoverTrigger as-child><button type="button">Open</button></PopoverTrigger><PC aria-label="p" style="width: 330px; display: grid; gap: 10px"><Input placeholder="Holder" aria-label="b" aria-invalid="true" data-f="popover|invalid placeholder" /><Input placeholder="Holder" aria-label="b" data-f="popover|valid placeholder" /></PC></Popover></template>
<template v-else-if="scene === 'c-sheetfield'"><Dialog v-model:open="open"><SheetContent side="bottom" :detents="[0.5, 1]"><DialogTitle>T</DialogTitle><div style="padding: 16px; width: 330px"><Input placeholder="Holder" aria-label="b" aria-invalid="true" data-f="sheet|invalid placeholder" /></div></SheetContent></Dialog></template>
<template v-else-if="scene === 'c-dlgfield'"><Dialog v-model:open="open"><DialogContent :surface="(q.get('glass') ? 'glass' : undefined) as any"><DialogTitle>T</DialogTitle><Input placeholder="Holder" aria-label="b" aria-invalid="true" :data-f="`dialog${q.get('glass') ? ' glass' : ''}|invalid placeholder`" /></DialogContent></Dialog></template>
<template v-else-if="scene === 'hosts'">
            <div style="display: grid; grid-template-columns: repeat(auto-fill, 430px); gap: 16px"><div v-for="h in WORD_RUNGS" :key="h" :class="h" style="padding: 10px"><Items :host="h" /></div></div>
        </template>
        <template v-else-if="scene === 'hostpop'">
            <Popover v-model:open="open"><PopoverTrigger as-child><button type="button">Open</button></PopoverTrigger><PopoverContent aria-label="p" style="inline-size: 440px; max-inline-size: none"><Items host="popover" /></PopoverContent></Popover>
        </template>
        <template v-else-if="scene === 'hostsheet'">
            <Dialog v-model:open="open"><SheetContent side="bottom" :detents="[0.7, 1]"><DialogTitle>Title</DialogTitle><div style="width: 430px; padding: 8px"><Items host="sheet" /></div></SheetContent></Dialog>
        </template>
        <!-- A menu's own rows, each with a coloured word, a word of the row's own and a shortcut. -->
        <template v-else-if="scene === 'hostmenu'">
            <DropdownMenu v-model:open="open"><DropdownMenuTrigger as-child><button type="button">Open</button></DropdownMenuTrigger>
                <DropdownMenuContent style="width: 320px" :data-surface="q.get('solid') ? 'opaque' : undefined" :data-plate="q.get('firm') ? 'firm' : undefined"><DropdownMenuItem v-for="w in [...WORDS, 'self']" :key="w" :data-row="w" :aria-current="q.get('cur') ? 'page' : undefined" :style="w === 'self' ? { color: 'var(--destructive)' } : {}" @select.prevent><RowWords :host="menuName" :w="w" /></DropdownMenuItem></DropdownMenuContent></DropdownMenu>
        </template>
        <template v-else-if="scene === 'hostselect'">
            <Select v-model:open="open"><SelectTrigger aria-label="s"><SelectValue placeholder="Pick" /></SelectTrigger><SelectContent><SelectItem v-for="w in WORDS" :key="w" :value="w" :data-row="w"><RowWords host="select" :w="w" /></SelectItem></SelectContent></Select>
        </template>
        <!-- A Command on the page, on every rung, in a Sheet and as the palette. -->
        <template v-else-if="scene === 'hostcmds'">
            <div style="display: grid; grid-template-columns: repeat(auto-fill, 300px); gap: 16px"><Command v-for="h in ['page', ...WORD_RUNGS]" :key="h" :class="h === 'page' ? '' : h" style="height: auto"><CommandInput placeholder="Find" /><CommandList><CommandGroup heading="All"><CommandItem v-for="w in [...WORDS, 'self']" :key="w" :value="w" :data-row="w" :style="w === 'self' ? { color: 'var(--destructive)' } : {}"><RowWords :host="`command on ${h}`" :w="w" /></CommandItem></CommandGroup></CommandList></Command></div>
        </template>
        <template v-else-if="scene === 'hostcmdsheet'">
            <Dialog v-model:open="open"><SheetContent side="bottom" :detents="[0.7, 1]"><DialogTitle>Title</DialogTitle><Command style="height: auto; width: 320px"><CommandInput placeholder="Find" /><CommandList><CommandGroup heading="All"><CommandItem v-for="w in WORDS" :key="w" :value="w" :data-row="w"><RowWords host="command in a sheet" :w="w" /></CommandItem></CommandGroup></CommandList></Command></SheetContent></Dialog>
        </template>
        <template v-else-if="scene === 'hostpalette'">
            <CommandDialog v-model:open="open"><DialogTitle>Title</DialogTitle><CommandInput placeholder="Find" /><CommandList><CommandGroup heading="All"><CommandItem v-for="w in WORDS" :key="w" :value="w" :data-row="w" @select.prevent><RowWords host="palette" :w="w" /></CommandItem></CommandGroup></CommandList></CommandDialog>
        </template>
        <!-- A field's words, its value and its placeholder, valid and invalid, on the page and on every rung. -->
        <template v-else-if="scene === 'hostfields'">
            <div style="display: grid; grid-template-columns: repeat(auto-fill, 300px); gap: 16px"><div v-for="h in ['page', ...WORD_RUNGS]" :key="h" :class="h === 'page' ? '' : h" style="padding: 12px; display: grid; gap: 10px">
                <template v-for="bad in [false, true]" :key="`${bad}`"><Input v-model="text" aria-label="a" :aria-invalid="bad || undefined" :data-f="`${h}|${bad ? 'invalid' : 'valid'} value`" /><Input placeholder="Holder" aria-label="b" :aria-invalid="bad || undefined" :data-f="`${h}|${bad ? 'invalid' : 'valid'} placeholder`" /><Textarea placeholder="Holder" aria-label="c" :aria-invalid="bad || undefined" :data-f="`${h}|${bad ? 'invalid' : 'valid'} area placeholder`" /></template>
            </div></div>
        </template>
        <!-- A primary Button beside its secondary, both tones: order.mjs. -->
        <template v-else-if="scene === 'order'">
            <div style="display: grid; grid-template-columns: repeat(auto-fill, 230px); gap: 16px"><div v-for="h in ['page', 'glass-resting', ...WORD_RUNGS]" :key="h" :class="h === 'page' ? '' : h" style="padding: 14px; display: grid; grid-template-columns: 90px 90px; gap: 10px"><template v-for="t in (['neutral', 'destructive'] as const)" :key="t"><Button v-for="e in (['primary', 'secondary'] as const)" :key="e" size="sm" :emphasis="e" :tone="t" :data-b="`${h}|${t}|${e}`">Save it</Button></template></div></div>
        </template>
        <template v-else-if="scene === 'overwords'">
            <Popover v-model:open="open"><PopoverTrigger as-child><button type="button">Open</button></PopoverTrigger>
                <PopoverContent aria-label="p" data-probe="plate" style="width: 330px; display: grid; gap: 14px"><span data-probe="w-primary" style="color: var(--primary)">Primary words</span><span data-probe="w-red" style="color: var(--destructive)">Red words</span><Button emphasis="text" data-probe="w-text">A text Button</Button><span class="glass-menu-row" data-highlighted style="padding: 8px" data-probe="row"><b data-probe="r-primary" style="color: var(--primary)">Primary in a row</b></span><span data-probe="w-info" style="color: var(--info)">Info words</span><span class="glass-menu-row" data-highlighted style="padding: 8px"><b data-probe="r-info" style="color: var(--info)">Info in a row</b></span><span class="glass-menu-row" data-highlighted style="padding: 8px"><b data-probe="r-red" style="color: var(--destructive)">Red in a row</b></span></PopoverContent></Popover>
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
@keyframes turn { to { transform: rotate(1turn) } } .turn { width: 48px; height: 48px; background: var(--primary); animation: turn 2s linear infinite }
.mark { display: block; width: 40px; height: 14px } .lens { height: 110px; border-radius: 0; box-shadow: none } .host { padding: 20px; height: 150px; box-sizing: border-box; border-radius: 0 }
.hue-chip[data-state="on"] {
    background-color: color-mix(in srgb, var(--chip-hue) 12%, transparent);
    color: color-mix(in oklab, var(--chip-hue) 75%, var(--foreground));
}
.hue-chip[data-state="on"]:hover:not(:disabled) {
    background-color: color-mix(in srgb, var(--chip-hue) 16%, transparent);
}
.pane-host { --foreground: var(--host-ink); --input-on-glass: color-mix(in oklab, var(--background) 14%, transparent); color: var(--foreground); }
</style>
