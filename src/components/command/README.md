# Command

`@mkbabb/glass-ui/command`: the palette. `Command` holds an input and a list of rows;
`CommandDialog` puts it in a modal Dialog.

## Search

Typing in `CommandInput` filters and ranks the rows with the library's fuzzy matcher:

- A row matches when every word of the query is found in its text, letters in order,
  ignoring case. A match must hold on to something: its first letter starts a word, or
  its letters are one run. "wcpss" finds "Wake County Public School System"; letters
  scattered from the middle of words find nothing.
- From five letters on, one wrong letter is forgiven (a swapped pair, a wrong letter, one
  too many), at half the score.
- Matches are ordered by score, ties in the order you wrote the rows. A word typed from
  its start outranks the same letters gathered from across the text, a whole word
  outranks a word it begins ("wake" puts "Wake County" before "Wakefield"), and a shorter
  text outranks a longer one.
- A row that does not match is hidden and the arrow keys pass it; a `CommandGroup` with no
  match hides; `CommandEmpty` shows when nothing matches.
- The letters that matched are marked where they are drawn, with the CSS Custom Highlight
  API (`::highlight(glass-command-match)`), so your row markup is never rewritten. An
  engine without that API ranks and filters the same and marks nothing.

A row is matched on its drawn text: its own text, with any `CommandShortcut` in it left
out, so the keys beside a label are neither found nor marked. Where the text passes from
one element into the next it reads a space, so a row drawn as a number and a name in two
elements is two words and the name starts one (markup inside a word splits it the same
way). Give it a `text-value` only
where what it should be found by differs from what it draws. The marks land where the
matched text appears in the drawn text, so a `text-value` that equals the label marks as
the label does, and one the row does not draw marks nothing.

Ranked rows take CSS `order` inside their group (or the list), so rows outside a group
follow the groups while a query ranks them. The arrow keys, Home and End walk the rows in
that order: by rank within each group, the groups in the order you wrote them, also while
the rows are still gliding to their places.

When a query changes the rows, they move on the press clock: a row that stays glides from
where it was drawn to its new place, a row that arrives fades in, a row that leaves fades
out where it stood while the rows that stay close up under it, a group whose last row
leaves fades out whole the same way, and the empty row fades in and out the same way. A
list that grows eases to its new height. A list that shrinks keeps its height until what
leaves has faded, so each fade is seen through to its end, then eases to the new one. A
query typed mid-glide carries on from where the rows are. Under Reduce Motion nothing
travels: a row whose place changes fades out where it was and in where it lands, a row
that arrives or leaves fades, and a list takes its new height at once, or, when it
shrinks, once what leaves has faded. Only what the list
shows moves: a row scrolled out of view before and after the change takes its new state at
once, so a long list costs what its view holds. A row or empty row fading out is hidden
from assistive tech, and a row fading out from the keys.

To filter for yourself (an async source, a server's ranking), pass `ignore-filter` to
`Command`: every row you render shows as you wrote it. That is also the way to keep rows
in your own order while a query filters them: filter them yourself.

`fuzzyMatch(pattern, text)`, exported here and from the package root, is the matcher for
one word against one text: `{ score, matches }` (the matched positions), or `null`.

## CommandDialog

`scrim` sets how heavily the dialog dims the page (`"subtle"`, `"default"`,
`"strong"`). `leave-finished` fires once the dialog's exit has painted its last frame,
once per close. Every overlay also dispatches a DOM `leave-finished` event; its detail's
type, `LeaveFinishedDetail`, and the kinds of surface it names, `LeaveKind`, are exported
from the package root.
