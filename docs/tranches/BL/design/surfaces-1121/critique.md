# Surfaces for 11.2.1: critique

## Round 1 (critic, claude-opus-5-5, 2026-12-06 from 05:33)

Read in full: the brief as the task restates it; TOTALITY.md's surfaces-1121 entries (lines 329, 1140, 1169, 1274, 1545, 1564, 1595); RELEASE-TRAIN.md's rows 72, 80 to 84, 160, 181, 185 and 189; RELEASE-TRAIN-PLACEMENT.md's rows 225 to 233; RELEASE-TRAIN-ATLAS-1204.md's row 251; LANDING.md, ROOT.md, SITES.md and CHANGELOG.md; all ten row patches and `cure.patch`; the lane's harness (`tools/harness/s1.ts`, `s1.spec.ts`, `s1.config.ts`), `tools/ssr/` and its readings. The source each patch touches on `24cb192d1`: `focus-return.ts`, `DialogContent.vue` and `SheetContent.vue` (the logical-close handoff), `CardHeader.vue`, `useScrollTrigger.ts`, `card/scroll.css`, `card/styles.css`, `Card.vue`, `configurator/styles.css`, `Toaster.vue`, `useKeyboardShortcuts.ts`, `_shared/overlay/shortcuts.ts`, `ladder-undershadow.css`, `tokens/glass.css`, `surface-axis.css`, `a11y-overrides.css` and `typography/semantic.css`; reka-ui 2.10.1's FocusScope and DialogContentNonModal. The current `cure.patch` of reduced-1121 (`ffc6d214`), menus-1121 (`2305cac2`) and sheets-1121 (`3f2edd4a`); controls-1121 has none. Consumers, each at its origin/master: value.js (`b447e4304`: `PaneHeader.vue`, `ColorPicker.vue`, `picker/header.css`, `App.vue`), keyframes (`fae4b7c4`), fourier (`8fa4188`: `EquationView.vue`, `App.vue`), daraksha (`2ae018b`), atlas (`sci-report` `bbcbd503`: `GalleryCard.vue`), Home Assistant (`a820751bb`) and gaggle (`648b2b05`), the last two with no glass-ui dependency.

The base: release/11.2.0's log read at the start and again at 06:07, head `24cb192d1` (11.2.0-rc.5), no `v11.2.0` tag. Trees: `git archive` of that head without `docs/`, each its own git root with `node_modules` a link: `trees/critic-base` and `trees/critic-cure` (`cure.patch` applied). The critic's cells are in `tools/critic-r1/` (`c1.ts`, `c1.spec.ts`, `run.sh`, `seq.sh`), run beside the lane's own cells in every run, and its readings are in `readings/critic-r1/`. Nothing was staged or committed, and no branch was touched.

### Verdict: holds after fixes

Six rows hold as LANDING says: the server render, the non-modal focus, O-100, 80, 227 and 181. The lane's own cells are red on the base and green on the cure in all four projects, the rows applied in order give `cure.patch` exactly, and the cure stacks over the three other lanes. Four rows LANDING marks ready alone do not hold. O-213 swaps one overflow for another. Row 83 breaks `shrink` when it changes after mount. Row 82 still jumps for a title on two lines, and ROOT's Reduce Motion claim for it is false. Row 185 keeps a rule that cannot fire, and three of the lane's lines say it does. Two notes in SITES tell value.js and atlas things that are not so.

### Blocking

**1. O-213: a studio in a grid track or flex row narrower than 20rem now runs past it.**
- The base's floor, `min-inline-size: min(20rem, 100%)`, had two jobs. Its comment named the second: "so the floor can still fall below itself inside a phone-width column". The cure keeps the first (a 20rem floor beside a wide sibling) and fixes fourier's block column. It drops the second. ROOT says "the floor still holds where it was written for", and nothing in the record names the loss.
- Read (`c1.spec.ts`, "narrow", a 288 px column, no margins), the same in all four projects:
  - Flex row, implicit grid track and `1fr` track: the base studio is 288 wide, inside the column. The cure studio is 320 wide and runs 32 px past it.
  - Block column and flex column: 288 on both trees.
- With 16 px margins in the same 288 px column:
  - Block and flex columns: the cure fixes them (256, inside); the base was 288 at 16 to 304.
  - Row and grid: the base runs 32 px past the column's inner edge, and the cure runs 64 px past it.
- A candidate, read by injecting one rule (`fix=1`): `max-inline-size: 100%` beside the cure's `contain-intrinsic-inline-size`.
  - It brings the 288 px flex row back to 288 in both engines.
  - It keeps 320 beside a wide sibling at 600 and keeps fourier's 313 in a 345 px block or flex column.
  - It does not recover a grid track: still 320 in 288.
- Owed: a floor that holds the grid track as well, or LANDING states the trade as a question with the options and the lane's recommendation, and ROOT's sentence is corrected. Either way, a witness at 288 in a flex row and a grid track belongs beside the 345 one.

**2. Row 83: a header that is given `shrink` after it mounts never condenses.**
- On the base the trigger is armed for every header. Its source follows `shrink` through `scrollRoot`, and `useScrollTrigger` re-attaches when the source changes (`useScrollTrigger.ts:303-307`). So `:shrink="isPhone"` works. The cure arms the trigger only if `props.shrink` is true during setup.
- Read (`c1.spec.ts`, "shrink-late": a stuck header mounted without `shrink`, given it, then its host scrolled to 120). The base condenses (`data-condensed="true"`) and the cure does not (`"false"`), in all four projects.
- The other direction, read in the code and not witnessed: a header mounted with `shrink` that loses it keeps its trigger, whose source becomes null, so it listens to the window. That listening is what the row exists to remove.
- The comment and the CHANGELOG ("takes it on its next mount") state the regression; they do not cure it. Owed: arm and disarm with the prop. For example, the header listens on its host through `useEventListener(scrollRoot, "scroll", ...)`, which adds nothing for a null target, and applies the 20/12 band itself. Or the trigger stays armed and is given a source that is never the window. Add shrink-late as a witness beside `card listen`.

