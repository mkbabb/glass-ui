import type { LeaveFinishedDetail, LeaveKind } from "@glass/index";

type Assert<Condition extends true> = Condition;
type Equal<Left, Right> =
    (<Value>() => Value extends Left ? 1 : 2) extends <Value>() => Value extends Right
        ? 1
        : 2
        ? true
        : false;

// A listener names the event's detail and the surface kinds from the package root.
const heard = (event: CustomEvent<LeaveFinishedDetail>): LeaveKind => event.detail.kind;

type LeaveFinishedContracts = [
    Assert<Equal<LeaveFinishedDetail, { kind: LeaveKind }>>,
    Assert<Equal<Extract<LeaveKind, "menu" | "select" | "dialog">, "menu" | "select" | "dialog">>,
];

export type { LeaveFinishedContracts };
export { heard };
