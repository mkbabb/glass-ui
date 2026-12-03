# What each site sees from glass-ui 11.2.0's phone changes

Three changes land in 11.2.0, a minor: nothing is renamed or removed.

1. **The sheet's head.** A bottom sheet with detents puts its `DialogHeader` on the close
   button's row when the header is the first element of the sheet's content (the head glass pins
   above the scrolling body) and shows. "Shows" is read from the markup: not the class `sr-only`
   or `hidden`, not the `hidden` attribute, and not hidden by `v-show`; a header under a false
   `v-if` is not there at all.
   - The grip moves into the plate's top padding (a 12 px band on a phone).
   - The header keeps the button's gutter at its end, as a side sheet does.
   - A title that is the header's first child is centred on the button's 44 px row.

   Every other bottom sheet keeps the grip's row: one with no header, one whose header sits
   inside a block of the site's own, one whose content scrolls as a whole (`scroll`), and every
   sheet in a browser without `:has()` (Firefox 114 to 120). A header hidden by a class of the
   site's own still takes the row, so hide a leading header with `v-show`, `v-if`, the `hidden`
   attribute or the class `hidden`.
2. **The page lock.** `useRootScrollLock(active)` ships on `@mkbabb/glass-ui/dom` and on the root
   barrel. It is the one counted lock that glass's modal scrim, `ExpandableContainer`, and, opened
   by touch, menus, selects, popovers and non-modal sheets and dialogs already take. When the last
   hold lets go while a finger is down, the page waits for the finger to lift, so a view that
   closes on a press no longer lets the swipe that press began scroll the page. That holds when
   the view takes the pressed element with it, such as its own backdrop. Two presses still let go
   under the finger, as they did before:
   - a press the lock hears too late: a site's own `pointerdown` listener on `window`, in the
     capture phase and put on before the hold began, runs before the lock's;
   - a press inside a closed shadow root whose pressed element leaves the page on the press. If
     that element leaves once the touch has begun, the page stays held after the lift until the
     next touch begins.
3. **Type on touch.** Under a touch screen the caption step prints 14 px at the least (it was
   12.0 px at 320 and 12.2 px at 390), and the small control step 14 px (it was 13.7 px).
   - Readers of the caption step: Badge `sm`, Chip `sm`, a Label's "optional", a Metric's unit,
     context and delta, tooltips, Avatar letters, the segmented Tabs' labels.
   - Readers of the small control step: `sm` and `xs` Buttons, `sm` ToggleGroups, menu
     secondaries and shortcuts.
   - Under a mouse nothing changes at any width, so a narrow desktop window still prints the
     caption at 12.2 px at 390.
   - The 11 px micro step (Chip `xs`) does not change.
   - Text fields already print 16 px under a touch screen, and still do.

   A segmented strip's labels grow by a sixth on touch, so a strip near its column's width can
   run past it. The strip then pans sideways inside itself, as it does today when its labels
   outgrow the column. Each site's strips are named below, measured at 320 with touch from a copy
   of their labels in glass's strip.

The notes below come from each site's code, not from running the sites. Atlas's is read at its
`u/o45-atlas` line, Home Assistant's at its local `master`, and the rest at `origin/master`. The
sheet figures come from copies of each site's head on a test page at 390, in Chromium and in
WebKit.

## atlas

Hi,

Three of your phone stopgaps can go when you repin to 11.2.0, and a fourth once one spec reads
the way a phone does. The Filters head needs one move on your side to come up onto the close
button's row.

**The Filters head.** Glass shares the button's row only with a header that is the sheet's first
child, the head it pins above the scrolling body. Your `DialogHeader` (`FilterPanel.vue` lines
493 to 508) sits inside `#filter-drawer-body` (line 488), so at 11.2.0 the sheet stays as it is
today: on a copy of it at 390 the first body row stands 78 px down the sheet on both versions.
To take the row:
- lift the `DialogHeader` out of `#filter-drawer-body` to stand just before it, so the div holds
  the body alone. `firstControl()` and `seatDrawerFocus()` (lines 270 to 290) look in the div for
  the year scope and the body, which stay there, and the dock's `aria-controls` still names it;
- delete the phone block that cuts the head to the title's line and reaches Clear N up into the
  grip row's foot (lines 666 to 688: the `@media (max-width: 767.98px)` rules for
  `.cp-drawer__head`, `.cp-drawer__clear` and `.cp-drawer__clear::before`, and the comment above
  them);
- end the comment above `.cp-drawer__head` (lines 621 to 624) differently: it says glass
  reserves no gutter on the phone sheet, and it reserves one on both now.

