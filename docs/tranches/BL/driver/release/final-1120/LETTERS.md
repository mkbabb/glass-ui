# 11.2.0 letters waiting for their sessions

For the orchestrator. 11.2.0 is published on `latest` (23:51 EST on 6 December, with
provenance; `PUBLISH.md` here), so every letter's "11.2.0 is out" stands and they can go. They
replace `rc5/LETTERS-PENDING.md` for every site not yet told. Each site's session gets "To
every site" and then its own letter. Each letter is in Mike's voice and carries no internal ids or record
paths. Under each heading, "Attach" names the notes that go with the letter (send each named
section as written) and "Session" names who receives it. Inside a letter, headings are `###`,
so a split at `## ` keeps each letter whole. The dwell fold is in no letter as an 11.2.0
change: the atlas letter says it moves to 11.2.1. 11.2.0 is rc.5's build with one fix: the
touch caption floor goes back into the coarse-pointer block, so a page that inlines that block
as critical CSS keeps it (the atlas letter says what that changed on the sci dashboards).

Revised from the lane notes:
- rc.5's narrow-window caption floor (14 px below 768 px under any pointer) replaces the phone
  notes' "under a mouse nothing changes at any width";
- the ports and Blob notes now say 11.2.0 is out, not on its way, and their asks to look at a
  candidate become asks to look at 11.2.0;
- atlas's spec lines are the ones at `u/o45-atlas` (b5fbdd4). On that line atlas already took
  the page hold, the wheel and Clear N with rc.4, and its P2A-04 floors already sit at 6 sizes
  and 100 ms (atlas 37f58ec), so its letter asks only for what is left and says the floors hold;
- color's letter carries the 2026-12-04 08:15 ruling: the Blob's held frames ship as built,
  color is asked whether its budget carries them, and the pace rule follows on request. It
  carries the Blob note's two sentences that bound that cost (reduced motion; page load);
- atlas's letter answers its own question on `build/critical-css.mjs` from atlas's tree
  (nothing imports it, and atlas's build makes no page), and gives the /usf-integrity totals,
  2 of 10 runs on 11.2.0 against none of 8 on rc.5 and none of 6 on rc.4;
- the slides note's first question offers 11.2.0's capsule;
- Home Assistant's letter reads `master` (9f8ab52e8) and names round 16 (`apx/ui-r16`,
  a67ecc175) for `ownPress` and the `day_menu` tripwires, which are only there;
- gaggle's letter reads `site-r-w6` as it stands in gaggle's checkout (b4ebd351, glass 11.1.4,
  the report page), the line the run-mark notes read, and no longer attaches the sheet-rows and
  dock-press notes, which read lines without the report page's sheet and dock.

## To every site

Session: every site's, before its own letter.

Hi all,

11.2.0 is out on `latest`. Your code keeps working as it is: the API only grows, and nothing
documented is removed or renamed except the markup inside a narrow DataTable's cards, which
the CHANGELOG spells out. Below is what you will see everywhere, then a letter for each site.

**The Command field, since 11.1.2.** The change to `Command` in 11.1.2 does three things, and I
only described the first at the time:
- After a pick, glass no longer writes the picked item's text back into the field. A field you
  clear on a pick stays clear.
- At mount, the field no longer fills itself from the bound value. A `Command` with
  `model-value="Wake"` used to open with "Wake" in the field and the list filtered to that one
  item. It now opens with an empty field and the whole list.
- On blur, what you typed stays. It used to snap back to the picked item's text.

To get the old behaviour back on a `Command`, pass `:reset-search-term-on-select="true"`,
`:reset-search-term-on-blur="true"`, or both. `CommandDialog` does not pass those two through
yet, so inside a dialog the new behaviour holds until a later release forwards them. I will say
when it does.

**The phone sheet's head.** A bottom sheet with snap points puts its `DialogHeader` on the close
button's row when the header is the first element of the sheet's content and shows. "Shows" is
read from the markup: not the class `sr-only` or `hidden`, not the `hidden` attribute, and not
hidden by `v-show`. The grip moves into the plate's top padding (a 12 px band on a phone), the
header keeps the button's gutter at its end, and a title that is the header's first child is
centred on the button's 44 px row. Every other bottom sheet keeps the grip's row, as does every
sheet in a browser without `:has()` (Firefox 114 to 120). A header hidden by a class of your own
still takes the row, so hide a leading header with `v-show`, `v-if`, the `hidden` attribute or
the class `hidden`.

**The page lock.** `useRootScrollLock(active)` ships on `@mkbabb/glass-ui/dom` and on the root
barrel. It is the one counted lock that glass's modal scrim, `ExpandableContainer`, and, opened
by touch, menus, selects, popovers and non-modal sheets and dialogs already take. When the last
hold lets go while a finger is down, the page waits for the finger to lift, so a view that closes
on a press no longer lets the swipe that press began scroll the page.

**Captions and small controls.** On a touch screen, and in any window narrower than 768 px
whatever the pointer, the caption step prints 14 px at the least (it was 12.0 px at 320 and
12.2 px at 390), and so does the small control step (13.7 px on touch before). A mouse window
768 px or wider keeps the fluid sizes: 13.0 px at 768, 13.5 px at 1024, and 14 px from about
1258 px. The touch floor sits in glass's `@media (pointer: coarse)` block with the other touch
tokens, and the narrow window's in a block of its own, `@media (width < 768px)`. If your site
inlines glass's coarse block as critical CSS, the touch floor comes with it; the narrow window's
floor comes only from the linked sheet unless your slice carries that block too.
- Readers of the caption step: Badge `sm`, Chip `sm`, a Label's "optional", a Metric's unit,
  context and delta, tooltips, Avatar letters, the segmented Tabs' labels.
