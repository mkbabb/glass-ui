# Warmth: what the build lane builds

30 December 2026, 13:50, written by the fold seat (claude-fable-5-2) from `DESIGN.md`, `PROTOTYPE.md` and `challenge.md`. `DESIGN.md` is the design; this page says what to build, in what order, and what each row has to show before it is handed on. Section and gate numbers are `DESIGN.md`'s. Rows for 11.5.0 come first.

## Where it stands

- Eleven rows are built and apply with no fuzz to release/11.5.0 at 4da7093f5 (`gates/apply.log`). Check the head before starting: `git -C /Users/mkbabb/Programming/.glass-release-1150 log -1 --format=%h`. If it has moved, set the new commit as `PIN` in `tools/rows.py:8` and run `tools/apply.sh` again.
- The critic read them in Chromium and asked for changes to rows 1, 2, 4, 6, 7 and 11, three new rows (12, 13, 14), and row 10 held. None of those changes is built.
- **No WebKit and no simulator has drawn any of it.** That is the one thing the tag waits on beyond the rows.

## How the lane works

| | |
|---|---|
| The source of every patch | `tools/rows.py`: it writes `trees/proto` and `rows/*.patch` from the pinned commit. Change a row there, never by hand in a patch |
| Build the page three ways | `~/.claude/guard/guarded -- tools/all-proto.sh` (`trees/builds/{today,warm,whole}`) |
| Do the patches apply | `tools/apply.sh <scratch dir>` |
| Gates 2 to 10 and 11 to 15 in Chromium, with pictures | `~/.claude/guard/guarded -- tools/chromium.sh`; `ONLY=marks` reads 11 to 15 alone. It serves on 5641 |
| WebKit, then the simulator, in one hold | `~/.claude/guard/guarded --exclusive webkit --timeout 13 -- tools/webkit.sh`. Queue it as soon as a build stands and go on with other work |
| Unit tests | `vitest --maxWorkers=2`, through the guard |
| The gate page | `demo/Gate.vue` and `demo/Demo.vue`; the readers are `tools/gates.mjs` and `tools/marks.mjs` |
| What comes back | the patches in `rows/`, `rows/ROWS.md` with each row's witness, the logs in `gates/`, the pictures in `shots/proto/`, and `PROTOTYPE.md` brought up to date |

A minor adds and corrects, and removes or renames nothing: gate 19's grep holds for every row.

## Order of work

1. Row 1's bound and row 4's nested Card (findings 2 and 3): one line each way, and they protect sites.
2. Row 14, the Configurator, and row 4's Select list (findings 1 and 4). Put the Configurator, the Command, the Select's list and the DropdownMenu on the gate page first, so the fault is read before the cure.
3. Row 2's two additions and row 6's test.
4. Queue the WebKit hold on that build. Do not wait for it.
5. Row 7, with the picture; then rows 12 and 13.
6. Row 11, the documents, last, since every row above changes a sentence in it.
7. Three pictures for the owner (the last section), and `PROTOTYPE.md`.

Rows 1 to 6 and 14 are one commit. Rows 7, 8, 9, 12 and 13 each stand alone on the bare base; keep `tools/apply.sh` proving that. Row 10 is held.

## The rows for 11.5.0

### Row 1, the three numbers: add the bound on `--radius-button`

- **Change.** `src/styles/theme/radius.css:154`: `--radius-button: min(var(--radius-control), calc(var(--touch-target) / 2));`. `--touch-target` is `src/styles/tokens/sizing.css:312`.
- **Leave alone.** `--radius-control` and `--radius-tab` (`radius.css:164`, `:173`). The strip keeps reading `--radius-tab` (`src/components/tabs/styles/segmented.css:52-53`).
- **Shows.** Gate 23: a box reading the name at 28, 44, 60 and 80 px tall draws 14, 22, 22, 22. The Toast's action (`src/components/toast/ToastAction.vue:23`) is the same before and after.
- **Check first.** That the `rounded-button` utility still resolves, and that the computed value at `:root` is not empty: the name sits in a theme block beside names that fold (`radius.css:139-141`).

### Row 2, one row: add `--chip-size` and the Button's block pad