**3. Row 82: the shift models a one-line title, and the Reduce Motion arm it relies on never applies.**
- `--_title-shift` is the padding given up plus half of one line's height change. A title on two lines moves by the padding plus a whole line's change, so the cure leaves the second half as a jump. Card titles wrap: `overflow-wrap: anywhere`, and at 390 a short phrase in a narrow card takes two lines.
- Read (`c1.spec.ts`, "two-line": "Readings for the week" in a 300 px card, two lines before and after the condense):
  - Base: one jump of 14.6 px at 390 and 16.2 at 1440, where the base header also flips on every frame (see O-100 below).
  - Cure: a first-frame step of 5.3 at 390 and 6.1 at 1440, in both engines, then a glide.
- The header already flips the state in script (`onCross`). Reading the title's centre before and after the flip and setting the shift from that would cover any line count, a `size="sm"` card and a site's own padding. It would also remove the second copy of the 2.058 and 1.618 rungs.
- ROOT says "The glide is still `animation: none` under Reduce Motion, as before", and the CHANGELOG says the title "still changes without the glide". Neither is so:
  - The reduced rule `.card-header--shrink[data-shrink-glide] > [data-slot="card-title"]` is (0,3,0). The glide rules it should cancel are (0,4,0) in the same layer, so they win.
  - Under Reduce Motion the title runs `card-title-condense` on the reduced-motion layer's 0.01 ms clock, on both trees, in both engines ("probe reduce-glide": `card-title-condense/1e-05s/1`).
  - WebKit paints the first keyframe for a frame. On the cure, with a two-line title, the centre reads 77.1 and then 67.8 at 390, and 88.3 and then 78.1 at 1440. Chromium painted it once in two runs at 390.
  - On the base that frame is a scale only. The row adds its translate to it.
