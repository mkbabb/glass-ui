# Dialog and Sheet

`@mkbabb/glass-ui/dialog` and `@mkbabb/glass-ui/sheet`: the modal plate and the edge
sheet. Both are reka's dialog underneath, and share what this page describes.

## A title for screen readers only

`ariaLabel` on `DialogContent` or `SheetContent` names the surface when it shows no
`DialogTitle`: it renders a title only a screen reader reads, and the surface is labelled
by it. Render one or the other, never both: given both, the surface has two titles under
one id, and a site's development build warns.

```vue
<SheetContent side="end" aria-label="Layers">
    <LayerList />
</SheetContent>
```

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

## Over the page, and inside it

A modal Dialog or Sheet is drawn in the browser's top layer: over every `z-index` of the
page, and out of any box round it that clips, scales or stacks it, in the page or in a
shadow root. A menu, a list, a popover or a hint opened from inside one is drawn in the same
layer, and a toast stands over it. A `:modal="false"` one stays on the page, at `--z-modal`,
unless it opens over a modal one.

Focus, the hidden page behind and the scroll lock are as they are for any reka dialog. A
native `popover` or `<dialog>` of the page's own opened over a modal is live, and a press in
it leaves the modal open. A press on a `GlassDock` leaves a `:modal="false"` surface open.

## Its height

A Dialog fits the screen, clear of a notch and of the home bar, and scrolls inside. A plate
that lays out its own scrolling region sets `overflow: hidden` on `DialogContent` in its own
class.

## Escape

One Escape closes the newest open overlay and marks the key as handled, so a page's own
Escape shortcut runs only when nothing was open. An `escapeKeyDown`
listener that calls `preventDefault()` keeps the surface open. While a modal is open the page's other registered shortcuts rest.

## Growing from what was pressed

A Dialog or a Sheet can open as the thing that was pressed and go back into it. Give the root what
was pressed, or `grow` to use its own `DialogTrigger`:

```vue
<tr @click="(row = $event.currentTarget, open = true)">…</tr>
<Dialog v-model:open="open" :origin="row">
    <DialogContent>…the row's record…</DialogContent>
</Dialog>

<Dialog grow>
    <DialogTrigger>Filters</DialogTrigger>
    <SheetContent side="end">…</SheetContent>
</Dialog>
```

`origin` is an element (a row, a card, a mark on a map), a rect in viewport coordinates, or a
function that returns either. It is read at the open and again at the close, so pass a function
when the page may draw its rows again meanwhile. The plate is laid out once, at its own size, and
no word is scaled; a row wider than its record gives it as much as the record can cover, the part
nearest to it. The plate leaves what was pressed only once that is out of sight. What was pressed is kept out of sight while the plate is out, its place is kept, and nothing of it is
copied. A record whose text arrives late, or that changes its size while it is open, travels to
the new size.

At the close, an origin that is gone or out of view leaves a Dialog to fade where it stands and a
Sheet to slide to its edge. `:origin="null"` says nothing on the page opened it: a Dialog fades in
place, a Sheet comes from its edge. Under Reduce Motion both fade in place. `DialogContent` and `SheetContent` emit `settle`, with `"open"` or
`"closed"`, when the travel ends.

A Sheet with `detents` grows too. It opens out of what was pressed to the stop it opens at, and
goes back into it from whichever stop it is at, or from under a finger:

```vue
<Dialog v-model:open="open" :origin="() => filtersDock">
    <SheetContent side="bottom" :detents="[0.46, 0.76]" v-model:detent="stop">…</SheetContent>
</Dialog>
```

It can be dragged while it is still growing: what the finger pressed stays under it, and the rest
goes on opening. Its close, Escape, a press outside and `open` set to false take it back into what
was pressed. A drag down past the last stop takes it off by the foot, at the finger's speed. A
Sheet that grows blurs the page with one plate, so it has no `glass-graded-halo` beside it.

## When the exit has finished

Each surface emits `leave-finished` once its exit has painted its last frame, once per
close. `CommandDialog` passes its dialog's on.
