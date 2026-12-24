<script setup lang="ts">
import { ref } from "vue";
import { Badge } from "@mkbabb/glass-ui/badge";
import { Button } from "@mkbabb/glass-ui/button";
import { Card } from "@mkbabb/glass-ui/card";
import { Checkbox } from "@mkbabb/glass-ui/checkbox";
import { Chip } from "@mkbabb/glass-ui/chip";
import { Configurator } from "@mkbabb/glass-ui/configurator";
import { DarkModeToggle } from "@mkbabb/glass-ui/dark-mode-toggle";
import { DataTable } from "@mkbabb/glass-ui/data-table";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@mkbabb/glass-ui/menu";
import { PagerDots } from "@mkbabb/glass-ui/pager-dots";
import { RadioGroup, RadioGroupItem } from "@mkbabb/glass-ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@mkbabb/glass-ui/select";
import { Switch } from "@mkbabb/glass-ui/switch";
import { SegmentedTabs } from "@mkbabb/glass-ui/tabs";
import { Timeline } from "@mkbabb/glass-ui/timeline";
import { ToggleGroup, ToggleGroupItem } from "@mkbabb/glass-ui/toggle-group";
const open = new URLSearchParams(location.search).get("open");
const opts = [{ value: "a", label: "Alpha" }, { value: "b", label: "Beta" }];
const radio = ref("a"), tabs = ref("a"), under = ref("a"), group = ref("a"), sel = ref("a");
const rows = [{ _id: "a", n: "Alpha" }, { _id: "b", n: "Beta" }];
const presets = [{ key: "a", label: "Alpha", config: {} }, { key: "b", label: "Beta", config: {} }] as any;
</script>
<template>
<div style="display:grid;gap:20px;justify-items:start">
  <template v-if="!open">
  <div><Checkbox :model-value="true" aria-label="on" data-p="checkbox:on" /> <Checkbox :model-value="false" aria-label="off" data-p="checkbox:off" /></div>
  <div><Switch :model-value="true" aria-label="on" data-p="switch:on" /> <Switch :model-value="false" aria-label="off" data-p="switch:off" /></div>
  <RadioGroup v-model="radio" aria-label="r"><RadioGroupItem value="a" aria-label="on" data-p="radio:on" /><RadioGroupItem value="b" aria-label="off" data-p="radio:off" /></RadioGroup>
  <ToggleGroup type="single" v-model="group" aria-label="g"><ToggleGroupItem value="a" data-p="toggle:on">Alpha</ToggleGroupItem><ToggleGroupItem value="b" data-p="toggle:off">Beta</ToggleGroupItem></ToggleGroup>
  <div data-tabs="pill"><SegmentedTabs v-model="tabs" :options="opts" aria-label="t" /></div>
  <div data-tabs="tablist"><SegmentedTabs v-model="tabs" :options="opts" semantics="tabs" aria-label="t2" /></div>
  <div data-tabs="underline"><SegmentedTabs v-model="under" :options="opts" variant="underline" aria-label="u" /></div>
  <div><Chip mode="selectable" :model-value="true" data-p="chip:on">Alpha</Chip> <Chip mode="selectable" :model-value="false" data-p="chip:off">Beta</Chip></div>
  <div style="display:flex;gap:12px"><Card selectable selected data-p="card:on" style="padding:16px">Alpha</Card><Card selectable :selected="false" data-p="card:off" style="padding:16px">Beta</Card></div>
  <div><Button aria-pressed="true" data-p="button:on">Alpha</Button> <Button aria-pressed="false" data-p="button:off">Beta</Button></div>
  <div><Button emphasis="quiet" aria-pressed="true" data-p="quiet:on">Alpha</Button> <Button emphasis="quiet" aria-pressed="false" data-p="quiet:off">Beta</Button></div>
  <div data-dots="tabs"><PagerDots :count="4" :active="1" /></div>
  <div data-dots="group"><PagerDots :count="4" :active="1" pattern="group" /></div>
  <div data-tl style="inline-size:320px"><Timeline label="t" current="b" :segments="[{ key: 'a', label: 'A', state: 'completed' }, { key: 'b', label: 'B', state: 'active', progress: 0.5 }, { key: 'c', label: 'C' }]" /></div>
  <div data-table style="inline-size:320px"><DataTable selectable selected-row-id="a" :rows="rows" :columns="[{ key: 'n', label: 'Name' }]" /></div>
  <div data-conf style="inline-size:340px"><Configurator :presets="presets" active-preset="a" /></div>
  <div data-dark><DarkModeToggle /></div>
  </template>
  <Select v-if="open === 'select'" v-model="sel" :open="true"><SelectTrigger aria-label="s"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="a" data-p="select:on">Alpha</SelectItem><SelectItem value="b" data-p="select:off">Beta</SelectItem></SelectContent></Select>
  <DropdownMenu v-if="open === 'menu'" :open="true"><DropdownMenuTrigger>Menu</DropdownMenuTrigger><DropdownMenuContent>
    <DropdownMenuCheckboxItem :model-value="true" data-p="menucheck:on">Alpha</DropdownMenuCheckboxItem><DropdownMenuCheckboxItem :model-value="false" data-p="menucheck:off">Beta</DropdownMenuCheckboxItem>
    <DropdownMenuRadioGroup model-value="a"><DropdownMenuRadioItem value="a" data-p="menuradio:on">Alpha</DropdownMenuRadioItem><DropdownMenuRadioItem value="b" data-p="menuradio:off">Beta</DropdownMenuRadioItem></DropdownMenuRadioGroup>
    <DropdownMenuItem aria-current="page" data-p="menuitem:on">Alpha</DropdownMenuItem><DropdownMenuItem data-p="menuitem:off">Beta</DropdownMenuItem>
  </DropdownMenuContent></DropdownMenu>
</div>
</template>