- Readers of the small control step: `sm` and `xs` Buttons, `sm` ToggleGroups, menu
  secondaries and shortcuts.
- The 11 px micro step (Chip `xs`) does not change, and text fields print 16 px on a touch
  screen, as they already did.

A segmented strip's labels grow by a sixth there, so a strip near its column's width can run
past it. The strip then pans sideways inside itself, as it does today when its labels outgrow
the column.

**Controls and motion.**
- A closed Select inside an open popover or sheet keeps its chevron pointing down. Only the
  Select's own opening turns it.
- On a phone, a compact Select trigger or a dense command field is at least 44 px tall, and a
  slider is 44 px on its short axis. With a mouse each keeps the size you set.
- Disclosure chevrons (a Select's, an accordion's) turn in about a third of a second and stop at
  the turn, with no dip first and no swing past.
- Nothing swings far past where it lands any more. `--ease-cartoon-punch` is now the panel
  spring's easing: about 4 % past rest, settled in about two-thirds of a second. A selected chip
  no longer pops at all, and a slider's fill no longer changes shape: while you hold a slider its
  fill and thumb take a light wash of the text colour instead.
- The selected chip in a toggle group fills at 20 % with a 55 % rim, in both themes, up from
  12 %. Its label still reads at better than 8:1. On a pick the rim and the label ease in with
  the fill; with Reduce Motion on, all three change in one frame.
- A collapsible or accordion section that stays mounted while closed (`force-mount`) no longer
  plays its closing animation on load, and the tab indicator lands on its first placement
  without a glide.
- A slider shows its focus ring on keyboard focus only, and on a two-handle range the focused
  end shows it. Where the ring sits over the filled part of the track it is fainter than I want
  (under 3:1 along that side, as low as 1.6:1 in WebKit); a later release lifts it, along with
  the ring inside a light command palette's search row.

**The dock.**
- Compact icon buttons take a 44 px press on a phone without changing their look or widening
  the dock, and a glass `Button` or toggle chip placed in a dock fills its whole face.
- A dock that opens on hover stays open while the mouse rests on it, even after a popover
  inside it closes, and it waits for the pointer to move before it opens under a resting
  pointer. A dock that opens on press keeps its idle fold.
- Under Reduce Motion a dock fades over 140 ms instead of cutting.
- A dock trigger opened by touch lets go of its press when the dock folds.
- A new `#capsule` slot holds up to three seats that sit inside the folded dock and part into a
  capsule of their own beside it when the dock opens.

**Sheets and dialogs.** A sheet that slides in stops at its edge, a detented sheet slides in and
out whole, a sheet on the screen's edge squares its corners on that edge, and a top or bottom
sheet without snap points is never taller than the screen. A Dialog can grow from the control
that opened it and return to it, and its corner is 24 px.

**The canvases.** This touches the Blob and the canvas underneath it, which the Aurora, the
Fourier field and Constellation share:
- Time carries on. A Blob, an Aurora or a Fourier field used to restart its clock about a second
  in every time it came back from a tab return, a scroll back into view or a play. It now picks
  up where it stopped.
- Pause and play ease, over about 0.4 s, on the Blob, the Aurora and the Fourier field. Three
  cases still stop at once: Reduce Motion; a device whose frames come more than 50 ms apart;
  and anything drawn with `useCanvas2D`, such as Constellation.
- A paused canvas still answers: resize it and it draws one frame at the new size; change a
  paused Blob's colour and it eases to it over a short run of still frames. A change made while
  the tab was hidden shows when you come back, and after a lost GPU context a paused canvas
  draws itself again.
- A Blob mounted `paused` now plays when you play it, on WebGPU and on WebGL2.
- A Blob with fission on no longer jumps at the start or the end of a split. A new colour or
  palette eases in over about a third of a second, around the colour wheel, and a fresh
  `config` object reaches the whole Blob, not only its colours.
- The Fourier field no longer stops or lurches when the pointer comes in.
- One change waits for a later minor: centring the noise that spreads a palette's stops. It
  changes how every palette Blob looks, so it goes with the minor that redesigns the Blob's body.

Thanks,
Mike

## atlas

Session: atlas's. Attach: `sheet-rows/SITES.md` § atlas; `run-mark-1205/SITES.md` § atlas;
`dock-press-1204/SITES.md` § atlas.

Hi,

11.2.0 is out: rc.5's build, with the touch caption floor back in glass's coarse-pointer block
for your dashboards' sake (below). From your rc.4 line it adds the sheet's whole slide (the
close now ends off screen, past your bar), the Dialog growing from its opener, the run mark on
seats only, captions and small controls at 14 px below 768 px under any pointer, the release of a
touch-opened trigger's press, the shadow-root menu fix, the Reduce Motion dock fade and the
capsule slot. The notes for each come with this letter. I read your code at `u/o45-atlas`
(b5fbdd4) and the dashboards at `u/o45-sci` (a881a81c), where the rc.4 adoption already took the
page hold, the wheel and Clear N.

**At the repin:**
- Raise `LEAVE_WAIT_CAP_MS` in `src/platform/chrome/dock/site-transition.ts` (line 92) from 400
  to about 500, since the slide makes the drawer's leave a little longer.
