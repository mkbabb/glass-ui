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
