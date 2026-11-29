# Critique (sci seat), 2026-11-27

Model: claude-opus-5-5. Read in full: `ROOT.md`, `NOTE-atlas.md`, `cure.patch`, `record/`,
`tools/witness.mjs`, `tools/judge.mjs`, `tools/harness/`, and the 2026-11-24 section of
`driver/glass-11.1.1-scope.md` (O-429).

**Verdict: holds after fixes.** One blocking item (GL-18 by keyboard, a regression in
WebKit). Five notes.

## How it was read

- A `git archive` of `release/11.1.1` at `e12ad9f02` (its `src` and `tests` equal
  `48ab5d94e`, the seat's base) in two plain trees, `trees/sc-base` and `trees/sc-cure`,
  with `node_modules` a symlink. `cure.patch` applies to `sc-cure` with `patch -p1`, no
  offset and no fuzz: 16 files, +303 −37, as stated. `vue-tsc --noEmit -p tsconfig.src.json`
  passes on the cured tree. Phone-scroll's `cure.patch`, `scrim.patch` and `detents.patch`
  apply over it with no offset or fuzz (their `src` hunks; my copy held `src` only).
- The witness page was built against each tree (the builder's `harness/`, plus six cells of
  my own) and read with the builder's `witness.mjs` and with my own probe. Every run went
  through the guard, WebKit under `--exclusive webkit`; one browser per run, a new context
  per cell, each closed in `finally`.

## The builder's witness, read again

- **Chromium 149.0.7827.55:** all 18 cells reproduce `record/verdicts-chromium.md`
  reading for reading (16 red on 11.1.1 and green on the cure; `dlg-pos` and `button`
  green on both).
- **Playwright WebKit 26.5:** all 18 verdicts reproduce `record/verdicts-webkit.md`, and
  every reading but one: on 11.1.1, `stack-expand` read focus on `body` during the top's
  exit, where the record has it in the lower surface. ROOT already says that reading is not
  steady on 11.1.1; the cell is red on other grounds, and the cure reads focus in the lower
  surface in both reads. `dlg-scroll` loaded within its limit on this run.

## Blocking

**B1. GL-18 by keyboard: the page and the outer scroller still move, and in WebKit the cure
moves the page further than 11.1.1 did.** The `selgroup` witness picks Option 7 with a
click. Picked with the keys instead (focus on Option 0, then ArrowRight, read after every
press), the first press moves the page and the outer scroller:

| | 11.1.1 | cure |
|---|---|---|
| Chromium | page 0 → 470, outer 0 → 20 | page 0 → 470, outer 0 → 20 |
| WebKit | page 0 → 87, outer 0 → 20 | page 0 → 470, outer 0 → 20 |

The cause is the roving focus, which `useSelectionGroup` composes:
`tabs/composables/useTabRovingFocus.ts:124` calls `buttonRefs.value[idx]?.focus()` with no
`preventScroll`, and the browser scrolls every ancestor to the focused item. On 11.1.1
WebKit's own reveal of the focused item came after `scrollIntoView` had already brought it
into view by the nearest distance (87 px), so it found nothing to do. With that call gone,
WebKit's reveal runs on its own and scrolls the page 470 px. The brief's outcome is
"scrolls only its own run to the chosen item, never an outer scroller or the page", and the
note tells atlas "Choosing an item scrolls only the control's own strip to it, never a
scroller around it or the page". In automatic activation an arrow key is a choice.

Cure: focus with `preventScroll: true` in `focusOption` and reveal the focused item in its
run there, since manual activation moves focus without a select, so the reveal belongs to
the focus move as well as to `select`. Add a keys arm to `selgroup`, red on 11.1.1 in
Chromium. The reads above are the witness for it. If the owner would rather keep the
browser's focus scroll for keyboard users, ROOT and the note have to say a pointer or touch
pick, and the WebKit regression still needs an answer.

## Notes (not blocking)

**N1. GL-6 in the dark scheme.** Under emulated print with `html.dark`, the card flattens
to a solid dark fill (rgb 53, 42, 34), the ink stays light (rgb 233, 230, 226) and the body
stays near black (rgb 11, 10, 9); `print-color-adjust` computes `economy`. Both engines
read the same. A browser printing with background graphics off (Chromium's default) drops
the fills and puts light ink on white paper. 11.1.1 is the same, and the brief names no
scheme, so this is not a regression. But the patch's comment and the note call the result
"paper", and for a reader in dark mode it is not. If the owner wants it in 11.1.2, the print
layer can force the light scheme (`color-scheme: light` on `:root` and `.dark`), provided
every dark token rides `light-dark()`; that has to be read, not assumed. Nothing was sent to
paper or a PDF here either.

**N2. GL-13: rungs inside the inset band collapse onto the full rung.** With detents
`[0.5, 0.9, 0.97, 1]` and a 47 px top inset (Chromium, CDP override), rung 0.97 and rung 1
both read top 47 and height 797 on the cure (11.1.1: top 25 and top 0). The cap is a
`max-block-size` over a size still computed against the full `100dvh`, and the drag maps
against `innerHeight` (`sheet/detents/use.ts:105`). So for the last 47 px of travel toward
the full rung, and the first 47 px away from it, the finger and the scrim move while the
plate stands still. Nothing jumps, but the plate stops following the finger. The brief's
case (`[1]`) passes. A root form takes the rung as a share of the safe height
(`100dvh − env(safe-area-inset-top)`) in `--_sheet-size` and in the drag's px.

**N3. GL-12: a second Escape during the top's exit is swallowed.** On the enlarged figure,
two Escapes 150 ms apart close the Dialog and leave the figure open; a third press collapses
it (both engines). A Dialog over a Dialog and a Dialog over a Sheet do the same on both
trees (Chromium; reka's layer stays mounted through the exit), so the figure now agrees
with them. The note's second ask ("press Escape once, then again") should say to let the
data view finish leaving first, or atlas may report a fault that is not one.

**N4. The sort button re-derives a token.** `min-block-size: max(2.25rem,
var(--control-floor))` restates `--control-h-sm` (`tokens/sizing.css:27`) without
`--ui-scale`. The readings are the same today (36 and 44 px), but a site that sets the scale
moves the small Button and not the sort target. `min-block-size: var(--control-h-sm)` is the
same rule from one source.

**N5. GL-11 reaches the plate only when the plate scrolls.** `overscroll-behavior` acts on a
scroll container, and the plate is one only under `scroll` (`DialogContent.vue:229`). A
body a site scrolls inside the plate still chains to the page under `:modal="false"` unless
it sets its own `contain`. atlas's own bodies already do (`GlossaryDialog.vue:264`,
`EntityDetail.vue:586`). The note's "A Dialog's scrolling body now holds its scroll" is true
of glass's scrolling plate; one clause would keep atlas from reading more into it.

## What held, beyond the witness

Both engines unless marked.

- **GL-6, more surfaces.** Under emulated print the cure hides the hover arm, an open
  DropdownMenu and an open Select list; 11.1.1 prints all three. Every atlas popover is on
  the hover arm (`Term.vue`, `FigureNote.vue`, `EasterEgg.vue`), which carries the same
  `popover-content` slot.
- **GL-12, painted.** reka's modal lock sets `pointer-events: none` on the lower plate, so
  the witness's `probe` hit test reads the lock, not the paint. With every element made
  hit-testable, a point on the lower Sheet and on the enlarged figure outside the top plate
  hits the top scrim on the cure (lower plate z 51, scrims 50 and 52) and the lower surface
  on 11.1.1 (z 140, scrims 50).
- **GL-17, frame by frame.** On the cure focus is on the trigger 19 ms after a keyed pick and
  27 to 43 ms after a pointer pick, and stays there through the leave, with the list inert
  and the page still at 1000. On 11.1.1 the row, then the list itself, hold focus for about
  210 ms until the unmount.
- **The broadened handoff** (`!active || active === document.body`) changes nothing for a
  `:modal="false"` Dialog closed by a press on plain page text: focus returns to the trigger
  and the next Tab reaches the control after the text on both trees (Chromium).
- **Laws.** Nothing changes instantly: the covered plate drops its rung under the top scrim
  as it fades in, and keeps its covered rung until that scrim has gone, so the swap is never
  seen. No masking fallback was added (`env(…, 0px)` is the spec's own default; the server
  branch of `useModalLayer` stacks nothing because nothing is open there). No change adds
  inline overflow. The cure sits at the root for every row but GL-18 (B1).
- **The roster gate.** `.published-roster` lists theme tokens and utilities only; the patch
  adds neither. `gen-component-styles.mjs` reads the layer statement with a regex that the
  longer statement still matches.

## Consumers (read only)

- **atlas** (`.u-build/lv-atlas`, glass 10.1.2): its popovers are all on the hover arm, which
  writes no `aria-controls` (reka's HoverCardTrigger) and which the patch leaves alone. So
  GL-8's change does not reach atlas's current triggers; the note could say so.
  `DataDialog.vue:123` holds its own Escape claim while open; with the cure it is redundant,
  not in conflict. Its print rules (`VizAppendixDock.vue:443`, `FootAnatomy.vue:174`) set
  nothing glass's print layer contradicts. `DockThemeToggle` passes its own name, which still
  wins (`...rest` follows the fixed name). Its SegmentedTabs (`PlateDial.vue:205`) sit in a
  popover; whether B1's page scroll reaches them there was not read.
- **Home Assistant** (`hassio-config/frontend`): ToggleGroup in eight places inside shadow
  roots. `revealInRun` walks `parentElement`, which stops at the shadow root, so a run outside
  a card's shadow root no longer scrolls and one inside it does. No print, Popover click arm
  or ExpandableContainer use.
- **fourier**: its own toggle already reads "Dark mode" with `aria-pressed`. **value.js,
  keyframes, daraksha, gaggle**: no click-arm PopoverTrigger, no ExpandableContainer, no print
  rules, no reference to the old toggle names.

## Not read

Real paper or PDF; Firefox; a device's safe area (WebKit has no inset override, so N2 is
Chromium only); three layers, and a Sheet over a Sheet (atlas's DataDialog over its place
sheet on a phone: the order arithmetic holds, the paint was not read); the combined 11.1.2
tree in a browser; the full unit suite.

My trees (`trees/sc-base`, `sc-cure`, `sc-probe`, `sc-out`) are deleted, and with them
`trees/sci-red` and `trees/sci-green`, an earlier run of this seat that held only the archive
and the archive with the patch applied.

---

# Critique (sci seat), round 2, 2026-11-28

Model: claude-opus-5-5. Read in full: round 2's `ROOT.md`, `NOTE-atlas.md`, `cure.patch`, `record/`
(the verdict tables, the four JSON readings, `unit-tests.txt`), `tools/witness.mjs`,
`tools/judge.mjs`, `tools/harness/`, round 1's critique above, the O-429 row in
`audit/INBOUND.md` and the 2026-11-24 section of `driver/glass-11.1.1-scope.md`.

**Verdict: holds after fixes.** One blocking item: round 2's keyboard cure for GL-18 hides the
focused and chosen item when a strip has no run of its own along its axis. That is a regression
from 11.1.1, and it reaches atlas's filter drawer. Three notes. This seat did not read WebKit,
because the guard refused the run (below).

## How it was read

- `release/11.1.1` is now `118e24778`. Its `src`, `tests` and `package.json` equal `48ab5d94e`
  (the diff is empty). I made two plain trees from `git archive` (`trees/r2c-base`,
  `trees/r2c-cure`), with `node_modules` a symlink. `cure.patch` applies with `patch -p1` and no
  offset or fuzz: 17 files, +314 −38. `vue-tsc --noEmit -p tsconfig.src.json` passes on the cured
  tree. Phone-scroll's `cure.patch`, `scrim.patch` and `detents.patch` apply over it, `src` and
  `tests`, with no message.
- I built the builder's page and a page of my own cells against each tree with the library's CSS
  targets. I read them with the builder's `witness.mjs` and with my own probe. Every run went
  through the guard, with one browser per run and a new context per cell, each closed in `finally`.

## The builder's witness, read again

- **Chromium 149.0.7827.55:** all 18 cells reproduce `record/verdicts-chromium.md` reading for
  reading. That includes round 2's `selgroup` keys arms: on 11.1.1 page 470 and outer 20; on the
  cure page 0 and outer 0, with Option 7 focused, chosen and in view in its run.
- **WebKit:** not read. The guard refused the guarded run (`--exclusive webkit`, all four WebKit
  reads in one call) at 11:27:53 with "disk low (free=31G (set below 40G; clears above 60G))".
  My trees here come to 85 MB, so deleting them could not clear the gate. I did not retry.

## Blocking

**B1. GL-18: the focus move's `preventScroll` leaves the focused and chosen item out of view when
the strip has no run of its own along its axis.** I read three cells in Chromium, keys only,
reading after every press:

| Cell | 11.1.1 | cure |
|---|---|---|
| `wrap-pane`: a single ToggleGroup of 30 items that wraps (atlas's `flex flex-wrap gap-1`), in a 120 px pane with `overflow-y: auto`; ArrowRight 29 times from o0 | the pane follows (0, 10, 93, 98) and the page stays at 0; every focused item is fully in the pane | the pane stays at 0; o19 to o29 are focused and chosen entirely below the pane's fold |
| `wrap-page`: the same group in the page, with its first line just above the fold | the page follows to 456; every focused item is in view | the page stays at 0; o22 to o29 are entirely below the viewport |
| `vstrip`: a vertical SegmentedTabs of 24 rows in the page; ArrowDown 23 times | the page follows (437, 879); every row is in view | the page stays at 0; Rows 2 to 23 are entirely below the viewport |

The cause is round 2's change to `focusOption` (`useTabRovingFocus.ts`). First,
`focus({ preventScroll: true })` turns off the browser's reveal of the focused element. Second,
`revealInRun` reveals only along the strip's axis, in the first ancestor whose overflow on that
axis is `auto` or `scroll`. A wrapped strip's next line lies on the cross axis. A pane with
`overflow-y: auto` computes `overflow-x: auto`, so `revealInRun` takes the pane as the run and
scrolls it sideways by nothing. A strip with no run finds none short of the page and reveals
nothing. Under automatic activation the arrow also chooses the hidden item, and the select's own
`revealInRun` does the same. In `wrap-pane` on 11.1.1 only the pane moved and the page did not.
So 11.1.1 already met the brief's rule there, and the cure breaks that case.

ToggleGroup wraps by default (`toggle-group/styles.css`, `flex-wrap: wrap`), so it never has a run
of its own along its axis. Every ToggleGroup inside a scrolling pane is in the `wrap-pane` case.
atlas has three ToggleGroups, all wrapped:

- the minimap at `SelectionSetPane.vue:220`, which sits in the filter drawer's body
  (`FilterPanel.vue:670`, `overflow-y: auto`);
- the grains group at `SourceDataBrowser.vue:418`;
- the group at `DataAside.vue:88`.

Home Assistant puts ToggleGroups in its light and plant sheets. Take a wrapped group that runs past
the drawer's fold, or one the reader has scrolled half out of view. The arrow keys now move focus
out of sight and choose an item the reader cannot see (WCAG 2.4.11). The note tells atlas
"Choosing an item, with the pointer or the arrow keys, scrolls only the control's own strip to
it". atlas will read that as the chosen item staying in view. ROOT §4 lists a ToggleGroup and a
vertical strip as not read.

The builder has two cures to choose from:

- **Reveal in the nearest scroll container, on both axes, and nothing past it.** The container is
  the first ancestor that scrolls on either axis. In `wrap-pane` that moves the pane, as 11.1.1
  did. In `selgroup` it moves only the run, which cannot scroll vertically, so the outer scroller
  and the page stay still.
- **Decide the strips with no run.** In `wrap-page` and `vstrip`, the brief's "never the page"
  and a visible focus disagree. One answer counts the page as the run when no scroller stands
  closer, and moves it by the least distance, only when the focused item would otherwise be out
  of view. The other is an owner ruling.

The witness is these three cells beside `selgroup`. They are GREEN on 11.1.1 and RED on round 2.
On the round-3 cure they must read GREEN in both engines, with `selgroup` still green.

## Notes (not blocking)

**N1. GL-6 on paper.** This is the first paper read of this lane. I read the output as PDFs
(Chromium `page.pdf`, Letter, background graphics off):

- `print`: on 11.1.1 the dock, the popover, the tooltip and the toast print with their shadows.
  On the cure none of them print, the card prints as its rim and the buttons print as their labels.
- `print-sheet`: the Sheet prints as a flat column with its text.
- A long article (80 paragraphs, 3 pages) with a modal Dialog open: 11.1.1 prints the Dialog
  alone on every page and none of the article. The cure prints the article, and prints the Dialog
  at its fixed place on all three pages. On each page the Dialog covers four lines (paragraphs 11
  to 14, 39 to 42, 67 to 70).

On paper the cure is better than 11.1.1, and the brief's "print flat, not hidden" holds. The
note's "prints flat where it stands, so its content still reaches the paper" is true. But atlas's
first ask, a print preview, will show the Dialog repeating. One clause in the note would cover it,
or the owner may want an open plate printed once, in flow. ROOT §4's "may repeat" is now read: it
does.

**N2. GL-12 in WebKit: focus returns to the lower plate, not to the control that opened the
top.** I take this from the builder's record, since I could not read WebKit. In every cured WebKit
stack cell, focus rests on the lower surface's own container during the exit and after it
(`div[t=lower][slot=dialog-content]`, and the same for the Sheet and the enlarged figure). In
Chromium it rests on `top-trigger`. 11.1.1's WebKit run ends on the same container. The row's
words, "focus returns inside the lower surface", hold. But Safari's screen reader will read the
plate rather than the button, and the next Tab starts from the start of the plate. ROOT could say
so in one line.

**N3. A covered plate drops under any layer between glass's scrim and modal rungs.** The covered
rungs are `--z-overlay` + 1, + 3 and so on (51, 53). atlas declares two rungs in that band
(`design/tokens/elevation.css`: `--z-preview: 55`, `--z-hovercard: 60`), and glass's tooltip
(120) and popover (130) are there too. If one of these is up when a Dialog opens over another, it
now stands above the lower plate from that frame on, where it used to stand under it. I found no
atlas path that keeps one up while a Dialog opens over another. This note records the rung choice
so it is known.

## What held, beyond the witness (Chromium)

- **Three Dialogs, each opened from the one below.** The plates stand at 51, 53 and 140, and the
  scrims at 50, 52 and 54. Three Escapes peel one layer each. During each exit, focus rests on
  that layer's opener (11.1.1: on `body`). The layer below takes 140 back once the one above has
  gone, and the lock holds until the last one closes.
- **A bottom Sheet (`detents [1]`) opened from a bottom Sheet, at 390 with touch.** This is
  atlas's data view on a phone, over a modal Sheet. I also read the same Sheet opened from a
  Dialog at 1280. In both, the lower plate stands at 51 and its frost sampler at 50, and the top
  at 140 and 139. Escape closes only the top. Focus returns to its opener in the lower surface,
  the lock holds, and the lower plate returns to 140.
- **A popover opened from the enlarged figure.** ROOT claims this, but the builder's witness has
  no cell for it. On 11.1.1 one Escape closes the popover and collapses the figure. On the cure
  it closes the popover alone and focus returns to its trigger; a second Escape collapses the
  figure.
- **GL-8's placement.** The click trigger is now always reka's `as-child` over glass's own
  element, with a nested `Slot` under `as-child`. The panel still stands 4 px below its trigger
  and centred on it, on both trees, for the `as-child` Button and for the plain trigger. Both read
  `type="button"` and `aria-expanded`, with no nested button. atlas's glass PopoverTriggers
  (`Term.vue`, `FigureNote.vue`, `EasterEgg.vue`) are all on the hover arm.
- **Print under emulated media** reads as the record does. The `--glass-level: 0` escape is set on
  `:root` only. The one element-level setter in `src`, `[data-plate="firm"]` at 0.35, is on the
  Select sheet and the dock menu, and print hides both.

## Consumers (read only)

- **atlas** (`.u-build/lv-atlas` at `da0528f`, glass 10.1.2):
  - B1 applies, as above.
  - `DataDialog.vue` holds its own Escape claim and mounts its content under `v-if`, so the layer
    leaves on unmount. With the cure the claim is redundant, not in conflict.
  - `ChartFrame.css:491` lifts every popper to 150 while a figure is enlarged. That still clears
    both the top Dialog (140) and the covered figure (51).
  - `PlateTable.vue:543` sets its own head size and lets heads wrap. The sort button's new floor
    makes the head row at least 36 or 44 px tall, as atlas asked.
  - `PlateDial.vue:205` puts a vertical SegmentedTabs in a popover. I did not read whether B1
    reaches it there.
- **Home Assistant** (`hassio-config/frontend`): ToggleGroups in the choice, preset, climate and
  inline-choice tiles and in `tiles/light_sheet.ts` and `cards/glass-plant/group_sheet.ts`. Each
  wraps, so B1's `wrap-pane` case applies in any sheet body that scrolls. I did not read them in a
  browser.
- **fourier**: its own toggle already reads "Dark mode" with `aria-pressed`; the old words survive
  only in its `title`. **value.js, keyframes, daraksha, gaggle**: the old names appear only in their
  docs.

## Not read

- WebKit, for every cell of this round, because the guard refused the run (above).
- Paper beyond Chromium's PDF, and a phone's safe area.
- Firefox.
- The unit suite, which I did not run while the disk gate was down.
- The combined 11.1.2 tree in a browser.

## Trees

I have deleted `trees/r2c-base`, `r2c-cure`, `r2c-comb`, `r2c-h` and `r2c-out`, with
`r2c-build.sh` and `r2c-probe.mjs`. Other seats' trees stay in place:

- `trees/crit-base`, `crit-cure`, `critic` and `out`, from 2026-11-24;
- `trees/sci3-*` and `sci3-build.sh`, from 2026-11-27, 21:19 to 21:53: a critic's probe of this
  item that wrote two Chromium readings and stopped.

---

# Critique (sci seat), round 3, 2026-11-28

Model: claude-opus-5-5. Read in full: round 3's `ROOT.md`, `NOTE-atlas.md`, `cure.patch` and `record/`
(the verdict tables, the six JSON readings, the run logs, `unit-tests.txt`), `tools/witness.mjs`,
`tools/judge.mjs`, `tools/harness/`, the two critiques above, and the O-429 section and round-3
line of `driver/glass-11.1.1-scope.md`.

**Verdict: holds after fixes.** One blocking item: the reveal never takes `body` as the scroller, so on
a page that scrolls on `body` the arrow keys move focus, and choose items, out of view. That is round
2's B1 failure in a layout round 3 did not read. Five notes. One of them corrects the note to atlas:
GL-8 does reach atlas's popovers, on a phone.

## How it was read

- `release/11.1.1` is at `82d8691c8`. Its `src`, `tests` and `package.json` equal `48ab5d94e`. I made
  three plain trees from `git archive` (without `docs/`), with `node_modules` a symlink: 11.1.1, 11.1.1
  with round 2's patch (the `cure.patch` at `HEAD`, which still holds `revealInRun`), and 11.1.1 with
  this `cure.patch`. The patch applies with `patch -p1`, with no offset or fuzz, and with
  `git apply --cached --check` against a temporary index of `release/11.1.1`: 17 files, +370 −38.
  `vue-tsc --noEmit -p tsconfig.src.json` passes on the cured tree.
- I built the builder's page against each tree, and a page of my own cells against 11.1.1 and the
  cure. I read them with the builder's `witness.mjs` and with my own probe. Every build and run went
  through the guard, the WebKit runs under `--exclusive webkit`, with one browser per run and a new
  context per cell, each closed in `finally`. No run was refused. My last WebKit run (the touch cell
  in N1 and the combined tree in N4) waited 33 minutes for the WebKit lock behind other seats' runs,
  with three older waiters ahead of it. I stopped it before it started, so those two reads are
  Chromium only.

## The builder's witness, read again

- **Chromium 149.0.7827.55:** all 31 cells reproduce `record/verdicts-chromium.md`, reading for
  reading, and the three-tree table reproduces `record/verdicts-r2-chromium.md` line for line.
- **Playwright WebKit 26.5:** all 31 cells reproduce `record/verdicts-webkit.md` and
  `record/verdicts-r2-webkit.md` the same way. No cell brought the browser down (the WebKit pick arms
  are the element's own click, as the record says).
- So B1's witness holds as stated. `wrap-pane`, `wrap-page`, `vstrip` and `shadow-pane` are GREEN on
  11.1.1, RED on round 2 and GREEN on round 3 in both engines. `selgroup` and `hrun-pane` are RED on
  11.1.1 and GREEN on rounds 2 and 3. `pop-expand` is RED, RED and GREEN in both engines. The WebKit
  focus reads that answer round 2's N2 (the lower plate after a pointer open, the top's trigger after
  a keyboard open) are the ones I read.
- **The unit suite** (`vitest run --maxWorkers=2`), on 11.1.1 and on the cure: 2494 tests on each,
  2439 passed, 41 failed and 14 skipped on each. The same tests fail on both, the same three files
  fail to load, and no test exists on one tree only. That is `record/unit-tests.txt`. The two changed
  tests pass on the cure.

## Blocking

**B1. GL-18: on a page that scrolls on `body`, the arrow keys move focus, and choose items, out of
view.** Cell `body-scroll`: the `wrap-page` group (30 items, 320 px wide, its first line just above
the fold) on a page whose root holds its overflow and whose body scrolls (`html { overflow: hidden;
height: 100% }`, `body { overflow: auto; height: 100% }`). Keys only, ArrowRight 29 times from `o0`,
read after every press:

| | 11.1.1 | Round 3 |
|---|---|---|
| Chromium | the body follows (0, 22, then 446); all 29 focused items in full view | the body stays at 0; `o12` to `o29` (18 items) focused and chosen wholly out of view, and 6 in part |
| WebKit | the body follows a line at a time (22, 66, 110, 154, 198); all 29 in full view | the same as Chromium: 18 wholly out of view, 6 in part |

The cause is the walk in `revealInScroller` (`tabs/composables/useTabRovingFocus.ts:25` on the cured
tree), which stops at `doc.body` without testing it. When the root's overflow is visible, the body's
overflow passes to the viewport, and skipping the body is right. When the root's overflow is not
visible, as here, the body keeps its own overflow and is the page's scroller. The helper then takes
`doc.scrollingElement` (the root), reads its overflow as `hidden` (a held page), and moves nothing.

ROOT's GL-18 says "The container is the item's nearest ancestor that scrolls on either axis … When
no ancestor scrolls, the container is the page's scrolling element", and the ruling defines the
container the same way. Here the body is an ancestor that scrolls on the block axis, with overflow
`auto` and a scroll height larger than its client height. The note tells atlas the control "brings
it into view in the nearest scroller that holds it … or else the pane or the page the control sits
in".

No consumer I read uses this layout. atlas sets `overflow-x: clip` on `html` and `body`
(`design/foundations/base.css`, at the live line), and value.js's and keyframes's embed roots,
fourier's root and daraksha's root set no body scroller. I did not read Home Assistant's frontend.
glass is published, though, and this is the harm B1 named, kept in a layout the ruling covers, where
11.1.1 kept every item in view.

Cure: in the walk, test the body as any other element when the root's computed overflow is not
`visible` on both axes, and skip it otherwise. For atlas (`overflow-x: clip`) the body is then
tested and passed over, since `clip` does not make it a scroller. Under glass's root lock the body is
not taller than its content, so it is passed over as well. Witness: `body-scroll`, GREEN on 11.1.1,
RED on round 3 and GREEN on the next round in both engines, with round 3's cells unchanged.

## Notes (not blocking)

**N1. The note to atlas is wrong about its popovers on a phone.** `popover/Popover.vue:85` turns the
hover root off under `(pointer: coarse)`. So atlas's three `trigger="hover"` popovers (`Term.vue:103`,
`FigureNote.vue:55`, `EasterEgg.vue:100`, each an `as-child` trigger over its own element) take the
click arm on a phone, and that is the arm GL-8 changes. The note says "None of your current popovers
changes with this: the hover ones never wrote `aria-controls`", and both earlier critics said the
same. I read a cell shaped like atlas's term at 390 with touch (a controlled `:open`, an `as-child`
button with its own click handler), in Chromium (`(pointer: coarse)` matches there):

- On 11.1.1 the trigger carries `aria-controls=""` before the first tap, and after a close it names
  the gone panel (it resolves to nothing).
- On the cure it carries none before the tap and the panel's id while open (it resolves), and none
  after a second tap or a tap outside.
- In both trees a tap opens and a second tap closes. atlas's own click runs once per tap, the button
  is `type="button"` and not nested, and focus stays on it.

The change works on atlas's cards. The note should say it reaches them on a phone, as GL-8's own fix,
and could ask atlas to tap one term card open and closed.

**N2. Where the ruling leaves focus off the screen.** Each of these reads the same in both engines,
and each follows the ruling, not a fault in the build:

- `selgroup` itself. The strip's run sits below the page's fold, and only 18 px of it shows in the
  outer scroller, which runs past the viewport. On the cure all eight focused items (Option 1 to
  Option 8) are wholly hidden from the reader. On 11.1.1 all eight were in full view (page 470 in
  Chromium, 87 in WebKit). The scope's round-3 line says "so keyboard focus never leaves the screen",
  and the ruling keeps `selgroup` green. The witness's own cell is where they part. The note's "even
  when the strip sits partly out of view in a scroller around it" holds, but the strip can be wholly
  out of view, and then so is the item.
- `xover-page`: the `wrap-page` group inside a box that scrolls only sideways (`overflow-x: auto`,
  content 1 px wider), below the page's fold. The box is the nearest scroller, it cannot move on the
  block axis, and nothing past it moves: 18 items are wholly hidden. On 11.1.1 the page followed.
- `hidden-box`: the group in a 60 px box with `overflow: hidden`. The browser's reveal scrolled that
  box on 11.1.1. The ruling's "auto, scroll or overlay" leaves it out, so 18 items are wholly hidden.

None of atlas's strips stands in such a layout. Its SegmentedTabs have no run of their own, and its
ToggleGroups wrap in the drawer's body or in the page. This is for the owner to know.

**N3. "A pointer choice never scrolls."** The scope's round-3 line says so. The `selgroup` pick arm
reads run 0 → 444 on the cure, since a pick on an item that is partly hidden scrolls its run. ROOT
and the note say it correctly ("an item already in view moves nothing"). The scope's line should say
"a pointer choice on an item in view".

**N4. Phone-scroll's patches moved during this read.** Its `cure.patch` was rewritten at 15:08 (36,862
bytes, from 19,899) and now carries `scrim.patch`'s hunks. Before then the three old patches applied
over this cure with `patch -p1` and no message (with `git apply`, offsets only), and the tree
typechecked. At 15:21 the current `cure.patch` and `detents.patch` apply over it (offsets only, no
fuzz), while `scrim.patch` no longer applies on top, since the current `cure.patch` already holds it.
That tree typechecks. I built the builder's page against it, and in Chromium all 31 cells read as
they do on the cure alone. That is the first browser read of the combined 11.1.2 tree. WebKit did not
read it (above). ROOT's "three patches" is now two.