- In `tests/browser/filter/ui/FilterPanel.drawer.browser.spec.ts`, "the phone Filters sheet
  leaves without a still tail" follows the close by the box's height, and the height now holds.
  Line 592 ("the sheet moves before it leaves") and line 594 (where the motion starts) can read
  the top instead, as `EntityDetail.exit.browser.spec.ts` does at line 106.
- Both `md` carries can go once the narrow window's floor reaches the dashboards (below):
  EntityDetail's `actionSize` (`src/interaction/EntityDetail.vue` line 185) and /usf's "Show
  all" (`moreSize` in `StateDisbursementBars.vue`, the comment at line 43). Below 768 px the
  `sm` step now reads 14 px under a mouse as under a finger wherever glass's whole sheet
  applies.
- Keep the 22 `max(0.875rem, var(--type-caption))` floors, and the dashboards' two. Below 768 px
  and under a finger they now change nothing, but a mouse window from 768 to about 1258 px keeps
  glass's fluid caption, under 14 px, and there they still hold your text at 14.
- Your charts size their text from the caption step (`useVizPalette.ts` line 115), so on a touch
  screen and in a window narrower than 768 px every chart's ticks and axis names draw at 14 px
  from the repin. The trend's reserves grow with them (`useTimeSeriesOption.ts` lines 207 and
  417); those are the ones to look at on a phone.

**The caption floor on the dashboards.** Your dashboards inline a critical slice of the entry
sheet (`dashboards/vite/critical-css.mjs`), and the slice carries glass's
`@media (pointer: coarse)` block (`COARSE_MEDIA`, line 205), so a phone keeps glass's touch
tokens. rc.5 moved the 14 px touch floor out of that block into a combined
`(pointer: coarse), (width < 768px)` block, which the slice does not carry, so on rc.5 the
inline's 12 px floor won: at 390 by touch every sci route's captions and small controls fell
from 14 px to 12.2 px, and /bead's state list opened 58 px shorter. 11.2.0 puts the touch
floor back in the coarse block, and the narrow window's floor has a block of its own,
`(width < 768px)`. Built on 11.2.0, your slice is the one rc.4 gave, byte for byte, and /bead at
390 by touch reads as it did on rc.4. A mouse window under 768 px on the dashboards still keeps
the 12 px caption, as on rc.4, because the slice leaves the new block on the linked sheet. If
you'd like the narrow window's floor there too, the slice can carry `@media (width < 768px)` as
it carries the coarse block (your build writes it `@media not all and (min-width:768px)`);
glass's holds only `--type-caption-floor`. Until it does, keep the two `md` carries above.

Atlas's own `build/critical-css.mjs`, which the dashboards' slice grew from, leaves every
`@media` block on the linked sheet, but at `u/o45-atlas` nothing imports it and atlas's build
makes no page (the library, its types and its styles), so no phone reads through it today. If a
page ever builds with it, it wants the coarse block carried the way the dashboards' slice
carries it.

**The Filters head**, if you'd like it on the close button's row. Glass shares the row only with
a header that is the sheet's first child, and yours (`FilterPanel.vue` line 491) sits inside
`#filter-drawer-body` (line 486), so at 11.2.0 the sheet stays as it is. To take the row, lift
the `DialogHeader` out to stand just before the div, so the div holds the body alone
(`firstControl()` and `seatDrawerFocus()` look in it for the year scope and the body, which stay
there), and delete the phone block that cuts the head to the title's line (the
`@media (max-width: 767.98px)` rules at line 666). On a copy at 390 the title's middle then sits
half a pixel above the button's and the first body row rises 11 px. The drawer spec's "close
centred on the head" check would read 4.5 px against the head's 53 px box; measuring the row's
own 44 px keeps it on the row. The describe "the phone Filters head is its title's line" changes
with the block: its row checks read 53 px against their 24, and Clear N stands 4 px from the ✕
against the check's 8 (glass's gutter on a phone is the 44 px button and 4 px). On the side sheet
I read the head after the lift, at 820 and 1440 px under a mouse: it stands 21 px from the
plate's top with its 52 px gutter, the title sits within 0.6 px of the ✕'s middle, the foot ends
21 px from the plate's end, and the ✕ takes its press.

**The three fields.** Glass's `Input` prints 16 px on a touch screen at every width, so your
three control-rung rules on glass `Input`s can go: `.cp-drawer__save-name` in
`FilterDrawerFoot.vue`, `.glossary-dialog__find` in `GlossaryDialog.vue` and
`.data-viewer__search` in `DataViewerRoute.vue`. Under a mouse the fields then take glass's own
size.

**Your VizPlate spec.** "P2A-04" in `VizPlate.st-p2.browser.spec.ts` already asks the close for
6 sizes and 100 ms under the 450 ms ceiling, and the figure's close, the exit every glass overlay
has used since 11.1.1, clears that in both engines: it is gone in 125 to 144 ms, through 15 or
16 sizes in Chromium and 8 in WebKit. Nothing to change there.

**The canvases.** Your Aurora picks up its time where it left off after a tab switch or a scroll
back, eases when paused, and repaints after a lost GPU context even while paused. Your
Constellation behind the brand is drawn with `useCanvas2D`, so its freeze on a palette change
stays immediate. Nothing in your code needs to change.

