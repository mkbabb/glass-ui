<script setup lang="ts">
import { computed, ref, useId } from "vue";
import { useFieldsetDisabled } from "../_shared/field/participation";
import { Label } from "../label";
import type { LabeledFieldProps, LabeledFieldSlotProps } from "./types";

defineOptions({ name: "LabeledField" });

const props = withDefaults(defineProps<LabeledFieldProps>(), {
    disabled: false,
    errorLive: "polite",
    invalid: false,
    layout: "default",
    controlLabelable: true,
    controlAlign: "start",
});

const slots = defineSlots<{
    default(props: LabeledFieldSlotProps): unknown;
    error?(): unknown;
}>();
const id = useId();
const controlId = `${id}-control`;
const labelId = `${id}-label`;
const descriptionId = `${id}-description`;
const errorId = `${id}-error`;
const errorMessageId = computed(() => props.invalid && slots.error ? errorId : undefined);
const describedBy = computed(() => [
    props.description ? descriptionId : undefined,
    errorMessageId.value,
].filter(Boolean).join(" ") || undefined);
const required = computed(() => props.requirement === "required");
// A disabled `<fieldset>` dims the label with the control it names.
const rootRef = ref<HTMLElement | null>(null);
const fieldsetDisabled = useFieldsetDisabled(() => rootRef.value);
const off = computed(() => props.disabled || fieldsetDisabled.value);
</script>

<template>
    <div
        ref="rootRef"
        class="labeled-field"
        data-slot="labeled-field"
        :data-layout="layout"
        :data-control-align="controlAlign === 'end' ? 'end' : undefined"
        :data-invalid="invalid || undefined"
        :data-disabled="off || undefined"
    >
        <div class="labeled-field-copy">
            <Label
                :id="labelId"
                :for="controlLabelable ? controlId : undefined"
                :requirement="requirement"
                :disabled="off"
            >
                {{ label }}
            </Label>
            <p v-if="description" :id="descriptionId" class="labeled-field-description">
                {{ description }}
            </p>
        </div>
        <div class="labeled-field-control">
            <slot
                :control-id="controlId"
                :labelled-by="labelId"
                :described-by="describedBy"
                :error-id="errorMessageId"
                :invalid="invalid"
                :disabled="off"
                :required="required"
            />
            <p
                v-if="errorMessageId"
                :id="errorId"
                class="labeled-field-error"
                :aria-live="errorLive === 'off' ? undefined : errorLive"
            >
                <slot name="error" />
            </p>
        </div>
    </div>
</template>

<style scoped>
@layer components.glass {
    /* One column the field's width. An implicit `auto` column takes its widest child's
       min-content, so a Select trigger or a long label word held the column, and the
       field, wider than the room the field was given. With a `0` floor the control
       takes the field's width, a trigger's value ends in its ellipsis, and the label
       breaks a word longer than its line. */
    .labeled-field,
    .labeled-field-copy,
    .labeled-field-control {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        min-inline-size: 0;
    }

    /* The named space rungs, never `calc(var(--spacing) * n)`: the ranks carry the ONE
       width-conditional step-down (`tokens/sizing.css` §1.1), so the field tightens on a
       narrow viewport for free instead of re-deciding its own spacing at its own
       breakpoint. Copy→control is one rung under the field's own gap, which is what
       makes the label read as attached to its control rather than floating between two —
       above the 768px floor only; at or below it `--space-residue` and `--space-atom` both
       land on 4px and the two gaps converge. */
    .labeled-field {
        gap: var(--space-atom);
        inline-size: 100%;
    }

    .labeled-field-copy,
    .labeled-field-control {
        gap: var(--space-residue);
    }

    .labeled-field-description,
    .labeled-field-error {
        margin: 0;
        font-size: var(--type-small);
        line-height: var(--type-leading-small);
    }

    .labeled-field-description {
        color: var(--muted-foreground);
    }

    /* In light the description sits at 4.5:1 on a glass card with the muted rung; the
       strong muted rung holds it at 6:1. */
    .labeled-field-description:not(.dark *) {
        color: var(--muted-foreground-strong);
    }

    .labeled-field-error {
        color: var(--destructive);
    }

    /* Side-by-side, the two columns are still ONE object, so they sit on the within-field
       rung (`--space-body`, the "edge" gap of `tokens/color-radius.css` §1.2) — one rung
       above the stacked gap because a horizontal seam needs more air than a vertical one,
       and a rung below `--space-family`, which is what separates sibling FIELDS. */
    .labeled-field[data-layout="horizontal"] {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-atom) var(--space-body);
        align-items: start;
    }

    /* The field stacks by its own width, wherever it sits: under 36rem each column asks for
       more than a line and takes one, and from 36rem up neither asks for any and the two
       share the line. A container query would do the same and cost the field its content
       width, so a popover sized to its fields would close on them. */
    .labeled-field[data-layout="horizontal"] > * {
        flex: 1 1 calc((36rem - 100%) * 999);
        max-inline-size: 100%;
    }

    .labeled-field[data-layout="horizontal"] > .labeled-field-copy {
        flex-grow: 0.382;
        min-inline-size: 8rem;
    }

    /* A Switch or a Checkbox that is all the control holds is one mark, and needs no line to
       itself; with a second mark, an Input or a line of the site's own beside it the control is a
       column as any other. The error is glass's own, and the hidden input a form's. The name takes
       the line and wraps beside the mark, which stands at the line's end; from 36rem up the mark
       stands where the other fields' controls do. An error has the line under both, so the
       mark a person has just pressed stays where it is. */
    .labeled-field[data-layout="horizontal"]:has(
            > .labeled-field-control > :is([data-slot="switch"], [data-slot="checkbox"])
        ):not(
            :has(
                > .labeled-field-control
                    > :not([data-slot="switch"], [data-slot="checkbox"], .labeled-field-error, input[aria-hidden="true"])
            ),
            :has(
                > .labeled-field-control
                    > :is([data-slot="switch"], [data-slot="checkbox"])
                    ~ :is([data-slot="switch"], [data-slot="checkbox"])
            )
        ) {
        --_copy: calc((100% - var(--space-body)) * 0.382 / 1.382);
        row-gap: var(--space-residue);
        align-items: center;

        > .labeled-field-copy {
            flex: 1 1 0;
            min-inline-size: 0;
            max-inline-size: max(var(--_copy), (36rem - 100%) * 999);
        }

        > .labeled-field-control {
            display: contents;
        }

        > .labeled-field-control > .labeled-field-error {
            --_under: clamp(0px, (100% - 36rem) * 999, var(--_copy) + var(--space-body));
            flex: 0 0 calc(100% - var(--_under));
            margin-inline-start: var(--_under);
        }

        /* `controlAlign="end"`: the line's end at every width, and the error under both. */
        &[data-control-align="end"] > .labeled-field-copy {
            max-inline-size: none;
        }

        &[data-control-align="end"] > .labeled-field-control > .labeled-field-error {
            --_under: 0px;
        }
    }
}
</style>
