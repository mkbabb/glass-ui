# glass-ui 11.3.0: notes for each site

Written on 2026-12-08 from 10:05 by this Mac's clock, at release/11.3.0's head (LANDING.md names
it), and corrected in the landing's second round from 12:44: Home Assistant's letter (its sheet,
opened with no trigger and mounted open, and its dark scheme, now read; re-read at `apx/ui-r18`
`b617a8339`, 12:43, which still pins 11.2.1, imports `dist/collapsible.css` and names 24 dist
chunks that 11.3.0 renames) and the warnings' list (TextMark). The fourth round changed
no letter: no site pins a drifting Constellation node, reseeds one live or pauses one. The fifth
round, from 23:42, changed one figure. No site's code at the commits below imports glass's
Constellation or calls `pinNode`, so its cure reaches none. Home Assistant's `apx/ui-r18` had
moved to `97d8cf68b` (22:02), which pins glass-ui 11.2.2 and still imports `dist/collapsible.css`;
its `@source` list, made again for 11.2.2, names 84 dist chunks, 18 of which 11.3.0 renames, so
its letter now says 18 where it said 24. Each site was read with `git show` and `git grep` only:
atlas, value.js, keyframes.js, fourier, daraksha and gaggle at origin/master, Home Assistant at
`apx/ui-r18` (`82c3a2da2`, 08:27 on the 8th, which pinned glass-ui 11.2.1, and `97d8cf68b` in the
fifth round; its origin/master holds no glass code).

The base is the two lanes' notes, `design/m1-api/SITES.md` and `design/t17-1130/SITES.md`, as
their close rulings correct them:
- the dock's `data-dock-reserve` is held out of 11.3.0 and waits for 12.0.0, so its lines are gone
  from value.js's note and the demo site's;
- a development warning now reaches a site's development build, so value.js's line on the second
  title holds, and the list below says which warnings any site may now see;
- the dock redesign is not in 11.3.0: it ships after it as its own minor, so Home Assistant's and
  atlas's lines on the dock say "the dock redesign, which follows this release".

Added here: the shadow-root reads (Home Assistant), the Slider's fill token (sci-report's sci
dashboards), and the development warnings (every site).

What 11.3.0 changes on every site without a change on its side:
- `Command` ranks its rows as you type, where it kept them in your order; `ignore-filter` keeps
  your order. The dock's search ranks the same way.
- Aurora, the Blob, FourierField and Constellation take a new setting over a few frames.
- Your development build now shows glass's development warnings, which no build showed before:
  a Button given a `variant` or a `size` that no longer exists, a DialogTitle beside `ariaLabel`,
  a single-thumb Slider with no name, a Timeline whose `at` runs backwards, a TextMark whose host
  is not an inline box. A MusicStaff given a `clef` in loading mode throws there. Your production build drops them and keeps only the
  MusicStaff's logged line, as before. No site's own
  markup at the commits read uses a retired Button prop or a MusicStaff.
- In a shadow root that adopts glass's sheet, the Dialog's and Sheet's Reduce Motion fades and the
  focus reads of popovers, Tabs, the Slider and PagerDots work as they do on the page.

---

## atlas

Hi,

11.3.0 brings the palette and dialog changes you asked for, and a new underline and highlight.

Command now does its own search. As you type, it ranks the rows with glass's fuzzy matcher. A word typed from its start comes before the same letters picked out of the middle of other words. A whole word comes before a word it only begins. Initials work too, so "wcpss" finds "Wake County Public School System". Rows with equal scores keep the order you wrote them in. Rows that do not match are hidden and the arrow keys skip them, a group with no match hides, and CommandEmpty shows when nothing matches.

A row is matched on the text it draws, with its CommandShortcut left out, so "⌘K" beside a label is never found or marked. Where a row's text runs from one element into the next, it reads as a space, so a number and a name in two spans are two words and the name still counts as a word's start. The letters that matched are marked where they are drawn, without any change to your row markup. You only need `text-value` where a row should be found by words it does not show.

When the query changes, a row that stays glides to its new place, and rows that arrive or leave fade where they stand (the "nothing matches" row too). When the list gets shorter, it keeps its height until the leaving rows have faded and then eases to its new size, so no fade is cut off at its edge. The arrow keys, Home and End follow the ranking within each group, even while the rows are still moving. Under Reduce Motion nothing slides: a row whose place changes fades out where it was and back in where it lands, and a shorter list takes its new size once the leaving rows have faded. Only the rows in view move; rows scrolled out of sight change at once. If one of your palettes ranks its own results, put `ignore-filter` on its Command and it will show your rows exactly as you send them.

CommandDialog now sends `leave-finished` once its exit has painted its last frame, once per close. The types of the DOM event every overlay sends, `LeaveFinishedDetail` and `LeaveKind`, are exported from the package root.