On the copy, with the head lifted and the block deleted, the title's middle is half a pixel above
the button's, and the first body row stands 67 px down the sheet, 11 px higher than today (WebKit
reads the title on the button's middle, and 67.92 against 78.92). Clear N
keeps its own press. The lifted head takes glass's rule for a pinned head: 8 px of padding and a
hairline under it, so its box is 53 px tall. Your drawer spec's "close centred on the head" check
(`FilterPanel.drawer.browser.spec.ts` line 419) compares that box's middle with the button's and
would read 4.5 px. Measuring the row's own 44 px (`row.top + 22`), or the title's line as the
"one row" check above it does, keeps the test on the row. The head's inset check reads 13 px
against its 12 and passes.

The phone block is there for the describe "the phone Filters head is its title's line" in the
same spec (lines 508 to 535), so that describe changes with it. On the copy at 320 and 390,
after the lift and the deletion:
- "the head's row" (line 519) and "Clear N does not grow the row" (524) read 53 px against their
  24, since the head is now the close button's 44 px row with glass's pinned-head padding and
  hairline;
- "Clear N's target is clear of the ✕" (531) reads a 4 px gap against its 8. Glass's gutter on a
  phone is the 44 px button and 4 px (8 at a desk), so the check can take 4, or Clear N can
  stand further from the button;
- "the chrome above the body" (520) reads 66 px against its 100 and passes. I read the phone sheet only. On the side sheet glass's header rules
are the same either way, and your region's column holds the head and the div where it held the
div; please look at it after the move.

The entity sheet's head is already the sheet's first child (`EntityDetail.vue` line 469), so it
comes up onto the button's row with the gutter reserved: the name's top goes from 64 px down the
sheet to 20, and the first body row from 133.5 to 89.5. The name sits in the head's text block
rather than as the header's first child, so glass leaves its place to your grid. Your 20 px
padding puts the head 8 px below the button's top, and the name's first line sits 3.5 px above
the button's middle. The dictionary sheet has no detents and keeps its layout.

**The page hold.** `useRootScrollLock` from `@mkbabb/glass-ui/dom` does what `usePageHold` does,
on the one lock glass's own surfaces take. It also waits when the view closes on `pointerdown`,
which comes before the touch's start, and when the view takes the pressed element out of the page
with it. At the repin, please delete the hold from `platform/chrome/surfaces/usePageHold.ts`
(lines 1 to 65: its comment, its state and listeners, `holdPage`, `releasePage` and
`usePageHold`), keeping `scrollsWithin` and `containWheel` (67 to 93), and delete the
`html[data-page-held]` rule and its comment in `base.css` (lines 40 to 48). Point
`SelectionDrilldownPanel.vue` (line 161) and `useSurfaceSeat.ts` (line 21) at the new name and
drop the owner strings. Your `page-hold.coarse.browser.spec.ts` reads the hold through the
attribute (line 105, `held`), which goes with the rule; reading the root's inline `overflow`
instead keeps the spec.

Three differences:
- each call is its own count, so two calls that shared an owner to share one hold become two
  holds, each given back when its `active()` turns false or its component unmounts. Your two
  callers have different owners, so nothing changes for them;
- `usePageHold` hears touches from its first call on, and glass's lock only while it holds. So a
  finger already down when a hold begins is not counted, and a hold taken and given back within
  that one touch lets go at once. That differs only for a view opened and closed within one
  touch;
- the two presses in the list at the top let go under the finger. Your views close 32 ms after
  the press, from the dismiss arbiter's timer, and atlas renders no closed shadow root, so
  neither reaches you.

**Captions and small buttons.** On a touch screen glass's caption step is 14 px at the least, so
your 22 `max(0.875rem, var(--type-caption))` rules (in `PlateReading.vue`, `ReadoutFacts.vue`,
`recipes.css`, `EntityDetail.vue`, `HoverCard.vue`, `SelectionDrilldownPanel.vue` and
`VizAppendixDock.vue`) do nothing more there. Under a mouse the caption is still 12.2 px at 390,
and the tap-card phone-words spec reads the sheet at 390 with a mouse. Could you run that spec
under a touch context (a coarse pointer, as a phone reports) and then delete the rules? Or keep
them, if a narrow desktop window should print 14 px too; that one is yours to choose.

