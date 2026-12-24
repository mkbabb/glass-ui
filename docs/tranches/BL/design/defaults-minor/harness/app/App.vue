<script setup lang="ts">
import { nextTick, ref, shallowRef } from "vue";
import * as G from "@glass/index";
import { SegmentedTabs } from "@glass/components/tabs";
import { Metric } from "@glass/components/metric";
import { Chip } from "@glass/components/chip";
import { Textarea } from "@glass/components/textarea";
import { Input } from "@glass/components/input";
import { LabeledField } from "@glass/components/labeled-field";
import { EasingPicker } from "@glass/components/easing";
import { SortableHandle, SortableItem, SortableList } from "@glass/components/sortable-list";
import { routeTransition } from "@glass/composables/motion/core";
import { PagerDots } from "@glass/components/pager-dots";
import { ExpandableContainer } from "@glass/components/expandable-container";
import { SheetContent } from "@glass/components/sheet";
import { ScrollProgressRim } from "@glass/components/scroll-progress-rim";
import "@glass/components/configurator/styles.css";
import Roots from "./Roots.vue";
defineProps<{ scene: string }>();
const w = window as any;
const ROLES = ["text-display-5","text-display-4","text-display-3","text-display-2","text-display","text-title","text-heading","text-subheading","text-prose","text-body","text-small","text-caption"];
const STATES = ["active","idle","online","success","warning","error","unknown"] as const;
const tab = ref("a"), tog = ref("a"), sel = ref("two"), sw = ref(false), cb = ref(false), rg = ref("a"), chip = ref(false), sl = ref([40]), nf = ref(12);
const pre = ref({ sw: true, cb: true, tab: "b", tog: "b", chip: true });
const show = ref(false), spacer = ref(false), mounted = ref(false), dlg = ref(false), sheet = ref(false);
const items = ref([{ id: "1", label: "One" }, { id: "2", label: "Two" }, { id: "3", label: "Three" }]);
const TABS = [{ label: "Alpha", value: "a" }, { label: "Beta", value: "b" }, { label: "Gamma", value: "c" }];
const capped = ref(5), dot = ref(0), picked = ref(false);
const { toast } = G.useToast();
w.set = (k: string, v: unknown) => { ({ show, spacer, mounted, dlg, sheet, tab, tog, sw, cb, rg, chip, sl, nf, capped } as any)[k].value = v; return nextTick(); };
const state = { capped, sw, cb, tab, tog, rg, chip, sl, nf };
w.get = (k: keyof typeof state) => JSON.parse(JSON.stringify(state[k].value));
const page = shallowRef(0);
w.go = (dir: number | undefined, windows: "both" | "none" | "source" = "both") => {
    const el = () => document.querySelector<HTMLElement>("article[data-page]");
    const { finished } = routeTransition({
        page: windows === "none",
        nav: "lateral", direction: dir,
        source: windows === "none" ? null : el(),
        target: () => (windows === "both" ? el() : null),
        mutate: async () => { page.value = 1 - page.value; await nextTick(); },
    });
    w.__done = false; void finished.then(() => (w.__done = true));
};
// The same crossing with no helper: the site names its window in CSS and starts the engine's own.
w.engine = (dir: number) => {
    document.documentElement.style.setProperty("--route-direction", String(dir));
    const t = (document as any).startViewTransition({ update: async () => { page.value = 1 - page.value; await nextTick(); }, types: ["lateral"] });
    w.__done = false; void t.finished.then(() => (w.__done = true));
};
w.nav = (nav: any) => {
    const el = () => document.querySelector<HTMLElement>("article[data-page]");
    const { finished } = routeTransition({ nav, source: el(), target: el, mutate: async () => { page.value = 1 - page.value; await nextTick(); } });
    w.__done = false; void finished.then(() => (w.__done = true));
};
</script>
<template>
    <main v-if="scene === 'weight'" class="w">
        <div v-for="r in ROLES" :key="r" :class="r" :data-role="r">Measure {{ r.slice(5) }}</div>
        <div class="row">
            <G.Button emphasis="primary" data-role="button-primary">Save</G.Button>
            <G.Button data-role="button-secondary">Preview</G.Button>
            <G.Button emphasis="quiet" data-role="button-quiet">Cancel</G.Button>
        </div>
        <G.ToggleGroup v-model="tog" aria-label="t"><G.ToggleGroupItem value="a" data-role="toggle-on">On</G.ToggleGroupItem><G.ToggleGroupItem value="b" data-role="toggle-off">Off</G.ToggleGroupItem></G.ToggleGroup>
        <div class="row"><Metric label="Response time" :value="128" unit="ms" /><Metric label="Requests" :value="4210" size="lg" /></div>
        <div style="width: 420px"><G.ConfiguratorLayer label="Appearance" id="ap" :default-open="true"><p class="text-small">Body</p></G.ConfiguratorLayer></div>
        <G.Card style="width: 420px"><G.CardHeader><G.CardTitle data-role="card-title">Monthly report</G.CardTitle><G.CardDescription>Twelve charts</G.CardDescription></G.CardHeader><G.CardContent>Body text at the page's size.</G.CardContent></G.Card>
    </main>
    <main v-else-if="scene === 'status'" class="w">
        <div v-for="z in ['sm','md','lg'] as const" :key="z" class="row text-body">
            <span v-for="s in STATES" :key="s" style="display:inline-flex;gap:8px;align-items:center"><G.StatusDot :state="s" :size="z" motion="off" :data-dot="s + '-' + z" />{{ s }}</span>
        </div>
        <div class="row text-title" data-focal>Room 214, 21.4 °C <G.StatusDot state="online" size="lg" motion="off" /></div>
        <div class="row text-body" style="font-size: 40px"><G.StatusDot v-for="s in STATES" :key="s" :state="s" size="lg" motion="off" :data-big="s" /></div>
    </main>
    <main v-else-if="scene === 'enter'" class="ink">
        <div style="height: 230px"><div v-if="show" class="liquid-enter glass-floating rounded-card p-6" data-t="card" style="width: 340px"><div class="text-title">Al-Fatiha</div><div class="text-body">The opening, seven verses</div></div></div>
        <div class="row" style="display:flex;gap:12px">
            <G.Dialog v-model:open="dlg"><G.DialogTrigger as-child><G.Button data-open="dialog">Dialog</G.Button></G.DialogTrigger><G.DialogContent><G.DialogHeader><G.DialogTitle>Rename the file</G.DialogTitle><G.DialogDescription>Pick a new name.</G.DialogDescription></G.DialogHeader></G.DialogContent></G.Dialog>
            <G.Popover><G.PopoverTrigger as-child><G.Button data-open="popover">Popover</G.Button></G.PopoverTrigger><G.PopoverContent>Some content here</G.PopoverContent></G.Popover>
            <G.DropdownMenu><G.DropdownMenuTrigger as-child><G.Button data-open="menu">Menu</G.Button></G.DropdownMenuTrigger><G.DropdownMenuContent><G.DropdownMenuItem v-for="n in 5" :key="n">Row {{ n }}</G.DropdownMenuItem></G.DropdownMenuContent></G.DropdownMenu>
            <G.Button data-open="toast" @click="toast({ title: 'Draft saved', description: 'Your changes are synced.' })">Toast</G.Button>
            <G.TooltipProvider><G.Tooltip><G.TooltipTrigger as-child><G.Button data-open="tooltip">Hint</G.Button></G.TooltipTrigger><G.TooltipContent>A hint</G.TooltipContent></G.Tooltip></G.TooltipProvider>
        </div>
        <G.Toaster />
    </main>
    <main v-else-if="scene === 'engage'" class="w" style="width: 380px">
        <div v-if="spacer" data-t="spacer" style="height: 72px">Inserted above</div>
        <G.Slider v-model="sl" :min="0" :max="100" aria-label="s" data-t="slider" style="width: 300px" />
        <G.NumberField v-model="nf" :min="0" :max="99999" data-t="number" style="width: 200px"><G.NumberFieldStep direction="decrement" /><G.NumberFieldInput aria-label="n" /><G.NumberFieldStep direction="increment" /></G.NumberField>
        <div class="row"><G.Switch v-model="sw" aria-label="sw" data-t="switch" /><G.Checkbox v-model="cb" aria-label="cb" data-t="checkbox" />
        <G.RadioGroup v-model="rg" aria-label="rg"><G.RadioGroupItem value="a" aria-label="a" /><G.RadioGroupItem value="b" aria-label="b" data-t="radio" /></G.RadioGroup>
        <Chip mode="selectable" v-model="chip" data-t="chip">Chip</Chip></div>
        <SegmentedTabs v-model="tab" :options="TABS" aria-label="tabs" data-t="tabs" />
        <SegmentedTabs v-model="tab" :options="TABS" motion="full" aria-label="tabs full" data-t="tabs-full" />
        <G.ToggleGroup v-model="tog" aria-label="t" data-t="toggle"><G.ToggleGroupItem value="a">One</G.ToggleGroupItem><G.ToggleGroupItem value="b" data-t="toggle-b">Two</G.ToggleGroupItem></G.ToggleGroup>
        <G.Button data-t="button">Press</G.Button>
        <SortableList :items="items" :get-id="(t: any) => t.id" :get-label="(t: any) => t.label" label="Tasks" data-t="sortable" style="width: 300px" @reorder="items = $event"><SortableItem v-for="t in items" :key="t.id" :id="t.id"><SortableHandle>::</SortableHandle><span>{{ t.label }}</span></SortableItem></SortableList>
        <div v-if="mounted" class="row" data-t="arrived"><G.Switch v-model="pre.sw" aria-label="psw" /><G.Checkbox v-model="pre.cb" aria-label="pcb" /><Chip mode="selectable" v-model="pre.chip">Chip</Chip><SegmentedTabs v-model="pre.tab" :options="TABS" aria-label="ptabs" /><G.ToggleGroup v-model="pre.tog" aria-label="pt"><G.ToggleGroupItem value="a">One</G.ToggleGroupItem><G.ToggleGroupItem value="b">Two</G.ToggleGroupItem></G.ToggleGroup></div>
    </main>
    <main v-else-if="scene === 'surfaces'" class="w">
        <div class="row" style="width: 100%"><div style="width: 200px"><Input model-value="Input" aria-label="i" data-field="input" /></div>
            <G.NumberField :model-value="12" style="width: 170px"><G.NumberFieldStep direction="decrement" /><G.NumberFieldInput aria-label="n" data-field="number" /><G.NumberFieldStep direction="increment" /></G.NumberField>
            <div style="width: 200px"><G.Select v-model="sel"><G.SelectTrigger aria-label="s" data-field="select" data-open="select"><G.SelectValue /></G.SelectTrigger><G.SelectContent><G.SelectItem value="one">One</G.SelectItem><G.SelectItem value="two">Two</G.SelectItem><G.SelectItem value="three">Three</G.SelectItem></G.SelectContent></G.Select></div></div>
        <div style="width: 300px"><Textarea model-value="Textarea" aria-label="ta" data-field="textarea" /></div>
        <G.ToggleGroup v-model="tog" aria-label="t"><G.ToggleGroupItem value="a" data-t="on">Selected</G.ToggleGroupItem><G.ToggleGroupItem value="b" data-t="off">Resting</G.ToggleGroupItem></G.ToggleGroup>
        <SegmentedTabs v-model="tab" :options="TABS" aria-label="tabs" data-t="tabs" />
        <div class="row"><G.Button emphasis="quiet" aria-pressed="true" data-t="quiet-on">Pinned</G.Button><G.Button emphasis="quiet" data-t="quiet-off">Quiet</G.Button><Chip mode="selectable" :model-value="true" data-t="chip-on">On</Chip><Chip mode="selectable" :model-value="false" data-t="chip-off">Off</Chip></div>
        <div class="row"><G.DropdownMenu><G.DropdownMenuTrigger as-child><G.Button data-open="menu">Menu</G.Button></G.DropdownMenuTrigger><G.DropdownMenuContent><G.DropdownMenuItem v-for="n in 5" :key="n">Row {{ n }}</G.DropdownMenuItem></G.DropdownMenuContent></G.DropdownMenu>
            <G.Popover><G.PopoverTrigger as-child><G.Button data-open="popover">Popover</G.Button></G.PopoverTrigger><G.PopoverContent>Some content here</G.PopoverContent></G.Popover></div>
        <div style="height: 260px"></div>
    </main>
    <main v-else-if="scene === 'easing'" class="w"><EasingPicker style="width: 420px" data-t="picker" /></main>
    <main v-else-if="scene === 'easing-bare'" class="w"><EasingPicker v-bind="{ presets: false } as any" style="width: 420px" data-t="picker" /></main>
    <main v-else-if="scene === 'config'" style="padding: 20px; display: grid; gap: 20px">
        <G.Configurator v-for="side in ['right','left'] as const" :key="side" :aside-side="side" :data-side="side" style="height: 340px"><template #stage><div>stage</div></template><G.ConfiguratorLayer label="Appearance" :id="side" :default-open="true"><G.ConfiguratorRow label="Size"><G.Slider :model-value="[40]" aria-label="z" /></G.ConfiguratorRow></G.ConfiguratorLayer></G.Configurator>
    </main>
    <main v-else-if="scene === 'route'" style="padding: 24px 24px 24px 24px">
        <header class="text-heading" style="margin-bottom: 24px">Header stays</header>
        <article v-if="page === 0" key="0" data-page="0" class="glass-opaque rounded-card" style="padding: 24px; width: 320px; min-height: 300px; background: oklch(0.88 0.06 230)"><div class="text-title">First page</div>One</article>
        <article v-else key="1" data-page="1" class="glass-opaque rounded-card" style="margin-top: 60px; padding: 24px; width: 260px; min-height: 420px; background: oklch(0.88 0.08 80)"><div class="text-title">Second page</div>Two</article>
    </main>
    <main v-else-if="scene.startsWith('place')" style="padding: 24px">
        <article v-if="page === 0" key="0" data-page="0" :style="{ background: 'rgb(255,0,0)', width: 'min(320px, 50vw)', height: '200px', viewTransitionName: scene === 'place-css' ? 'gl-route-window' : undefined }" />
        <article v-else key="1" data-page="1" :style="{ background: 'rgb(0,0,255)', width: 'min(600px, 80vw)', height: '300px', marginTop: '80px', viewTransitionName: scene === 'place-css' ? 'gl-route-window' : undefined }" />
    </main>
    <main v-else-if="scene === 'press'" class="w" style="width: 340px">
        <ExpandableContainer data-t="expand" style="min-height: 110px; width: 300px"><p data-t="expand-text">Some text to read</p><Input model-value="x" aria-label="in" data-t="expand-field" /></ExpandableContainer>
        <G.Card :selected="picked" data-t="card"><G.CardContent><p data-t="card-text">Card text</p><Input model-value="y" aria-label="in2" data-t="card-field" /></G.CardContent></G.Card>
        <PagerDots data-t="pager" :count="5" v-model:active="dot" />
        <Chip mode="removable" remove-label="Remove" data-t="chip">Tag</Chip>
        <G.TooltipProvider><G.Tooltip><G.TooltipTrigger data-t="hint">Hint</G.TooltipTrigger><G.TooltipContent>A hint</G.TooltipContent></G.Tooltip></G.TooltipProvider>
        <G.DataTable data-t="table" :columns="[{ key: 'a', label: 'Name', sortable: true }] as any" :rows="[{ a: 1 }, { a: 2 }] as any" aria-label="t" />
        <G.Button data-open="dialog" @click="dlg = true">Dialog</G.Button>
        <G.Dialog v-model:open="dlg"><G.DialogContent><G.DialogHeader><G.DialogTitle>Rename</G.DialogTitle><G.DialogDescription>Pick a name.</G.DialogDescription></G.DialogHeader></G.DialogContent></G.Dialog>
    </main>
    <main v-else-if="scene === 'bound'" class="w" style="width: 340px">
        <G.NumberField v-model="capped" :min="0" :max="8" data-t="capped" style="width: 200px"><G.NumberFieldStep direction="decrement" /><G.NumberFieldInput aria-label="n" /><G.NumberFieldStep direction="increment" /></G.NumberField>
        <fieldset disabled style="border: 0; padding: 0; margin: 0"><G.NumberField :model-value="5" :min="0" :max="8" data-t="fieldset" style="width: 200px"><G.NumberFieldStep direction="decrement" /><G.NumberFieldInput aria-label="m" /><G.NumberFieldStep direction="increment" /></G.NumberField></fieldset>
    </main>
    <main v-else-if="scene === 'sheet'" class="w"><G.Button data-open="sheet" @click="sheet = true">Sheet</G.Button>
        <G.Dialog v-model:open="sheet"><SheetContent side="bottom" :detents="[0.45, 0.9]" :detent="0.45" data-t="sheet"><G.DialogTitle>Stops</G.DialogTitle><p>Drag me</p></SheetContent></G.Dialog>
    </main>
    <main v-else-if="scene === 'gradients'" class="text-body" style="padding: 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 22px 28px; width: 760px">
        <figure v-for="g in ['well', 'light', 'track', 'divider', 'rim', 'list']" :key="g" style="margin: 0; display: grid; gap: 8px; align-content: start" :style="{ minHeight: g === 'list' ? '190px' : '96px' }">
            <figcaption class="text-small">{{ { well: 'A loading preset', light: 'The light on a pointed glass card', track: 'The light on a working track', divider: 'A divider that fades at its ends', rim: 'The scroll rim', list: 'An open Select list' }[g] }}</figcaption>
            <div v-if="g === 'well'" class="configurator-preset-well is-loading rounded-control" style="height: 64px" />
            <div v-else-if="g === 'light'" class="glass-floating glass-specular-track rounded-card" data-t="light" style="height: 72px; position: relative; --mouse-x: 26%; --mouse-y: 30%; --glass-specular-intensity-rest: var(--glass-specular-intensity-hover)" />
            <G.Progress v-else-if="g === 'track'" :model-value="null" aria-label="p" />
            <div v-else-if="g === 'divider'" class="divider-h-tapered" style="margin-top: 14px" />
            <div v-else-if="g === 'rim'" class="glass-floating rounded-card" style="position: relative; height: 64px"><ScrollProgressRim :value="0.7" aria-label="r" /></div>
            <div v-else style="width: 220px"><G.Select v-model="sel"><G.SelectTrigger aria-label="s" data-open="select"><G.SelectValue /></G.SelectTrigger><G.SelectContent><G.SelectItem value="one">One</G.SelectItem><G.SelectItem value="two">Two</G.SelectItem><G.SelectItem value="three">Three</G.SelectItem></G.SelectContent></G.Select></div>
        </figure>
    </main>
    <Roots v-else-if="scene === 'roots'" />
</template>
