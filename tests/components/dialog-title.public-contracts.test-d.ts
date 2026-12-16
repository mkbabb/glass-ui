import type { DialogContentProps, DialogScrim } from "@glass/components/dialog";
import type { SheetContentProps } from "@glass/components/sheet";

type Assert<Condition extends true> = Condition;
type Equal<Left, Right> =
    (<Value>() => Value extends Left ? 1 : 2) extends <Value>() => Value extends Right
        ? 1
        : 2
        ? true
        : false;

// The screen-reader-only title and the scrim weight, on both surfaces of the family.
export type DialogFamilyContract = [
    Assert<Equal<DialogContentProps["ariaLabel"], string | undefined>>,
    Assert<Equal<SheetContentProps["ariaLabel"], string | undefined>>,
    Assert<Equal<DialogContentProps["scrim"], DialogScrim | undefined>>,
    Assert<Equal<SheetContentProps["scrim"], DialogScrim | undefined>>,
    Assert<Equal<DialogScrim, "subtle" | "default" | "strong">>,
];