- Owed: the shift measured, or the claim narrowed to one-line titles and the two-line case routed. Also owed: a reduced rule that wins (it needs the glide rules' own compound), with the two-line and Reduce Motion cells as witnesses. Under Reduce Motion the condense is still a cut on both trees. That is the same owner's law that keeps O-326's "at once" out of the row, so name it for the reduced lane if this row does not take it.

**4. Row 185: the rule the cure keeps cannot fire, and three of the lane's lines say it does.**
- The cure re-keys the lift to `.card[role="option"]:has(:focus-visible)`. A selectable Card is the option: it takes focus itself (`Card.vue:66-69`: role, tabindex, aria-selected). `:has()` reads only descendants, and an option's content is presentational under ARIA, so in a valid composition nothing inside it takes focus.
- Read (`c1.spec.ts`, "option"):
  - Tab onto a selectable Card: it matches `.card[role=option]:has(:focus-visible)` false, and `--card-cast-rung` stays at the resting rung, on both trees and in both engines.
  - Tab to a button inside a resting Card: the base rung lifts (`0 8px 24px`) and the cure stays resting. That is the row's intent. This part was read in Chromium only, since WebKit's Tab does not reach a button.
- The lane's witness logged `option:box-shadow` on both trees and ROOT reads it as "the selectable Card runs its lift on both". That transition is the option's own focus glow (`.card.glass-resting[role="option"][data-shadow]:focus-visible`), which the patch does not touch.
- Owed: delete the descendant-focus rule and its comment rather than re-key it. Correct ROOT's reading, the CHANGELOG line ("Only a selectable Card lifts when something inside it takes keyboard focus") and the matching bullet in SITES' note to every site.

**5. SITES: two notes state things that are not so.**
- value.js. "The picker's shrinking header now glides its title into place." The picker's title is a ColorSpaceSelector, not a CardTitle, and value.js's own `picker/header.css:5-13` says glass's card-title step cannot reach it. Row 82's rules select `> [data-slot="card-title"]`, so nothing changes there. value.js's pane headers are CardHeaders, but they are seated and never condense (`PaneHeader.vue:10-11`). The scroll-anchoring paragraph and the toast paragraph stand.
- atlas. "Would you try `glass-opaque` on the dark cards ... It sets the same level and tint":
  - `.glass-opaque` sets the level, and with row 181 the blur. `--glass-tint-strength` is not in glass's source, so the tint half is not so.
  - The cards are frosted in light by atlas's own rule (`.dark .dash-card`, `GalleryCard.vue:163-170`). A class cannot be worn in dark only without a binding.
  - The note should give what works inside their dark rule: `backdrop-filter: none` beside the level.
- The note to every site carries row 185's false bullet (item 4).

### What holds

- **The server render.** On the base, `useEventListener(window, ...)` throws on a server. The string-first form uses VueUse's `defaultWindow`. The cure's unit is red on the base and green on the cure (my reruns: `readings/critic-r1/units-*.log`). The lane's node render with no DOM is the real witness (see should-fix 1).
- **The non-modal focus return.** "focus outside" (Dialog and Sheet, with and without Reduce Motion) goes `outside` then `opener` on the base and stays `outside` on the cure in all four projects. Escape from inside (modal and non-modal) and the plate's own close button (my "close-button" cells) end on the opener on both trees in both engines. The rule matches reka's own non-modal behaviour and the logical-close handoff's predicate. The other lanes' Dialog and Sheet hunks (menus' outside-press window, sheets' wheel binding) do not touch it.
- **O-100.** "card anchor" moves `scrollTop` across the band on the base (20 to 4–6, 10 to 24–26) and not on the cure, in all four projects. My two-line cell shows the same cause at its worst: on the base at 1440 the header flips between condensed and released on every frame in both engines (centre 94.4, 78.2, 94.4, ...). The cure holds it still.
- **Row 80.** bottom-right, bottom-left and bottom-center sit on the bottom edge at 390 (bottom 828 of 844, inside 16 to 374) and keep their place at 1440, in both engines. top-right stays at the top. The base puts every bottom position at the top at 390.
- **Row 227.** The truncated heading is one line with `nowrap` on the cure and wraps to 292 to 633 px on the base, in all four projects.
- **Row 181.** `glass-opaque` on the rung, around it and on the detached Configurator's regions: `blur(20px) saturate(1.5)` on the base and `none` on the cure, in light (lane cell) and in dark (my "opaque dark" cell), in all four projects. A live `.glass-floating` keeps its blur.
- **The cut.**
  - Every sha256 in LANDING matches.
  - Each row applies alone on the base, and the ten in LANDING's order give `cure.patch` exactly.
  - 82 and O-100 apply in either order.
  - The cure applies with all three other lanes' current patches applied.
  - No row adds a public name (`--_title-shift` is private).
  - Each built row has its CHANGELOG line.
  - The four record files and my tools pass the register lint.
- **The owner's questions.** Each is stated in one line with options and a recommendation. Their facts check: `r64c.patch` (`c69c8c52`) applies on `24cb192d1`, `aa34d832c` is the material provenance commit, PlateDock is not on atlas's origin/master, and the live line's folder is gone.

### Should fix (not blocking)

1. **The server render leaves a barrier behind.** Vue runs an immediate watch during a server render and never disposes the component's scope there. Read (node, no DOM, a probe beside an open Dialog over three renders): raised 3, released 0. So each server render of an open Dialog or Sheet leaves one barrier in the process-wide registry. Raising no barrier where there is no window, in `useModalShortcutBarrier`, is the fuller root: the registry is then never created on a server, and line 351 is never reached there. The shipped unit deletes `window` after VueUse has already captured `defaultWindow`, so it does not model a server. Ship the lane's node render test (`tools/ssr/ssr-node.test.ts`) as the unit.
2. **Row 181's other opaque escape.** Card's opaque tier (`[data-surface="opaque"]`, `surface-axis.css:82`) sets level 0, but a rung inside it still computes `blur(20px) saturate(1.5)` on the cure ("probe undersurface", all four projects). The row names Card's opaque tier among its surfaces. The same five-token re-point belongs there, or ROOT says why not.
3. **Row 227's other effect.** `text-wrap-mode` inherits. A heading or body line inside a `nowrap` parent used to wrap because the shorthand reset it, and now it keeps the parent's `nowrap`. The CHANGELOG line should say so beside the truncate case.
4. **The non-modal rule is now written twice.** The logical-close handoff in `DialogContent.vue:246` and `SheetContent.vue:363` and the new line in `returnFocusQuietly` read the same predicate (focus on `<body>` or inside the plate). One helper beside `holdsFocus` would hold it.
5. **WebKit's Tab does not reach a button.** The lane's "card press" option arm and my "option" cell's resting arm are therefore Chromium readings in that part.

### Row by row

| row | state after round 1 | reason |
| --- | --- | --- |
| server render | holds | should-fix 1 (the barrier, the unit) |
| non-modal focus | holds | should-fix 4 |
| 83 | does not hold | blocking 2 |
| 82 | does not hold | blocking 3; SITES blocking 5 |
| O-100 | holds | |
| O-213 | does not hold | blocking 1 |
| 80 | holds | |
| 227 | holds | should-fix 3 |
| 181 | holds | should-fix 2; SITES blocking 5 |
| 185 | does not hold | blocking 4 |
| 64 (c), 218 (a), GL-18 N1, 72 | questions, as LANDING states | |
| 189, 160, O-277 (b) | routed, reasons read and agreed | |
| 66, 69, 73, 74, 78, 79, 81, 84, 170, 225, 229 to 233, 251, G-C1-6 | not reached | to round 2 as LANDING orders them |

### What the critic ran, and what it did not

- The lane's 22 cells and the critic's cells together, on both trees, in `chromium-phone`, `webkit-phone`, `chromium-desktop` and `webkit-desktop` (390 × 844 touch and 1440 × 900), one worker, headless, through `guarded` (WebKit through `guarded --exclusive webkit`): `readings/critic-r1/{base,cure}-*.log`, the sequence in `seq.log`. The probe cells were added before the desktop runs. The phone runs of the probes and the two extra toast cells are in `probe-*.log`.
- The lane's cells on the base: 13 red at 390 and 12 at 1440 in each engine (the bottom toast passes at 1440), all green on the cure. The critic's cells read as given above.
- The cure's two new units on both trees (`units-critic-*.log`), and a node probe of server-render scope disposal.
- Not run: the full unit suite, `vue-tsc` and the library build and pack. The lane's readings for those (`r1-units-*.log`, `r1-typecheck-*.log`, `r1-heavy.log`) were read, not repeated. Not read: Safari, an iPhone and Firefox, which the lane names and routes.

### Machine and deletions

Every run went through `guarded`. None was refused or stopped; WebKit waited on its lock twice. The zone warning was the standing ARMED notice (inuse in the tens of thousands), and the free disk was 104 GB. The removal of the critic's own scratch was refused twice by the session's safety check, so it is still here and nothing was logged to `DELETED.tsv`: `trees/critic-base` (29,068 K), `trees/critic-cure` (29,048 K; it also holds the node probe and `critic-ssr.config.ts`), `cache/vite-critic-base` and `cache/vite-critic-cure` (10,616 K each). The lane's own `trees/base`, `trees/work` and two caches are still here for the same reason. Removing all eight loses nothing: the readings are in `readings/` and `readings/critic-r1/`.

## Round 2 (critic, claude-opus-5-5, 2026-12-06 from 06:49)

Read in full: the brief as the task restates it; round 1's critique; round 2's LANDING.md, ROOT.md, SITES.md and CHANGELOG.md; all ten row patches and `cure.patch`; the lane's round 2 harness (`tools/r2/`) and its readings (`readings/r2/`: the base, cure, iso82 and extra runs, the units, typecheck and pack logs). The source each patch touches on `24cb192d1`, and beside it: `scrollReader.ts`, `useScrollTrigger.ts`, `Surface.vue`, `DialogContent.vue`'s logical-close handoff, `class-names.ts`, `veil.css`, `ladder.css`, `deep.css`, `tokens/glass.css`, `control-surfaces.css`, `field/control.css`, the dock's `shell.css` and `adaptive-legibility.css`, and `material.css`. The other lanes' `cure.patch` at reduced-1121 `5e8352d0`, menus-1121 `2305cac2`, sheets-1121 `3f2edd4a`, controls-1121 `ab366c3b` and demo-site `7268fc8a`, and reduced-1121's LANDING. Consumers at origin/master: fourier (`8fa4188`: `GalleryCard.vue`, `GalleryDraftsSection.vue`, `EquationView.vue`, `VisualizationView.vue`, its gallery e2e), value.js (`b447e4304`), keyframes (`fae4b7c4`), daraksha (`2ae018b`) and atlas (`sci-report` `bbcbd503`: `dashboards/home/gallery/components/GalleryCard.vue`). PlateDock is on no origin branch of atlas.

The base: release/11.2.0's log read at 06:49 and again at 07:18, head `24cb192d1` (11.2.0-rc.5), no `v11.2.0` tag. Trees: `git archive` of that head without `docs/`, each its own git root with `node_modules` a link. `trees/critic2-base`; `trees/critic2-cure` (`cure.patch`); `trees/critic2-seq` (the ten rows in LANDING's order, then the four other lanes); and `trees/critic2-stack` (the four other lanes, then `cure.patch`). The critic's cells are in `tools/critic-r2/` (`c2.ts`, `c2.spec.ts`, `run.sh`, `seq.sh`, `units.sh`). They ran beside the lane's `s1`, round 1's `c1` and round 2's `r2` cells in every run. The readings are in `readings/critic-r2/`, with the per-cell matrix in `matrix.txt`. Nothing was staged or committed, and no branch was touched.