- **`--chip-size`.** Unset, nothing changes. Set, it is the Chip's one-row height: the corner is half of it and the Chip is at least that tall. One form: in `src/styles/glass/glass-chip.css`, `--_row-end: calc(var(--chip-size, calc(1lh + 2 * var(--_chip-pad, 0.5rem))) / 2)` and `min-block-size: var(--chip-size, auto)`, with the coarse-pointer rule taking the larger of that and half a touch row.
- **The Button's block pad.** `padding-block: calc(var(--button-size) * 0.15)` on `.button` (`src/components/button/styles.css`, beside `padding-inline` at `:76`). `min-block-size` at `:70` already sets one row's height, so the pad shows only once the words wrap. The icon arm keeps `padding: 0` (`:506`).
- **Do not use** half of the row less one line for that pad: a one-row Button whose icon is taller than its line would grow (`design/fold.log`, block E).
- **Shows.** Gate 2 with a Button at `--button-size` 48 and 56 and a Chip at `--chip-size` 48 and 56, all capsules; a Button set 56 tall by `height` still draws 20, which `MIGRATION.md` explains. Gate 25: every one-row Button on the gate page and on the demo's ten pages keeps the head's height to the pixel; a Button wrapped to two and four lines has 15 % of its rung above the first line and below the last.
- **Check first.** A one-row Button that holds an Avatar or anything taller than 70 % of its rung. If one of glass's own grows, lower the share until none does and say which.

### Row 3 and row 5: as built

No change. Their gates, 3, 7 and 8, passed in Chromium.

### Row 4, plates: a Card inside a plate, and the Select's list

- **Delete** the rule the patch adds at the end of its second hunk on `src/components/card/styles.css`: `:is(.card, .glass-overlay-plate, [data-slot="dialog-content"], [data-slot="sheet-content"]) .card.card { --radius-ctx: var(--radius-floor); }`.
- **In its place,** after the Card's size and corner rules: `:where(.card, .glass-overlay-plate, [data-slot="dialog-content"], [data-slot="sheet-content"]) .card { --radius-ctx: min(var(--radius-card), var(--radius-pill)); }`. One class of weight: it follows `.card` and wins by order, and it loses to `[data-size]`, to `[data-corner]`, and to a site's own class.
- **The Select's list.** `src/styles/glass/overlay-plate.css:433`: `--overlay-viewport-inset: var(--overlay-pad);`. The option then reads 20 less 12 by the rule it already has (`:435-439`), and the viewport and the name line follow the same name (`:493`, `:518-519`). Rewrite the comment above it (`:427-432`), which says 16.
- **Shows.** Gate 5: a Card inside a Card, a Dialog, a Sheet and a menu plate draws 16; a Skeleton and a picture still draw 8. Gate 23: a Card in the middle of a Sheet and in a grid inside a Card draws 16, and one class setting `--radius-ctx: 4px` on a nested Card gives 4. Gate 21: the highlighted row of a DropdownMenu, a Select's list and a Command are equal within 0.5 px, at 8. Gate 6: the Select's list is 16 px taller than the head's, no wider than its cap, and the study's card and popover have not moved.
- **Check first.** The Select's list in its sheet form at 390, and a list that opens aligned to its chosen item: the item must still sit over the trigger's words. A long option that fitted its trigger's width and now wraps: record it if one of the demo's does.

### Row 14, new: the Configurator

- **Sections.** `src/components/configurator/styles.css:136-157`: a section that touches its frame takes no corner and no side edge. One form: `.configurator-layer { border-width: 0; border-radius: 0; }` with the hairline between sections kept from the joining rules that follow (`:158` on). Its fill must not show outside the frame's rounded corner in dark, where the section's tint is not transparent.
- **The relay.** `src/components/configurator/Configurator.vue:336` tells a 20 px inset for a part that stands at 0. Read all three hosts (docked, detached, the gear Sheet). Where a host does pad its sections, the section may keep a corner by the relay with the true inset; where it does not, it has none.
- **The preset chips.** Take `shadow-cartoon` off the class list at `Configurator.vue:435` and correct the note above it (`:431-433`). The frame's own cast (`styles.css:515-519`) is not this row's.
- **Shows.** Gate 22, at 390 and 1440, light and dark, docked and as a sheet: one hairline at the frame's edge and no corner drawn inside it; no pixel of a section outside the frame's outline; no offset shadow on a chip; the focus ring of a section's heading whole on all four sides. Gate 10 now reads the Configurator: `round`.
- **Check first.** Whether the frame clips. The old note forbids `overflow: hidden` on the section because it cut the heading's focus ring (`styles.css:149-151`); if the frame has to clip, the ring goes inside the heading.

### Row 6, tests

