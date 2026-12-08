# Command

`@mkbabb/glass-ui/command`: the palette. `Command` holds an input and a list of rows;
`CommandDialog` puts it in a modal Dialog.

## CommandDialog

`scrim` sets how heavily the dialog dims the page (`"subtle"`, `"default"`,
`"strong"`). `leave-finished` fires once the dialog's exit has painted its last frame,
once per close. Every overlay also dispatches a DOM `leave-finished` event; its detail's
type, `LeaveFinishedDetail`, and the kinds of surface it names, `LeaveKind`, are exported
from the package root.