**N5. Two lines of the note's GL-18 paragraph.**

- It names "the data aside" as a toggle group in a scrolling body. `DataAside.vue` is not mounted
  anywhere in atlas's live line. Only its own file and `editorial/index.ts` name it. Mounted in the
  article, it would scroll the page by the least distance, so "leave the page alone" would not hold
  there.
- The filter drawer's body fades its last 2.5rem while more lies below (`FilterPanel.vue:656-658`).
  A minimap item revealed at the foot stops at the body's edge, inside the fade (read in `fade-pane`:
  gap 0 at the edge, both engines, as WebKit's own reveal did on 11.1.1). The reveal honours
  `scroll-padding`, so `scroll-padding-block-end: 2.5rem` on `.cp-drawer__body` would stop it above
  the fade. The note could offer atlas that line. glass's own FadingScroll is in the same case: it
  ramps a `--fade-scroll-width` (1rem) mask at an edge it can scroll past and sets no
  `scroll-padding`, so a revealed tile in keyframes's catalogue (a ToggleGroup in a FadingScroll)
  stops under the ramp, as it did on 11.1.1. A `scroll-padding` of the same width on FadingScroll
  would clear it, now that the reveal reads it. That would be its own row.

## What held, beyond the witness (both engines)

- **The least distance.** ROOT says round 3's steps equal WebKit's own reveal on 11.1.1, cell for
  cell. They do, in `wrap-pane`, `wrap-page`, `vstrip` and `shadow-pane`, in both engines.
