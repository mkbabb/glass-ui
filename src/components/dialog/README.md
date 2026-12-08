# Dialog and Sheet

`@mkbabb/glass-ui/dialog` and `@mkbabb/glass-ui/sheet`: the modal plate and the edge
sheet. Both are reka's dialog underneath, and share what this page describes.

## The scrim's weight

`scrim` on `DialogContent`, `SheetContent` and `CommandDialog` sets how heavily a modal
dims the page: `"subtle"` (40 %), `"default"` (50 %) or `"strong"` (80 %). The type is
`DialogScrim`. A non-modal surface has no scrim, so `scrim` changes nothing on it.

A modal's content carries its weight as `data-scrim`. In light, `"strong"` firms a glass
Dialog's or Sheet's plate, as a request for more contrast does, so its words and muted
lines keep the text contrast floor over the darker page.

A weight changed while the modal is open cross-fades to the new dim, and a plate it firms
fades to its new level and ink on the same clock, under Reduce Motion too, since the fade
moves nothing.

## When the exit has finished

Each surface emits `leave-finished` once its exit has painted its last frame, once per
close. `CommandDialog` passes its dialog's on.
