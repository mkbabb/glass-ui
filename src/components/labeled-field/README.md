# LabeledField

`@mkbabb/glass-ui/labeled-field` owns one accessible field composition: a real Label, optional
visible description, slotted control, and invalid error. Stable slot IDs connect those regions
without styling the control.

```vue
<LabeledField
    label="Email"
    description="Used for release notices."
    requirement="required"
    invalid
>
    <template #default="{ controlId, describedBy, errorId, invalid, required }">
        <Input
            :id="controlId"
            :aria-describedby="describedBy"
            :aria-errormessage="errorId"
            :invalid="invalid"
            :required="required"
        />
    </template>
    <template #error>Enter a valid email address.</template>
</LabeledField>
```

`layout="horizontal"` places label copy beside the control, and stacks them in document order when
the field itself is narrower than 36rem, in a wide window as in a narrow one. A Switch or a Checkbox
that is all the control holds stays on its name's line at any width, at the line's end, and an error
has a line under both. In a wider field it stands where the other fields' controls start;
`controlAlign="end"`, on `LabeledField` or `LabeledSwitch`, keeps it at the line's end there too, as a
list of settings has it. The default
layout is stacked. No mode adds a divider, control paint, hidden
label, tooltip trigger, or trailing action.

`LabeledInput`, `LabeledSlider`, and `LabeledSwitch` are thin typed adapters for their respective
controls. They share the same `label`, `description`, `requirement`, state, layout, and error
contract and add no visual taxonomy of their own.

On touch a field holds 44px for a slider's line, where the slider itself is its band's height, so
its target is whole under the label and above the next field.

There is no `LabeledSelect`: an `items` array is a preset, not a composition, and it was the one
import that made this subpath drag the whole overlay chain behind it. Compose `<LabeledField>` with
`<Select>` — the slot hands you every id the anatomy owns, and the demo keeps a ~30-line worked
example of exactly that.
