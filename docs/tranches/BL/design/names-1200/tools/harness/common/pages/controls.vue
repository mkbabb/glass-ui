<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@glass/components/button";
import { Chip } from "@glass/components/chip";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Configurator } from "@glass/components/configurator";
import { Slider } from "@glass/components/slider";
const v = ref([40]);
const g = ref("a");
const presets = [{ key: "one", label: "One" }, { key: "two", label: "Two" }];
</script>
<template>
    <div style="padding: 80px 24px; display: flex; flex-wrap: wrap; gap: 24px">
        <Button data-p="primary" emphasis="primary">Save</Button>
        <Button data-p="secondary" emphasis="secondary">Cancel</Button>
        <Button data-p="quiet" emphasis="quiet">Skip</Button>
        <Button data-p="link" as="a" href="#x" emphasis="secondary">Docs</Button>
        <Chip mode="selectable">Recent</Chip>
        <ToggleGroup v-model="g" type="single"><ToggleGroupItem value="a">A</ToggleGroupItem><ToggleGroupItem value="b">B</ToggleGroupItem></ToggleGroup>
        <Select><SelectTrigger aria-label="Pick"><SelectValue placeholder="Pick" /></SelectTrigger><SelectContent><SelectItem value="1">One</SelectItem></SelectContent></Select>
        <div data-p="slider" style="inline-size: 240px"><Slider v-model="v" loupe aria-label="Level" :max="100" /></div>
        <div style="inline-size: 100%; block-size: 420px"><Configurator :presets="presets" active-preset="one"><template #stage><div style="block-size: 100%" /></template><template #controls><p>Controls</p></template></Configurator></div>
    </div>
</template>