### Verdict: holds after fixes

The ten patches do what they say at their roots. Every lane witness is red on the base and green on the cure in all four projects, as ROOT states. The bottom toasts are red on the base at 390 only, and row 185's keyboard cell fails on both trees in WebKit. The cure also stacks in both orders with the four other 11.2.1 lanes. Two blocking items remain, both about what the record and the site notes say:
- Row 185 removes a focus lift that fourier composes and names in its code, and nothing in the record says so.
- Row 181's record says the cure reaches more glass than it does, and the note to fourier repeats it.

Neither needs a code change unless the owner wants one.

### Blocking

**1. Row 185: fourier's gallery card loses the lift it names, and the record is silent.**
- fourier's `GalleryCard.vue` (line 97) lists its focus channels: "focus is the producer's ring on the open button (and Card's own `:has(:focus-visible)` rung)". The card is `<Card surface="opaque">`. Its one action is a button stretched over the whole card (`.card-open::after`, `inset: 0`).
- Read with c2 "stretch", that composition with an opaque and a glass Card, light and dark. The stretched button takes keyboard focus (`:focus-visible` true in every cell):
  - base: `--card-cast-rung` goes from `0 4px 20px` to `0 8px 24px`, in 16 of 16 readings across the four projects;
  - cure: the rung stays at `0 4px 20px`, in 16 of 16.
- The row asks this only of "a resting, non-interactive Card". A Card whose face is one action is interactive by composition, and the library cannot see that. Deleting the rule is still the parsimonious cure, but ROOT, LANDING and the fourier note never name this case, and fourier's comment goes stale.
- Owed:
  - ROOT names the case.
  - The fourier note says the card's shadow no longer lifts when its open button takes keyboard focus. It gives the one rule that keeps the lift on their side: `.gallery-card:has(.card-open:focus-visible) { --card-cast-rung: var(--glass-shadow-floating); }`. Their drafts' hover already writes that token (`GalleryDraftsSection.vue:28`).
  - If the owner wants the library to keep the lift for such cards, that is a question for LANDING, not a build.

**2. Row 181: three claims reach further than the cure.**
- The claims:
  - ROOT: "the plate, and every rung inside it, samples nothing".
  - The CHANGELOG: "A rung on or inside a `glass-opaque` plate or Card's opaque tier ... now computes `backdrop-filter: none`".
  - The fourier note: "no longer blur what is behind them, and neither does any glass inside them".
- Read with c2 "inside", pieces inside a `glass-floating glass-opaque` plate and inside a Card with `surface="opaque"`. Light and dark, all four projects. The control pieces were read at 1440 in both engines (`inside2-*.log`).
  - A rung (`glass-floating`): `blur(20px) saturate(1.5)` on the base, `none` on the cure. This holds.
  - A deep rung (`glass-floating glass-deep`): `blur(0px) saturate(1.71)` (1.8 in dark) on both trees, in both scopes. `.glass-deep` declares the five tokens again on itself (`deep.css:106-110`), over the inherited `none`.
  - `.control-surface` (SelectTrigger, ToggleGroupItem) and `.input-pill` (CommandInput): `blur(14px) saturate(1.5)` behind an opaque fill on both trees. `--control-surface-blur` is resolved at `:root` (`tokens/glass.css:264`), so the scope never reaches it.
  - fourier's PlotToolsDock sits inside its studio. `.glass-dock` composes `--glass-blur-resting` again on itself (`shell.css:51-58`), so at level 0 it is `blur(0) saturate(1.2)` on both trees. This was read in the source and not witnessed.
- Owed: narrow the three sentences to what holds (the plate, and the rungs that read the five tokens inside it). The other route is to extend the cure to the deep rung and the control register. That reaches row 160's ground (a nested control's sampling) and is the owner's call. The fourier sentence changes either way.

### Should fix (not blocking)