**The chips.** A correction to an earlier note: the ring on the focused end of a two-handle
range came in 11.2.0, not 11.1.2, and it shows on keyboard focus only. The selected chips in
SelectionSetPane, SourceDataBrowser and DataAside take the new look, and they are the change you
can see at a glance. If they read wrong to you in dark mode, tell me and 11.2.1 can take it.

**Not in 11.2.0.** The dwell fold moves to 11.2.1: its last round found one more path where a key
keeps the dock open. The figure dock's 6 s hold goes then. The figure dock's 4 px step on open,
which has been there since 10.1.5, is cured in 11.2.1 too: the dock will stay still as it opens
and rest at 150 px wide instead of 148.

**What I read here.** I built a copy of your dashboards on rc.4, on rc.5 and on 11.2.0 and read
them the same way; your own trees were not touched. At mount on /sci none logs an error or a
warning. 11.2.0 adds about 30 KB of script and 13 KB of CSS to rc.4's, uncompressed, all of it
glass's own, and one request: the popover code your routes share, which the bundler now puts in
a file of its own, so the page has one more preload link and no new code. /bead at 390 by touch,
three times on each build in turn, reads on 11.2.0 as it does on rc.4, and differently on rc.5:
that is how the caption floor above came to light. Your `check:boxes` exits 1 on 11.2.0 as on
rc.4. Its one hover failure is the figure dock's 4 px step above, on /vft-germination, which
rc.4 shows as well. Its shift gates count 242 shifts across your nine routes on 11.2.0 and 244
on rc.4, and on /sci every element that shifts on 11.2.0 shifts the same way on rc.4. On
/usf-integrity at 1440 under a mouse, hovering the "69%" figure moved four boxes by 4 px in 2 of
10 runs on 11.2.0, in none of 8 on rc.5 and in none of 6 on rc.4. At that width 11.2.0 runs
rc.5's code and its CSS computes the same, so I read it as one run differing from the next, not
a change. If you see that figure's row shift on hover, tell me and I'll look again.

Could you film the entity sheet's drag close at 390 on 11.2.0 and send it, as you offered?

Thanks,
Mike

## Home Assistant

Session: Home Assistant's. Attach: `sheet-rows/SITES.md` § Home Assistant;
`menu-shadow-1204/SITES.md` § Home Assistant; `dock-press-1204/SITES.md` § Home Assistant.

Hi,

11.2.0 is out. I read the house at your local `master` (9f8ab52e8), on 11.1.4, and your round
16 on `apx/ui-r16` (a67ecc175, 33 commits on, also 11.1.4). Since the last candidate you saw,
11.2.0 brings:
- the sheet slides in and out whole, and your close report on `leave-finished` comes 19 to
  54 ms later;
- your tiles' cancelled menus keep the hold;
- the shadow-root menu fix. Round 16 carries the two workarounds the fix retires, and neither
  is on `master`, so they go once that branch lands and you take 11.2.0: `ownPress` in
  `frontend/src/cards/glass-day/phases.ts` (lines 179 and 319 on `apx/ui-r16`), and the
  `test.fails` at line 214 of `tests/frontend/component/core/day_menu.component.ts`, which runs
  once for each held state, controlled and uncontrolled. Make those plain tests. With 11.2.0
  out, there's no need for the 11.1.5 the attached note offers;
- the Reduce Motion dock fade.

**The phone sheet's head.** Your phone sheet is a bottom sheet with detents, and its
`DialogHeader` comes first, so its head moves onto the Close's row: the grip moves into the
plate's top padding, and the header keeps the Close's gutter at its end on the phone too. The
body starts 44 px higher. Your title sits inside `.sheet-head` rather than as the header's first
child, so glass does not move it. On a copy of your head at 390, a one-line title without Back
sits 7 px above the Close's middle (6.74 px in WebKit). A `min-block-size: 44px` on `.sheet-head`
(its `align-items: center` already centres the title) puts it on the Close's middle. With Back
showing, the row takes Back's height. I read this from your code and a copy of its head, and
have not run it in the house.

**Captions and small controls.** Your `scale.css` is generated from glass's defaults, so the
14 px floor reaches the cards when you rerun `codegen-scale` against 11.2.0. Until then nothing in
the house changes size. The file gains `--type-caption-floor` (12 px, and 14 px under a coarse
pointer and in any window narrower than 768 px), the caption step reads it, and the small
control step becomes the caption step there; the drift gate should ask for the regeneration.
After it, on a phone, the alert chip's `sm` Badge, the faces' Avatar letters and your Metrics'
units and contexts print at 14 px at the least. The schedule's choice strip (`figure.ts` line
228) prints its options at your own small step (`.sched-choice-option` in `day.css`), so it keeps
its size.

**The page lock.** Nothing to change. A sheet that closes on a press beside it keeps the page
still until the finger lifts. Your components' shadow roots are Lit's open ones, so a press
inside them is heard to its end.

**The range ring.** A correction to an earlier note: the ring on the focused end of a two-handle
range came in 11.2.0, not 11.1.2, on keyboard focus only. If your panel has a two-handle range,
would you tab onto it once and tell me whether the ring reads clearly against your background?
Over the filled side of the track it is fainter than I want, so that side is the one to look at.

Nothing of the Blob, the Aurora, the Fourier field or Constellation runs in the house, so the
canvas changes don't reach you.

Thanks,
Mike

## value.js

Session: value.js's, which speaks for value.js, color, keyframes, fourier and daraksha; the four
letters after this one go to the same session. Attach: `dock-press-1204/SITES.md` § value.js;
`run-mark-1205/SITES.md` § The other sites; `sheet-rows/SITES.md` § value.js;
`dock-rail/SITES.md`.

