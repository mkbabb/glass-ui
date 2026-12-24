<script setup lang="ts">
import { ref } from "vue";
import { TypewriterText } from "@glass/components/typewriter";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@glass/components/tooltip";
import { Toaster, toast } from "@glass/components/toast";
import { Carousel, CarouselContent, CarouselItem, CarouselPager } from "@glass/components/carousel";
import { PagerDots } from "@glass/components/pager-dots";
import { SortableHandle, SortableItem, SortableList } from "@glass/components/sortable-list";
import { Chip } from "@glass/components/chip";
const items = ref([{ id: "t1", l: "Write the brief" }, { id: "t2", l: "Review the gates" }]);
const at = ref(0);
Object.assign(window, { __toast: (o: any) => toast(o) });
</script>
<template>
    <p data-probe="tw" class="text-body"><TypewriterText text="Typewriter says hello world" :base-speed="25" :humanize="false" /></p>
    <p data-probe="tww" class="text-body"><TypewriterText :words="[{ text: 'one short' }, { text: 'a much longer phrase' }]" :base-speed="25" :humanize="false" /></p>
    <TooltipProvider><Tooltip :open="true"><TooltipTrigger as-child><button data-probe="tt" class="justify-self-start" aria-label="Italic">I</button></TooltipTrigger><TooltipContent side="right">Slanted text, Command I</TooltipContent></Tooltip></TooltipProvider>
    <Toaster />
    <Carousel aria-label="Photos" data-probe="car" v-slot="{ deck }">
        <CarouselContent><CarouselItem v-for="i in 3" :key="i" :index="i - 1" :label="`Photo ${i}`"><div class="p-8">Slide body {{ i }}</div></CarouselItem></CarouselContent>
        <PagerDots :count="3" :active="deck.index.value" @update:active="deck.go($event)" data-probe="dots" />
        <CarouselPager show-counter data-probe="cp" />
    </Carousel>
    <PagerDots :count="4" v-model:active="at" data-probe="alone" />
    <SortableList :items="items" :get-id="(x: any) => x.id" :get-label="(x: any) => x.l" data-probe="sort" @reorder="(n: any) => (items = n)">
        <SortableItem v-for="x in items" :id="x.id" :key="x.id" :data-probe="`row-${x.id}`"><SortableHandle :label="`Move ${x.l}`" /><span>{{ x.l }}</span></SortableItem>
    </SortableList>
    <Chip data-probe="chip" class="justify-self-start">Static label</Chip>
</template>