1. **O-213: question 5's second option is dominated.** The base floor plus one line, `contain-intrinsic-inline-size: 20rem` (c2 "floor-a", read on the cure tree over its own rules), equals the base in every floor case. It also cures the base's 0 px collapse beside a `1fr` track. Read in Chromium at 390 and 1440, and in WebKit at 390 on the stacked tree:

   | the studio's column | base | built floor | floor-a |
   | --- | --- | --- | --- |
   | block or flex column, 345, 16 px margins | 320, 7 past | 313 | 320, 7 past |
   | block or flex column, 288, 16 px margins | 288, 32 past | 256 | 288, 32 past |
   | flex row or column, 288 | 288 | 288 | 288 |
   | `auto` or `1fr` grid track, 288 | 288 | 320, 32 past | 288 |
   | row or grid, 288, 16 px margins | 288, 32 past | row 288, grid 320 (32 and 64 past) | 288, 32 past |
   | beside a wide sibling, row or `auto` track beside `1fr`, 600 | row 320, grid 0 | 320 | 320 |

   So the choice is the built floor (fixes the margins case the brief names, gives up narrow content-sized tracks) or floor-a (leaves nothing worse than rc.5, leaves the margins case to the site). Question 5 should offer floor-a in place of the bare base floor. fourier's live page needs neither, since it pads its host.
2. **Row 181's other pieces: the search bar and the capsule track.** Inside an opaque plate, `.input-bar` (fill alpha 0.18, 0.22 in dark) goes from `blur(20px)` to `none`, and `.glass-capsule-track` (alpha 0.1) goes from `blur(14px)` to `none`. Their fills are translucent and do not read the level. Over the plate's own flat fill nothing changes on screen. Over an image or a plot inside the plate, their frost goes. ROOT should say so in a line.
3. **Row 82: a reversal mid-glide still steps in size.** In c2 "reverse", a release lands three frames into a condense. The title's centre glides on the cure: its largest step is 0.1 to 0.9 px, where the base jumps 14.6 to 16.2. But its box grows 20.4 to 24.6 px in one frame on both trees. The scale keyframes start from the fixed 1.272 and 0.786, not from the size the title stood at. The shift is measured; the scale is not. This was already on the base. Name it, or read the title's height at the flip beside its centre.
4. **The Reduce Motion route for row 82 has no taker.** It is written in this lane's LANDING only. reduced-1121's LANDING (cure `5e8352d0`) does not carry it. Hand it to that lane in its records.
5. **LANDING's fetch sentence.** "The fetch did not complete: `FETCH_HEAD` is unchanged since 00:35" is not so.
   - The release worktree keeps its own `FETCH_HEAD` (`.git/worktrees/-glass-release-1120/FETCH_HEAD`). It was written at 06:47 and lists every branch of origin. The 00:35 file is the main checkout's.
   - No remote ref moved: `origin/release/11.2.0`'s reflog was last updated by a push at 2026-12-05 23:33:20. So "nothing in that worktree moved" stands.
   - Correct the first sentence.

### What holds

- **The server render.**
  - The cure's server unit is red on the base (both cases, `ReferenceError`) and green on the cure.
  - With the barrier's `typeof window` guard taken out of the cure, the second case fails (`units-mutant-no-guard.log`), so the unit bites the fuller root.
  - The lane's node render with no DOM: the base throws on the four open cases, and the cure renders all eight (`ssr-node-critic2-*.log`).
- **The non-modal focus.**
  - The lane's cells read as ROOT says.
  - A new guard, c2 "menu-close": a Dialog closed by a menu item inside it ends on its opener, modal and non-modal, on both trees, in all four projects. The menu item is portaled outside the plate. The Dialog's logical-close handoff (`DialogContent.vue:241-249`) already reads the cure's predicate, so the two now agree.
- **Row 83.**
  - The new unit: 4 of 4 on the cure, 3 red on the base.
  - c2 "toggle" turns `shrink` off and on twice, then scrolls to 120. The base adds 2 page listeners and the cure 0. Both trees keep one live host listener and condense.
- **Row 82.** The two-line, title glide and reduce cells read as ROOT says in all four projects. Under Reduce Motion the cure names no animation on the title in any frame.
- **O-100 and row 80.** As ROOT says. The toast viewport's `top-0` and `top-auto` both survive `cn()` (no bucket for them), and stylesheet order puts `top-auto` last. That is the same reliance the base's `sm:top-auto` had.
- **Row 227.**
  - c2 "nowrap": a `text-body` and a `text-heading` line inside a 200 px `nowrap` box wrap on the base (4 and 6 lines) and stay on one line on the cure, in all four projects. That is the CHANGELOG's second sentence.
  - No glass component puts those utilities inside `nowrap` or `truncate`.
- **Row 181**, for the plate and the five-token rungs inside it: the `opaque`, `opaque dark` and `tier` cells read as ROOT says.
- **O-213's built floor.**
  - The lane's `floor` cells read as ROOT's table in all four projects.
  - Only fourier composes the shell. No `<Configurator>` appears in value.js, keyframes, daraksha or atlas.
- **The cut.**
  - Every sha256 in LANDING matches.
  - Each row but 82 applies alone, and 82 applies over 83.
  - The ten rows in LANDING's order give `cure.patch` byte for byte.
  - With the four other lanes the cure applies in both orders, and demo-site's patch applies after all five.
  - On the stacked tree (WebKit at 390, Chromium at 1440) the failing cells are exactly the cure's own.
- **Semver.** No row adds a public name (`--_title-shift` is private).
- **The questions.**
  - `r64c.patch` (`c69c8c52`) still applies on `24cb192d1`.
  - `aa34d832c` is the material provenance commit.
  - PlateDock is on no atlas origin branch, and `~/Programming/.u-build/lv-atlas` does not exist.
- **Lint.** The four record files and the critic's tools pass the register lint.

### Row by row