The Tooltip's distance from the screen's edge is now a declared prop, `collisionPadding`, with a default of 16. You can pass one number or one per side.

A modal's scrim takes a weight now: `scrim="subtle"`, `"default"` or `"strong"`. In light, `strong` also firms a glass dialog's or sheet's plate, so its text and muted lines stay readable over the darker page. If you change the weight while the dialog is open, the dim cross-fades to it and the plate eases to its new glass on the same clock, with Reduce Motion on too. A non-modal dialog has no scrim, so the weight does nothing there.

TextMark is the redesign of the underline and highlight you asked for: no wobble, ends within a few pixels of the words, and a clear seat for "by program" that runs one rule under the descenders. It comes as three classes with the styles (`mark-underline`, `mark-highlight`, `mark-clear`) and a `<TextMark>` component at `@mkbabb/glass-ui/text-mark` that draws the mark in when it scrolls into view. Your pages use HandMark in a good many places; they keep working as they are until 12.0.0. I'd love a read of TextMark on one page of yours before then.

The see-through menus you met on the first release candidate, after zeroing a blur radius, come from the floating plates' thin fill, which needs the blur behind it. To flatten one, use `surface="opaque"` on DialogContent and SheetContent, or `data-surface="opaque"` on the other contents; that lays a solid ground and drops the blur in one step.

The close button you asked about is not in this release. The perched corner chip I tried put the button over a title's first letter on a phone, so it goes back for a proper design pass, and you'll see it before it ships. Your headers keep the space they have today.

The command palette that jumps in height as you type (up to 195 px a key) will ease to its new height in a later release, once I've measured what that costs in layout. Your plan to search through the dock's search helper, and a dock that grows away from your legend, are questions I still owe you an answer on; until then the helper stays as it is, names and all, and the dock grows the way it does today. The dock redesign, which follows this release, makes the dock's morph state public as a `data-morphing` attribute on its root, so you won't need to infer it.

Last, MIGRATION.md's 7.0.0 section now has the three rows your repin was missing: the aged paper texture, the Button variant table, and `.btn-interactive`.

Thanks,
Mike

## sci-report's sci dashboards

Hi,

You asked for a token to colour the Slider's liquid fill without reaching for `--glass-capsule-warm`. It's already there: `--slider-range-bg` paints the fill, the loupe's fill reads it too, and it wins over glass's default in light and in dark. Set it on the Slider or on any ancestor, such as the dock that holds it on /svf. It has been in the README since 11.0.2, beside `--slider-thumb-bg` for the thumb, so 11.3.0 adds nothing for it.

`--glass-capsule-warm` is the warm cream several surfaces share, the capsule's floor, the overlay plates and the segmented tabs' tint among them, so setting it recolours all of those. `--slider-range-bg` touches the Slider alone.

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

FourierField now says when it cannot paint. Without WebGPU, or when its renderer fails, its host carries `data-unpainted` and it sends `unpainted` with the renderer's status, so a page can put a line of text over the blank stage. It also takes a change of its config over a few frames now, and a new figure fades out and back in, so a settings panel no longer cuts the field.

Your paper search keeps its own ranking: it sets `ignore-filter` on its Command, and Command's new search leaves such a list alone. Your EquationPanel's `tier="floating"` Card is untouched; the new rounder corner is a separate prop, `corner="room"`. Your pages use HandMark too, and it carries on unchanged through 11.x; TextMark is there whenever you'd like to try it.

The Metric's voice (the label's capitals, the value's mono face and weight, the gap before the unit) is in a design pass now. I'll show it on your pages before anything changes, and a change you'd see by default waits for 12.0.0 unless you'd like it sooner.

Thanks,
Mike

## keyframes.js

Hi,

Two of keyframes' asks are in 11.3.0. TooltipContent declares `reference`, the same shape PopoverContent and your menus already use, so a hint can be anchored to any element or point. It already worked as a plain attribute; now it is typed and documented. Alert, Skeleton and Accordion also have their own imports now, `@mkbabb/glass-ui/alert`, `/skeleton` and `/accordion`, so you no longer need the package root for them.

Your Aurora takes a change of its config over a few frames now, where it drew it whole on the next frame. Nothing to change on your side; if a test of yours captures a frame right after a change, `data-aurora-settled` waits for the change to land.

Thanks,
Mike

## value.js

Hi,

One of the Sheet and Dialog notes from your review of the owner's frames lands in 11.3.0.

`ariaLabel` on DialogContent and SheetContent names a surface that shows no visible title. It renders a title only a screen reader reads, and the surface is labelled by it. Before, an `aria-label` attribute did the naming but left the dialog pointing at a title that did not exist, and glass warned about it. Use it or a DialogTitle, not both: with both, the surface ends up with two titles, and your development build says so in the console. That warning, and glass's other development warnings, now reach your dev server: glass reads `process.env.NODE_ENV`, which your Vite build replaces, so your production build drops them.

