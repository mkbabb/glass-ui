<script setup lang="ts">
// One mount of each component directory, each in its own [data-dir] box, for the census.
import * as G from "@glass/index";
import { ref } from "vue";
import { Aurora } from "@glass/components/aurora";
import { Blob as GBlob } from "@glass/components/blob";
import { Carousel, CarouselContent, CarouselItem } from "@glass/components/carousel";
import { Chip } from "@glass/components/chip";
import { Constellation } from "@glass/components/constellation";
import { DarkModeToggle } from "@glass/components/dark-mode-toggle";
import { DeckSlide, DeckStage } from "@glass/components/deck";
import { EasingPicker } from "@glass/components/easing";
import { ExpandableContainer } from "@glass/components/expandable-container";
import { FadingScroll } from "@glass/components/fading-scroll";
import { FourierField } from "@glass/components/fourier-field";
import { HandMark } from "@glass/components/handmark";
import { InfiniteScroll } from "@glass/components/infinite-scroll";
import { Input } from "@glass/components/input";
import { LabeledField } from "@glass/components/labeled-field";
import { Metric } from "@glass/components/metric";
import { MusicStaff } from "@glass/components/music-staff";
import { PagerDots } from "@glass/components/pager-dots";
import { ScrollProgressRim } from "@glass/components/scroll-progress-rim";
import { SortableHandle, SortableItem, SortableList } from "@glass/components/sortable-list";
import { Surface } from "@glass/components/surface";
import { SegmentedTabs } from "@glass/components/tabs";
import { TextMark } from "@glass/components/text-mark";
import { Textarea } from "@glass/components/textarea";
import { Timeline } from "@glass/components/timeline";
import { TypewriterText } from "@glass/components/typewriter";
const items = ref([{ id: "1", label: "One" }, { id: "2", label: "Two" }]);
const P: any = {};
</script>
<template>
    <main class="w" style="inline-size: 420px">
        <div data-dir="accordion"><G.Accordion type="single" collapsible><G.AccordionItem value="a"><G.AccordionTrigger>Row</G.AccordionTrigger><G.AccordionContent>Body</G.AccordionContent></G.AccordionItem></G.Accordion></div>
        <div data-dir="alert"><G.Alert><G.AlertTitle>Note</G.AlertTitle></G.Alert></div>
        <div data-dir="aurora" style="block-size: 60px; inline-size: 120px; position: relative"><Aurora v-bind="P" /></div>
        <div data-dir="avatar"><G.Avatar><G.AvatarFallback>MB</G.AvatarFallback></G.Avatar></div>
        <div data-dir="badge"><G.Badge>New</G.Badge></div>
        <div data-dir="blob" style="block-size: 80px; inline-size: 80px; position: relative"><GBlob v-bind="P" /></div>
        <div data-dir="button"><G.Button>Save</G.Button></div>
        <div data-dir="card"><G.Card>Body</G.Card></div>
        <div data-dir="carousel"><Carousel aria-label="c"><CarouselContent><CarouselItem :index="0">One</CarouselItem><CarouselItem :index="1">Two</CarouselItem></CarouselContent></Carousel></div>
        <div data-dir="checkbox"><G.Checkbox aria-label="c" /></div>
        <div data-dir="chip"><Chip mode="selectable">Chip</Chip></div>
        <div data-dir="collapsible"><G.Collapsible><G.CollapsibleTrigger>More</G.CollapsibleTrigger><G.CollapsibleContent>Body</G.CollapsibleContent></G.Collapsible></div>
        <div data-dir="command"><G.Command><G.CommandInput /><G.CommandList><G.CommandItem value="a">A</G.CommandItem></G.CommandList></G.Command></div>
        <div data-dir="configurator"><G.Configurator style="block-size: 200px"><template #stage>stage</template><G.ConfiguratorLayer label="Layer" id="l">Body</G.ConfiguratorLayer></G.Configurator></div>
        <div data-dir="constellation" style="block-size: 60px; inline-size: 120px"><Constellation v-bind="P" /></div>
        <div data-dir="dark-mode-toggle"><DarkModeToggle /></div>
        <div data-dir="data-table"><G.DataTable :columns="[{ key: 'a', label: 'A' }] as any" :rows="[{ a: 1 }] as any" aria-label="t" /></div>
        <div data-dir="deck" style="block-size: 80px"><DeckStage aria-label="d" v-bind="P"><DeckSlide>One</DeckSlide></DeckStage></div>
        <div data-dir="easing"><EasingPicker /></div>
        <div data-dir="expandable-container"><ExpandableContainer v-bind="P">Body</ExpandableContainer></div>
        <div data-dir="fading-scroll"><FadingScroll aria-label="f">Body</FadingScroll></div>
        <div data-dir="fourier-field" style="block-size: 60px; inline-size: 120px"><FourierField v-bind="P" /></div>
        <div data-dir="handmark"><HandMark v-bind="P">word</HandMark></div>
        <div data-dir="infinite-scroll"><InfiniteScroll :is-loading="false" :has-more="false" v-bind="P">Body</InfiniteScroll></div>
        <div data-dir="input"><Input aria-label="i" /></div>
        <div data-dir="label"><G.Label>Label</G.Label></div>
        <div data-dir="labeled-field"><LabeledField label="Name" v-bind="P"><Input /></LabeledField></div>
        <div data-dir="menu"><G.DropdownMenu><G.DropdownMenuTrigger>Menu</G.DropdownMenuTrigger><G.DropdownMenuContent><G.DropdownMenuItem>A</G.DropdownMenuItem></G.DropdownMenuContent></G.DropdownMenu></div>
        <div data-dir="metric"><Metric label="Rate" :value="4" /></div>
        <div data-dir="music-staff"><MusicStaff v-bind="P" /></div>
        <div data-dir="number-field"><G.NumberField :model-value="4"><G.NumberFieldStep direction="decrement" /><G.NumberFieldInput aria-label="n" /><G.NumberFieldStep direction="increment" /></G.NumberField></div>
        <div data-dir="pager-dots"><PagerDots :total="3" :model-value="0" :count="3" :active="0" aria-label="p" v-bind="P" /></div>
        <div data-dir="popover"><G.Popover><G.PopoverTrigger>Open</G.PopoverTrigger><G.PopoverContent>Body</G.PopoverContent></G.Popover></div>
        <div data-dir="progress"><G.Progress :model-value="40" aria-label="p" /></div>
        <div data-dir="radio-group"><G.RadioGroup model-value="a" aria-label="r"><G.RadioGroupItem value="a" aria-label="a" /></G.RadioGroup></div>
        <div data-dir="scroll-progress-rim" style="position: relative"><ScrollProgressRim v-bind="P" /></div>
        <div data-dir="select"><G.Select model-value="a"><G.SelectTrigger aria-label="s"><G.SelectValue /></G.SelectTrigger><G.SelectContent><G.SelectItem value="a">A</G.SelectItem></G.SelectContent></G.Select></div>
        <div data-dir="separator"><G.Separator /></div>
        <div data-dir="skeleton"><G.Skeleton style="block-size: 12px" /></div>
        <div data-dir="slider"><G.Slider :model-value="[40]" aria-label="s" /></div>
        <div data-dir="sortable-list"><SortableList :items="items" :get-id="(t: any) => t.id" :get-label="(t: any) => t.label" label="T"><SortableItem v-for="t in items" :key="t.id" :id="t.id"><SortableHandle>::</SortableHandle></SortableItem></SortableList></div>
        <div data-dir="status-dot"><G.StatusDot /></div>
        <div data-dir="surface"><Surface>Body</Surface></div>
        <div data-dir="switch"><G.Switch aria-label="s" /></div>
        <div data-dir="table"><G.Table><G.TableBody><G.TableRow><G.TableCell>1</G.TableCell></G.TableRow></G.TableBody></G.Table></div>
        <div data-dir="tabs"><SegmentedTabs model-value="a" :options="[{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }]" aria-label="t" /></div>
        <div data-dir="text-mark"><TextMark v-bind="P">word</TextMark></div>
        <div data-dir="textarea"><Textarea aria-label="t" /></div>
        <div data-dir="timeline"><Timeline label="T" :segments="[{ key: 'a', label: 'A', progress: 1 }] as any" :value="0.4" v-bind="P" /></div>
        <div data-dir="toggle-group"><G.ToggleGroup model-value="a" aria-label="t"><G.ToggleGroupItem value="a">A</G.ToggleGroupItem></G.ToggleGroup></div>
        <div data-dir="tooltip"><G.TooltipProvider><G.Tooltip><G.TooltipTrigger>Hint</G.TooltipTrigger><G.TooltipContent>Text</G.TooltipContent></G.Tooltip></G.TooltipProvider></div>
        <div data-dir="typewriter"><TypewriterText text="Hello" :phrases="['Hello']" v-bind="P" /></div>
    </main>
</template>