- `tests/styles/radius-budget.browser.test.ts`: take `/compositions/settings` and `/dock/corner-controls` back off `OVER` (`rows/6-tests.patch`, lines 113-114). In `radii()`, leave out the corners the law derives: 8 inside a plate, 28 on a room, 4 on a tick box, and a square box at a quarter of its side. `BUDGET` stays 3.
- If either page still fails, print what it paints and cure the fourth corner on the page. Do not list it.
- Add unit tests for the nested Card's rule, the Select's inset and the bound on `--radius-button`, beside the ones the patch already moves.
- `docs/precepts/restraint.md:114-115` wants the same sentence added to its check. The precepts are the owner's: ask the orchestrator before editing it, and put the sentence in the test's header either way.

### Row 7, the light Chip: a warm fill

- **Keep** the wash at 0 (`src/styles/glass/glass-chip.css:77`), as built.
- **The tone.** `src/components/chip/accent-tone.css:40`: `var(--tone, var(--_tone-rest, var(--primary)))`. In the light rule the Chip already has (`glass-chip.css:42`, `.glass-chip:not(.dark *)`): `--_tone-rest: oklch(from var(--glass-capsule-warm) 0.35 0.07 h);`. A Chip with a `tone` sets `--tone` inline (`src/components/chip/Chip.vue:72-79`) and is not touched.
- **The strength,** in the same light rule: `--accent-band-strength: max(18%, calc(var(--chip-tint-floor) + 18%));`, 30 %. The dark arm keeps the floor plus 10 (`glass-chip.css:9-10`).
- **Shows.** Gate 11, in light: the chosen Chip with no tone is darker than a Chip at rest by L 0.05 or more and its chroma is no less than that Chip's; a chosen toned Chip is darker than the same Chip at rest by 0.05 or more; each word 4.5 or more. The sums say L 0.791 at chroma 0.029 with the ink at 9.05, and 0.059 for green (`design/fold.log`, blocks A and B). They have not been drawn.
- **Then** take `shots/proto/chosen-chromium-warm-light.png` again and look at it. If the Chip reads brown and heavy beside its neighbours, try the band at 22 % for a Chip with no tone (L 0.842 by sum) and keep 30 % for a toned one. If it still reads wrong, hold the row: it stands alone.
- **Dark is not changed.** Read it once to prove that.

### Row 8 and row 9: as built, with truer words

- Row 8: no change in code.
- Row 9: no change in code. Its CHANGELOG line and `rows/ROWS.md` say that six equal notches are now drawn one way and that each is still drawn in one frame: 12.97 points of 100 on the track's page (`challenge.md`, finding 7). Do not add an ease to today's ring: it would be drawn by the page's thread, which is the one that is late (`design/fold.log`, block F; `docs/precepts/motion-canon.md`, P5).

### Row 10, the Slider: held

Leave the patch in `rows/` and out of the release. If the owner answers question 2 with "now": ship it with the track warmed in the same row, `oklch(0.631 0.03 70)` in light in place of the ink at 50 % (`design/fold.log`, block I), read gate 15 for the fill against the track and the track against its ground, and add speedtest to the CHANGELOG's line (`DESIGN.md` 2.2).

### Row 12, new: a Chip answers the hand

- **Hover.** An unchosen interactive Chip mixes its resting fill with the ink: 12 % in light, 8 % in dark, the figures and the form of restraint-1200's cut (`docs/tranches/BL/design/restraint-1200/cure.patch:1804-1814`), with 11.5.0's selector for a chosen Chip, `[data-mode="selectable"][data-state="on"]` (`glass-chip.css:50`).
- **Press.** Twice the step, by the same mix, on `:active`. No layer and no scale added.
- **A ToggleGroup item** takes the second step on a press: its hover is the register's `--control-surface-bg-hover` (`src/styles/glass/control-surfaces.css:152-153`, `:204-206`), and a press shows nothing today. Keep the rule to `.toggle-group__item`; other parts wear `.control-surface`.
- **Shows.** Gate 24, light and dark, on the page and on a card: hover 1.05 or more off rest, press 1.05 or more off hover, the word 4.5 or more in every frame, each leg five frames or more with no frame over two fifths, no box moves; under Reduce Motion the same colours.
- **Check first.** The Chip paints its tint as an image over its colour (`glass-chip.css:16-19`): see that the step shows through it. Read a chosen Chip too; if it is the same at rest, under a pointer and under a press, give its band the same two steps and add it to gate 24.

### Row 13, new: the dark Card