Hi,

11.2.0 is out. Fourier's issue #39 fix is in it (a dock trigger opened by touch lets go of its
press), so #39 can be read again against 11.2.0; an 11.1.5 with the same patch is cut on request.
Also new: the run mark lands on seats only, and a PagerDots keeps its own worm; captions at
14 px below 768 px for every pointer; the sheet's whole slide; the Reduce Motion dock fade; and
the capsule slot. Below is what reaches value.js itself.

**Selects and collapsibles.** Your Selects (the aurora pane, the interpolation fields, and the
generate, gradient and mix controls) pick up the chevron fix, and the 44 px phone floor wherever
a trigger is set smaller. Your collapsibles mount their content only when open, so the load-time
change does not reach them.

**One line of yours plays the punch easing.** The palette card's hover rise,
`demo/palettes/inspector/PaletteInspector.vue:531`, is
`translate var(--duration-fast) var(--ease-cartoon-punch)`. `--ease-cartoon-punch` is now the
panel spring's easing, so the card stops dipping first and no longer rises about a fifth past its
2 px. Over your 0.2 s it plays a spring whose own clock is about 0.67 s, and since 11.1.2 every
spring easing runs its spring faster over a fixed length: the panel's by 1.49 times. You have two
choices:
- `translate var(--spring-panel-duration) var(--spring-panel)` keeps the spring and gives it its
  own clock: a softer rise that settles in about two-thirds of a second.
- `translate var(--duration-fast) var(--ease-out)` keeps the 0.2 s rise, with nothing past the
  2 px. For a lift this small I would take this one.

Either one also takes you off `--ease-cartoon-punch`, which leaves in 12.0.0.

**Type on touch and in a narrow window.** Your version history drawer is a right-hand sheet, so
the sheet change leaves it alone. On a touch screen, and in a window narrower than 768 px, the
lines that grow from 12 px to 14 px are:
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

The `sm` and `xs` Buttons, the sort ToggleGroup and the palette menu's shortcuts grow to 14 px
(13.7 px on touch before). The dock's colour row with its Badge, and the two truncating lines,
are the places to look. Your segmented strips, at 320 with touch: the names queue's strip
(`AdminNamesPanel.vue` line 28) spans its column in two halves of 141 px, and "Approved · 340"
still fits its half; the mix source strip (`MixSourceSelector.vue` line 147) needs 155 px where it
needed 140, in a 288 px column; the gradient strip is a select below 640 px.

Thanks,
Mike

## color

Session: value.js's.

Hi,

11.2.0 is out with the Blob fixes from the letter to every site. Here is what they mean for
color.

**The hero's jitter** is the split fix. Your fission at 0.8 is the only setting that reaches it.
With 11.2.0 the hero's motion at rest is what you designed: the wobble, the drift, and the split
itself, whose snap is still the sharpest moment. The fuller body and calmer motion you asked for
come in a later minor, and there I'd love to know whether fission stays at 0.8.

**The software tier's park.** Your hero pauses two frames after it is ready on the software tier.
Where that tier draws at about 83 ms a frame, as you measured, the pause still lands at once,
with no frame more than before. Where a software tier draws faster than 20 frames a second, the
pause eases like any other: about 25 more frames over 0.4 s, one of them a long task of 57 ms
here.

**The parked repaint.** A register change on the parked hero now shows on its own, with no layout
read, and it does the same when the tab comes back after a change made while hidden. So
`repaintParked()` and the pause and resume in `onEmergeEnd` can simply go. If you keep the pair
for now, a pick still lands on the colour you picked.

**What the colour's ease costs on the software tier.** The colour now eases on the parked hero as
it does on the running one, so a pick draws a short run of frames with the body held still and
then stops. Under reduced motion it still lands in one frame. Your comment in HeroBlob asks for
exactly one frame per register change on the parked hero. With every frame held to 80 ms, close
to your 83 ms, a pick drew about 25 frames before the colour settled, since no frame moves it
more than a fifth of the way. On your software tier I'd expect each of those frames to be a long
task: about 2 s of main thread over 2 to 3 s after each pick, where before it was one frame.
That's my estimate from these readings; I haven't run your software renderer. The frames stop
once the colour lands, so the page still goes quiet between picks. Page load is unchanged as
long as the hero's colour and ramp are settled by the time it parks, two frames after it's
ready; if they're still moving then, the ease carries on as held frames, each a long task on the
software tier. While you drag, the hero already draws a frame for every change, so the extra
frames come after you let go. 11.2.0 ships the ease as built, because a colour that jumps is
what this fix is for. Can your budget carry those 25 or so long tasks per pick on the software
tier? If it can't, tell me: the other way is for a slow device to land a pick on its next frame,
the way it already stops a pause at once, and that's a small change on our side for the next
release.

**Your specs.**
- The hue-150 chroma check (`webgl-blob-idle.spec.ts`). The hero's core paints the palette, not
  the base colour, and the palette climbs in lightness from your seed, where green holds more
  chroma, so the core lands above the mapped target: +0.054 today, +0.044 with the noise change
  in the later minor. That will not pass whatever glass does. Could the check compare against
  the palette's own middle stop, or would you rather the body paint the seed's own lightness?
  The second is a design change for that minor.