The new close button isn't in this one. The corner chip I tried covered the first letter of a drawn title on a phone, your version history drawer's included, and a tap on that letter closed the sheet. It goes back for a design pass and I'll show it before it ships, so the close stays where it is today.

A Card's title size is now a token, `--type-card-title`, at the size it has today. Set it on `:root` or on one Card.

You use HandMark too, and it carries on unchanged through 11.x. TextMark is ready when you are.

Thanks,
Mike

## Home Assistant

Hi,

11.3.0 carries the shadow-root work the dock got in 11.2.2 out to the rest of glass, since your cards mount glass that way.

In a shadow root that adopts glass's sheet (each `:root` also naming `:host`), glass now reads its clocks and its focus where your cards are drawn:
- Under Reduce Motion, a Dialog and a Sheet fade in and out over about 150 ms, and your phone sheet on its detents fades too. That holds for your sheets as you open them, with no trigger and mounted already open, and for a surface opened later by its `open`. On 11.2.2 they read their clock in the document, which holds none of glass's tokens in your form. So your wide dialog appeared and left in one frame, and your phone sheet slid up from the bottom edge and back down at full opacity.
- A Slider thumb you press drops its focus ring, and a key brings it back. A PagerDots dot that leaves its window hands focus to the current dot. Manual Tabs keep the tab you focused as the tab stop when the selection changes, and a popover opened with no trigger hands focus back to where it was when it closes.
- I read each of these in your form, with `dark` on the box inside the shadow root as yours carries it, light and dark, at 1440 and 390, in Chromium and Playwright's WebKit: each was wrong on 11.2.2 and is right on 11.3.0. A menu closed by Escape and a Dialog closed by Escape already gave focus back to their trigger, and still do.

If you call `useSpringMount` yourself, it takes `within` now: a node in the tree the surface is drawn in, where its clock is read. DialogContent and SheetContent pass the surface, or before it has rendered the layer your ConfigProvider sends it to, so your KitBox's `teleportTo` is what they read.

Two things to change with the bump, both in `frontend/src/core/sheet.css`:
- It imports `dist/collapsible.css`, which 11.3.0 no longer writes. The Collapsible's rules now come in `dist/disclosure-context.css`, a file the new Accordion import shares, at the same size. An import of the old name fails your CSS build, so point that line at the new file.
- Its `@source` lines name glass's dist chunks by their hashed file names, and 18 of the 84 it names change in 11.3.0 (`useSpringMount-CbYuZalL.js` among them). A line whose file is gone scans nothing, so the classes only those chunks use would drop out of your sheet. Regenerate the list against 11.3.0's dist.

Your development build will now show glass's development warnings. Your cards' markup at `apx/ui-r18` uses no retired Button prop.

Your ask for one token to turn off a held slider's grasp blur goes to a short design pass first. I want to settle whether a turned-off grasp should still show the hand some other way before I name the token. Your `backdrop-filter: none` on the slider's carriers keeps working until then. The Metric asks (the degree sign's gap, the unit's size, the hole beside a short number, a word in the value slot, the face, and a size that fits a thermostat ring) go into the same design pass as the Metric's voice, with your notes as input. I'll show you that before it ships.

The dock seat that was lopsided round a short word is fixed by the dock redesign, which follows this release: every seat is as wide as its content, so the four-pitch setting no longer does anything. Your other dock notes are in that redesign too.

Thanks,
Mike

## speedtest and gaggle

Hi,

The Metric's voice (the label's capitals, the value's mono face and weight, the gap before the unit) is in a design pass now. I'll show it on speedtest's charts sheet and gaggle's kit before anything changes, and a change you'd see by default waits for 12.0.0 unless you'd like it sooner.

Thanks,
Mike

## glass's demo site

Hi,

Three of the demo rebuild's finds are answered in 11.3.0:

- A modal's scrim takes a weight: `scrim="subtle"` (40 %), `"default"` (50 %) or `"strong"` (80 %), on DialogContent, SheetContent and CommandDialog. In light, `strong` firms a glass dialog's or sheet's plate so its text stays readable.
- FourierField marks `data-unpainted` and sends `unpainted` when it cannot paint, so a page in a browser without WebGPU can say why its stage is blank.
- The front page opens on a title in depth, "Glass" behind the Blob and "UI" in front, and a new Depth page shows the three layouts with the travel as set, at half, and still.

The Command stage's rows no longer rank and mark for themselves. Command does both now, so the stage shows the library's own ranking and marks.

Thanks,
Mike

## One thing I still need to see myself

The depth layer runs on Safari 26. I want to watch it on an iPhone during a fast flick, on the front page and on the Depth page, before calling it done: if the Blob shivers against the words, Safari gets the still version.