- **Smooth scrolling.** With `.smooth-scroll` on the root (`smooth-page`) or on the pane
  (`smooth-pane`), the steps equal the instant steps (22, 66, 110, 154, 198 and 10, 54, 98, 142), so the
  focus move's reveal and the select's reveal in the same keypress do not add up. The motion follows
  the scroller's own `scroll-behavior`, as ROOT says.
- **Right to left** (`rtl-run`, ArrowLeft 8 times in a `dir="rtl"` run): the run follows (−6, −94 … −531)
  and the page stays at 0.
- **Home and End** in the `wrap-pane` group: End takes the pane to its foot (142), Home back to 0.
- **A popover whose content scrolls** (`pop-scroll`, a vertical strip of 24 rows, the content at
  `max-height: 200px; overflow-y: auto`): the content follows a row at a time and the page stays at 0.
  On 11.1.1 Chromium jumped by up to 116 px a step.
- **An app shell** (`app-main`, a box at the viewport's height that scrolls): the box follows by the
  least distance and the page stays at 0.
- **Laws.** The reveal is instant unless the scroller opts into smooth scrolling. That is the ruling's
  "keep the motion on glass's scroll behaviour", and 11.1.1's own focus reveal is instant too. No
  masking fallback was added. No change adds inline overflow. The added `src` lines carry no ids, and
  `NOTE-atlas.md` and `ROOT.md` pass the register lint.

## Consumers (read only)

- **atlas.** Its `origin/master` (`e46ec71`, 2026-07-16) is older than the live line, and the live line
  (`.u-build/lv-atlas` at `da0528f`, 2026-11-24) is on no remote branch, so I read it from that commit
  with `git show`.
  - The minimap (`SelectionSetPane.vue:220`) wraps in the drawer's body (`FilterPanel.vue:663-673`,
    `overflow-y: auto`), which the helper takes as the scroller.
  - On a phone the root's `scroll-padding-block-end` (`design/tokens/space.css:225`) is honoured for
    strips in the page.
  - The grains group (`SourceDataBrowser.vue:418`) is in the data view's toolbar. On a desktop the
    plate is fixed with `overflow: hidden` (`DataDialog.vue:197`), so nothing moves, and nothing has
    to.
  - The three SegmentedTabs (`VizOptionsBand.vue:73`, `YearScrubber.vue:213`, `PlateDial.vue:205`)
    have no run of their own.
  - The popovers are as in N1.