- **Change.** In dark, on `.card` (`src/components/card/styles.css:39`): `--glass-veil-ink: var(--card); --glass-veil-tier: 1;`. The plate is composed at the element from those two (`src/styles/glass/veil.css:66-92`); the dark veil's ink and base are `src/styles/tokens/dark-arm.css:283-284` and the card is `:99`.
- **Leave alone.** The Card's blur, every other plate (menu, popover, dialog, sheet, toast, alert), and light.
- **Shows.** Gate 20, in pixels: the Card 1.3 or more off the page; on it the ink, both muted inks, the primary, red, success, warning and info as words, a field's placeholder and a quiet word on a resting Chip at 4.5 or more; the Slider's fill 3 or more off its track; no box moves against the head. By sum the Card is 1.42 off the page and the weakest word, red, 4.85 (`design/fold.log`, block H).
- **Then** read gate 12's dark-card columns again: they were read on the near-black card.
- It is question 1. The default is to ship it. If the owner says no, drop the row and add one sentence to the CHANGELOG: 11.5.0 warms light only.

### Row 11, the documents

- **CHANGELOG, the opening list** ("These defaults change how a page looks or answers without you doing anything"). First bullet: the corners; the five lines that keep 11.4's; the three parts those lines do not restore (a square Avatar of 24 and 32 px, a Skeleton in a Card, a `pill` Chip over 32 px); and that `--radius-bar` no longer reaches a Button, an item or a strip.
- **CHANGELOG, further down:** a Card inside a plate is 16; a row is 8 in every floating list and a Select's list is 16 px taller; a wrapped Button keeps a block pad; a chosen Chip in light is a deeper cream; a Chip answers a pointer and a press; in dark a Card has a colour; the Configurator's sections and chips; `--radius-button` is bounded; `--chip-size` is new. Row 9's line as above.
- **MIGRATION:** to make one row taller set `--button-size`, `--toggle-group-item-size` or `--chip-size`, not `height`; `--radius-control` and `--radius-tab` are for a box of one row, and a box that can grow reads `--radius-button`, `--radius-field` or `--radius-card`; a Card flush with its plate's pad gets the strict corner by `--radius-ctx: var(--radius-floor)`; the old Select inset is `--overlay-viewport-inset: 4px` on the list.
- **`radius.css:13-73`,** the canon's table and the bar's paragraph, to this law; `radius-role-canon.test.ts` part 4 reads that table.

## The gate page

Add to `demo/Gate.vue`, with a reader in `tools/gates.mjs` or `tools/marks.mjs` for each:

| For gate | On the page |
|---|---|
| 22, 10 | the Configurator docked, detached and as its gear Sheet, at 390 and 1440 |
| 21 | a DropdownMenu, a Select's list and a Command, each open with a row highlighted |
| 5, 23 | a Card in the middle of a Sheet, a grid of Cards inside a Card, a Card under one class that sets `--radius-ctx: 4px`; a bare box reading `--radius-button` at 28, 44, 60 and 80 px |
| 2 | a Button at `--button-size` 48 and 56; the same heights by `height`; a Chip at `--chip-size` 48 and 56; the strip with `--touch-target` at 60 |
| 25 | each Button size at one row with and without an icon, and wrapped to two and four lines at 120 px wide |
| 11 | a chosen and a resting Chip, with no tone and with green, side by side |
| 24 | an unchosen Chip, a chosen Chip and a ToggleGroup item, each read at rest, under a pointer and under a press |
| 20 | a dark Card on the page, in a Dialog and in a Sheet, holding a paragraph, both muted inks, the five status words, a field, a Chip and a Slider |

Gate 9 keeps its five lines and now expects three exact readings that differ from the head (`DESIGN.md`, section 9, "What the fold did to the gates"). Gate 14's second half is not 11.5.0's.

## Before the tag

1. **Gate 17.** The WebKit hold reads gates 2 to 15 in Playwright's WebKit and 2 to 8 in the simulator's Safari (iPhone 17 Pro, iOS 26.5, booted by `xcrun simctl boot` and shut down in a `finally`). Add gates 21, 22 and 25 to it. `tools/sim.mjs` and the WebKit arms have been checked for syntax only, so the first hold may fail on the tool: read its log before queueing again. The rules lean on `min()`, `max()`, `clamp()` with a percentage, `lh`, `oklch(from …)` and `calc(infinity * 1px)`.
2. **Gate 16.** Pack the tarball; build atlas at rc.13 and /eddiediff with `DESIGN.md` section 8's lines removed. Expect a 40 px Button at 20, a card at 20, a dialog at 28, and the Card in atlas's Filters panel at 16.
3. **Gate 1's browser tests.** Twenty-two test files were cut off at 13 minutes. Run them in parts, each in its own guarded call.
4. **Gate 18,** the grep of added lines, again over all the rows.