- The picker blob's hover diff (`w12-picker-blob.spec.ts`, the fixme). The parked hero itself
  does not change: 0 pixels differ. What changes is the Blob's hover shadow, which lifts over
  0.45 s whenever the bead has a press surface, so a first shot inside that window differs from
  the next by up to 18 per channel. If the first shot waits for the shadow to settle, I'd expect
  it to read 0.
- The WebKit jump under a drag (`dual-webgl-atmosphere.spec.ts`). On glass's page the hero,
  dragged around the hue circle every frame for 3 s, never moves more than 1 px between frames,
  and with 11.2.0 about 0.6 px. Your check finds the blob by its distance from the corner's
  colour, and the drag recolours the ground behind the canvas, corner included. Could you have a
  look at whether the mask takes in ground there?

Thanks,
Mike

## keyframes

Session: value.js's. Attach: `sheet-rows/SITES.md` § keyframes.js; `dock-press-1204/SITES.md`
§ keyframes.js.

Hi,

11.2.0 is out. You pin 11.1.0 at `origin/master`, so this reaches you when the pin moves.

**From 11.1.2 on.** Your mobile controls pane is a bottom sheet with snap points. A slider in it
takes its own drag instead of moving the sheet, and options in it pick under a mouse or a pen
too. By touch they already picked on 11.1.1, so on a phone the slider is the change you will
feel. Would you try one slider drag in that pane on a real phone once you move? Our engines read
it, but not an iPhone.

**In 11.2.0.** The easing catalogue's tabs land their indicator without a glide, its toggle group
takes the new selected look, and the transport dock on desktop stays open while the mouse rests
on it.

**One line of yours plays the punch easing.** The bake glyph's check,
`demo/scenes/spring/SpringPhysicsFacet.vue:532`, is
`scale var(--duration-normal, 240ms) var(--ease-cartoon-punch)`. `--ease-cartoon-punch` is now the
panel spring's easing, so the check stops shrinking first and no longer overshoots full size by
about a fifth. Over your 0.3 s it plays a spring whose own clock is about 0.67 s, and since 11.1.2
every spring easing runs its spring faster over a fixed length: the panel's by 1.49 times. You
have two choices:
- `scale var(--spring-panel-duration) var(--spring-panel)` keeps the spring and gives it its own
  clock: the check lands about 4 % past full size and settles in about two-thirds of a second.
  Your comment asks for a landing with weight, so I would take this one.
- `scale var(--duration-normal) var(--ease-out)` keeps the 0.3 s length, with no swing past full
  size.

Either one also takes you off `--ease-cartoon-punch`, which leaves in 12.0.0.

**Your drill-in rows in WebKit.** ChannelOptions' drill-in rows are `.panel-row` grids that go
`0fr` ↔ `1fr`, each holding a `.panel-content` with `overflow: clip; min-height: 0`
(`ChannelOptions.vue` lines 416 to 433). In WebKit a reveal of that form keeps its old height
when only its width changes: if the pane's width changes while a drill-in row is open, the row
stays at its old height, cut or with empty room under it. Chromium sizes it again at once.
`minmax(0, 0fr)` ↔ `minmax(0, 1fr)` fixes it, with the item's `min-height: 0` kept; glass's
Configurator layers reveal that way. I read this from your source and did not load the page.
TimelineTrack's pan row has the same form, but it is one line tall, so its height does not
follow its width.

**Type on touch and in a narrow window.** Your controls sheet's first row is your own and its
title is an `sr-only` `DialogTitle` with no header, so the sheet keeps its grip row. On a touch
screen, and in a window narrower than 768 px:
- the `text-caption` lines grow from 12 px to 14 px: `SubPaneHeader.vue` 58,
  `KeyframeTimeline.vue` 67, `MatrixEditor.vue` 55, `SquareInstrument.vue` 44 and 52,
  `StartingStyleTarget.vue` 41, 154 and 162, and the catalogue's notes;
- the lines on your 13 px caption floor (`kf-caption`, `.code-token`, `MatrixEditor.vue` 376)
  grow from 13 px to 14: the spring heatmap's legend, readout, axes and pips, the sequence lanes'
  and the lane track's labels, and the spring target's legend;
- the heatmap's axis band is sized from the caption step (`SpringHeatmap.vue` 692 and 701), so it
  grows with it, from about 15.6 px to 18.2;
- the `sm` Buttons and the dock menu's `?` shortcut go to 14 px.

The `kf-read` lines read the small step and do not move. Your 13 px floor still does its work in
a mouse window 768 px or wider. The catalogue's family strip is a select below 1024 px.

**The canvases.** Your Aurora's time carries on after a tab switch or a scroll back, a pause and a
play ease, and it repaints after a lost GPU context. Its entrance stays as it is, since the
Aurora's reveal is off by default. Nothing in your code needs to change.

Thanks,
Mike

## fourier

Session: value.js's. Attach: `dock-press-1204/SITES.md` § fourier-analysis.

Hi,

11.2.0 is out. You pin 11.1.0 at `origin/master`, so this reaches you when the pin moves. Your
issue #39 is fixed in it: a dock trigger opened by touch lets go of its press when the dock folds.
If you need that before you move to 11.2, an 11.1.5 with the same patch can be cut; just ask.

- The paper search already turns both write-backs off, which has been the default since 11.1.2,
  so you can keep those two props or drop them.
- Your Selects and toggle groups pick up the chevron fix and the new selected chip.