- **Home Assistant:** not read; `shadow-pane` stands in for its cards.
- **value.js, keyframes, fourier** use ToggleGroup or SegmentedTabs; none scrolls its page on
  `body`. **daraksha** uses neither. **gaggle** uses neither.

## Not read

- WebKit for the touch cell (N1) and for the combined tree (N4): the lock wait above.
- Home Assistant's frontend, real paper, Firefox, a device's safe area.
- The library build (`vite build`) and the `dist/` gates; the builder's record has them.
- A VoiceOver activation of the WebKit focus rests (N2 of round 2).

## Trees

I deleted my trees (`trees/r3k-base`, `r3k-r2`, `r3k-cure`, `r3k-comb`, `r3k-h`, `r3k-out`) and my
scripts (`r3k-build.sh`, `r3k-probe.mjs`, `r3k-touch.mjs`, `r3k-sum.py`, `r3k-r2.patch`,
`r3k-ps-cure-1508.patch`), each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Other seats' trees
stay in place: `trees/crit-base`, `crit-cure`, `critic` and `out` (2026-11-24), and `trees/sci3-*`,
`sci3-build.sh`, `sci3-pdf.mjs` and `sci3-probe.mjs` (2026-11-27).

---

# Critique (sci seat), round 4, 2026-11-28

