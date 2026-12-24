<script setup lang="ts">
import { ref } from "vue";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@mkbabb/glass-ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@mkbabb/glass-ui/alert";
import { Badge } from "@mkbabb/glass-ui/badge";
import { Button } from "@mkbabb/glass-ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@mkbabb/glass-ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselPager } from "@mkbabb/glass-ui/carousel";
import { Checkbox } from "@mkbabb/glass-ui/checkbox";
import { Chip } from "@mkbabb/glass-ui/chip";
import { Command, CommandInput, CommandItem, CommandList } from "@mkbabb/glass-ui/command";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@mkbabb/glass-ui/dialog";
import { ExpandableContainer } from "@mkbabb/glass-ui/expandable-container";
import { Input } from "@mkbabb/glass-ui/input";
import { LabeledField, LabeledInput, LabeledSlider, LabeledSwitch } from "@mkbabb/glass-ui/labeled-field";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@mkbabb/glass-ui/menu";
import { PagerDots } from "@mkbabb/glass-ui/pager-dots";
import { Popover, PopoverContent, PopoverTrigger } from "@mkbabb/glass-ui/popover";
import { Progress } from "@mkbabb/glass-ui/progress";
import { RadioGroup, RadioGroupItem } from "@mkbabb/glass-ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@mkbabb/glass-ui/select";
import { SheetContent } from "@mkbabb/glass-ui/sheet";
import { Slider } from "@mkbabb/glass-ui/slider";
import { SortableHandle, SortableItem, SortableList } from "@mkbabb/glass-ui/sortable-list";
import { Switch } from "@mkbabb/glass-ui/switch";
import { SegmentedTabs } from "@mkbabb/glass-ui/tabs";
import { Textarea } from "@mkbabb/glass-ui/textarea";
import { Timeline } from "@mkbabb/glass-ui/timeline";
import { Toaster, toast } from "@mkbabb/glass-ui/toast";
import { ToggleGroup, ToggleGroupItem } from "@mkbabb/glass-ui/toggle-group";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@mkbabb/glass-ui/tooltip";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@mkbabb/glass-ui/collapsible";
import { ConfiguratorLayer, ConfiguratorRow } from "@mkbabb/glass-ui/configurator";
import { DataTable } from "@mkbabb/glass-ui/data-table";
import { DeckSlide, DeckStage, useDeck, useDeckSwipe } from "@mkbabb/glass-ui/deck";
import { EasingPicker } from "@mkbabb/glass-ui/easing";
import { FadingScroll } from "@mkbabb/glass-ui/fading-scroll";
import { NumberField, NumberFieldInput, NumberFieldStep } from "@mkbabb/glass-ui/number-field";
import { ScrollProgressRim } from "@mkbabb/glass-ui/scroll-progress-rim";
import { Separator } from "@mkbabb/glass-ui/separator";

const s = new URLSearchParams(location.search).get("s") ?? "parts";
const size = ref("Medium"), tab = ref("a"), on = ref(true), text = ref("Ada"), level = ref([40]);
const slide = ref(0), dot = ref(1), many = ref(4), picked = ref<string | undefined>();
const rows = ref([{ id: "a", label: "First" }, { id: "b", label: "Second" }, { id: "c", label: "Third" }]);
const segments = [
    { key: "ping", label: "Ping", at: 0.3, state: "completed" as const },
    { key: "load", label: "Load", at: 0.7, state: "active" as const, progress: 0.4 },
    { key: "send", label: "Send", at: 1, state: "pending" as const },
];
const long = ref("t0"), span = ref([20, 70]), count = ref(4), ease = ref<any>({ kind: "named", name: "ease" }), hit = ref("");
const longTabs = Array.from({ length: 14 }, (_, i) => ({ value: `t${i}`, label: `Section ${i}` }));
const cols = [{ key: "title", label: "Title", sortable: true }, { key: "pages", label: "Pages", align: "right", sortable: true }] as any;
const books = [{ _id: "1", title: "Middlemarch", pages: 880 }, { _id: "2", title: "Beloved", pages: 324 }];
const deck = useDeck(4), stage = ref<HTMLElement | null>(null);
if (s === "turn") useDeckSwipe(stage, deck);
(window as any).deck = deck;
const near = [{ key: "a", label: "A", at: 0.3, state: "completed" as const }, { key: "b", label: "B", at: 0.45, state: "pending" as const }, { key: "c", label: "C", at: 1, state: "pending" as const }];
const crowd = Number(new URLSearchParams(location.search).get("n") ?? 75);
const press = (e: Event) => (hit.value = (e.target as Element).closest<HTMLElement>("[data-n]")?.dataset.n ?? "");
if (s === "toast") setTimeout(() => toast({ title: "Saved", description: "Your draft is saved.", duration: 60000 }), 50);
</script>