**Type on touch and in a narrow window.** No sheet here. On a touch screen, and in a window
narrower than 768 px, the caption lines grow from 12 px to 14:
- the coefficients list (`CoefficientsSpectrum.vue` 122, 167, 195 and 226), which is the densest;
- the compute status lines in `EquationView.vue` (646, 679, 733, 736, 741), the pager's line
  (`Pager.vue` 47), the drafts' note (`GalleryDraftsSection.vue` 104);
- your own rules on the caption step: `FunctionInput.vue` 288, `SliderControl.vue` 257,
  `HarmonicLevelGrid.vue` 368, the convergence plot's labels (`ConvergencePlot.vue` 875), and the
  paper search's rows (`PaperSearchModal.vue` 200, `PaperSearchResultRow.vue` 75);
- the units and contexts of your Metrics (the morph preview's four, the energy reading, the admin
  banner's), and the `sm` Badges on the gallery cards, the card modal and the search rows.

The `sm` and `xs` Buttons and the `sm` ToggleGroups (the function input's, the notation pills) go
to 14 px. The coefficients rows and the plot's labels are where I would look first. The gallery's
strip (`GalleryView.vue` line 479), at 320 with touch in a 288 px column: "Gallery" and "Drafts"
need 140 px, where they needed 126; with the admin's four more tabs the strip needs 417 px, where
it needed 376. It already runs past the column and pans inside your own scroller, so an admin on
a phone pans a little further to reach Tokens. The equation mode toggle's glyphs keep their own
size.

Nothing of the Blob, the Aurora or Constellation runs in fourier. The Fourier field itself, if you
mount glass's, no longer stops or lurches when the pointer comes in.

Thanks,
Mike

## daraksha

Session: value.js's. Attach: `sheet-rows/SITES.md` § daraksha; `dock-press-1204/SITES.md`
§ daraksha.

Hi,

11.2.0 is out. You pin 11.0.2 at `origin/master`, so this reaches you when the pin moves.

Not much reaches you. The picker drawer and the leaf's bottom sheet have no detents, so the sheet
change leaves them as they are. Nothing you print on a phone changes size either: the folio's
turn buttons set their surah names' own size, the verse turns are icons, the dock's layer tabs
are hidden, the lock's `Input` is already at 16 px, and your tooltips are off on touch.

The bytes do reach you, a little. Every route loads the page lock, through the popovers in your
shell (`FactsInfo.vue` and `Gloss.vue`), and its code grows by 1,165 bytes, 444 bytes gzipped. So
each route's eager set grows by 0.5 KB at most, against your 125 KB per route (130 for the
reader) and 490 KB in all. The sheet's stylesheet grows by 1.3 KB (0.15 KB gzipped), which your
budget does not count. I could not read your routes' totals on 11.2.0 itself from 11.0.2; could
you run `check:budget` on 11.2.0 when you move to it?

The surah finder passes `:display-value="() => term"` to keep its own text in the field. Since
11.1.2 glass leaves the field alone after a pick, so that line is no longer needed; it does no
harm if you keep it. It sits in a `CommandDialog`, which cannot turn the write-back on again yet,
and you don't want it, so nothing changes for you.

Your Aurora's time carries on after a tab switch or a scroll back, a pause and a play ease, and
it repaints after a lost GPU context. Its entrance stays as it is. Nothing in your code needs to
change.

Thanks,
Mike

## gaggle

Session: gaggle's. Attach: `run-mark-1205/SITES.md` § The other sites.

Hi,

11.2.0 is out. I read your dashboard on `site-r-w6` as it stands in your checkout (b4ebd351,
5 December), which pins glass 11.1.4 and builds the report page (`src/report/main.ts`);
`origin/site-r-w6` is still on 11.1.1. Here is what 11.2.0 changes on the report page.

### The popup

- On a desk the popup is glass's `DialogContent` (`PopupHost.vue`), and a Dialog's corner is now
  24 px; it painted 16. `.r-pop` sets no corner of its own, so the popup rounds to 24. Set a
  `border-radius` on `.r-pop` if you'd rather keep 16.
- On a phone it is glass's bottom sheet with two snap points. It now slides in and out whole:
  the close no longer shrinks it first. A press on a control while it slides in holds it there
  until the press ends, and the snap point `fitSheet()` sets as the record lays out moves the
  sheet on from where it stands, with no jump. A press starts the sheet's drag only once it has
  moved about 6 px, so a tap on a row or a chip while the sheet rises no longer drops it a snap
  point.
- The sheet squares its two bottom corners and adds the home-bar inset to its own bottom
  padding. The carousel's foot already pads for the home bar (`popup.css` line 119,
  `calc(0.5rem + env(safe-area-inset-bottom, 0px))`), so on a phone with a home bar that room
  would come twice. Drop the inset from that line when you take 11.2.0; `fitSheet()` reads the
  sheet's bottom padding, so the fit follows.

### The docks

- The main dock, the page dock and the two pills are static (`backdrop-mode="static"`), and a
  static dock now keeps its own hairline.
- At a desk the main dock opens on hover. It now stays open while the mouse rests on it, even
  after the level or chapter popover inside it closes under the pointer, and a dock that comes
  under a still pointer waits for the pointer to move before it opens.
- Under Reduce Motion the main dock fades over 140 ms instead of cutting. The `DockCrossfade`
  faces still swap at once.
- The dock's level, chapter and Sheets triggers open popovers, which open on the tap's click,
  so the touch fault 11.2.0 fixes in a dock's menu and list triggers never reached them.

### Type

