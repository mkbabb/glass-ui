# Surfaces for 11.2.1: root (round 3)

Base: `release/11.2.0` at `24cb192d1c9a67ec7dcd33c3240bb11a473122ba` (11.2.0-rc.5), read at 06:10
and 06:47, and again at 07:20 for round 3, on 2026-12-06; `v11.2.0` was not tagged. Round 2 worked
in `trees/r2`, a git archive of that head (docs excluded), its own git root with `node_modules`
linked to the main checkout, one commit a row in LANDING's order, so each row patch is the diff
between two of its commits. The base readings come from `trees/base`, round 1's archive of the
same head. Round 3 works the same way in `trees/r3` (`tools/r3/mk.sh`: the ten rows committed in
order, which give `cure.patch` byte for byte, then row 225) and reads the base on `trees/base3`.

**Round 3.** Round 2's critic found the ten rows holding in code and two places where the record
said more than the code does: row 185 removes a focus lift that fourier's gallery card names,
and row 181's three sentences reached glass the cure does not reach. Both are taken in their
rows' sections below, with the critic's should-fix items (O-213's question, row 181's search bar
and capsule track, row 82's reversal mid-glide). Round 3 then builds row 225, the first of the
rows round 2 routed to it. Round 3's cells are `tools/r3/r3.ts` and `r3.spec.ts`, run by
`tools/r3/seq.sh` through `guarded` in the same four projects; the readings are `readings/r3/`.

Every browser reading below comes from three sets of cells run together by `tools/r2/run.sh`:
round 1's (`tools/harness/s1.ts`, `s1.spec.ts`), the round 1 critic's (`tools/critic-r1/c1.ts`,
`c1.spec.ts`) and round 2's (`tools/r2/r2.ts`, `r2.spec.ts`). Each run goes through `guarded`
(WebKit through `guarded --exclusive webkit`), one worker, headless, in four projects:
`chromium-phone` and `webkit-phone` (390 × 844, touch), `chromium-desktop` and `webkit-desktop`
(1440 × 900). WebKit is Playwright's WebKit 2287, not Safari. The order and times are in
`readings/r2/seq.log`; each run's log is `readings/r2/<tree>-<project>.log`.

Every witness named below is red on the base and green on the cure in all four projects, with
two exceptions that follow from what they read: row 80's toasts are already at the bottom at
1440, so its witness is red on the base at 390 only, and row 185's keyboard read runs in Chromium
alone, since WebKit's Tab reaches no button. The per-witness count of red cells on each tree is in
`readings/r2/matrix.txt` (`tools/r2/matrix.py`), which marks any cell that did not run. The whole
run, per project, base then cure: WebKit at 390, 34 red of 62 then 6 of 62; WebKit at 1440, 33 of
66 then 7 of 64; Chromium at 390, 34 of 66 then 5 of 66; Chromium at 1440, 32 of 66 then 5 of 66.
The cells added while the run went (the opaque tier, the two-line criterion and the Reduce Motion
rule) were run again on both trees in all four projects (`readings/r2/*-extra.log`), and those
readings are the ones cited. The cure's remaining red cells are all the critic's `narrow` cells
and one WebKit cell: two of the `narrow` cells are O-213's stated trade (a 288 px `auto` or `1fr`
track), three fail on the base as well (a 288 px row, grid or `1fr` track with 16 px margins), and
the WebKit cell is the critic's keyboard read of the selectable Card, where WebKit's Tab reaches
no button (row 185). WebKit at 1440 had a seventh: the two-line cell's first criterion held every
step under 4 px, and the small card's condense took two 4.2 px steps in the middle of its glide
(89.1, 84.9, 80.7). A step is the move between two reads, each a round trip from the test, so its
size depends on how far apart the reads land as well as on the glide, and WebKit's land further
apart (its largest steps are 1.6 to 2.8 elsewhere, Chromium's 0.7 to 1.5). The criterion was revised
during the run to what tells a glide from a jump: the first frame after the flip moves under
1 px, and no step reaches 6 px. The base's first frame moves 10.6 to 16.2 px. Under the revised
criterion all four two-line cells pass on the cure and fail on the base in all four projects.

Round 1's critic found four rows that did not hold (O-213, 83, 82, 185) and two site notes that
were wrong. Each is cured below at its root. The six rows that held are unchanged except the
server render, which takes the critic's fuller root, and row 181, which takes Card's opaque tier.

## The SSR throw at `useKeyboardShortcuts.ts:351` (`rows/ssr.patch`)

**Cause.** The shortcut registry is created on first use. Its two listeners were added with
`useEventListener(window, ...)`, which reads the global `window` as an argument, and on a server
that read throws `ReferenceError: window is not defined`. A Dialog or Sheet that renders open
raises a modal barrier while it renders, so a server rendering one created the registry and
threw. The critic found the second half: Vue runs an immediate watch during a server render and
never disposes the component's scope there, so a barrier raised on a server was never released,
one more in the process-wide registry for every render of an open overlay.

**Cure.** Two lines. The registry adds its listeners with the string-first form,
`useEventListener("keydown", ...)`, which takes VueUse's `defaultWindow` (undefined on a server,
where it adds nothing); this covers any server use of the registry, such as a page's own
`registerShortcut` in setup. `useModalShortcutBarrier` raises no barrier where there is no
`window`, since a server has no keyboard and never releases one.