<template>
    <main>
        <p>page</p>
        <template v-if="s === 'parts' || s === 'type'">
            <div data-p="buttons" style="display: flex; flex-wrap: wrap; gap: 24px">
                <Button v-for="z in (['sm', 'md', 'lg'] as const)" :key="z" :size="z">Save</Button>
                <Button icon-only aria-label="More" data-p="icon">+</Button>
            </div>
            <div style="display: flex; gap: 12px"><Badge>New</Badge><Chip size="xs">xs</Chip><Chip size="sm">sm</Chip><Chip>md</Chip><Chip size="lg" data-p="chip-lg">lg</Chip><Chip shape="icon" size="lg">A</Chip></div>
            <Card data-p="card" style="width: 300px"><CardHeader><CardTitle>Card</CardTitle></CardHeader><CardContent>Text</CardContent></Card>
            <Card data-p="card-sm" size="sm" style="width: 300px"><CardContent>Text</CardContent></Card>
            <Card data-p="card-room" corner="room" style="width: 300px"><CardContent>Text</CardContent></Card>
            <SegmentedTabs v-model="tab" data-p="tabs" aria-label="View" :options="[{ value: 'a', label: 'A' }, { value: 'b', label: 'Board' }, { value: 'c', label: 'C' }]" />
            <SegmentedTabs v-model="tab" data-p="tabs-line" variant="underline" aria-label="Pane" :options="[{ value: 'a', label: 'All' }, { value: 'b', label: 'Board' }]" />
            <Select v-model="size"><SelectTrigger data-p="select" aria-label="Size"><SelectValue /></SelectTrigger><SelectContent><SelectItem v-for="v in ['Small', 'Medium', 'Large']" :key="v" :value="v">{{ v }}</SelectItem></SelectContent></Select>
            <LabeledField data-p="select-field" label="Size" style="width: 300px"><template #default="{ controlId }"><Select v-model="size"><SelectTrigger :id="controlId"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Small">Small</SelectItem></SelectContent></Select></template></LabeledField>
            <Input v-model="text" aria-label="Name" style="width: 240px" /><Textarea model-value="Note" aria-label="Note" style="width: 240px" />
            <div style="display: flex; gap: 16px"><Checkbox :model-value="true" aria-label="Keep" /><Switch v-model="on" aria-label="On" /></div>
            <RadioGroup model-value="a" data-p="radio"><RadioGroupItem value="a">One</RadioGroupItem><RadioGroupItem value="b">Two</RadioGroupItem></RadioGroup>
            <ToggleGroup type="single" model-value="a" aria-label="Side"><ToggleGroupItem value="a">Left</ToggleGroupItem><ToggleGroupItem value="b">Right</ToggleGroupItem></ToggleGroup>
            <Slider v-model="level" data-p="slider" aria-label="Level" style="width: 240px" />
            <Progress :model-value="40" data-p="progress" style="width: 240px" />
            <Timeline data-p="timeline" label="Install" :segments="segments" style="width: 300px" />
            <PagerDots v-model:active="dot" data-p="dots" :count="5" aria-label="Pages" />
            <PagerDots v-model:active="many" data-p="dots-many" :count="12" aria-label="Many pages" />
            <Alert style="width: 300px"><AlertTitle>Heads up</AlertTitle><AlertDescription>Text</AlertDescription></Alert>
            <Accordion type="single" default-value="a" collapsible data-p="accordion" style="width: 300px"><AccordionItem value="a"><AccordionTrigger>Question</AccordionTrigger><AccordionContent>Answer</AccordionContent></AccordionItem></Accordion>
            <ExpandableContainer data-p="expandable" label="Plot" style="width: 300px"><div style="height: 80px">Plot</div></ExpandableContainer>
            <SortableList :items="rows" :get-id="(r: any) => r.id" :get-label="(r: any) => r.label" label="Rows" data-p="sortable" style="width: 300px" @reorder="rows = $event as any"><SortableItem v-for="r in rows" :id="r.id" :key="r.id"><SortableHandle /><span>{{ r.label }}</span></SortableItem></SortableList>
            <Carousel data-p="carousel" style="width: 300px" @change="slide = $event"><CarouselContent><CarouselItem v-for="i in 4" :key="i" :index="i - 1"><div style="height: 60px">Slide {{ i }}</div></CarouselItem></CarouselContent><CarouselPager /></Carousel>
            <Command data-p="command" style="width: 300px"><CommandInput placeholder="Find" /><CommandList><CommandItem value="a">Alpha</CommandItem><CommandItem value="b">Beta</CommandItem></CommandList></Command>
        </template>
        <template v-if="s === 'fields'">
            <section v-for="w in [320, 560, 640, 900]" :key="w" :data-w="w" :style="{ width: w + 'px', maxWidth: 'none' }">
                <LabeledSwitch v-model="on" data-f="switch" layout="horizontal" label="Include the legend" description="Drawn below the plot." />
                <LabeledInput v-model="text" data-f="input" layout="horizontal" label="Name" />
                <LabeledSlider v-model="level" data-f="slider" layout="horizontal" label="Level" />
            </section>
            <div data-p="shrink" style="display: inline-block; padding: 12px"><LabeledSwitch v-model="on" layout="horizontal" label="A field in a box its own size" /></div>
        </template>
        <template v-if="s === 'hit'">
            <!-- Each scroller is exactly as tall and as wide as the control set low in it. -->
            <div v-for="k in ['button', 'icon', 'as-child', 'select']" :key="k" :data-hit="k" style="overflow: auto; width: max-content; max-width: 100%; margin: 30px">
                <Button v-if="k === 'button'" style="height: 28px; min-height: 28px; padding-block: 0">Go</Button>
                <Button v-else-if="k === 'icon'" icon-only aria-label="More" style="width: 28px; height: 28px; min-height: 28px; min-width: 28px">+</Button>
                <Button v-else-if="k === 'as-child'" as-child><a href="#">Link</a></Button>
                <Select v-else v-model="size"><SelectTrigger aria-label="Size" style="height: 28px"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Medium">Medium</SelectItem></SelectContent></Select>
            </div>
            <div><a data-control-target data-p="own" href="#" style="display: inline-flex">x</a></div>
            <div style="overflow: auto; width: 300px" data-hit="timeline"><Timeline label="Install" :segments="segments" /></div>
            <div data-hit="handle"><SortableList :items="rows" :get-id="(r: any) => r.id" :get-label="(r: any) => r.label" label="Rows" style="width: 240px"><SortableItem v-for="r in rows" :id="r.id" :key="r.id"><SortableHandle /><span>{{ r.label }}</span></SortableItem></SortableList></div>
            <div data-hit="expandable"><ExpandableContainer label="Plot" style="width: 240px"><div style="height: 80px">Plot</div></ExpandableContainer></div>
        </template>
        <template v-if="s === 'heights'">
            <Button data-h="plain">Go</Button><Button data-h="h8" class="h-8">Go</Button><Button data-h="sm-h8" size="sm" class="h-8">Go</Button><Button data-h="min" class="h-8 min-h-8">Go</Button>
            <Select v-model="size"><SelectTrigger aria-label="Size" data-h="select" class="h-8"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Medium">Medium</SelectItem></SelectContent></Select>
        </template>
        <!-- A button under a short scroller whose next rows, cut off by it, lie where the button is. -->
        <div v-if="s === 'cut'" style="width: 200px; padding: 40px" @click="press">
            <div style="height: 60px; overflow: auto" data-p="scroller"><div style="display: grid; gap: 4px"><Button v-for="k in 8" :key="k" class="h-8 min-h-8" :data-n="`l${k}`">Row {{ k }}</Button></div></div>
            <Button icon-only class="size-7 min-h-7" style="margin-top: 24px" aria-label="foot" data-n="foot">+</Button>
        </div>
        <!-- Rows of three compact controls, as a table's row actions are: `n` controls in all. -->
        <table v-if="s === 'crowd'"><tbody><tr v-for="i in crowd / 3" :key="i"><td><a :href="'#' + i">Row {{ i }}</a></td><td><div style="display: flex; gap: 4px"><Button v-for="k in ['x', 'y', 'z']" :key="k" class="size-7" icon-only :aria-label="k + i" :data-n="k + i">+</Button></div></td><td><input :aria-label="'n' + i" style="width: 80px" /></td></tr></tbody></table>
        <!-- Compact controls 4px apart, in the arrangements a site puts them in. -->
        <div v-if="s === 'near'" style="display: grid; gap: 60px; justify-items: start" @click="press">
            <div data-near="row" style="display: flex; gap: 4px"><Button v-for="k in 3" :key="k" icon-only class="size-7 min-h-7" :aria-label="`r${k}`" :data-n="`r${k}`">+</Button></div>
            <div data-near="tall" style="display: flex; gap: 4px"><Button v-for="k in 3" :key="k" icon-only class="size-7" :aria-label="`t${k}`" :data-n="`t${k}`">+</Button></div>
            <div data-near="column" style="display: grid; gap: 4px; justify-items: start"><Button v-for="k in 3" :key="k" class="h-8 min-h-8" :data-n="`c${k}`">Item {{ k }}</Button></div>
            <div data-near="grid" style="display: grid; grid-template-columns: auto auto; gap: 4px"><Button v-for="k in 4" :key="k" icon-only class="size-7 min-h-7" :aria-label="`g${k}`" :data-n="`g${k}`">+</Button></div>
            <div data-near="wrapped" style="display: flex; gap: 4px"><div v-for="k in 3" :key="k"><span><Button icon-only class="size-7 min-h-7" :aria-label="`w${k}`" :data-n="`w${k}`">+</Button></span></div></div>
            <div data-near="mixed" style="display: flex; gap: 4px; align-items: center"><a href="#" data-n="m1">A link</a><Button icon-only class="size-7 min-h-7" aria-label="m2" data-n="m2">+</Button><input data-n="m3" aria-label="m3" style="width: 60px; height: 20px" /><Button icon-only class="size-7 min-h-7" aria-label="m4" data-n="m4" disabled>+</Button><Button icon-only class="size-7 min-h-7" aria-label="m5" data-n="m5">+</Button></div>
            <div data-near="selects" style="display: grid; gap: 4px"><Select v-for="k in 2" :key="k" v-model="size"><SelectTrigger :aria-label="`s${k}`" :data-n="`s${k}`" style="height: 28px"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Medium">Medium</SelectItem></SelectContent></Select></div>
            <div data-near="marks" style="width: 240px"><Timeline label="Near" :segments="near" /></div>
            <Button icon-only class="size-7 min-h-7" aria-label="alone" data-n="alone">+</Button>
            <div style="display: flex; gap: 16px"><Button icon-only class="size-7 min-h-7" aria-label="far1" data-n="far1">+</Button><Button icon-only class="size-7 min-h-7" aria-label="far2" data-n="far2">+</Button></div>
            <output data-p="pressed">{{ hit }}</output>
        </div>
        <template v-if="s === 'rim'">
            <template v-for="edge in (['border', 'inset'] as const)" :key="edge"><div v-for="v in [0, 0.3, 1]" :key="v" style="position: relative; width: 200px; height: 48px; border-radius: 24px" :data-rim="`${edge} ${v}`"><ScrollProgressRim :edge="edge" :value="v" /></div></template>
        </template>
        <template v-if="s === 'more'">
            <NumberField v-model="count" data-p="number" style="width: 200px"><NumberFieldStep direction="decrement" /><NumberFieldInput aria-label="Count" /><NumberFieldStep direction="increment" /></NumberField>
            <DataTable :columns="cols" :data="books" data-p="table" style="width: 340px" />
            <Separator label="or" data-p="separator" style="width: 240px" />
            <FadingScroll axis="x" data-p="fade" style="width: 240px"><div style="display: flex; width: 600px"><span v-for="i in 8" :key="i" style="width: 75px; flex: none">item {{ i }}</span></div></FadingScroll>
            <SegmentedTabs v-model="long" data-p="tabs-long" aria-label="Many" :options="longTabs" style="max-width: 320px" />
            <Slider v-model="span" data-p="range" aria-label="Range" style="width: 240px" />
            <Collapsible data-p="collapsible" :default-open="true" style="width: 240px"><CollapsibleTrigger>More words</CollapsibleTrigger><CollapsibleContent>Body</CollapsibleContent></Collapsible>
            <div style="position: relative; width: 200px; height: 48px" data-p="rim"><ScrollProgressRim :value="0.3" /></div>
            <div style="width: 340px" data-p="layer"><ConfiguratorLayer label="Field" :open="true"><ConfiguratorRow label="Spread"><Slider :model-value="[40]" aria-label="Spread" /></ConfiguratorRow></ConfiguratorLayer></div>
            <EasingPicker v-model="ease" data-p="easing" style="width: 340px" />
        </template>
        <template v-if="s === 'dirs'">
            <Accordion type="single" dir="rtl" data-d="accordion"><AccordionItem value="a"><AccordionTrigger>Question</AccordionTrigger><AccordionContent>Answer</AccordionContent></AccordionItem></Accordion>
            <RadioGroup dir="rtl" data-d="radio" model-value="a"><RadioGroupItem value="a">One</RadioGroupItem></RadioGroup>
            <Select v-model="size" dir="rtl"><SelectTrigger data-d="select" aria-label="Size"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Medium">Medium</SelectItem></SelectContent></Select>
            <Slider v-model="level" dir="rtl" data-d="slider" aria-label="Level" style="width: 200px" />
            <Command dir="rtl" data-d="command" style="width: 200px"><CommandInput placeholder="Find" /><CommandList><CommandItem value="a">Alpha</CommandItem></CommandList></Command>
            <DropdownMenu dir="rtl" :default-open="true" :modal="false"><DropdownMenuTrigger as-child><Button>Menu</Button></DropdownMenuTrigger><DropdownMenuContent data-d="menu"><DropdownMenuItem>Open</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
        </template>
        <div v-if="s === 'snap' || s === 'turn'" ref="stage" style="width: 340px; height: 192px; position: relative; touch-action: none" data-p="deck"><DeckStage :deck="deck" :register="s === 'snap' ? 'snap' : 'turn'"><DeckSlide v-for="i in 4" :key="i" :index="i - 1">Slide {{ i }}</DeckSlide></DeckStage></div>
        <Dialog v-if="s === 'dialog'" :open="true"><DialogContent data-p="dialog"><DialogTitle>Rename</DialogTitle><DialogDescription>Give it a name.</DialogDescription><Input v-model="text" aria-label="Name" /></DialogContent></Dialog>
        <Dialog v-if="s === 'sheet'" :open="true"><SheetContent data-p="sheet" side="bottom"><DialogTitle>Rename</DialogTitle><DialogDescription>Give it a name.</DialogDescription><div style="height: 80px">Body</div></SheetContent></Dialog>
        <Popover v-if="s === 'popover'" :open="true"><PopoverTrigger as-child><Button>Open</Button></PopoverTrigger><PopoverContent data-p="popover">Text in a popover</PopoverContent></Popover>
        <TooltipProvider v-if="s === 'tooltip'"><Tooltip :open="true"><TooltipTrigger as-child><Button>Open</Button></TooltipTrigger><TooltipContent data-p="tooltip">A hint</TooltipContent></Tooltip></TooltipProvider>
        <DropdownMenu v-if="s === 'menu'" :default-open="true"><DropdownMenuTrigger as-child><Button data-p="menu-trigger">Menu</Button></DropdownMenuTrigger><DropdownMenuContent data-p="menu"><DropdownMenuItem v-for="v in ['Open', 'Rename', 'Share']" :key="v" @select="picked = v">{{ v }}</DropdownMenuItem><DropdownMenuSub><DropdownMenuSubTrigger>More</DropdownMenuSubTrigger><DropdownMenuSubContent data-p="sub"><DropdownMenuItem>Archive</DropdownMenuItem></DropdownMenuSubContent></DropdownMenuSub></DropdownMenuContent></DropdownMenu>
        <Select v-if="s === 'options'" v-model="size" :default-open="true"><SelectTrigger aria-label="Size"><SelectValue /></SelectTrigger><SelectContent data-p="options"><SelectItem v-for="v in ['Small', 'Medium', 'Large']" :key="v" :value="v">{{ v }}</SelectItem></SelectContent></Select>
        <Toaster v-if="s === 'toast'" />
        <output data-p="state">{{ JSON.stringify({ slide, dot, many, tab, level, picked, rows: rows.map((r) => r.id).join("") }) }}</output>
    </main>
</template>