**The charts.** Your canvas text reads the caption step too: `useVizPalette.ts` sizes a probe
element at `var(--type-caption)` (line 115) and takes its computed size, at 12 px at the least
(line 121). So on a touch screen every chart's ticks and axis names draw at 14 px from the repin,
whatever you do with the rules above. The trend's reserves are sized from that figure: the
y name's end (`useTimeSeriesOption.ts` line 207) and half the last tick's width, the right inset
(line 417). They grow with it, and they are the ones to look at on a phone. A chart on a reading
plate already goes through `floorReadingText` (`useVizPalette.ts` lines 335 to 342), prints 14 px
today and does not change.

The entity sheet's `actionSize` can go back to `sm`: on a touch screen an `sm` Button now prints
14 px and still stands 44 px tall.

**The year strip.** The Filters view's "One year", "All years" and "Compare" strip
(`YearScrubber.vue` line 213) needs 256 px at 320 with touch, where it needed 229, in a 288 px
column: it still fits, with 32 px to spare.

**The three fields.** Glass's `Input` prints 16 px under a touch screen at every width, and has
since 10.1.5. Your three control-rung rules sit on glass `Input`s, so all three can go:
`.cp-drawer__save-name` in `FilterDrawerFoot.vue` (lines 162 to 168), `.glossary-dialog__find` in
`GlossaryDialog.vue` (231 to 236) and `.data-viewer__search` in `DataViewerRoute.vue` (459 to
464). Under a mouse the fields then take glass's own size (14 px in a 390 px window, 15.4 px at
1024, 16.4 px at 1440) rather than your control rung's.

Thanks,
Mike

## daraksha

Hi,

Not much reaches you. The picker drawer and the leaf's bottom sheet have no detents, so the sheet
change leaves them as they are. Nothing you print on a phone changes size either: the folio's turn
buttons set their surah names' own size, the verse turns are icons, the dock's layer tabs are
hidden, the lock's `Input` is already at 16 px, and your tooltips are off on touch.

The bytes do reach you, a little. Every route loads the page lock, through the popovers in your
shell (`FactsInfo.vue` and `Gloss.vue`), and its code grows by 1,165 bytes, 444 bytes gzipped
(from 1,131 to 2,296, and 584 to 1,028). So each route's eager set grows by 0.5 KB at most,
against your 125 KB per route (130 for the reader) and 490 KB in all. The sheet's stylesheet
grows by 1.3 KB (0.15 KB gzipped), which your budget does not count. Your `master` is on 11.0.2,
so I could not read your routes' totals on 11.2.0 itself. Could you run `check:budget` on the
release candidate when you move to it?

Thanks,
Mike

## value.js

Hi,

Your version history drawer is a right-hand sheet, so the sheet change leaves it alone. On a touch
screen, the lines that grow from 12 px to 14 px are:
- the error lines: `BrowsePane.vue` 155, `SearchFilterBar.vue` 131, `TagEditPopover.vue` 27 and
  52, `FlagReportDialog.vue` 53, `MigratePalettesDialog.vue` 43, `VersionHistoryDrawer.vue` 37,
  and `SlugEditLayer.vue` 117, which truncates;
- the notes: `PalettesPane.vue` 171, `MigratePalettesDialog.vue` 39, `VersionHistoryDrawer.vue`
  42, `TagEditPopover.vue` 34;
- the arrows in `CurrentPaletteEditor.vue` 80 and the dock's `Dock.vue` 316, the hex in
  `MiniColorPicker.vue` 54 (it truncates), the feedback chip, the tag chips (`TagChipSet.vue`
  75), Markdown's code and captions (345 and 481), and the two easing labels on `--text-caption`
  (`GradientEasingEditor.vue` 386, `EasingSpecimenStrip.vue` 212);
- the `sm` Badges in the dock's `ColorInput.vue` 137 and in `ImageDropZone.vue` 68, which also
  stand about 2 px taller.

The `sm` and `xs` Buttons, the sort ToggleGroup and the palette menu's shortcuts (offline, public
or private, the version count) grow by a third of a pixel, from 13.7 to 14. The dock's colour row
with its Badge, and the two truncating lines, are the places to look.

Your segmented strips, at 320 with touch:
- the names queue's "Pending" and "Approved" strip (`AdminNamesPanel.vue` line 28) spans its
  column in two equal halves of 141 px, and "Approved · 340" still fits its half;
- the mix source strip, "Colors" and "Palettes" (`MixSourceSelector.vue` line 147), needs 155 px
  where it needed 140, in a 288 px column;
- the gradient strip (`GradientVisualizer.vue` line 298) is a select below 640 px, so it does not
  show on a phone.

Thanks,
Mike

## keyframes

Hi,