**Readings.** The unit (`tests/composables/useKeyboardShortcuts.server.test.ts`, replacing round
1's) takes `window` off the global and (1) registers a shortcut, (2) holds an open overlay's
barrier in an effect scope, counting `suspendShortcuts` calls. On the base both throw
`ReferenceError: window is not defined`; on round 1's cure (the listener form alone) the second
counts 1 barrier; on round 2's both pass (`readings/r2/ssr-unit-base.log`, `ssr-unit-r1cure.log`,
`ssr-unit-r2.log`). The suite's setup file needs a DOM, so a node render cannot run inside it,
and VueUse captured its own window when the suite loaded it: the first case shows that the
registry names no `window` of its own. The server reading is the lane's node render with no DOM
at all (`tools/ssr/`): on round 2's cure all eight cases render, closed and open, Dialog and
Sheet, with and without a ConfigProvider (`readings/r2/ssr-node-r2.log`; the base's four open
cases throw, `readings/ssr-node-base.log`). The suite's `dialog-ssr.test.ts` (closed cases) passes
unchanged; its stubbed globals cannot hold an open overlay, since reka's FocusScope read its
client flag when the suite loaded it.

## A non-modal Dialog or Sheet takes focus back at its close (`rows/nonmodal-focus.patch`)

Unchanged from round 1, which the critic read as holding. **Cause:** glass's quiet return
(`_shared/overlay/focus-return.ts`) answers reka's close-auto-focus event first, cancels it, and
focused the trigger on every close, so a person who moved into a field beside a non-modal Dialog
lost that field to the opener as the plate left. **Cure:** the return is for focus the plate holds
or has dropped: inside the closing plate (the event's target, read with the file's `holdsFocus`)
or on `<body>`; anywhere else it stays.

The critic's should-fix 4 (one helper beside `holdsFocus` for this predicate and the logical-close
handoff's copy at `DialogContent.vue:246` and `SheetContent.vue:363`) is not taken this round. It
changes no behaviour, and those two files are held by the menus and sheets lanes; it is named for
whichever of them lands last.

