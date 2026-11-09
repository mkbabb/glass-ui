import type { InjectionKey } from "vue";

/* Which input row the palette draws (design pass 6, P6-filters-6). Inside
 * `<CommandDialog>` the search row is the plate's own header: borderless, a seam
 * beneath it. Inline — a finder in a filter drawer — there is no plate around it, so
 * the row is a FIELD that shares the Select trigger's register (paper, rim, height,
 * stadium radius). The dialog says which; nothing else needs to. */
export type CommandInputRegister = "field" | "palette";

export const COMMAND_INPUT_REGISTER: InjectionKey<CommandInputRegister> =
    Symbol("glass-ui.command-input-register");
