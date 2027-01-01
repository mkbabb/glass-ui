// The page the one-line witness reads: horizontal fields whose control is a Switch or a
// Checkbox, in 366px, in a box as wide as what it holds and in a wide one, beside an Input's.

import "../presentations/presentations.fixture.css";
import { createApp, h, type VNodeChild } from "vue";
import { Checkbox } from "@glass/components/checkbox";
import { Switch } from "@glass/components/switch";
import { LabeledField, LabeledInput, LabeledSwitch } from "@glass/components/labeled-field";

export function mount(): void {
    const box = (id: string, style: string, held: VNodeChild) => h("div", { id, style }, [held]);
    const flip = (label: string, props = {}, slots = {}) =>
        h(LabeledSwitch, { label, layout: "horizontal", modelValue: true, ...props }, slots);
    const phone = "inline-size: 366px";
    const wide = "inline-size: 720px";
    createApp(() => [
        box("switch", phone, flip("Automatic")),
        box("long", phone, flip("Turn every light off when nobody has been home for an hour")),
        box("described", phone, flip("Automatic", { description: "Off when nobody has been home for an hour, on at sunset." })),
        box("error", phone, flip("Automatic", { invalid: true }, { error: () => "The lamp did not answer. Try it again." })),
        box("fit", "inline-size: fit-content", flip("Automatic")),
        box("wide", wide, flip("Automatic")),
        box("wideError", wide, flip("Automatic", { invalid: true }, { error: () => "The lamp did not answer." })),
        box("atEnd", wide, flip("Automatic", { controlAlign: "end" })),
        box("atEndError", wide, flip("Automatic", { controlAlign: "end", invalid: true }, { error: () => "The lamp did not answer." })),
        box("checkbox", phone, h(LabeledField, { label: "Automatic", layout: "horizontal" }, { default: ({ controlId }: { controlId: string }) => h(Checkbox, { id: controlId }) })),
        box("form", phone, h("form", [flip("Automatic", { name: "automatic" })])),
        ...[["more", phone], ["wideMore", wide]].flatMap(([id, style]) => [
            box(`${id}Input`, style!, h(LabeledField, { label: "Automatic", layout: "horizontal" }, () => [h(Switch), h("input", { class: "more" })])),
            box(`${id}Text`, style!, h(LabeledField, { label: "Automatic", layout: "horizontal" }, () => [h(Switch), h("p", { class: "more" }, "Off at noon.")])),
            box(`${id}Marks`, style!, h(LabeledField, { label: "Days", layout: "horizontal" }, () => [h(Checkbox), h(Checkbox, { class: "more" })])),
        ]),
        box("input", phone, h(LabeledInput, { label: "Name", layout: "horizontal", modelValue: "Hall" })),
        box("wideInput", wide, h(LabeledInput, { label: "Name", layout: "horizontal", modelValue: "Hall" })),
    ]).mount(document.body.appendChild(document.createElement("div")));
}
