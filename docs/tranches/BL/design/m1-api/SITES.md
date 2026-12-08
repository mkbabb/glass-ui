# Notes to the sites, for glass-ui 11.3.0's new API

Each note goes to its site as written below.

## atlas

Hi,

11.3.0 brings the palette and dialog changes you asked for.

Command now does its own search. As you type, it ranks the rows with glass's fuzzy matcher. A word typed from its start comes before the same letters picked out of the middle of other words. A whole word comes before a word it only begins. Initials work too, so "wcpss" finds "Wake County Public School System". Rows with equal scores keep the order you wrote them in. Rows that do not match are hidden and the arrow keys skip them, a group with no match hides, and CommandEmpty shows when nothing matches.

A row is matched on the text it draws, with its CommandShortcut left out, so "⌘K" beside a label is never found or marked. Where a row's text runs from one element into the next, it reads as a space, so a number and a name in two spans are two words and the name still counts as a word's start. The letters that matched are marked where they are drawn, without any change to your row markup. You only need `text-value` where a row should be found by words it does not show.

When the query changes, a row that stays glides to its new place, and rows that arrive or leave fade where they stand (the "nothing matches" row too). When the list gets shorter, it keeps its height until the leaving rows have faded and then eases to its new size, so no fade is cut off at its edge. The arrow keys, Home and End follow the ranking within each group, even while the rows are still moving. Under Reduce Motion nothing slides: a row whose place changes fades out where it was and back in where it lands, and a shorter list takes its new size once the leaving rows have faded. Only the rows in view move; rows scrolled out of sight change at once. If one of your palettes ranks its own results, put `ignore-filter` on its Command and it will show your rows exactly as you send them.

CommandDialog now sends `leave-finished` once its exit has painted its last frame, once per close. The types of the DOM event every overlay sends, `LeaveFinishedDetail` and `LeaveKind`, are exported from the package root.

The Tooltip's distance from the screen's edge is now a declared prop, `collisionPadding`, with a default of 16. You can pass one number or one per side.

A modal's scrim takes a weight now: `scrim="subtle"`, `"default"` or `"strong"`. In light, `strong` also firms a glass dialog's or sheet's plate, so its text and muted lines stay readable over the darker page. If you change the weight while the dialog is open, the dim cross-fades to it and the plate eases to its new glass on the same clock, with Reduce Motion on too. A non-modal dialog has no scrim, so the weight does nothing there.

The close button you asked about is not in this release. The perched corner chip I tried put the button over a title's first letter on a phone, so it goes back for a proper design pass, and you'll see it before it ships. Your headers keep the space they have today.

Last, MIGRATION.md's 7.0.0 section now has the three rows your repin was missing: the aged paper texture, the Button variant table, and `.btn-interactive`.

Thanks,
Mike

## The wedding tracker

Hi,

The search the tracker uses is sharper in 11.3.0.

A match now has to hold on to something: its first letter starts a word, or its letters run together. Letters scattered through the middle of words no longer match, so a short query stops pulling in unrelated rows. A query that could start in more than one place is checked at each one, so "ab" still finds "azb" in a title that also has an "a-b" earlier on. A word typed from its start ranks first, and a whole word ranks above a word it only begins. Each word of a query finds its own best field, so "ingres raleigh" finds The Ingress by its name and its town together. From five letters on, one slip is forgiven, such as a swapped pair or a wrong letter, at half the score.

Each result now carries the matched positions in its text and its kind (`textIndices`, `typeIndices`), as well as in its label (`matchIndices`), so you can mark the letters wherever you show them. The dock's ghost text also completes a word inside the top title: typing "ing" offers "ress" for "The Ingress", and it never completes a word you have already typed. The matcher itself is exported as `fuzzyMatch(pattern, text)` if you want to rank something of your own the same way.

Thanks,
Mike

## daraksha

Hi,

Two of daraksha's asks land in 11.3.0, and one change touches a palette of yours.

The reader's tray can take the rounder corner you wanted. Set `corner="room"` on its Card and the corner becomes 24 px, the same corner a Dialog and a Sheet have. Anything inside that takes its corner from the card's follows along. The material stays whatever its tier gives it, so `<Card corner="room" size="sm">` keeps the tray's look and only rounds it. I picked a new name for this because `floating` already means a tier on Card.

