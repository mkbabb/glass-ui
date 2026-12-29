<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@glass/components/button";
import { Badge } from "@glass/components/badge";
import { Chip } from "@glass/components/chip";
import { ToggleGroup, ToggleGroupItem } from "@glass/components/toggle-group";
defineProps<{ host: string }>();
const on = ref(["a"]);
const EM = ["primary", "secondary", "quiet", "text"] as const, TO = ["neutral", "destructive"] as const, TN = ["neutral", "destructive", "success", "warning", "info"] as const;
</script>
<!-- A selectable Chip is `mode="selectable"` on 11.5 and `selectable` on the lanes ahead; each side ignores the other's word. Every label glass draws in a control, on one host. data-i takes a pointer and the focus; data-t stands still. -->
<template>
    <div style="display: grid; gap: 8px">
        <div v-for="p in [false, true]" :key="String(p)" style="display: grid; grid-template-columns: repeat(4, 96px); gap: 6px">
            <template v-for="t in TO" :key="t"><Button v-for="e in EM" :key="e" size="sm" :emphasis="e" :tone="t" :aria-pressed="p ? 'true' : undefined" :data-i="`${host}|btn-${t}-${e}${p ? '-on' : ''}`">Save it</Button></template>
        </div>
        <div style="display: flex; gap: 6px; flex-wrap: wrap"><Badge v-for="t in TN" :key="t" :tone="t" :data-t="`${host}|badge-${t}`">Word</Badge></div>
        <div style="display: flex; gap: 6px"><Chip mode="selectable" selectable :default-value="true" :data-i="`${host}|chip-on`">Chip on</Chip><Chip mode="selectable" selectable :data-i="`${host}|chip-off`">Chip off</Chip><Chip :data-t="`${host}|chip-static`">Static</Chip></div>
        <ToggleGroup v-model="on" type="multiple" aria-label="t"><ToggleGroupItem value="a" :data-i="`${host}|toggle-on`">On</ToggleGroupItem><ToggleGroupItem value="b" :data-i="`${host}|toggle-off`">Off</ToggleGroupItem></ToggleGroup>
        <div style="display: flex; gap: 6px"><span v-for="t in ['primary', 'destructive', 'info', 'success', 'warning']" :key="t" :data-t="`${host}|fill-${t}`" :style="{ background: `var(--${t})`, color: `var(--${t}-foreground)`, padding: '4px 8px' }">fill</span></div>
    </div>
</template>