Glass's tooltips read the caption step, so on a touch screen and in a window narrower than
768 px their text is 14 px at the least. Your own caption, label and tick sizes already floor at
14 px (`page.css` lines 12 to 14), so they don't move. The report page mounts no glass canvas,
so the Blob and Aurora changes don't reach it.

Thanks,
Mike

## slides

Session: slides'. From BM's note, with its first question amended for the capsule.

Hi,

The decks are on glass-ui 10.1.4 (`package.json:25` on `npig`), so this note covers what you'd
gain by moving to the next releases. The move from 10 to 11 is its own step, and none of what
follows needs doing before it.

Glass now numbers its minors in the order they ship, so I'll name each release by what it carries
and send you its number when it's cut.

### 11.2.0

11.2.0 is out, and it brings a capsule to the dock: `GlassDock`'s `#capsule` slot holds one to
three seats that sit inside the folded dock. When the dock opens they part from its end into a
capsule of their own beside it, and when it folds they merge back, on the dock's one spring. A
press on a capsule seat is a press inside the dock, so it never folds the dock or moves it, and
the dock and its capsule are one toolbar with one name. The deck's toggle could sit there (my
first question).

### The minor that brings the dock redesign

The DarkModeToggle in the deck's dock (`src/deck/DeckView.vue:164`) and on the home page
(`src/views/HomeView.vue:27`) gets its new face, in colour: a warm sun draws its rays in under its
disc while a cool night slides across to carve the crescent, together over 200 ms. Its hover
becomes a plate growing out from just inside the button, and a press is answered by the glyph
itself. A theme change becomes one 200 ms crossfade of the whole page, so a deck changes theme as
one picture on the projector; with Reduce Motion on the glyph stays still and the crossfade runs
150 ms. The same minor brings a small round dock of its own for a control, placed in a corner on
the main dock's baseline.

### The minor with the new springs and menus

- Every spring becomes a single curve. WebKit's source and release notes say Safari runs curves
  of that kind off the page's thread, though nobody has timed it on an iPhone yet.
- The DropdownMenu grows from its trigger as today, the Popover rises into place without the small
  overshoot it has now, and both leave by a short fade where they are.
- A Dialog keeps one blur, the dimmed layer behind it.
- The FourierField on the feedback-coder deck's first slide
  (`src/decks/feedback-coder/slides/Slide01.vue:35`) starts computing its series through fourier's
  own published package. It draws as it does now.

### 12.0.0

The dock's fold changes so the glass's edge cuts each seat as it passes, and its per-frame script
goes. Nothing the decks import from glass is removed.

### What you'd do

Move to the dock-redesign minor when you next touch the decks, and check the toggle in both
themes on the projector. If its colours fight a deck, setting `--toggle-tone` on the dock draws it
in one ink. Nothing else needs changing.

### Questions

Each default below is fixed at the release candidate named beside it.

1. The deck's toggle sits inside the dock after its separator (`DeckView.vue:164`). Once the decks
   are on 11.2.0 it could move into the dock's capsule, where it parts from the dock as it opens;
   later it could move into the corner dock that the dock-redesign minor brings; or it can stay
   where it is. Which would you like? It stays in the dock unless you'd like it moved (the
   dock-redesign minor's candidate).
2. You asked for `--sheet-enter-skew` for the drawer's shear, and it arrived in 11.1.0 with a
   default of 0, so no drawer shears unless a deck sets it. That stays true in 12.0.0, and a deck
   that sets it still gets its shear there, easing out with the slide. No deck on `npig` sets it
   yet; will the parkway-lab deck set it once you're on 11? Nothing changes unless a deck sets it
   (12.0.0's candidate).

Thanks,
Mike

## dns-analysis

Session: dns-analysis's. BM's note as written.

Hi,

dns-analysis doesn't use glass-ui on `master`. It draws its own dock, cards, dialogs, sheet and
dark-mode toggle (`frontend/src/components/layout/DarkModeToggle.vue`, mounted at `App.vue:142`
and `:259` and in `Sidebar.vue:128`). Your spike measured about 41 KB gzipped on the one page it
migrated, at glass-ui 4.2.0, and since most of the library has been rebuilt since then, I wanted
to set out what's changed in case adoption comes back up.

Glass now numbers its minors in the order they ship, so I'll name each release by what it carries.

### What you'd gain

- The minor that brings the dock redesign gives glass's dark-mode toggle a new face: a warm sun
  that draws its rays in while a cool night carves the crescent, in colour, over 200 ms, and it
  makes a theme change one crossfade of the whole page rather than a flip in one frame. With
  Reduce Motion on the glyph stays still and the page's crossfade carries it, so nothing cuts.
- In the minor with the new springs, sliders and menus, every spring becomes a single curve of
  the kind WebKit's source and release notes say Safari runs off the page's thread, though nobody
  has timed it on an iPhone yet. A centred dialog keeps one blur, the dimmed layer behind it, and
  menus grow from their button.
- In 12.0.0 sheets become native scrollers, and the dock's fold drops its per-frame script.

The 4.2.0 figure no longer describes the library, so I wouldn't read anything into it either way.

### What you'd do

Nothing is needed for these releases. If you do adopt, the first swap I'd suggest is your own
`DarkModeToggle.vue` for glass's, then the dock.

### Questions

1. Is adopting glass-ui on the table this year? Nothing changes for dns-analysis unless it is.
2. If it is, which route bound do you hold, so I can price the swap against it? I'd be glad to
   measure the 12.0.0 figures on a copy of one of your routes before you decide, if that would
   help.

Thanks,
Mike