Your controls sheet's first row is your own and its title is an `sr-only` `DialogTitle` with no
header, so the sheet keeps its grip row. On a touch screen:
- the `text-caption` lines grow from 12 px to 14 px: `SubPaneHeader.vue` 58,
  `KeyframeTimeline.vue` 67, `MatrixEditor.vue` 55, `SquareInstrument.vue` 44 and 52,
  `StartingStyleTarget.vue` 41, 154 and 162, and the catalogue's notes;
- the lines on your 13 px caption floor (`kf-caption`, `.code-token`, `MatrixEditor.vue` 376)
  grow from 13 px to 14: the spring heatmap's legend, readout, axes and pips, the sequence lanes'
  and the lane track's labels, and the spring target's legend;
- the heatmap's axis band is sized from the caption step (`SpringHeatmap.vue` 692 and 701), so it
  grows with it, from about 15.6 px to 18.2;
- the `sm` Buttons and the dock menu's `?` shortcut go from 13.7 px to 14.

The `kf-read` lines read the small step and do not move. Your 13 px floor still does its work
under a mouse. The catalogue's family strip (`EasingCatalogue.vue` line 64) is a select below
1024 px, so on a phone it does not show as a strip.

Thanks,
Mike

## fourier

Hi,

No sheet here. On a touch screen the caption lines grow from 12 px to 14:
- the coefficients list (`CoefficientsSpectrum.vue` 122, 167, 195 and 226), which is the densest;
- the compute status lines in `EquationView.vue` (646, 679, 733, 736, 741), the pager's line
  (`Pager.vue` 47), the drafts' note (`GalleryDraftsSection.vue` 104);
- your own rules on the caption step: `FunctionInput.vue` 288, `SliderControl.vue` 257,
  `HarmonicLevelGrid.vue` 368, the convergence plot's labels (`ConvergencePlot.vue` 875), and the
  paper search's rows (`PaperSearchModal.vue` 200, `PaperSearchResultRow.vue` 75);
- the units and contexts of your Metrics (the morph preview's four, the energy reading, the admin
  banner's), and the `sm` Badges on the gallery cards, the card modal and the search rows.

The `sm` and `xs` Buttons and the `sm` ToggleGroups (the function input's, the notation pills) go
from 13.7 px to 14. The coefficients rows and the plot's labels are where I would look first.

The gallery's strip (`GalleryView.vue` line 479), at 320 with touch in a 288 px column:
- "Gallery" and "Drafts" need 140 px, where they needed 126;
- with the admin's four more tabs (Users, Flagged, Audit Log, Tokens) the strip needs 417 px,
  where it needed 376. It already runs past the column today (its last tab ends 85 px past it,
  126 px at 11.2.0) and pans inside your own sideways scroller, so an admin on a phone pans a
  little further to reach Tokens.

The equation mode toggle's glyphs keep their own size.

Thanks,
Mike

## Home Assistant

Hi,

**The phone sheet's head.** Your phone sheet is a bottom sheet with detents, and its
`DialogHeader` comes first, so its head moves onto the Close's row: the grip moves into the
plate's top padding, and the header keeps the Close's gutter at its end on the phone too. The body
starts 44 px higher. Your title sits inside `.sheet-head` rather than as the header's first child,
so glass does not move it. On a copy of your head at 390, a one-line title without Back sits 7 px
above the Close's middle (6.74 px in WebKit). A `min-block-size: 44px` on `.sheet-head` (its
`align-items: center` already centres the title) puts it on the Close's middle. With Back
showing, the row takes Back's height. I read this from your code and a copy of its head, and have
not run it in the house.

**Captions and small controls.** Your `scale.css` is generated from glass's defaults, so the 14 px
floor reaches the cards when you rerun `codegen-scale` against 11.2.0. Until then nothing in the
house changes size. The file gains `--type-caption-floor` (12 px, and 14 px under a coarse
pointer), the caption step reads it, and the coarse `--control-text-sm` becomes the caption step;
the drift gate should ask for the regeneration. After it, on a phone, the alert chip's `sm` Badge,
the faces' Avatar letters and your Metrics' units and contexts print at 14 px at the least. The
schedule's choice strip (`figure.ts` line 228) prints its options at your own small step
(`.sched-choice-option` in `day.css`), so it keeps its size.

**The page lock.** Nothing to change. A sheet that closes on a press beside it keeps the page
still until the finger lifts. Your components' shadow roots are Lit's open ones, so a press inside
them is heard to its end.

Thanks,
Mike

## gaggle

Gaggle's `origin/master` does not use glass-ui, so nothing reaches it.
