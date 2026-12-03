# What each site sees from glass-ui 11.2.0's phone changes

Three changes land in 11.2.0, a minor: nothing is renamed or removed.

1. **The sheet's head.** A bottom sheet with detents whose content leads with a `DialogHeader`
   puts that header on the close button's row. "Leads" means the header is the sheet's first
   child, or the first child of a block that wraps the whole sheet, and is not `sr-only`.
   - The grip moves into the plate's top padding (a 12 px band on a phone).
   - The header keeps the button's gutter at its end, as a side sheet does.
   - A title that is the header's first child is centred on the button's 44 px row.

   A sheet with no such header keeps the grip's row.
2. **The page lock.** `useRootScrollLock(active)` ships on `@mkbabb/glass-ui/dom` and on the root
   barrel. It is the one counted lock that glass's modal scrim, `ExpandableContainer` and
   touch-opened menus, selects and popovers already take. When the last hold lets go while a
   finger is down, the page waits for the finger to lift, so a view that closes on a press no
   longer lets the swipe that press began scroll the page. That holds when the view takes the
   pressed element with it, such as its own backdrop.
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

The notes below come from each site's code, not from running the sites. Atlas's is read at its
`u/o45-atlas` line, Home Assistant's at its local `master`, and the rest at `origin/master`. The
sheet figures come from copies of each site's head on a test page at 390, in Chromium and in
WebKit.

## atlas

Hi,

Three of your phone stopgaps can go when you repin to 11.2.0, and a fourth once one spec reads
the way a phone does.

**The Filters head.** Your head row (the title, then Clear N, a 44 px row with the title's margin
at 0) leads the sheet inside `#filter-drawer-body`, so it moves onto the close button's row. On a
copy of your sheet at 390, with your phone block deleted, the title's middle is within half a
pixel of the button's middle. The first body row is 58 px down the sheet, where today it is 78:
20 px up (WebKit reads 78.92 to 58.92). Clear N keeps its own press, and the sheet stays at its
rung.
At the repin, please delete:
- the phone block in `FilterPanel.vue` that cuts the head to the title's line and reaches Clear N
  up into the grip row's foot (lines 666 to 688: the `@media (max-width: 767.98px)` rules for
  `.cp-drawer__head`, `.cp-drawer__clear` and `.cp-drawer__clear::before`, and the comment above
  them). If it stays, the head is cut to the title's line on the shared row, and the title sits
  12.5 px above the button's middle;
- the end of the comment above `.cp-drawer__head` (lines 621 to 624) that says glass reserves no
  gutter on the phone sheet. It reserves one on both now.

With those gone, your drawer spec's "seats the title on the close button's row" test should pass
at 390 as it does at 1440.

The entity sheet's head comes up onto the button's row as well, with the gutter reserved: the
name's top goes from 64 px down the sheet to 20, and the first body row from 133.5 to 89.5. The
name sits in the head's text block rather than as the header's first child, so glass leaves its
place to your grid. Your 20 px padding puts the head 8 px below the button's top, and the name's
first line sits 3.5 px above the button's middle. The dictionary sheet has no detents and keeps
its layout.

**The page hold.** `useRootScrollLock` from `@mkbabb/glass-ui/dom` does what `usePageHold` does,
on the one lock glass's own surfaces take, and it waits for the lift the same way. It also waits
when the view closes on `pointerdown`, which comes before the touch's start, and when the view
takes the pressed element out of the page with it. At the repin, please delete `holdPage`,
`releasePage` and `usePageHold` from `platform/chrome/surfaces/usePageHold.ts` (keep
`containWheel`), and the `html[data-page-held]` rule and its comment in `base.css` (lines 40 to
48). Point `SelectionDrilldownPanel.vue` (line 161) and `useSurfaceSeat.ts`
(line 21) at the new name and drop the owner strings. One difference: each call is its own count,
so two calls that shared an owner to share one hold become two holds, each given back when its
`active()` turns false or its component unmounts. Your two callers have different owners, so
nothing changes for them.

**Captions and small buttons.** On a touch screen glass's caption step is 14 px at the least, so
your 22 `max(0.875rem, var(--type-caption))` rules (in `PlateReading.vue`, `ReadoutFacts.vue`,
`recipes.css`, `EntityDetail.vue`, `HoverCard.vue`, `SelectionDrilldownPanel.vue` and
`VizAppendixDock.vue`) do nothing more there. Under a mouse the caption is still 12.2 px at 390,
and the tap-card phone-words spec reads the sheet at 390 with a mouse. Could you run that spec
under a touch context (a coarse pointer, as a phone reports) and then delete the rules? Or keep
them, if a narrow desktop window should print 14 px too; that one is yours to choose.

The entity sheet's `actionSize` can go back to `sm`: on a touch screen an `sm` Button now prints
14 px and still stands 44 px tall.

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
shell (`FactsInfo.vue` and `Gloss.vue`), and its code grows by 810 bytes, about 0.3 KB gzipped.
So each route's eager set grows by 0.3 KB at most, against your 125 KB per route (130 for the
reader) and 490 KB in all. The sheet's stylesheet grows by 1.6 KB (0.15 KB gzipped), which your
budget does not count. Your `master` is on 11.0.2, so I could not read your routes' totals on
11.2.0 itself. Could you run `check:budget` on the release candidate when you move to it?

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
under a mouse.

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
the faces' Avatar letters and your Metrics' units and contexts print at 14 px at the least.

**The page lock.** Nothing to change. A sheet that closes on a press beside it keeps the page
still until the finger lifts.

Thanks,
Mike

## gaggle

Gaggle's `origin/master` does not use glass-ui, so nothing reaches it.