| row | state after round 2 | reason |
| --- | --- | --- |
| server render | holds | |
| non-modal focus | holds | |
| 83 | holds | |
| 82 | holds | should-fix 3 and 4 |
| O-100 | holds | |
| O-213 | the owner's ruling | should-fix 1 (question 5's options) |
| 80 | holds | |
| 227 | holds | |
| 181 | holds in code; the record does not | blocking 2, should-fix 2 |
| 185 | holds in code; the record does not | blocking 1 |
| 64 (c), 218 (a), GL-18 N1, 72 | questions, as LANDING states them | |
| 189, 160, O-277 (b), 225, 233 | routed, reasons read and agreed | |
| 66, 69, 73, 74, 78, 79, 81, 84, 170, 229 to 232, 251, O-388, G-C1-6 | not reached | to round 3 as LANDING orders them |

### What the critic ran, and what it did not

- Ran:
  - The lane's cells, round 1's critic cells and the critic's own cells together, on the base and the cure. Four projects (`webkit-phone`, `webkit-desktop`, `chromium-phone` and `chromium-desktop`; 390 × 844 touch and 1440 × 900), from 07:02 to 07:14 (`seq.log`).
  - The stacked tree in `webkit-phone` and `chromium-desktop`.
  - The `inside` cell again with the control pieces, at 1440 in both engines.
  - Every run was one worker, headless, through `guarded`, with WebKit through `guarded --exclusive webkit`.
  - The cure's two new unit files on both trees and on the mutant, and the node render on both trees, each through `guarded --light`.
- Not run: the full unit suite, `vue-tsc`, and the library build and pack. The lane's readings for those were read, not repeated. Safari, an iPhone and Firefox were not read; the lane names and routes them.

### Machine and deletions

No run was refused or stopped. WebKit waited on its lock four times. The zone read 101,588 elements at 07:17, and the disk had 102 GB free. The removal of the critic's own trees and caches was refused by the session's safety check, twice, so they are still here and nothing was logged to `DELETED.tsv`: `trees/critic2-base` (29,124 K), `trees/critic2-cure` (29,204 K), `trees/critic2-seq` (29,164 K), `trees/critic2-stack` (29,288 K), `cache/vite-critic2-base`, `-cure` and `-stack` (10,616 K each) and three empty vitest caches. Removing them loses nothing, since the readings are in `readings/critic-r2/`. Round 1's critic trees (`trees/critic-base`, `trees/critic-cure` and their two Vite caches) are not this seat's and are left for the driver.

## Round 3 (critic, claude-opus-5-5, 2026-12-06 from 07:41)

Read in full: the brief as the task restates it; rounds 1 and 2 of this critique; round 3's LANDING.md, ROOT.md, SITES.md and CHANGELOG.md; all eleven row patches and `cure.patch`; round 3's harness (`tools/r3/`) and its readings (`readings/r3/`). On `24cb192d1`, the source row 225 touches, and beside it: Button's rule (`button/styles.css`) and `useBarShape.ts`, the line law (`typography/semantic.css:20-40`), `badge/index.ts`, EasingPicker's controls row and literal logic, and the section tokens. Row 225's asks: RELEASE-TRAIN-PLACEMENT.md row 225, and O-77, O-77a, O-89 and O-138 in `BL/audit/INBOUND.md`, with the two 844 × 390 frames O-138 cites (value.js `docs/tranches/X/realization/keyframes-design-frames/`). The other lanes' `cure.patch`: reduced-1121 `5e8352d0`, menus-1121 `2305cac2`, sheets-1121 `3f2edd4a`, controls-1121 `528fbe8a`, demo-site `16bac576`, dock-1112 `03246fb4`, and the dwell fold (`dock-linger`, `12642144`). Consumers at origin/master:
- keyframes (`fae4b7c4`): `SpringPhysicsFacet.vue`, `SequenceTimeline.vue`, `MatrixEditor.vue`, `KeyframesStringControls.vue`, `ControlsPaneWrapper.vue` and `.css`, `EasingSidebar.vue`, `ChannelOptions.vue`.
- fourier (`8fa4188`): `FunctionInput.vue`, `BasisSelector.vue`, `ContourSettings.vue`.
- value.js (`b447e4304`), daraksha (`2ae018b`) and atlas (`sci-report` `bbcbd503`), for the three components row 225 touches.

The base: release/11.2.0's log read at 07:41, head `24cb192d1` (11.2.0-rc.5), no `v11.2.0` tag. Trees (`tools/mktree.sh`): `trees/critic3-base`, `trees/critic3-cure` (the eleven rows applied in LANDING's order, one commit each) and `trees/critic3-stack`. The critic's cells are `tools/critic-r3/c3.ts` and `c3.spec.ts` (with `run.sh`, `seq.sh` and `digest.py`). They ran beside the lane's round 3 cells (`r3`) in every run. The readings are in `readings/critic-r3/`: every cell by tree and project in `digest.txt`, and the applies in `stack.log`. Nothing was staged or committed, and no branch was touched.

### Verdict: holds after fixes

The ten rows round 2 left are byte for byte as round 2's critic read them, on an unchanged base. Round 3's record changes for rows 181 and 185 now say what the code does. Row 225's seven cells are red on the base and green on the cure in all four projects, as ROOT says. Row 225 does not hold as LANDING states it, for three reasons:
- At the site its riders name, it breaks a title a letter a line, and question 7 says no site was read at that width.
- It unhides a chip keyframes hides.
- It breaks the picker's one-height rule with a step at once.

None of the three is in the record.

### Blocking

