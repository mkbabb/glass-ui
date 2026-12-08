## 11.3.0 — unreleased

A minor: new props, slots, events, tokens, attributes and subpaths, and the search engine's
ranking. Nothing is removed. `data-reserve` is deprecated and stays until 12.0.0.

- **Search ranks what you meant first.** The engine behind the dock's search and
  `Command` now takes a match only when it holds on to something: its first letter starts
  a word, or its letters are one run. Letters scattered from the middle of words no longer
  match, a word typed from its start outranks the same letters gathered from across a
  title ("wcpss" still finds "Wake County Public School System"), and a whole word
  outranks a word it begins ("wake" puts "Wake County" before "Wakefield"). Each word of a
  query finds its own best field, so a query can name a title and a kind at once. From
  five letters on, one wrong letter is forgiven at half the score. The results
  `useDockSearch` hands back gain `textIndices` and `typeIndices`, the matched positions in
  the text and the kind; `matchIndices` stays the label's. The dock's ghost completion
  also completes a word inside the top title ("ing" offers "ress" in "The Ingress"), and
  never a word the query already holds. `fuzzyMatch(pattern, text)`, the matcher for one
  word, is exported from `/command` and the package root.

- **`Command` filters and ranks its own rows.** Typing in `CommandInput` ranks the rows
  with the same matcher, ties in the order the host wrote them. A row is matched on the
  text it draws, with its `CommandShortcut` left out, so "⌘K" is neither found nor marked,
  and with a space where its text passes from one element into the next, so a number and a
  name in two spans are two words; `text-value` is needed only where a row should be found
  by other words than it draws. Rows that do not match hide and the arrow keys pass them; a
  group with no match hides; `CommandEmpty` shows when nothing matches. The arrow keys,
  Home and End walk the matches by rank within each group. The matched letters are marked
  where they are drawn, through the CSS Custom Highlight API
  (`::highlight(glass-command-match)`), so a row's markup is never rewritten. When the
  query changes, a row that stays glides to its new place, and a row or the empty row that
  arrives or leaves fades. A list that shrinks keeps its height until what leaves has
  faded, then eases to the new one, so no fade is cut by its edge. Under Reduce Motion
  nothing travels: a row whose place changes fades out where it was and in where it lands,
  and a list takes its new height once what leaves has faded.
  A palette that left filtering to `Command` kept its rows in the order it wrote them; its
  matches now rank. A host that wants its own order, or filters for itself, passes
  `ignore-filter` to `Command`, keeps every row as it wrote it and filters them itself.

- **`CommandDialog` sends `leave-finished`** once its dialog's exit has painted its last
  frame, once per close. `LeaveFinishedDetail` and `LeaveKind`, the types of the DOM
  `leave-finished` event every overlay dispatches, are exported from the package root.

- **A modal's scrim takes a weight.** `scrim` on `DialogContent`, `SheetContent` and
  `CommandDialog` is `"subtle"` (40 %), `"default"` (50 %, as before) or `"strong"`
  (80 %). In light, the strong scrim firms a glass Dialog's or Sheet's plate, as a request
  for more contrast does, so its words and muted lines keep the text contrast floor. A
  weight changed on an open modal cross-fades the scrim, and the plate fades to its new
  level and ink on the same clock, under Reduce Motion too. A modal's content carries its
  weight as `data-scrim`; a non-modal surface has no scrim, and `scrim` changes nothing on
  it. Its type, `DialogScrim`, is on `/dialog` and the package root.

- **A title for screen readers only.** `ariaLabel` on `DialogContent` and `SheetContent`
  renders a title only a screen reader reads, and labels the surface by it, for a surface
  that shows no `DialogTitle`. Given beside a `DialogTitle`, the dev build warns.

- **`TooltipContent` takes `collisionPadding`** (default 16, the edge a menu, a select
  and a popover keep), one number or one per side. It also declares **`reference`**, an
  element or a virtual element to place the hint against instead of a trigger, as
  `PopoverContent` does. A `reference` passed before already reached the placement and
  placed the hint the same way; the prop's type and its README line are what is new.

- **`FourierField` says when it cannot paint.** Without WebGPU, or when its renderer
  fails, its host carries `data-unpainted` and it sends `unpainted` with the renderer's
  status, so a page can put a word over the blank stage.

- **The dock's reserve has its own name.** A wrapper that holds a dock's room out of the
  page's flow sets `data-dock-reserve`: presses and the wheel over its clear margin reach
  the page, and the dock's plate and controls keep theirs. `data-reserve` does the same
  until 12.0.0 removes it.

- **A Card can take the room's corner.** `corner="room"` on `Card` gives it the 24 px
  corner a Dialog and a Sheet have (`--radius-3xl`), for a tray or a panel over the page,
  and publishes it on the radius relay (`--radius-ctx`, with its padding as
  `--radius-inset`), so what nests inside follows. The default is `"card"`, 16 px. The
  material stays `tier`'s. Its type, `CardCorner`, is on `/card` and the package root.

- **`--type-card-title`** is the size `CardTitle` reads (√φ above the body, as before).
  Set it on `:root`, or on one Card.

- **`PagerDots` shows a count.** Its `#count` slot (`{ active, count }`) draws inside the
  rail, after the dots, in `--pager-text-ink`, a new token at the text contrast floor. The
  number holds the room of its widest value from the start, so a step that adds a digit
  moves nothing, and a cramped rail shrinks its dots, not the number.

- **New subpaths.** `DotRing` is on `/dot-ring` and the package root; a ring wrapped
  directly in its leave transition draws home as it leaves. `/alert`, `/skeleton` and
  `/accordion` are their components' own doors (each was on the root only).

- **MIGRATION's 7.0.0 section** now names the aged paper texture's removal, the Button
  variant table (`variant` into `emphasis` and `tone`) and `.btn-interactive`.