Model: claude-opus-5-5. Read in full: round 4's `ROOT.md`, `NOTE-atlas.md`, `cure.patch` and `record/`
(the verdict tables, the JSON readings, the run logs, `unit-tests.txt`), `tools/witness.mjs`,
`tools/judge.mjs`, `tools/harness/`, the three critiques above, the O-429 row in `audit/INBOUND.md`, and
the GL-18 lines of `driver/glass-11.1.1-scope.md`.

**Verdict: clean.** No blocking item. Round 4's body test cures round 3's B1 in both engines, and it also
cures a common layout that round 3 missed (`html, body { height: 100%; overflow-x: hidden }`). Three
notes. The first two correct lines in ROOT; neither changes the patch.

## How it was read

- `release/11.1.1` is at `82d8691c8`. Its `src`, `tests`, `package.json` and `package-lock.json` equal
  `48ab5d94e`. I made four plain trees from `git archive`, with `node_modules` a symlink: 11.1.1; 11.1.1
  with `cure.patch`; the cure with its body test taken out (the walk stops at `body` untested, as round 3's
  did), which stands in for round 3, since round 3's patch is not kept; and the combined tree (`cure.patch`,
  then phone-scroll's `cure.patch` and `detents.patch`). My archive left out every folder named `docs`,
  so `tests/docs/` (two files) is missing from all four trees.
