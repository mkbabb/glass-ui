import type { ChipProps } from "@glass/components/chip";

const staticChip = {} satisfies ChipProps;
const selectableChip = {
    selectable: true,
    defaultValue: true,
    disabled: true,
} satisfies ChipProps;
const actionChip = { action: true, disabled: true } satisfies ChipProps;
const removableChip = {
    removable: true,
    disabled: true,
    removeLabel: "Remove filter",
} satisfies ChipProps;

const composedChip = {
    selectable: true,
    removable: true,
    removeLabel: "Remove filter",
} satisfies ChipProps;

const groupChip = { selectable: true, sign: true, modelValue: "indeterminate" } satisfies ChipProps;

// @ts-expect-error some is told by the sign's shape, so it needs one
const unsignedSome = { selectable: true, modelValue: "indeterminate" } satisfies ChipProps;
// @ts-expect-error static chips do not own selection state
const statefulStaticChip = { modelValue: true } satisfies ChipProps;
// @ts-expect-error action chips are not form selection controls
const namedActionChip = { action: true, name: "action" } satisfies ChipProps;
// @ts-expect-error selectable chips own boolean selection, not form submission
const namedSelectableChip = { selectable: true, name: "filter" } satisfies ChipProps;
// @ts-expect-error removable chips require a named remove action
const unnamedRemovableChip = { removable: true } satisfies ChipProps;
// @ts-expect-error an action chip is one button, never a toggle
const selectableActionChip = { action: true, selectable: true } satisfies ChipProps;
// @ts-expect-error an action chip is one button, with no remove button beside it
const removableActionChip = { action: true, removable: true, removeLabel: "x" } satisfies ChipProps;
// @ts-expect-error the pill shape is gone
const pillChip = { shape: "pill" } satisfies ChipProps;
// @ts-expect-error a tile is a ToggleGroup's
const cellChip = { shape: "cell" } satisfies ChipProps;
// @ts-expect-error selection chips do not expose the remove-action contract
const removableSelectionChip = { selectable: true, removeLabel: "Remove filter" } satisfies ChipProps;

export type ChipContractFixtures = [
    typeof staticChip,
    typeof selectableChip,
    typeof groupChip,
    typeof unsignedSome,
    typeof actionChip,
    typeof removableChip,
    typeof statefulStaticChip,
    typeof namedActionChip,
    typeof namedSelectableChip,
    typeof unnamedRemovableChip,
    typeof removableSelectionChip,
    typeof composedChip,
    typeof selectableActionChip,
    typeof removableActionChip,
    typeof pillChip,
    typeof cellChip,
];
