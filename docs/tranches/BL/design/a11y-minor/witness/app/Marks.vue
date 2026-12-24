<script setup lang="ts">
import { reactive } from "vue";
import { Checkbox } from "@glass/components/checkbox";
import { Input } from "@glass/components/input";
import { NumberField, NumberFieldInput } from "@glass/components/number-field";
import { RadioGroup, RadioGroupItem } from "@glass/components/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
import { Switch } from "@glass/components/switch";
import { Textarea } from "@glass/components/textarea";
const m = reactive<Record<string, any>>({ need: true, off: false, set: false, sw: false, cb: false, rg: undefined, sel: undefined, num: undefined, input: "", ta: "", ok: "fine" });
const submits: any[] = [];
const send = (e: Event) => submits.push(Object.fromEntries(new FormData(e.target as HTMLFormElement)));
Object.assign(window, { __m: m, __submits: submits });
</script>
<template>
<form class="grid gap-3 max-w-md" @submit.prevent="send"><fieldset :disabled="m.set" class="grid gap-3">
  <Switch name="sw" v-model="m.sw" :required="m.need" :disabled="m.off" aria-label="Switch" data-p="sw" />
  <Checkbox name="cb" v-model="m.cb" :required="m.need" :disabled="m.off" aria-label="Checkbox" data-p="cb" />
  <RadioGroup name="rg" v-model="m.rg" :required="m.need" :disabled="m.off" aria-label="Radios" data-p="rg"><RadioGroupItem value="a" aria-label="A" /><RadioGroupItem value="b" aria-label="B" /></RadioGroup>
  <Select name="sel" v-model="m.sel" :required="m.need" :disabled="m.off"><SelectTrigger data-p="sel" aria-label="Select"><SelectValue placeholder="Pick" /></SelectTrigger><SelectContent><SelectItem value="a">Apple</SelectItem></SelectContent></Select>
  <NumberField name="num" v-model="m.num" :required="m.need" :disabled="m.off" aria-label="Number"><NumberFieldInput data-p="num" /></NumberField>
  <Textarea name="ta" v-model="m.ta" :required="m.need" :disabled="m.off" aria-label="Text" data-p="ta" />
  <Input name="input" v-model="m.input" :required="m.need" :disabled="m.off" aria-label="Input" data-p="input" /></fieldset>
  <Input name="ok" v-model="m.ok" aria-label="Own rule" data-p="ok" />
  <button data-p="submit">Send</button><button type="reset" data-p="reset">Reset</button></form>
</template>
