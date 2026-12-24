<script setup lang="ts">
import { defineComponent, Fragment, h, nextTick, ref } from "vue";
import { Card } from "@glass/components/card";
import { Popover, PopoverContent, PopoverTrigger } from "@glass/components/popover";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
const which = new URLSearchParams(location.search).get("s") ?? "";
const bad = ref(false), nest = ref("a"), order = ref(["a", "b", "c"]), vert = ref("a"), rtl = ref("a"), pick = ref("one"), off = ref("a"), lin = ref("a");
const Wrap = defineComponent({ setup: (_, { slots }) => () => h("div", { style: "display:flex;gap:8px" }, slots.default?.()) });
const Frag = defineComponent({ setup: () => () => h(ToggleGroup, { type: "single", shape: "line", "aria-label": "f" }, () => [h(ToggleGroupItem, { value: "a" }, () => h(Fragment, null, [null, "A label from a render function that is long enough to run past the row"]))]) });
const Raw = defineComponent({ setup: () => () => h(ToggleGroup, { type: "single", shape: "line", "aria-label": "f" }, () => [h(ToggleGroupItem, { value: "a" }, () => h(Fragment, null, ["A label from a render function that is long enough to run past the row"]))]) });
const Label = defineComponent({ props: { t: String }, setup: (p) => () => p.t });
const LONG = "A label from a component that is long enough to run past the row";
Object.assign(window as any, { __bad: async (v: boolean) => { bad.value = v; await nextTick(); }, __pick: async (v: string) => { pick.value = v; await nextTick(); }, __rev: async () => { order.value = ["b", "a", "c"]; await nextTick(); } });
const TONES = ["#ffffff", "#000000", "#ffff00", "#00ff00", "#0000ff", "#00ffff", "#ff00ff", "#808080"];
</script>
<template>
    <main style="padding: 24px; display: grid; gap: 24px; max-inline-size: 720px">
        <template v-if="which === 'frag'"><div data-s="frag" style="inline-size: 220px"><Frag /></div></template>
        <template v-else-if="which === 'raw'"><div data-s="raw" style="inline-size: 220px"><Raw /></div></template>
        <template v-else-if="which === 'seat'">
        <Popover><PopoverTrigger data-t="open">Open</PopoverTrigger><PopoverContent><div data-s="seat"><ToggleGroup model-value="a" type="single" :invalid="bad" aria-label="s"><ToggleGroupItem value="a" data-t="a">Alpha</ToggleGroupItem><ToggleGroupItem value="b" data-t="b">Beta</ToggleGroupItem></ToggleGroup></div></PopoverContent></Popover>
        </template>
        <template v-else>
        <Card data-s="plain"><ToggleGroup model-value="a" type="single" :invalid="bad" aria-label="p"><ToggleGroupItem value="a" data-t="a">Alpha</ToggleGroupItem><ToggleGroupItem value="b" data-t="b">Beta</ToggleGroupItem><ToggleGroupItem value="c" data-t="c" disabled>Gamma</ToggleGroupItem></ToggleGroup></Card>
        <section data-s="plainpage"><ToggleGroup model-value="a" type="single" :invalid="bad" aria-label="p"><ToggleGroupItem value="a" data-t="a">Alpha</ToggleGroupItem><ToggleGroupItem value="b" data-t="b">Beta</ToggleGroupItem></ToggleGroup></section>
        <Card data-s="kf"><ToggleGroup v-model="pick" type="single" size="sm" shape="cell" class="grid w-full grid-cols-2 gap-2" aria-label="kf"><ToggleGroupItem v-for="v in ['one', 'two']" :key="v" :value="v" data-surface="opaque" :data-t="v"><span data-n>{{ v }}</span><span data-m class="text-muted-foreground">more</span></ToggleGroupItem></ToggleGroup></Card>
        <Card data-s="ref"><ToggleGroup v-model="pick" type="single" size="sm" shape="cell" class="grid w-full grid-cols-2 gap-2" aria-label="ref"><ToggleGroupItem v-for="v in ['one', 'two']" :key="v" :value="v" :data-t="v"><span data-n>{{ v }}</span><span data-m class="text-muted-foreground">more</span></ToggleGroupItem></ToggleGroup></Card>
        <Card v-for="t in TONES" :key="t" data-s="tone" :data-tone="t"><ToggleGroup model-value="one" type="single" shape="cell" class="grid w-full grid-cols-2 gap-2" :style="{ '--selection-tone': t }" aria-label="tone"><ToggleGroupItem v-for="v in ['one', 'two']" :key="v" :value="v" :data-t="v"><span data-n>{{ v }}</span><span data-m class="text-muted-foreground">more</span></ToggleGroupItem></ToggleGroup></Card>
        <section data-s="nest"><ToggleGroup v-model="nest" type="single" aria-label="nested"><Wrap><ToggleGroupItem v-for="v in order" :key="v" :value="v" :data-t="v">{{ v }}</ToggleGroupItem></Wrap></ToggleGroup></section>
        <section data-s="vert"><ToggleGroup v-model="vert" type="single" shape="cell" orientation="vertical" aria-label="v"><ToggleGroupItem v-for="v in ['a', 'b', 'c']" :key="v" :value="v" :data-t="v" :disabled="v === 'b'"><span>{{ v }}</span><span>second</span></ToggleGroupItem></ToggleGroup></section>
        <section data-s="rtl" dir="rtl"><ToggleGroup v-model="rtl" type="single" shape="cell" class="grid grid-cols-2 gap-2" aria-label="r"><ToggleGroupItem v-for="v in ['a', 'b', 'c', 'd']" :key="v" :value="v" :data-t="v"><span>{{ v }}</span><span>second</span></ToggleGroupItem></ToggleGroup></section>
        <section data-s="comp" style="inline-size: 220px"><ToggleGroup v-model="lin" type="single" shape="line" aria-label="c"><ToggleGroupItem value="a" data-t="a"><Label :t="LONG" /></ToggleGroupItem></ToggleGroup></section>
        </template>
    </main>
</template>