- `cure.patch` applies with `patch -p1` with no offset or fuzz, and with `git apply --cached --check`
  against a temporary index of `release/11.1.1`: 17 files, +372 −38. `vue-tsc --noEmit -p
  tsconfig.src.json` passes on the cured tree and on the combined tree. The added `src` lines carry no ids.
- Phone-scroll's patches are as the builder read them (`cure.patch` 38,572 bytes at 16:14). Each of the
  three applies alone over the cure with no message. `cure.patch` and then `detents.patch` apply together
  with no message, and `scrim.patch` then reads as already applied.
- I built the builder's page, with six cells of my own added, against each tree, and read it with a copy
  of the builder's `witness.mjs` that adds my cells and reads the body's scroll whenever the body is its own
  scroll container. Every build and run went through the guard, the WebKit runs under `--exclusive
  webkit`, with one browser per run and a new context per cell, each closed in `finally`. No run was
  refused.

## The builder's witness, read again

- **Chromium 149.0.7827.55:** all 35 cells reproduce `record/verdicts-chromium.md`, reading for reading.
  The one change in the text is mine: `xhidden-page` now also reads "body max 0". With the body-test-free
  tree in the middle, the three-tree table reproduces `record/verdicts-r3-chromium.md` line for line:
  `body-scroll` is RED there (18 items wholly hidden, `o12` to `o29`), and every other GL-18 cell reads as
  on round 4. The combined tree reproduces `record/verdicts-comb-chromium.md`, `pop-touch` RED included.