**1. Row 225: at keyframes' side sheet, the width O-138 names, the title breaks a letter a line, and question 7 rests on "no site was read at that width".**
- O-138 is one of the row's riders. It names keyframes' side sheet at 844 × 390 ("Ph…" beside "To keyframes", "Stag…" beside "Reel"). That sheet rests at PEEK, 0.36 of 844 = 304 px (`ControlsPaneWrapper.vue:665-676`; the frame shows 300). Its layer header is about 260 px wide, 220 of it content. ROOT says the lane's 340 px cell "stands for it". The 220 cell is the nearer one, and LANDING's question 7 says "no site was read at that width".
- Read with c3 "kf": a ConfiguratorLayer alone in a 260 px column, the viewport set to 844 × 390 in the phone projects, in all four projects. "1440" is the desktop projects; "touch" is the phone projects, where the action is 44 px tall.
  - "Physics" beside "Bake to keyframes" with its glyph (the Spring header at `fae4b7c4`):
    - Base: the label's track is 11 px at 1440 and 0 at touch, and the label ellipsizes.
    - Cure: one letter a line (P/h/y/s/i/c/s), and the header is 287.8 px tall where it was 54.8. At 1440 the letters run past their 11 px track. At touch the track is 0 px and the letters overlap the 197.7 × 44 action.
  - "Physics" beside "To keyframes" (the frame's header): Physi/cs in Chromium at 1440, Phys/ics in WebKit at 1440, and Phy/sics at touch.
  - "Stagger" beside "Reel" and a reset: Stagge/r, Stagg/er, and Sta/gge/r at touch (132.5 px).
  - "Spring Keyframes" beside "To keyframes": four to six lines (Sprin/g/Keyfr/ames), 171 to 249 px tall.
  - "Transform matrix" beside one icon breaks at its space on both trees and stays whole. The upright phone sheet (a 358 px header at the subheading rung) is one line, 46.5 px, on both trees.
- The library has ruled on this case:
  - The line law (`typography/semantic.css:20-40`) gives a label `anywhere` only in a row whose width it gets whole, so that it "gives up only a word wider than the whole row". It keeps Buttons whole because "a squeezed row could narrow them to a letter a line".
  - Badge dropped `wrap-anywhere` for "Paid" rendering as "P/ai/d" (`badge/index.ts:22-24`).
  - ROOT cites the law for the header. But in the header the actions' `auto` track takes its max-content first, and the label's `minmax(0, 1fr)` track gets what is left. So the label gives up words that fit the row.
- The lane's criteria cannot see this case. `hidden` cannot fail on the cure, where nothing clips. c3 "overlap" reads the lane's own layer case: at 220, in both touch projects, the letters run past an 18.6 px track.
- A candidate, read by injecting one rule set on the cure (`fix=1`). The label takes `break-word`, its track `minmax(min-content, 1fr)` and the actions' track `minmax(0, auto)`.
  - It keeps every label whole: "Physics" and "Stagger" on one line in a 54.8 px header, and Spring/Keyframes at the space.
  - But the action then wraps its own words, and its "keyframes" clips inside the button in 6 of the 24 readings.
  - So at 220 px the ask's three conditions (no ellipsis, the actions on line 1, the label breaking a word only as a last resort) cannot all hold. That is question 7, now with a site behind it.
- Owed:
  - ROOT and LANDING name keyframes' resting side sheet as the narrow end, with these readings.
  - Question 7 is restated with them. The options: as built (a letter a line beside "Bake to keyframes", over the action on touch); the actions drop below the label at such a width; or the label's track floors at its longest word and the actions give way, which needs a floor for the action's own longest word.
  - The recommendation is made again on the reading.
  - A cell at the side sheet's header width joins the witness set, with an overlap and past-the-track criterion.
  - The keyframes note says what they will see at PEEK. Row 225's state is "ships on question 7", not "in review".

**2. Row 225: keyframes' desktop easing sidebar shows the literal chip it hides.**
- keyframes hides the chip at 1024 px and wider: `.easing-sidebar :deep([data-slot="easing-controls"] > button:has(> code)) { display: none; }` (`EasingSidebar.vue:369-371`). The cure moves the `code` into a span, so `> code` no longer matches.
- Read with c3 "kfhide", that rule unscoped around an EasingPicker:
  - Base: `display: none`, with the `code` a child of the button.
  - Cure: `display: flex`, 322 to 343 px wide.
  - Read in Chromium at 390 and 1440 and in WebKit at 1440. WebKit at 390 ran before the cell was added.
- The span also takes the glyph out of `.button > svg` (`button/styles.css:112-120`: `flex: none`, `pointer-events: none`). The glyph's own `size-4 shrink-0` keeps its box.
- Owed: one of two cures, and the record names it either way.
  - Keep the `code` and the glyph direct children of the Button. A candidate, not read: `items-start` and `py-3` on the Button. A one-line literal still centres in 40 px, and two lines measure 56.
  - Or the keyframes note names their rule and gives its replacement, `button:has(code)`.

**3. Row 225: the picker no longer keeps one height in both modes, and it changes at once.**
- EasingPicker's own comment (`EasingPicker.vue:552-554` on `24cb192d1`) says the controls row "fits its 10rem floor on one line and the picker keeps one height in both modes". On the cure a wrapped Bezier literal makes the chip 50 px, and Steps' `steps(4, jump-end)` keeps it at 40.
- Read with c3 "picker": Bezier, then a press on Steps.
  - At 240: the cure's picker is 448.6 px in Bezier and 438.6 in Steps (524 and 514 on touch). The base's keeps one height in both modes (438.6, and 514 on touch). All four projects.
  - At 358: the same 10 px on touch, none at 1440.
  - The paragraph below the picker moves the 10 px in the first frame after the press, with no tween.
- The same step comes when an edit takes the literal across its wrap, since the literal prints each handle to three decimals. Read in the source, not witnessed.
- Owed: ROOT names it as the price of O-89's "the copy Button grows in block size", and the comment is corrected. The step answers to "nothing changes instantly": either the chip holds one block size across modes, or the owner accepts the step.

### Should fix (not blocking)

1. **Row 181's source comment.** The patch's comment in `ladder-undershadow.css` still says "The plate, and every rung inside it, samples nothing". That is the sentence round 3 narrowed in ROOT, the CHANGELOG and the fourier note: a deep rung, the control register and a dock keep sampling. Narrow it the same way, to the pieces that compose their blur from these five tokens.
2. **Row 225's literal leading.** `leading-4` moves the literal's line from the micro rung's 13.8 px to 16 px in both engines (the lane's own `easing 358` readings: line 1 at 436.7 to 450.5 on the base, 435.6 to 451.6 on the cure). O-77a asks that the type registers hold. Name it, or keep the rung's leading and seat the glyph another way.
3. **Row 225 needs Tailwind 4.1.** `wrap-anywhere` arrived in Tailwind 4.1. No other 4.1 utility appears in the base's Vue or TS source, and the peer range is `tailwindcss: ^4.0`. Consumers compile glass's utilities with their own Tailwind (README's `@source`), so a site on 4.0 would get no `overflow-wrap` and a label that cannot shrink. Every site runs 4.3 today. Write `overflow-wrap: anywhere` in the configurator sheet, or name the floor.
4. **SITES, value.js.** value.js composes no ConfiguratorLayer at `b447e4304`. Its pages see the row labels and the literal; the header paragraph describes fourier's and keyframes' headers.
5. **SITES, keyframes.** Besides blocking items 1 and 2: the Spring panel's `--picker-cap` of 25.5rem (`ChannelOptions.vue:515-540`) was measured with the literal on one line in a 363 px pane. Where the pane is narrower and the literal wraps, the chrome under the plot grows by 10 px.

### What holds

- **The base and the cut.**
  - `24cb192d1`, no `v11.2.0` tag, at 07:41.
  - Every sha256 in LANDING matches.
  - Each row but 82 applies alone, and 82 applies over 83.
  - The eleven rows in LANDING's order give `cure.patch` byte for byte.
- **The stack** (`stack.log`):
  - With reduced, menus, sheets and controls applied first, the cure applies, and demo-site's patch applies after all of them. demo-site's patch is now `16bac576`; LANDING read `9a041cff`.
  - With the cure first, all four apply in turn.
  - dock-1112 (`03246fb4`) is built over the dwell fold. The fold, dock-1112, the four and then the cure all apply, and dock-1112 applies over the fold and the cure. Without the fold, dock-1112 fails on its own `useDockState.ts`.
  - menus-1121 applies over row 225.
- **Row 225's own cells.**
  - The lane's `layer`, `row` and `easing` cells are red on the base and green on the cure in all four projects (the critic's reruns).
  - At 800 the header is 54.8 px on both trees.
  - The chevron and the action centre on the label's first line at every width, in the lane's cells and the critic's, the subheading rung included.
  - The theme cannot move this layout: no rule the row touches reads light or dark, so dark was not run separately. No motion is involved.