## The owner's three answers

| Question | Default, built now | If he says the other |
|---|---|---|
| 1 Dark cards in 11.5.0 | row 13 ships | drop row 13; one CHANGELOG sentence |
| 2 The colour of "on" | row 10 held | row 10 with the warm track |
| 3 A very wide one-row control | a capsule, as built | `useBarShape` sets `bar` for a wide box and a tall one alike (`src/components/_shared/shape/useBarShape.ts:19-25`), so it gets a second value, `wide`, for a box past 20rem on one row, and each control one declaration on it: `border-radius: var(--radius-bar)`. That corner arrives after the observer's first delivery, not on the first frame |

Pictures he is owed, one each: a dark Card before and after (gate 20's page); one light card holding a Switch, a Checkbox, a chosen Chip and a Slider, with row 10 and without; a 360 x 44 Button as a capsule and at 12 px. Then `OWNER-READ.md`'s "not as pictured" lines can be checked against real pictures.

## After the tag

| Row | What | Its gate |
|---|---|---|
| The ring on two translates | `later/c-ring-translates.patch`, plus a transition on both translates for every change: a reader's step on 167 ms, a jump on `--spring-dock-duration`, the same clock and curve on the root and on the stroke, a `cubic-bezier()` or a keyword (`motion-canon.md`, P5). Rewrite its unit tests | gate 14, second half: no frame carries over two fifths of a notch with a 100 ms busy frame after it, on the gate page and on atlas's /sci; the stroke stays within 0.5 px of its host in every frame. In WebKit first |
| The continuous corner | `later/b-continuous-corner.patch` on Dialog and Sheet only; the room Card stays round | gate 10, on a WebKit that draws `corner-shape` |

Atlas's rc.13 is due on 2027-01-07. If the WebKit line allows, the ring is worth a patch release before then; if not, atlas's story points already move the ring by glides.

## 12.0.0

- `later/a-chosen-mark.patch` with four changes: the warm tone if the dock's run takes it; no outline on a tile or an item at rest; a toned selectable Chip neutral at rest; the 0.7 px stroke on a set where one choice moves, held to the dock's gate 6 (`docs/tranches/BL/design/dock/owner-1229/liquid/DESIGN.md`, "Names and gates").
- On release/12.0.0 (5d01bf65a) the three roles are literals and the aliases are gone (`git show 5d01bf65a:src/styles/theme/radius.css`, lines 122-124). Rows 1, 2, 4 and 14 are written again at each element, in `@layer components.glass`. Row 13 is dropped for material-1200's plate and row 12 for restraint-1200's Chip. `DESIGN.md` section 7, "What changes there", has the lines. Nothing has been built on that branch.

## Word owed to other lanes

The orchestrator sends these; each is a fact with its place.

- **The dock's run.** The soft mark mixed from the ink reads L 0.871 at chroma 0.005 in light beside neighbours at chroma 0.024 (`challenge.md`, finding 5). Asked: where no colour is set, mix it from `oklch(from var(--glass-capsule-warm) 0.35 0.07 h)` in light. A page draws whichever tone the dock settles.
- **Atlas.** A row is 8 in every floating list, as its `LANGUAGE.md` section 2 has it. The Card in its Filters panel draws 16. Glass's Dialog and Sheet stay 28 on a phone. The Slider's bronze is held; its own sliders set their fill already (`src/filter/ui/RangeFacet.vue:261`). Row 9 does not cure the ring's steps; the cure follows the tag. A chosen word is a stroke, not a weight; a page's hover is 180 ms.
- **fourier-analysis.** `PaperSearchDropdown.vue:265` reads `--radius-button`: 22 px at most from 11.5.0, and the name is gone in 12.0.0. `PaperSearchResultRow.vue:95` reads `--radius-floor`, which goes from 4 to 8.
- **value.js.** `GenerateControls.vue:477` and `ColorInput.vue:482` read `--radius-control` and become capsules; `--radius-field` gives 16.
- **speedtest.** Only if row 10 ships: `DashboardMapControls.vue:65` and `:135`.

## Not settled here

- Whether the dock's run takes the warm tone.
- Whether atlas agrees to 8 for a list's row. The other way, a 6 px inset and a 14 px row in every list, is in `DESIGN.md` 1.4 with what it costs.
- The precept's check line (row 6).
- The owner's three answers.