- **Playwright WebKit 26.5:** the same for all 35 cells, for the three-tree table and for the combined
  tree, with one reading changed: on 11.1.1, `stack-expand` read focus on `body` during the top's exit,
  where the record has it in the figure. ROOT says that reading is not steady on 11.1.1, and the cell is
  RED on other grounds. On the cure focus is in the lower surface in both reads. The WebKit focus rests
  under GL-12 (the lower surface's container after a pointer open, the top's trigger after a keyboard
  open) are the ones I read.
- Both engines read 25 cells RED on 11.1.1 and GREEN on the cure, and 10 GREEN on both, as ROOT says.
- **The unit suite** (`vitest run --maxWorkers=2`, JSON report) on 11.1.1 and on the cure: 2488 tests
  on each, 2435 passed, 39 failed and 14 skipped, with two files that do not load. The same tests fail on
  both, the same files fail to load, and no test exists on one tree only. The record's 2494, 2439, 41
  and three files hold `tests/docs/` as well (six tests: four pass, the two consumer-prose tests fail,
  and `consumer-paths-exist.test.ts` does not load), which my trees lack. The ten files that exercise the
  strips, the dock's layer group and the two changed tests pass on both trees, 96 of 96 on each.

## My cells (GL-18, both engines)

The `wrap-page` group (30 items, 320 px wide, its first line just above the fold), keys only, ArrowRight
29 times from `o0`, read after every press, on layouts round 4 changes:

| Cell | Layout | 11.1.1 | No body test | Round 4 |
|---|---|---|---|---|
| `k-hb100` | `html, body { height: 100%; overflow-x: hidden }`: the body is the page's scroller | GREEN: the body follows (Chromium 22, then 446; WebKit 22 to 198) | RED: the body stays at 0; `o12` to `o29` wholly hidden | GREEN: the body follows a line at a time to 198; all 29 in full view |
| `k-ysxh` | `html { overflow-y: scroll }`, `body { overflow-x: hidden; position: relative }`, and a box that hangs 60 px below the body's end | GREEN: the page follows | GREEN: the page follows a line at a time to 198 | RED: nothing moves; `o12` to `o29` wholly hidden, 6 in part |
| `k-ysxh-nodeco` | the same without the hanging box | GREEN | GREEN | GREEN: the page follows to 198 |
| `k-ys` | `html { overflow-y: scroll }` | GREEN | GREEN | GREEN |
| `k-body-smooth` | `body-scroll` with `scroll-behavior: smooth` on the body | GREEN (WebKit steps 22, 423, 431) | RED | GREEN: the steps equal the instant ones (22 to 198), so the focus move's reveal and the select's do not add up on the body |
| `k-body-pane` | `body-scroll` with the `wrap-pane` pane in view at its top | GREEN | GREEN | GREEN: only the pane moves (to 142); the body stays at 0 |

Each verdict is the same in both engines. The pointer arms (`o1` in `k-hb100` and `k-ys`, `o3` in
`k-body-pane`) move nothing on any tree. The combined tree reads as round 4 in every one of these cells.

## Notes (not blocking)

**N1. A body that hides sideways and has any scroll range stops the reveal.** ROOT's GL-18 says: "A root
and body that hide sideways make the body a scroll container (its `overflow-y` computes `auto`), but one
as tall as its content, so the walk passes it as well; so does glass's root lock, under which the body is
not taller than its content." Being as tall as its content does not keep a body from scrolling. A
positioned box that hangs past the body's end, such as an absolutely placed ornament, gives the body scroll
range. When the root's overflow is not `visible`, round 4 then takes the body as the nearest scroller. The
body's scrollport is as tall as the page, so every item is already inside it and nothing past it moves
(`k-ysxh` above, read with `overflow-y: scroll` on the root; the walk is the same for any root whose
overflow is not `visible`, `xhidden-page`'s included). 11.1.1 and round 3's walk scrolled the page there.
Fractional heights do not cause it: in a plain page whose root and body hide sideways, or whose root
scrolls and whose body hides sideways, the body read no range in any of 72 layouts with fractional content
and padding, at scales 1 and 2, in Chromium and in WebKit.

This follows the ruling's letter. The body is an ancestor whose overflow is `auto` and whose scroll height
is larger than its client height, so it is the nearest scroll container, and nothing past it moves. It is
round 3's N2 class: the nearest scroller holds the item while the item stays off the screen. No consumer I
read has this layout. atlas's root and body clip, so its body never becomes a scroll container, even under
glass's root lock. daraksha clips its body, and its root shows its overflow, so the walk ends at the body
as on round 3. keyframes's demo hides both, so its body is not taken (`hidden` is not one of the ruling's
values) and the page does not move, as on round 3. value.js, fourier and gaggle set no overflow on either.
Under glass's root lock nothing should move in the page anyway.