- **Row 185.** The `stretch` cells:
  - Base: the rung lifts to `0 8px 24px` in 16 of 16.
  - Cure: it rests at `0 4px 20px` in 8 of 8, and lifts with the fourier rule in 8 of 8.
  - Light and dark, all four projects. ROOT, the CHANGELOG and both notes now say this.
- **Row 181's record.** ROOT, the CHANGELOG and the fourier note now match round 2's readings. The deep rung, the control register and a dock keep sampling. The search bar and the capsule track lose their frost over an image. The dock's line is from the source (`dock/styles/shell.css:54-57`), as ROOT says.
- **The questions.** Question 5 now offers floor-a. Questions 1 to 4 and 6 read as round 2 found them.
- **Semver.** No row adds a public name. `--_label-line` is private.
- **Lint and comments.** The four record files and the critic's tools pass the register lint. No added source comment carries an id.

### Row by row

| row | state after round 3 | reason |
| --- | --- | --- |
| server render, non-modal focus, 83, 82, O-100, 80, 227 | hold | byte for byte round 2's, on the same base; not re-run |
| O-213 | the owner's ruling | question 5 now offers floor-a |
| 181 | holds; the record holds | should-fix 1 (the source comment) |
| 185 | holds; the record holds | question 6 |
| 225 | does not hold as stated | blocking 1, 2 and 3; should-fix 2 to 5 |
| 64 (c), 218 (a), GL-18 N1, 72 | questions, as LANDING states them | |
| 189, 160, O-277 (b), 233 | routed, reasons read and agreed | |
| 66, 69, 73, 74, 78, 79, 81, 84, 170, 229 to 232, 251, O-388, G-C1-6 | not reached | to round 4 as LANDING orders them |

### What the critic ran, and what it did not

- Ran:
  - The lane's round 3 cells and the critic's c3 cells together, on the base and the cure, in `webkit-phone`, `webkit-desktop`, `chromium-phone` and `chromium-desktop` (390 × 844 touch, the kf cells at 844 × 390, and 1440 × 900), from 08:00:37 to 08:03:35 (`seq.log`).
  - Every run: one worker, headless, through `guarded`, with WebKit through `guarded --exclusive webkit`.
  - Before that, one Chromium run on the cure. Its first attempt (07:49) imported a missing package and waited out each cell's timeout; the critic stopped it at about 08:00 (not the guard), and the rerun is `try-cure-chromium-desktop.log`.
  - The stack applies.
- Not run:
  - The lane's round 1 and 2 cells and the earlier critics' cells, since those rows are unchanged.
  - The unit suites, `vue-tsc`, and the build and pack. The lane's `readings/r3/checks-r3.log` was read: one failure, which also fails on the base, and 972 bytes over the ratchet.
  - Safari, an iPhone, Firefox, and keyframes' own page, which the harness does not hold.

### Machine and deletions

No run was refused or stopped by the guard, and no run logged a wait for the WebKit lock. The zone read 121,898 elements at 08:04, and the disk had 101 GB free.

The removal of the critic's own trees and caches was refused by the session's safety check twice, once by literal path. They are still here, and nothing was logged to `DELETED.tsv`:

| path | size |
| --- | --- |
| `trees/critic3-base` | 29,184 K |
| `trees/critic3-cure` | 29,452 K |
| `trees/critic3-stack` | 28,964 K |
| `cache/vite-critic3-base` | 10,632 K |
| `cache/vite-critic3-cure` | 10,632 K |

Removing them loses nothing: the readings are in `readings/critic-r3/`, and `tools/mktree.sh` with the rows remakes the trees.
