import type { InjectionKey } from "vue";

/* Which search row a Command draws. Inside `<CommandDialog>` the row is the plate's own
 * header: borderless, inset by the plate's pad, a seam beneath it. Anywhere else (a
 * finder in a filter drawer, a palette in a dock) no plate holds the row, so it is a
 * FIELD on the Select trigger's register: its paper, rim, height and stadium corner. The
 * dialog says which; nothing else needs to. */
export type CommandInputRegister = "field" | "palette";

export const COMMAND_INPUT_REGISTER: InjectionKey<CommandInputRegister> = Symbol(
    "glass-ui.command-input-register",
);

/** Whether the Command is a palette that stands in the page: it starts open and no site
 *  holds its `open`. Its list is no layer over the page, so a press or a focus beside it has
 *  nothing to close. */
export const COMMAND_STANDS: InjectionKey<() => boolean> = Symbol("glass-ui.command-stands");