ROOT's sentence should name its condition: the walk passes the body when the body has no scroll range.
If the owner wants this case to scroll the page, one narrow form is to take the body only when its
scrollport is no taller or wider than the root's. That keeps `body-scroll` and `k-hb100`, where the body is
the page's scroller, and passes `k-ysxh`'s body, which is as tall as the page. It is an exception to the
ruling for the body alone, so it is the orchestrator's call.

**N2. ROOT's reason the combined tree's lost click is harmless to atlas is wrong; the outcome holds for
another reason** (read in code, not in a browser). ROOT §5 says "the term card's trigger has no click of its
own in its card branch" and leaves the figure note unread. Both have one. The card branch's trigger binds
`triggerProps` (`Term.vue:118` at the live line), whose `onClick` runs `press`
(`useNoteTrigger.ts:81`, `:55`), and `press` pins the card or unpins and closes it. The figure note's
slotted trigger binds the same props (`ChartLegend.vue:339`, `:393`, `:454`). On the combined tree, the tap
that closes an open card lands on phone-scroll's layer, so `press` does not run. The card still closes the
way it did. atlas's dismiss arbiter listens to `pointerdown` in the capture phase on the document
(`dismiss-arbiter.ts:99`), and its claim for an open, pinned card dismisses on a press outside
(`useNoteTrigger.ts:103-116`, `outsidePointer: pinned`). A tap opens a card pinned on a phone. The layer is
a sibling of the plate in the portal, outside both the card and the trigger, so the arbiter closes the card
after its gesture window and unpins it, the state `press` would have left, unless another claim guards the
press. If reka's own close arrives first, the card's `onOpen` refuses it while the card is pinned
(`useNoteTrigger.ts:51`), and the arbiter's close follows. The note's fifth ask is the right check. ROOT's
paragraph should give this reason in place of "no behaviour rides that click".

**N3. The note's tap outside was read in Chromium only.** The note says "a second tap or a tap outside
closes it and drops the name." In WebKit a tap outside left the card open on 11.1.1 and on the cure,
which ROOT puts down to Playwright's WebKit touch. On a phone atlas's own arbiter closes a pinned card on
any press outside (N2), so atlas will not see the difference, but the sentence claims more than WebKit
read. Two words ("in Chromium") would cover it.

## What held, beyond the witness

- **The walk's other stops are round 3's.** Where the root's overflow is `visible`, the loop's end and the
  page's overflow source are the same as round 3's (the body, and the body's computed overflow), and
  `k-ys`, `clip-page`, `xhidden-page` and `k-ysxh-nodeco` read the page following by the least distance.
- **The focus move's callers.** Only the roving machine's keydown paths call `focusOption`; a Tab into the
  strip is the browser's own focus move, as ROOT says.
- **Laws.** The reveal is a `scrollBy` with no `behavior`, so it follows the scroller's own
  `scroll-behavior`, the body's included (`k-body-smooth`). No masking fallback is added. No change adds
  inline overflow, and no GL-18 cell read a sideways move of the page or of a pane on any tree, in either
  engine. The cure sits at the walk's stop, where round 3's B1 began.
- **Records and lint.** `NOTE-atlas.md` and `ROOT.md` pass the register lint. The note is signed in
  Mike's voice and names no internal ids.

## Consumers (read only)

- **atlas** (`.u-build/lv-atlas` at `da0528f`, glass 10.1.2; its `origin/master`, `bbcbd503` of
  2026-09-23, is older than the live line): `html, body { overflow-x: clip }`
  (`design/foundations/base.css:37`). The root's overflow is not `visible`, so round 4 tests the body, and
  `clip` keeps it from being a scroll container. The walk reaches the page, as on round 3, and under
  glass's root lock (inline `overflow: hidden` on the root) the body is still passed. The popovers are as
  in N2.
- **daraksha** (`c2d0bb8`): `body { overflow-x: clip }` (`src/styles.css:298`) under a root that shows its
  overflow. The walk ends at the body, as on round 3.
- **keyframes** (`2a11fb1f`): the demo's `html, body { overflow: hidden }` at `100dvh`
  (`demo/styles/style.css:311`). The body is tested and passed, and the page does not move. Its catalogue
  scrolls inside its own FadingScroll, as round 3's critic read.
- **value.js** (`561137225`), **fourier** (`89337ad`), **gaggle** (`648b2b0`): no overflow on the root or
  the body outside bench sheets.
- **Home Assistant:** not read in a browser; `shadow-pane` stands in for its cards.

## Not read

- Round 3's own patch, which is not kept. The body-test-free tree stands in for it in the GL-18 cells.
- `tests/docs/`, which my archive left out (see above).
- A VoiceOver activation, real paper, a device's safe area, Firefox, and Home Assistant's frontend.
- The library build and the `dist/` gates; the builder's record has them.

## Trees

I deleted my trees and scripts (`trees/c4-base`, `c4-cure`, `c4-nob`, `c4-comb`, `c4-h`, `c4-out`,
`c4-build.sh`, `c4-witness.mjs`, `c4-sum.mjs`, `c4-units.py`, `c4-frac.mjs`), each logged in
`~/.dev-logs/disk-reclaim/DELETED.tsv`. Other seats' trees stay in place: `trees/crit-base`, `crit-cure`,
`critic` and `out` (2026-11-24), and `trees/sci3-*`, `sci3-build.sh`, `sci3-pdf.mjs` and `sci3-probe.mjs`
(2026-11-27).
