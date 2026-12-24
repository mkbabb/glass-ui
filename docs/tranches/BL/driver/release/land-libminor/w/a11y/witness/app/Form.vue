<script setup lang="ts">
import { reactive, ref } from "vue";
import { Input } from "@glass/components/input";
import { Textarea } from "@glass/components/textarea";
import { NumberField, NumberFieldInput, NumberFieldStep } from "@glass/components/number-field";
import { Checkbox } from "@glass/components/checkbox";
import { Switch } from "@glass/components/switch";
import { RadioGroup, RadioGroupItem } from "@glass/components/radio-group";
import { Slider } from "@glass/components/slider";
import { LabeledSwitch, LabeledSlider, LabeledInput } from "@glass/components/labeled-field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@glass/components/select";
const q = new URLSearchParams(location.search);
const off = ref(q.get("fs") === "1");
const own = q.get("own") === "1"; // the controls hold their own value (defaultValue)
const reseed = q.get("reseed") === "1"; // the site writes its own values on reset
const m = reactive<Record<string, any>>({ fruit: "apple", agree: false, on: false, plan: "solo", vol: [40], qty: 3, name: "", note: "first", news: true, lvl: 5, city: "Raleigh" });
const seen = reactive<Record<string, any>>({});
const bind = (k: string) => own
    ? { defaultValue: ({ fruit: "apple", agree: false, on: false, plan: "solo", vol: [40], qty: 3 } as any)[k], "onUpdate:modelValue": (v: any) => (seen[k] = v) }
    : { modelValue: m[k], "onUpdate:modelValue": (v: any) => (m[k] = v) };
const form = ref<HTMLFormElement>();
const submits: any[] = [];
Object.assign(window, {
    __model: () => JSON.parse(JSON.stringify(own ? seen : m)),
    __fd: () => { const o: any = {}; for (const [k, v] of new FormData(form.value!)) o[k] = v; return o; },
    __submits: submits,
    __load: (r: any) => Object.assign(m, r), __off: (v: boolean) => (off.value = v),
});
function onSubmit() { submits.push((window as any).__fd()); }
function onReset() { if (reseed) { m.name = "seeded"; m.plan = "solo"; } }
</script>
<template>
    <form ref="form" data-probe="form" class="grid gap-4" @submit.prevent="onSubmit" @reset="onReset">
        <fieldset data-probe="fs" :disabled="off" class="grid gap-4">
            <legend>Order</legend>
            <Select name="fruit" required v-bind="bind('fruit')">
                <SelectTrigger data-probe="strig" aria-label="Fruit"><SelectValue placeholder="Pick a fruit" /></SelectTrigger>
                <SelectContent><SelectItem value="apple">Apple</SelectItem><SelectItem value="plum" data-probe="so-plum">Plum</SelectItem></SelectContent>
            </Select>
            <div class="flex items-center"><Checkbox data-probe="cb" name="agree" value="yes" required aria-label="Agree" v-bind="bind('agree')" /> Agree</div>
            <div class="flex items-center"><Switch data-probe="sw" name="on" value="on" required aria-label="Alerts" v-bind="bind('on')" /> Alerts</div>
            <RadioGroup data-probe="rg" name="plan" aria-label="Plan" v-bind="bind('plan')">
                <div class="flex items-center"><RadioGroupItem value="solo" aria-label="Solo" /> Solo</div>
                <div class="flex items-center"><RadioGroupItem value="team" aria-label="Team" /> Team</div>
            </RadioGroup>
            <RadioGroup data-probe="rq" name="size" aria-label="Size" required>
                <div class="flex items-center"><RadioGroupItem value="s" aria-label="Small" /> Small</div>
                <div class="flex items-center"><RadioGroupItem value="l" aria-label="Large" /> Large</div>
            </RadioGroup>
            <Slider data-probe="sl" name="vol" aria-label="Volume" v-bind="bind('vol')" />
            <NumberField data-probe="nf" name="qty" v-bind="bind('qty')"><NumberFieldStep direction="decrement" aria-label="Less" /><NumberFieldInput data-probe="nfin" aria-label="Quantity" /><NumberFieldStep direction="increment" aria-label="More" /></NumberField>
            <Input data-probe="in" name="name" required aria-label="Name" v-model="m.name" />
            <Textarea data-probe="ta" name="note" aria-label="Note" v-model="m.note" />
            <LabeledSwitch data-probe="lsw" label="News" name="news" v-model="m.news" />
            <LabeledSlider data-probe="lsl" label="Level" name="lvl" v-model="m.lvl" />
            <LabeledInput data-probe="lin" label="City" name="city" v-model="m.city" />
        </fieldset>
        <button type="reset" data-probe="reset">Reset</button><button type="submit" data-probe="submit">Send</button>
    </form>
</template>