One change you didn't ask for touches the contents palette. Its CommandDialog doesn't set `ignore-filter`, so today the old filter keeps the surahs in book order as you type. In 11.3.0 Command ranks its matches instead. "an" puts An-Nisaa first, and "5" puts Al-Maaida right after your verse row, ahead of 50, 52 and 53. "al" now starts with the shortest names (Al-Hijr, Al-Kahf, Al-Hajj) rather than Al-Faatiha, since every "Al-" name matches equally well and shorter ones rank first. It also finds names the old filter missed: "fatiha", "imran" and "baqarah" each find their surah now. If you'd rather keep book order, set `ignore-filter` on the CommandDialog and filter the list yourself; that keeps every row exactly as you send it. I'm still deciding whether glass should keep a built-in way to filter in your own order, so tell me if you'd want one.

PagerDots now has a seat for the picture number inside its rail. The `#count` slot gets `{ active, count }`, so "7/18" is `{{ active + 1 }}/{{ count }}`. It draws after the dots, inside the pill, in its own ink token, `--pager-text-ink`, which measures about 5.5:1 in light and 7.5:1 in dark. It is hidden from screen readers, since the rail already says where it is. The number keeps the width of its widest value from the start, so going from 9/18 to 10/18 doesn't nudge the rail. The rail renders your slot a second time, unseen, at the last picture to hold that width, so leave ids out of it. Your wrapper beside the rail can come out whenever you like; if you want the current number in the accent as you have it now, the slot takes your own markup.

Thanks,
Mike

## fourier

Hi,

You asked twice for the DotRing. In 11.3.0 it is public, on `@mkbabb/glass-ui/dot-ring` and the package root. Wrap it in `<Transition name="glass-dot-ring">`, either around the row that holds it or around the ring itself. Either way, the beads now draw home as the ring fades. Before, a ring wrapped directly faded at full size.

TooltipContent now declares `reference`, as the Popover does: an element, or a virtual element whose `getBoundingClientRect()` names a point or a box. That is the piece the Σ series panel needed to anchor a hint to Σ itself. A `reference` passed in 11.2 already reached the placement as a plain attribute, so this mostly gives it a type and a line in the Tooltip's README. Open it with `v-model:open`; it needs no trigger. Pass a new object to move it.

FourierField now says when it cannot paint. Without WebGPU, or when its renderer fails, its host carries `data-unpainted` and it sends `unpainted` with the renderer's status, so a page can put a line of text over the blank stage.

Your paper search keeps its own ranking: it sets `ignore-filter` on its Command, and Command's new search leaves such a list alone. Your EquationPanel's `tier="floating"` Card is untouched; the new rounder corner is a separate prop, `corner="room"`.

Thanks,
Mike

## keyframes.js

Hi,

Two of keyframes' asks are in 11.3.0. TooltipContent declares `reference`, the same shape PopoverContent and your menus already use, so a hint can be anchored to any element or point. It already worked as a plain attribute; now it is typed and documented. Alert, Skeleton and Accordion also have their own imports now, `@mkbabb/glass-ui/alert`, `/skeleton` and `/accordion`, so you no longer need the package root for them.

Thanks,
Mike

## value.js

Hi,

One of the Sheet and Dialog notes from your review of the owner's frames lands in 11.3.0.

`ariaLabel` on DialogContent and SheetContent names a surface that shows no visible title. It renders a title only a screen reader reads, and the surface is labelled by it. Before, an `aria-label` attribute did the naming but left the dialog pointing at a title that did not exist, and glass warned about it. Use it or a DialogTitle, not both: with both, the surface ends up with two titles, and a dev build says so in the console.

The new close button isn't in this one. The corner chip I tried covered the first letter of a drawn title on a phone, your version history drawer's included, and a tap on that letter closed the sheet. It goes back for a design pass and I'll show it before it ships, so the close stays where it is today.

A Card's title size is now a token, `--type-card-title`, at the size it has today. Set it on `:root` or on one Card.

The dock also has its own reserve attribute now, `data-dock-reserve`. Your own `data-reserve` on the road is safe: 11.2.1 already limits the old name to wrappers that hold a dock, and 12.0.0 retires it.

Thanks,
Mike

## glass's demo site

Hi,

Three of the demo rebuild's finds are answered in 11.3.0:

- A modal's scrim takes a weight: `scrim="subtle"` (40 %), `"default"` (50 %) or `"strong"` (80 %), on DialogContent, SheetContent and CommandDialog. In light, `strong` firms a glass dialog's or sheet's plate so its text stays readable.
- FourierField marks `data-unpainted` and sends `unpainted` when it cannot paint, so a page in a browser without WebGPU can say why its stage is blank.
- A wrapper that holds the dock's room out of the flow can use `data-dock-reserve`. Presses on its clear margin reach the page, and the dock still takes its own.

The Command stage's rows no longer rank and mark for themselves. Command does both now, so the stage shows the library's own ranking and marks.

Thanks,
Mike