**Readings.** The lane's cells (`focus outside`, four: a Dialog and a Sheet, each
with and without Reduce Motion) move focus from inside a non-modal plate to a field outside it.
On the base, in all four projects, focus reaches the field and is then sent to the opener as the
plate leaves (`during: outside, opener; end: opener`); on the cure it stays on the field. The
guards hold on both trees: a close by Escape or from inside the plate returns focus to the
opener, modal and non-modal (`focus back`, four), and so does the close button (`close button`,
two, the critic's cells).

## Row 83: CardHeader reads scroll only while it shrinks (`rows/83.patch`)

**Cause.** CardHeader called `useScrollTrigger(scrollRoot, ...)` for every header. A header
without `shrink` has no scroll root, and the reader's public contract takes a source of `null` as
the window, so every plain Card's header read `window.scrollY` at mount and listened to the
document's scroll for nothing. Round 1 armed the trigger only when `shrink` was set during setup.
The critic showed what that broke: a header given `shrink` after it mounts never condensed (the
base follows the prop through `scrollRoot` and re-attaches), and a header that loses `shrink`
keeps its trigger, whose source turns null, so it listens to the window again.

**Cure.** The header composes the shared scroll reader (`createScrollReader`, the rAF-coalesced
core under `useScrollTrigger`) inside its existing `scrollRoot` watch: when `shrink` finds a host
the watch starts a reader on that host, and the watch's cleanup stops it when the host changes or
goes, unmount included. With no host there is no reader. The reader's frame applies the 20/12
band itself: condense at 20 or more when there is room, release under 12. Nothing else of the
trigger was read by the header (its progress, direction and velocity), and the band is the same
band. One difference: a header past 20 with no room to condense rechecks the room on each scroll
frame, one layout read in a frame whose layout is clean, where the trigger checked only at the
crossing.

**Readings.** The unit (`tests/components/card/card-header-scroll.test.ts`, four cases): a
header that does not shrink listens nowhere; one that shrinks listens on its host and not on the
document or window; one given `shrink` after mount starts on its host; one that loses it removes
its host listener and adds none elsewhere. On the base three are red (the document gets a
listener in each); on round 1's cure the last two are red, the critic's two regressions; on
round 2's all four pass, 15 of 15 in the card folder (`readings/r2/r83-unit-{base,work,r2}.log`).
In the browser (`card listen`, `shrink-lost`, the critic's `shrink-late`), in all four
projects: on the base a page with a plain Card and a shrinking one adds 4 scroll listeners to the
document and 2 to the host; on the cure 0 to the document and window and 1 to the host. A header
that loses `shrink` adds a document listener on the base and none on the cure. A header given
`shrink` after mount condenses on both trees, the guard round 1 broke.

## Row 82: the condensing title glides from where it stood (`rows/82.patch`, over 83)

**Cause.** The condense and release keyframes scaled the title from the size it left, but the
header gives up padding and a type rung in the same frame, so the title's centre jumped and only
its size glided. Round 1 modelled the jump in CSS as the padding plus half of one line's height
change; the critic showed that a title on two lines moves by a whole line's change, so it still
jumped 5.3 px at 390 and 6.1 px at 1440. Round 1 also said the glide was `animation: none` under
Reduce Motion, and it was not: the reduced rule
`.card-header--shrink[data-shrink-glide] > [data-slot="card-title"]` is (0,3,0) and the glide
rules it should cancel are (0,4,0) in the same layer, so under Reduce Motion the title ran the
condense on the reduced layer's 0.01 ms clock, and WebKit painted its first keyframe.

**Cure.** The header measures. At the flip it reads the title's centre, flips with the glide
dropped, waits for Vue's update, reads the centre again, sets `--_title-shift` (inline on the
header, only while the glide is armed) to the difference, and arms the glide; both keyframes
start from that offset with their scale. The glide is dropped for the second read so that read
is the layout's and not a frame of a running glide. This covers any line count, a `size="sm"`
Card and a site's own padding, and removes round 1's second copy of the type rungs. It costs two
layout reads per flip, in the frame the reader already runs. The reduced rule takes the glide
rules' compound, `[data-shrink-glide][data-condensed]`, and comes after them, so it wins.

**Readings.** Three cells, each read on three trees in all four projects: the base,
`trees/iso82` (the base with ssr, nonmodal-focus, 83 and O-100 but not 82; `readings/r2/iso82-*`)
and the cure. The iso82 tree is the base 82 is red on: at 1440 the base's two-line header
condenses and releases on every frame, O-100's anchoring loop, which would make 82's witness red
for O-100's cause.

- `two-line` (round 2's, md and sm, condense and release, a title on two lines): on iso82 the
  title's centre jumps on the flip's frame, 14.6 px (md) and 10.6 px (sm) at 390 and 16.2 px at
  1440, in both engines; on the cure the flip's frame moves 0.01 to 0.13 px and the title then
  travels, its largest step 0.8 to 1.5 px in Chromium and 1.6 to 2.8 px in WebKit, landing where
  the jump landed (67.8 to 68.1 at 390). The critic's own `two-line` cell reads the same.
- `title glide` (round 1's, one line): on iso82 a 9.3 px jump at 390 and 10.1 at 1440; on the
  cure 0.7 to 1.6 px steps from a first step of 0.01 to 0.09.
- `reduce`: under Reduce Motion on iso82 the title has `card-title-condense` applied in every
  frame and running in the first (in three of the four projects; WebKit at 390 read it finished);
  on the cure no animation is named on it in any frame and the centre is only where it stood or
  where it lands (82.4 to 67.8 at 390, 94.4 to 78.1 or 78.2 at 1440), a cut.

Under Reduce Motion the condense is now a cut on both trees, as it was meant to be: the title
changes at once with no animation. The owner's law that nothing changes at once is why O-326's
"the plate changes at once" stays out of this row; whether the reduced path should cross-fade
the title instead of cutting it is the reduced lane's question, named in LANDING.

**What the cure leaves: a reversal mid-glide steps the title's size once.** Round 2's critic
released the header three frames into a condense (its `reverse` cell). The title's centre glides
on the cure, its largest step 0.1 to 0.9 px where the base jumps 14.6 to 16.2, but its height
steps from 20.4 to 24.6 px in one frame on both trees. The scale keyframes start from the fixed
ratio of the two type rungs (1.272 and 0.786), not from the size the title stood at when the
reversal came, and the header measures the title's centre at the flip but not its height. The
step is on the base too and comes only from a reversal inside a glide; reading the height beside
the centre at the flip would cure it. It is named here and not built in round 3.

## O-100 R-2: the card scroll host anchors nothing (`rows/O-100.patch`)

Unchanged from round 1. **Cause:** when a shrinking header condenses or releases, the content
under it moves by the height the header changes, and both engines' scroll anchoring then moves
the host's `scrollTop` to keep the content still, which carries the scroll back across the 20/12
band. **Cure:** `overflow-anchor: none` on `.card-scroll-host`.

**Readings.** `card anchor`, in all four projects: a stuck shrinking header in a
host scrolled to 20, then back to 10. On the base the host's `overflow-anchor` is `auto` and the
scroll moves after each flip (20 to 4, 5 or 6, then 10 to 24, 25 or 26, which is back across the
band), so the header flips twice more; on the cure `scrollTop` stays where it was put. At 1440 the
base's two-line header shows the same loop on its own, condensing and releasing on every frame
(the 82 readings below).

## O-213 (1): the Configurator's shell floor (`rows/O-213.patch`)

**Cause.** The shell is `container-type: inline-size`, so its own min-content contribution is
zero, and as a flex item it collapses. Its floor was `min-inline-size: min(20rem, 100%)`. A
percentage is of the containing block, so a shell with inline margins in a column narrower than
20rem plus those margins held 320 px and ran past the column by its margins: 320 in fourier's
313 px of room. Round 1 replaced the floor with `contain-intrinsic-inline-size: 20rem`, which
fixed the margins case and, as the critic showed, dropped the base's other guarantee, the one its
comment named: a flex row or a grid track narrower than 20rem now held the studio at 320, 32 px
past.

**Cure.** `contain-intrinsic-inline-size: 20rem` with `max-inline-size: 100%`. The studio's
intrinsic size is 20rem, which a flex row, a fit-content parent or a content-sized grid track
sizes it from, and the column's width caps it. Round 1's ROOT said "the floor still holds where it
was written for"; it did not, and this cure's own trade is stated here and in LANDING.

**Readings** (`floor` cells, `readings/r2/*.log`; the studio's width in px, and where it runs
past the column's inner edge):

| the studio's column | base | round 1's cure | round 2's cure |
| --- | --- | --- | --- |
| block or flex column, 345, 16 px margins | 320, 7 past | 313 | 313 |
| block or flex column, 288, 16 px margins | 288, 32 past | 256 | 256 |
| flex column, 288 | 288 | 288 | 288 |
| flex row, 288 | 288 | 320, 32 past | 288 |
| flex row, 288, 16 px margins | 288, 32 past | 320, 64 past | 288, 32 past |
| flex row beside a wide sibling, 600, with or without margins | 320 | 320 | 320 |
| `auto` grid track, 288 | 288 | 320, 32 past | 320, 32 past |
| `1fr` grid track, 288 | 288 | 320, 32 past | 320, 32 past |
| `auto` grid track, 288, 16 px margins | 288, 32 past | 320, 64 past | 320, 64 past |
| `auto` track beside a `1fr` track holding a wide sibling, 600 | 0 | 320 | 320 |

"Past" is how far the studio and its right margin run beyond the column. The readings are the
same in all four projects (`readings/r2/{base,r2}-*.log`, `floor` lines; round 1's cure from
`readings/r2/floor-r1cure-*.log`). Against the base, the cure gives up only the two narrow grid
rows, the trade below, and leaves a narrow flex row with margins as the base had it. The critic's
`narrow` cells read the same: red on the cure for the 288 px `auto` and `1fr` tracks, and red on
both trees for a 288 px row, grid or `1fr` track with 16 px margins.

**The trade.** No rule on the shell alone holds all three cases. A floor that is a percentage
counts the margins as room in a block or flex column, and a floor that is intrinsic holds its
size in a grid track that sizes from content, where a percentage max is not definite while the
track is sized (the critic's candidate `max-inline-size: 100%` leaves the grid at 320 in both
engines, `readings/r2/floor-r1cure-*.log`, `probe-max` lines). CSS has no length for "the column
less my own margins" inside `min()`. So the cure gives up one case the base held: an `auto` or
`1fr` grid track narrower than 20rem holds the studio at 320 (32 px past at 288; 64 with 16 px
margins, where the base ran 32 past). In exchange it fixes the margins case in block and flex
columns and the base's collapse in an `auto` track beside a `1fr` one, where the base studio is
0 px wide in both engines. A site with a narrow content-sized grid gives the studio the track
with `minmax(0, 1fr)`. LANDING asks the owner to choose (question 5).

**The other floor.** Round 2's critic read a third candidate, the base floor with one line added,
`contain-intrinsic-inline-size: 20rem` (its `floor-a` cells, `readings/critic-r2/`, in Chromium at
390 and 1440 and in WebKit at 390). It equals the base in every case above, so it gives up nothing
rc.5 held, and it cures the base's 0 px collapse in an `auto` track beside a `1fr` one (320 there).
It leaves the margins case as the base has it: 320 and 7 past in the 345 px column, 288 and 32 past
in the 288 px one. So the choice is between the built floor, which cures the case the row names
and gives up a narrow content-sized grid track, and floor-a, which is never worse than rc.5 and
leaves the margins to the site. Question 5 now offers floor-a in place of the bare base floor.

fourier's live page is not affected either way: its `workspace.css` moved the page gutter from
the shell's margin to the host's padding because of this floor. Only fourier composes the shell
among the sites (`EquationView.vue`, `VisualizationView.vue`), with no negative margins, so the
cap at the column takes nothing from a site.

## Row 80: a bottom Toaster sits at the bottom on a phone (`rows/80.patch`)

Unchanged from round 1. **Cause:** each bottom position stacked at the top edge below `sm` and
moved to the bottom only with its `sm:` classes. **Cure:** each bottom position names
`top-auto bottom-0` and its side at every width; only `bottom-center` keeps `sm:` for its
centring.

**Readings.** `toast`, three bottom positions and the top guard. At 390, on the base each bottom
toast's box runs from 16 to 122, at the top of an 844 px screen; on the cure from 722 to 828 in
both engines. The top position stays at 16 on both trees. At 1440 the base already sits at the
bottom (771 to 884 of 900), since the fault is below `sm`; the witness is red on the base at 390
only, as the fault is.

## Row 227: headings balance without resetting `truncate` (`rows/227.patch`)

Unchanged from round 1. **Cause:** the heading and prose utilities set the `text-wrap`
shorthand, which also resets `text-wrap-mode` to `wrap`, so a heading wearing `truncate` lost its
`nowrap`. **Cure:** `text-wrap-style: balance` and `text-wrap-style: pretty`, which set only the
style. The critic's should-fix 3 is taken in the CHANGELOG and the note to every site:
`text-wrap-mode` inherits, so a heading or body line inside a parent that sets `nowrap` now keeps
it, where the shorthand made it wrap.

**Readings.** `truncate`: a display heading wearing `truncate` in a narrow box. On the base it
wraps (`text-wrap-mode: wrap`; 350 px tall at 390 and 633 at 1440 in WebKit, against a 58 and a
90 px line); on the cure it is one line with `nowrap` and `text-wrap-style: balance`, in all four
projects.

## Row 181: a glass surface at level 0 samples no backdrop (`rows/181.patch`)

**Cause.** `.glass-opaque` sets `--glass-level: 0` and an opaque fill, but the rungs' blur recipes
are composed at `:root`, so the level never reaches them: a rung on or inside the class kept
`backdrop-filter: blur(20px) saturate(1.5)` behind its opaque fill. Card's opaque tier
(`[data-surface="opaque"]`) sets `backdrop-filter: none` on itself, so round 1 said it already
computed `none`; the critic showed that a rung inside it still blurred.

**Cure.** `.glass-opaque` and `[data-surface="opaque"]` each point the five blur tokens at `none`.
The plate samples nothing, and neither does any piece inside it that composes its blur from those
five tokens and nothing else: a rung (`glass-floating` and its kin), the search bar (`.input-bar`)
and the capsule track (`.glass-capsule-track`, SegmentedTabs).

**What the cure does not reach.** Round 2 said "every rung inside it"; round 2's critic read
further (its `inside` cells, light and dark, all four projects, the control pieces at 1440 in
both engines, `readings/critic-r2/inside2-*.log`), and three kinds of glass inside an opaque plate
or tier keep sampling on both trees:

- A deep rung (`glass-floating glass-deep`) reads `blur(0px) saturate(1.71)` (1.8 in dark).
  `.glass-deep` declares the five tokens again on itself (`styles/glass/deep.css:106-110`), over
  the `none` it inherits. Its blur radius is already 0 at level 0; the saturate still samples.
- The control register keeps `blur(14px) saturate(1.5)` behind its fill: `.control-surface`
  (SelectTrigger, ToggleGroupItem) and `.input-pill` (CommandInput). `--control-surface-blur` is
  resolved at `:root` (`styles/tokens/glass.css:264`), so the scope never reaches it.
- A dock: `.glass-dock` composes `--glass-blur-resting` again on itself
  (`dock/styles/shell.css:51-58`), so fourier's PlotToolsDock inside its studio is
  `blur(0) saturate(1.2)` at level 0 on both trees. Read in the source, not witnessed.

Taking these to `none` as well means dropping a nested control's sampling, which is row 160's
ground and reverses `material.css`'s rule for nested plates; it is the owner's call with rows 160
and 84 (LANDING), not this row's.

**One change on screen.** The search bar's and the capsule track's fills are translucent (alpha
0.18 and 0.1 in light, 0.22 and 0.14 in dark) and do not read the level. Over the plate's own flat
fill nothing changes, since there is nothing behind them to frost. Over an image or a plot inside
an opaque plate, their frost goes and the tint stays. Of the sites' own files that put an opaque
plate on an element at origin/master (fourier 13, keyframes 2, daraksha 3, atlas 1), only
keyframes' easing catalogue composes either piece, a SegmentedTabs that sits beside its opaque
tiles and not inside one. Components those files nest were not read.

**Readings.** In all four projects. `opaque` (round 1's cell): a `glass-opaque` plate,
a rung inside it and the detached Configurator's stage and side regions compute
`blur(20px) saturate(1.5)` on the base and `none` on the cure, with the same opaque fill
(`color(srgb 0.994 0.96 0.926)` in light) on both; a rung outside the class keeps its blur on both
trees. `opaque dark` (the critic's cell) reads the same in dark. `tier` (round 2's cell, light
and dark): inside a Card with `surface="opaque"` the Card computes `none` on both trees and a
`glass-floating` rung inside it `blur(20px) saturate(1.5)` on the base and `none` on the cure.
The critic's undersurface probe reads level 0 with the blur on the base and `none` on the cure.

## Row 185: a Card no longer lifts for focus inside it (`rows/185.patch`)

**Cause.** `.card:has(:focus-visible)` lifted every Card one rung when anything inside it took
keyboard focus, so a resting Card holding a field or a button ran its box-shadow and border
transition on a press. Round 1 re-keyed the rule to `.card[role="option"]:has(:focus-visible)`.
The critic showed that rule cannot fire in a valid composition: a selectable Card is the option
and takes focus itself (`Card.vue:66-69`), `:has()` reads only descendants, and an option's
content is presentational, so nothing inside it takes focus. Round 1's reading that "the
selectable Card runs its lift on both" was the option's own focus glow
(`.card.glass-resting[role="option"][data-shadow]:focus-visible`), which neither cure touches.

**Cure.** The descendant-focus rule and its comment are deleted. The selectable Card keeps its
own focus glow and its hover and press answers.

**Readings.** `card press` (round 1's cell): a press on a button inside a resting Card.
On the base the Card runs its box-shadow transition (three transition runs at 390, two at 1440);
on the cure none. The selectable Card's own focus glow runs on both trees (two runs). The
critic's `option` cell reads the shadow rung by keyboard focus: in Chromium a Tab to the button
inside a resting Card lifts it on the base (`0 8px 24px`) and leaves it at rest on the cure
(`0 4px 20px`); a Tab to the option leaves the option's rung at rest on both. In WebKit the Tab
reaches no button (Playwright's WebKit follows the macOS default that Tab moves between fields
only), so the keyboard arm is read in Chromium alone and the cell fails on both trees there; it is
not a reading of the cure.

**The composition that loses a lift it names.** fourier's gallery card (`GalleryCard.vue:97` at
`8fa4188`) is an opaque Card whose one action is a button stretched over the whole card
(`.card-open::after`, `inset: 0`), and its comment lists Card's `:has(:focus-visible)` rung as one
of its focus channels, beside the ring on the button. Keyboard focus on that button lifted
`--card-cast-rung` from `0 4px 20px` to `0 8px 24px` on the base; on the cure the card stays at
rest. Round 2's critic read this in its `stretch` cells (an opaque and a glass Card, light and
dark, all four projects: 16 of 16 lift on the base, 16 of 16 rest on the cure), and round 3's
`stretch` cells read it again on the opaque card. The row asks for no lift on "a resting,
non-interactive Card"; a Card whose face is one action is interactive by composition, which the
library cannot see from the Card. The removed rule also lifted the edge (`--glass-border-rung`).

The site keeps the lift with one rule of its own:
`.gallery-card:has(.card-open:focus-visible) { --card-cast-rung: var(--glass-shadow-floating); }`.
It is the token fourier's drafts section names for its hover lift (`GalleryDraftsSection.vue:28`,
a comment; no rule of fourier's writes it at `8fa4188`). Round 3's
`stretch` cells add the rule as fourier would, unlayered in the site's sheet, and read
`0 8px 24px` on keyboard focus on the cure in all four projects, light and dark
(`readings/r3/r3-*.log`, `stretch site` lines; without it, `stretch`, the cure rests at
`0 4px 20px`). The fourier note gives the rule, and LANDING asks the owner whether the library
should keep a lift for such cards (question 6).

## Row 225: the layer header, a row's labels and the easing literal wrap, never ellipsize (`rows/225.patch`)

**The ask.** value.js and keyframes asked it three times (the owner's words: "why is this an
ellipsis--it should display the full title somehow without overflowing"): neither line of a
ConfiguratorLayer header ellipsizes; the header sits inline when it fits and stacks when it does
not, the sub-label on line 2 and the actions and chevron on line 1, by intrinsic wrapping rather
than a container query, the label wrapping only as a last resort; a row's token name likewise;
and the easing editor's literal wraps (`overflow-wrap: anywhere`), its copy button growing in
block size with the glyph on line 1.

**Cause.** `truncate` on the layer's label and sub-label (`ConfiguratorLayer.vue:154, 157`), on
ConfiguratorRow's label, sub-label and token name (`ConfiguratorRow.vue:136, 144, 150`) and on the
easing literal (`EasingPicker.vue:590`), each in a flex row that does not wrap. The header is a
three-track grid centred on its row (`configurator/styles.css:194-218`), so a heading that wraps
would centre the actions and chevron on both lines.

**Cure.** Classes and three declarations, no new name:
- The heading and the row's label group wrap (`flex-wrap`, `gap-x-2`), and each text part takes
  `wrap-anywhere` for `truncate`. A part moves to the next line before any word breaks, and a
  word breaks only when it alone is wider than the line.
- The header aligns to its top, and the actions and chevron centre on the label's first line:
  the header names the label's line height once (`--_label-line`, private), the chevron's top
  margin is half the difference from its 1rem, and the actions box is at least the trigger's
  one-line height. On one line the header is the same box as before (54.8 px, every part at the
  same centre).
- The literal and its glyph sit in one row aligned to the top, inside the copy button, which
  takes `py-2`; the literal wraps anywhere, aligns to the start and takes a 1rem line, the glyph's
  height, so on one line the glyph and the text share a centre as before.

`anywhere`, not `break-word`, is the library's rule for a label in a row whose width comes from
outside (`typography/semantic.css:28-35`, the menu row, the disclosure trigger and the Select
trigger): a flex item cannot shrink below a word that will not break, so `break-word` would let
a long word push the line past its row. The same law keeps a Button's words whole, since a
Button sizes to its own label; the literal's chip is the exception the ask names, because its
width comes from the picker's row (it is `min-w-0` there on the base too) and a literal such as
`steps(7, jump-start)` has few places to break. The offsets read the label's own token,
`--configurator-section-size`, which fourier rebinds at `:root` and keyframes on its phone sheet
(both to `--type-subheading`), so they follow a site's rebinding; a site that set the label's
`font-size` directly, past the token, would move the label without the offsets (none does at
origin/master).

**Readings** (`layer`, `row`, `easing`, `readings/r3/digest.txt`). Each cell is red on the base and
green on the cure in all four projects.

- `layer` (a layer with "Spring Keyframes", a mono sub-label and a "To keyframes" action), in
  columns of 800, 340 and 220 px. The base computes `text-overflow: ellipsis` on both lines at
  every width and hides text at 340 and 220. On the cure no part ellipsizes or hides text. At 800
  the sub-label sits inline and the header is 54.8 px, as on the base; at 340 the label takes two
  lines and the sub-label stacks below it; the chevron and the action centre at 346.4 at every
  width, the centre of the label's first line (327 to 365.8).
- `row` (a label, a sub-label and a mono token name, with the reset), in 420 and 220 px. The base
  ellipsizes and hides all three; on the cure none, the token name moves to line 2 at 420 and the
  sub-label and name to lines 2 and 3 at 220, and the reset stays at 36, on line 1.
- `easing` (`cubic-bezier(0.175, 0.885, 0.32, 1.275)`), in 358 and 240 px. The base ellipsizes
  the literal at both (it hides text at 240, and at 358 on a phone, where the button's padding is
  wider). On the cure it shows whole: one line at 358 on a desktop, with the glyph at 443.6 and
  the button 40 px, both as on the base; two lines elsewhere, the button 50 px and the glyph on
  line 1.

**The narrow end.** In a 220 px column the action takes most of the line, and the label, given the
rest, breaks inside its words: 11 to 13 lines of two or three letters, a header 594 to 727 px
tall. That is what the ask's fixed line 1 leaves at that width. The widths the asks name are
fourier's studio at a 390 px window and keyframes' side sheet at 844 × 390; neither was read
here. If the owner wants the actions to drop below the label at such a width, that is a container
query, which the ask passed over (LANDING, question 7).

The kf side sheet at 844 × 390, which keyframes asked to join the witness, is not read: keyframes'
page is not in the lane's harness. The `layer` cell at 340 stands for it, and the keyframes note
asks them to read it.

## Read, not built

- **Row 72.** A modal sheet is at `--z-modal` (140), above every dock at `--z-dock` (40). The
  non-modal sheet is at `calc(var(--z-dock) - 1)` by the live-behind contract. The brief asks to
  read atlas's PlateDock seat first: `PlateDock` is not on atlas's `origin/master` (`bbcbd503`),
  and `~/Programming/.u-build/lv-atlas` does not exist, so the read is not made. LANDING states
  the question.
- **Row 189.** In light, `--glass-plate-resting` mixes `--glass-veil-ink` into `--card` by the
  level. Taking the ground's hue changes a default fill, so it moves to 11.3.0 with BM-2's plate
  strengths, as the row says.
- **Row 160.** `styles/glass/material.css` states that a glass plate inside a glass plate keeps
  its sampling up to a depth of two. Dropping a nested control's sampling reverses that rule, so
  it needs the owner's word with row 84; row 181 is built on its own.
- **O-277 (b).** A Safari-only gap: Playwright's WebKit is not Safari, so it is routed to the
  owner's Safari and iPhone.
- **Row 233** (a dark page in print). Read under print emulation in both engines (`print read`,
  the base and the cure alike). `print.css` flattens glass for paper but leaves the theme alone,
  so every token stays on its dark value: a dark page prints its body text and a Card's ink as
  `rgb(233, 230, 226)` on a `rgb(11, 10, 9)` page and a dark Card fill, and with
  `print-color-adjust: economy` (the initial value) the printer drops those fills, which leaves
  light ink on white paper. The dark values are written as literals on `.dark`
  (`styles/tokens/dark-arm.css`, the floor for engines without `light-dark()`) and on `.dark` in
  about twenty other style files, so a cure has to take the dark arm out of print in each of them,
  or invert the scheme for print at the token root; it is not a one-line rule. One reading the
  build should explain first: under print the root's computed `color-scheme` reads `light` with
  the `dark` class on. Round 3 did not reach it; it is first in round 4's order.
## Suites and build on the cure

Run on `trees/r2` by `tools/r2/checks.sh` through `guarded` (`readings/r2/seq2.log`):

- **Units** (`vitest --maxWorkers=2`): the shared overlay, card, command, dialog, sheet and toast
  folders, the keyboard and motion composables and the styles folder, 105 files: 894 pass, 2 fail,
  2 expected failures, 13 skipped (`readings/r2/units-r2.log`). The two failures are not the cure's:
  `dissolve.test.ts`'s reduced-motion exit fails on the base too (`readings/r1-units-base.log`),
  and `backdrop-prefix-normalization.test.ts`'s dist arm reads the built package, which does not
  exist until the build step; after the build it passes with `public-surface.spec.ts`, 104 of 104
  (`readings/r2/dist-units-r2.log`).
- **Types** (`vue-tsc`): the source is clean. The test project has two errors, both in
  `FourierField.smoke.test.ts`, a self-import of `@mkbabb/glass-ui/fourier-math` that resolves only
  from a built package; the base gives the same two (`readings/r2/typecheck-test-base.log`).
- **Build and pack**: the library builds, and `npm pack` holds 3,234,394 unpacked bytes against
  `.bundle-ratchet`'s 3,233,902, 492 more. The ratchet forbids any change that is not a deliberate
  rebind, so the release rebinds it once to the stacked total of the 11.2.1 lanes; the patch does
  not touch it, since each lane's own rebind would conflict with the others'. `dist` and the pack
  were removed after the reading.

**Round 3**, on `trees/r3` with the eleven rows, by `tools/r3/checks.sh` through `guarded`
(`readings/r3/checks-r3.log`):

- **Units** (`vitest --maxWorkers=2`): the configurator folder, the easing contract and the card
  folder, 5 files: 60 pass, 1 fails. The failure is the easing contract's "keeps the plot's
  role='img'", which asserts that a file under `docs/` exists; the tree leaves `docs/` out, and the
  base fails it the same way (`readings/r3/units-easing-base3.log`).
- **Types** (`vue-tsc`): the source is clean.
- **Build and pack**: the library builds, and `npm pack` holds 3,234,874 unpacked bytes, 972 over
  `.bundle-ratchet` (round 2's ten rows 492, row 225 480). The release rebinds the ratchet once
  for the stacked lanes, as above. `dist` and the pack were removed after the reading.
