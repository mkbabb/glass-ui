# Warmth: a capsule for one row, a corner from the pad, one soft mark

30 December 2026, by this Mac's clock (`date`). Five seats wrote what is here.

| Seat | When | Model | What it did |
|---|---|---|---|
| study | 07:32 to 07:58 | claude-opus-5-6 | read four versions in Chromium (`STUDY.md`, `log/`, `shots/`) |
| design | 07:57 to 08:25 | claude-fable-5-2 | wrote the law; launched no browser (`design/tone.mjs`, `design/tone.log`) |
| prototype | 08:25 to 11:49 | claude-opus-5-6 | built every row on 11.5.0's head and read the gates in Chromium (`PROTOTYPE.md`, `rows/`, `later/`, `gates/`) |
| critic | 11:50 to 13:17 | claude-opus-5-6 | opened all 68 demo pages with the rows applied and wrote fourteen findings (`challenge.md`) |
| fold | 13:17 to 13:50 | claude-fable-5-2, from its own system identity | this text. It launched no browser and changed nothing in `src/`. Its sums are `node design/fold.mjs`, printed in `design/fold.log` |

Short paths: `src/` is `/Users/mkbabb/Programming/.glass-release-1150/src/` (release/11.5.0 at 4da7093f5, `git -C /Users/mkbabb/Programming/.glass-release-1150 log -1`). `12:` is `src/` on release/12.0.0 at 5d01bf65a (`git show 5d01bf65a:<path>`). `atlas:` is `/Users/mkbabb/Programming/.u-build/r13-latch-atlas/`. `dock:` is `docs/tranches/BL/design/dock/owner-1229/`. `LANGUAGE.md` and `APPLE.md` are atlas's, in `/Users/mkbabb/Programming/sci-report/atlas/docs/tranches/U/design/owner-1230/`. "The rows" are the prototype's eleven patches in `rows/`; "as built" is what they draw.

## The design in one paragraph

Three numbers set every corner outside the dock: a control is a capsule, a plate's corner is 20 px, and the small corner inside a plate is 8 px. A control's corner is half of its one-row height and stays that number when the control grows, so one row is a capsule and three rows are a rounded rectangle, which is the dock's own law. A plate's corner is its pad plus 8, which gives 16 for a hint, 20 for a card and 28 for a dialog or sheet. Fields, headings and tiles are 16. A row in any floating list is 8, and a Card inside another plate is 16. No script measures anything and no corner changes value when a box changes size. The corner is what 11.4 took, and it comes back whole in 11.5.0. With it, 11.5.0 gives the dark Card a colour of its own, makes a chosen Chip in light a deeper cream where it is white today, and lets a Chip answer the pointer. One colour for "on", the soft mark with its tick, and dark menus and dialogs are 12.0.0's. The ring by atlas's dock still steps after 11.5.0; its cure is the ring on two translates, the first row after the tag. Nothing is added in place of the pointer's gleam or the press's shrink.

## 1. The corner law

### 1.1 Three numbers

| Role | Token | 11.5.0's head | Now | Line |
|---|---|---|---|---|
| mark | `--radius-mark` | 4 px (`var(--radius-sm)`) | `0.5rem`, 8 | `src/styles/theme/radius.css:135` |
| control | `--radius-control` | 6 px (`var(--radius-md)`) | `var(--radius-stadium)` | `:164` |
| surface | `--radius-surface` | 10 px (`var(--radius)`) | `1.25rem`, 20 | `:136` |

- `--radius`, `--radius-sm`, `--radius-md` and `--radius-xl` keep 10, 4, 6 and 12: atlas, value.js and keyframes.js use them as steps (`STUDY.md` section 2). Every rule below is a `min()` or a sum of the roles, so a theme still reaches every corner.
- **The names a site reads on a box of its own are bounded.** `--radius-field` and `--radius-badge` stop at 16, `--radius-bar` at 12, `--radius-card` is 20. `--radius-button` was 10 px in 11.3.1 and 6 in 11.4.1 (`git show v11.3.1:src/styles/theme/radius.css`, line 159; `v11.4.1:`, line 154), and with the rows as built it is the round role with no bound. fourier-analysis draws each paper search result with it, and that label wraps and is never cut (`git -C /Users/mkbabb/Programming/fourier-analysis show origin/HEAD:web/src/components/paper/search/PaperSearchDropdown.vue`, line 265; `PaperSearchResultRow.vue:79-87`), so a result of three lines would be a bar with full round ends. `--radius-button` becomes `min(var(--radius-control), calc(var(--touch-target) / 2))`, 22 px: a capsule to 44 px tall and a rounded rectangle past that (`design/fold.log`, block G). Glass's own one reader is a 32 px box (`src/components/toast/ToastAction.vue:23`, `rounded-button`), so nothing of glass's changes.
- **Two names are the round role itself and stay unbounded:** `--radius-control`, and `--radius-tab`, the seam a site retunes its strips by (`radius.css:171-173`). They are for a box of one row. A site's own box that can grow reads `--radius-button`, `--radius-field` or `--radius-card`. `MIGRATION.md` says so.
- **11.4's corners back, by five lines** at a site's root: the three old values, `--radius-dialog: 10px` and `--radius-badge: 4px`. They restore every reading of the study's parts (`log/parts-four.log`). Three parts keep the law's corner under them, because 11.4 drew each off its own rule: a square Avatar of 24 or 32 px draws 6 and 8 where it drew 10, nearly a circle; a Skeleton in a Card draws 4 where it drew 10 inside a 10 px card; a `pill` Chip taller than 32 px is a capsule where it stopped at 16 (`gates/gates-chromium.log`, `warm 1440 light gate 9`). The CHANGELOG names the three.

### 1.2 Controls: the law of one row

```
one row at its rung           the same control, three lines
╭──────────────╮  r = R / 2   ╭──────────────╮  r = R / 2, unchanged
│    Primary   │  R = 40      │ Charters and │
╰──────────────╯  r = 20      │ other public │  64 tall, corner 20
                              │ school units │  share 20 / 32 = 0.63
                              ╰──────────────╯
```

A control knows its rung R, the height of one row of it. Its corner is `min(var(--radius-control), R / 2)`. At one row that is half the box, a capsule. Taller, it is the same number on a taller box, a rounded rectangle. The dock takes the same rule: "a dock of more than one line keeps the one-row number" (`dock:DESIGN.md` section 1).

| Control | R | The rule reads | One row | Grown |
|---|---|---|---|---|
| Button, every size and the icon arm | `--button-size` (`src/components/button/styles.css:41`, `:483-495`) | `calc(var(--button-size) / 2)` | 28, 36, 40, 44 (`src/styles/tokens/sizing.css:31-34`), 50 for `md` under a coarse pointer (`src/styles/tokens/light-dark.css:19-20`): a capsule; an icon Button a circle | 150 x 64 draws 20 (0.63); set 110 tall, 20 (0.36) |
| ToggleGroup item | `--toggle-group-item-size` (`src/components/toggle-group/styles.css:62`) | the same | a capsule | set 90 tall, 20 (0.44) |
| Chip, `rounded` and `pill` | a line and its size's block pad, or `--chip-size` where a site sets it | `calc(0.5lh + var(--_chip-pad))`; under a coarse pointer no less than half a touch row (`rows/2-one-row.patch`, the hunks on `glass-chip.css` and `chipVariants.ts`) | a capsule at each size and both pointers | three lines keep the one-row number: 9 on `xs`, 16 on `md` |
| Badge | a line and its pad | `--radius-badge: min(var(--radius-control), var(--radius-pill))` (`radius.css:165`) | 26 tall: 13, a capsule | two lines, 40 tall: 16 |
| Segmented strip, horizontal | the track | `--radius-tab`, unchanged (`src/components/tabs/styles/segmented.css:52-53`) | a capsule at any width; the track is the tab's corner plus its trim | vertical: `--radius-strip`, 16 |
| A bare `.glass-capsule` of a site's own | not known | half a touch row, 22 (`rows/2-one-row.patch`, the hunk on `glass-capsule.css`) | a capsule to 44 px | 22 |
| Dialog's close, theme toggle, a row's icon button, Chip `icon` | square boxes | `var(--radius-control)`, unchanged | circles | |

- Read in Chromium with the rows: 33 controls at one row are capsules under both pointers, and each keeps its one-row corner at three lines or set 90 and 110 px tall, on the first painted frame (`PROTOTYPE.md`, gates 2 and 3).
- Button and Chip both wear `.glass-capsule` (`Button.vue:133`, `chipVariants.ts:4`), so the rung goes through one private name, `--_row-end`, that each control sets and both base rules read.
- **Each Chip size names its own block pad**, `--_chip-pad`. Half a line plus the largest pad was right for `lg` only: a grown `xs` Chip drew 14.9 where its row's corner is 9 (`PROTOTYPE.md`, "What the browser showed", 3). `lh` runs from Safari 16.4, glass's floor (`vite.targets.ts:8`).
- **A site that makes one row taller sets the size, not the height.** A Button laid 48, 56 or 64 px tall on one row by `height` draws 20, shares of 0.83, 0.71 and 0.63, and a Chip 17.5 (`challenge.md`, finding 11): the rung is read from the size name. `--button-size` and `--toggle-group-item-size` are those names. The Chip gets one, **`--chip-size`**: unset it changes nothing; set, it is the Chip's one-row height and its corner is half of it. `MIGRATION.md` gives the line.
- **A wrapped Button keeps a block pad.** A Button has a line height of 1.1 and no block padding (`button/styles.css:76`, `:91`), so on the track's page a wrapped `md` Button of four lines is 74 px tall, its first line's box starts 1 px above the Button and its last ends on the foot; the head draws the same (`challenge.md`, finding 13). It takes a block pad of 15 % of its rung, 6 px on `md`, inside the `min-block-size` it already has (`button/styles.css:70`): one row is the same height to the pixel while what it holds is no taller than 70 % of the rung, and a wrapped Button keeps that pad above its first line and below its last, where a Chip beside it has 6 to 8 (`design/fold.log`, block E). Half of the row less one line would be a deeper pad, and it would grow a one-row Button whose icon is taller than its line.
- `useBarShape` and `data-shape="bar"` stay on the elements in 11.5.x and stop choosing a corner (`button/styles.css:510-512`, `toggle-group/styles.css:89-91`, `tabs/styles/segmented.css:224-229`). So `--radius-bar` no longer reaches a Button, an item or a strip; it keeps its name and its 12 px for a site's own bars. 12.0.0 has already deleted the script (`git ls-tree 5d01bf65a src/components/_shared/shape` prints nothing).
- A box that changes height never changes its corner's value, so no corner needs a tween.

### 1.3 Fields, headings and tiles: 16

A thing you type in, a heading that opens, and a tile are rounded rectangles at every height: `min(var(--radius-control), var(--radius-pill))`, 16 px. Capsule means press; 16 means type or open.

| Part | Line | Draws |
|---|---|---|
| Input, Textarea | `src/components/_shared/field/control.css:156`, `:187` | 16 on 40 (0.80), on 44 (0.73), on 68 (0.47): no change of rule |
| Select trigger, Command field, `.input-pill` | `src/styles/glass/control-surfaces.css:43`, `:355`; `src/components/command/styles.css:49`; `src/styles/utilities/components.css:20` | the same, no change |
| ToggleGroup tile (`shape="cell"`) | `src/components/toggle-group/styles.css:127` | 16, no change |
| Chip `cell` | `src/styles/glass/glass-chip.css:111-114`, today the card's corner | `min(var(--radius-card), var(--radius-pill))`, 16 |
| Accordion and Collapsible heading | `src/components/_shared/disclosure/disclosure.css:45`, today the bare control corner: 64.5 px on 129 (`log/parts-three.log`) | the field's bound: 16 on 48 (0.67), 16 on 129 (0.25) |
| Vertical strip | `--radius-strip`, `radius.css:161`, today bounded at 12 | bounded at the pill, 16, as `12:styles/theme/radius.css` already has it |

A row inside a floating list is not in this family: it stands against a plate's pad and takes the mark (1.4).

### 1.4 Plates: the corner is the pad plus the mark

```
╭────────────────────╮   outer corner  = pad + 8
│  pad               │   inner corner  = outer - pad = 8
│   ╭────────────╮   │
│   │  r = 8     │   │   hint   8 + 8 = 16     card  12 + 8 = 20
│   ╰────────────╯   │   room  20 + 8 = 28
╰────────────────────╯
```

Glass has three pads (`src/styles/tokens/sizing.css:157-159`): 8 for a hint or small card, 12 for a card, menu, popover or toast, 20 for a dialog, sheet or room card. Each plate's corner is its pad plus the mark, so a box against the pad rounds at the mark by subtraction, which is Apple's concentric rule and glass's own relay (`radius.css:186-201`). This is the corner "in proportion to its size": a larger plate has a deeper pad and takes a larger corner.

| Plate | Pad | Corner | How it is written | Line today |
|---|---|---|---|---|
| Tooltip; Card `size="sm"` | 8 | 16 | `min(var(--radius-surface), var(--radius-pill))` at the part | `src/styles/glass/overlay-plate.css:161`; `src/components/card/styles.css:55` |
| Card, Popover, menu, Select's list, Command, Toast, Alert, a table's card, a deck's stage, a room card `size="sm"` | 12 | 20 | `--radius-card`, unchanged | `card/styles.css:43`; `overlay-plate.css:89` |
| Dialog, Sheet, room card | 20 | 28 | `--radius-dialog: calc(var(--radius-surface) + var(--radius-mark))` | `radius.css:151`; `src/components/dialog/styles.css:21`; `src/components/sheet/styles.css:593-609`, `:844-857`; `card/styles.css:51` |

- **The pads hold.** They are written as "the corner less 4px" (`sizing.css:158-159`), so 20 px would move a card's pad from 12 to 16. The rule becomes "the corner less the mark": `clamp(0.75rem, var(--radius-surface) - var(--radius-mark), 2rem)` and the same for the room. At 20 and 8 that is 12 and 20, and at 11.4's 10 and 4 it is still 12 and 20. Read: the study's card is 113 px tall at 390 and 129 at 1440, and its popover 168 and 153, the same as on the head (`gates/gates-chromium.log`, gate 6, `warm` and `today`).
- **What stands against the pad rounds at the mark.** A Skeleton and a picture read the relay, `max(var(--radius-floor), calc(var(--radius-ctx) - var(--radius-inset)))`, and get 8.
- **A row in a floating list is 8, in all three lists.** A menu's row gets 20 less 12 (`src/styles/utilities/base.css:233-236`), and so does a Command's. The Select's list pads its rows by 4 px (`overlay-plate.css:433`), so the same subtraction gave its option 16, a full capsule on a 32 px row: on one page a highlighted menu row was a tile, 115 x 32 at 8, and a highlighted option a pill, 148 x 32 at 16 (`challenge.md`, finding 4). The Select's list takes the plate's pad, 12, and its option is 8. An 8 px option at the 4 px inset would leave 0.69 px between its corner and the list's, against 4 at the sides (`design/fold.log`, block C), so the pad moves and not the option alone. The list is 16 px taller and its words stand 8 px further in; nothing on a page moves. The other way to one shape is a 6 px inset and a 14 px row in every list. It needs a fourth pad, moves every menu's rows, and reads close to a capsule, which here means press; it is recorded and not taken.
- **A Card inside a plate is 16.** As built, one rule gave every Card inside a Card, a Dialog, a Sheet or a menu plate the mark, 8, at any depth and with the weight of three classes (`rows/4-plates.patch`, the second hunk on `card/styles.css`). That is true only for a Card against the corner. A Card in the middle of a sheet touches no corner, and those 8 px Cards were the squarest things in every picture, squarer than the 10 that drew the owner's words (`challenge.md`, finding 3; `shots/proto/page-1440-dark.png`, "8 inside"). Atlas's Filters panel holds one (`git -C /Users/mkbabb/Programming/.u-build/r13-latch-atlas show HEAD:src/filter/ui/SelectionSetPane.vue`, line 188). The rule goes. One rule of one class's weight takes its place: a Card inside a plate draws `min(var(--radius-card), var(--radius-pill))`, 16, one step down the plates' own ladder. Against a 12 px pad its corner stands 15.3 px from the outer one, and 23.3 against a room's 20 (`design/fold.log`, block D): wider at the corner than at the side, never pinched. A site's single class that sets `--radius-ctx` on its Card wins, and so do `size` and `corner` on the Card. A site that wants the strict inner corner for a Card flush with the pad sets `--radius-ctx: var(--radius-floor)` on it.
- **A section of the Configurator's inspector is not a card.** Its corner is told a 20 px inset (`src/components/configurator/Configurator.vue:336`) while it runs from edge to edge of the frame (`src/components/configurator/styles.css:136-157`), so with the frame at 20 it drew four 8 px notches and a second hairline 1 px from the frame's (`challenge.md`, finding 1). Where a section touches its frame it takes no corner and no side edge: a hairline between sections and nothing else, and no fill the frame does not cut. The three preset chips lose their hard shadow (`Configurator.vue:435`, `shadow-cartoon`), which under a capsule shows as a dark crescent that their scroller cuts; `restraint.md:53-55` allows one soft shadow at most.
- A capsule control or a 16 px field inside a plate keeps its own shape, by the nesting law in `radius.css:75-89`.
- **Text stays out of the arc.** A corner of r cuts 0.29 r at 45 degrees: 4.7, 5.9 and 8.2 px against pads of 8, 12 and 20.
- A one-line plate (an Alert of 44 px) draws 20 of a possible 22 and reads as a capsule, which is what one row is everywhere else.

### 1.5 Marks, media, tables, carousels

| Part | Rule | Draws |
|---|---|---|
| Checkbox's box, keycap | the mark, bounded at 4 px: `min(var(--radius-mark), var(--radius-sm))` (`src/components/checkbox/styles.css:10`; `src/styles/utilities/base-misc.css:286`) | 4 px, as today. At 8 px a 16 px box is a circle and reads as a radio |
| Slider's readout, Metric's loading bar | the mark (`src/components/slider/styles.css:941`; `src/components/metric/styles.css:124`) | 8 on 24 |
| Avatar `shape="square"` | `clamp(var(--radius-mark), 25%, var(--radius-media))` (`src/components/avatar/styles.css:137`); the box is square, so a percentage is a round corner | 24 and 32: 8. 40: 10. 64: 16. 80 and up: 20 |
| Skeleton | `min(var(--radius-media), <the relay>)` (`src/components/skeleton/Skeleton.vue:114`) | 8 inside a card, the card's 20 alone |
| A picture or figure as large as a card | `--radius-media`, the surface | 20 |
| Table | the frame is a plate, 20 (`src/components/table/styles.css:23`, `src/components/data-table/styles.css:151`). Cells, row grounds and the pinned header are square inside it and are cut by the frame | |
| Carousel | a slide is a plate, 20 (`src/components/deck/styles/stage.css:46`). A tray is a room, 28, and its pad is 28 less what it holds: 8 for slides of 20, 12 for preview tabs of 16. A preview tab's picture is 8. The story track draws these parts; this is their arithmetic, and it is `LANGUAGE.md` section 2's | |

### 1.6 No large ellipse

- No rule writes `50%` on a box that is not square. `--radius-circle` stays for dots, thumbs and round avatars.
- No fixed corner is over 28 px. A control's corner is half of one row of it: 25 px on the 50 px rung a coarse pointer gives, and 30 where a site scales that rung to 60, as atlas's /usf does (`/Users/mkbabb/Programming/sci-report/atlas/docs/tranches/U/loop/P5/research/D3-S1.md:214`, `:373`).
- So a part of glass taller than 64 px never draws a corner over 30 px, and a part that is not a control never over 28. Read on 378 boxes, 24 to 300 px tall and 60 to 600 wide, and on glass's 68 demo pages at 1440 and 390, where no box outside a dock and over 56 px on both sides drew over 28.5 (`PROTOTYPE.md`, gate 4; `challenge.md`, "What held").
- A site's own box holds to it through the bounded names of 1.1. The two unbounded names are for one row, and a box of one row cannot be an ellipse.
- What CSS cannot do: read a box's height. A plate between 40 and 56 px tall with a 20 px corner is nearly a capsule. That is allowed, as one row.

### 1.7 A continuous corner

Safari on iOS draws `corner-shape` since 27.3 (`STUDY.md` section 6). `superellipse(K)` at the same radius is squarer than a round corner: at 45 degrees it stands 0.293 r off the box's corner for K = 1, 0.217 r for 1.5 and 0.159 r for 2 (`design/tone.log`, block 4). So the radius grows with the shape, inside the same `@supports` rule: 1.35 times for K = 1.5.

- **Dialog and Sheet take it**: `corner-shape: superellipse(1.5)` with `border-radius` 38 px (28 x 1.348 = 37.7). They are tall, so two 38 px shoulders never meet. Where the property is not drawn, the round 28 stands, and the two cut the same depth: 8.2 px.
- **The room Card stays round.** A site can lay one 64 px tall, and Chromium drew it there as a full capsule at 37.8 px (`PROTOTYPE.md`, "Not read, and not done"). The first design gave it the continuous corner with the other rooms.
- **A Card takes it at 27 px only if gate 10's picture of a 44 px card passes.** Two 27 px shoulders meet on a card under 54 px tall.
- **Never** on a capsule, a field or a hint: it would square their ends.
- **In 11.5.0 nothing new is drawn.** `--corner-shape-panel` becomes `round` (`radius.css:251`), because the Configurator takes `superellipse(2)` at a radius made for a round corner (`src/styles/glass/squircle.css:47-49`), which a phone on 27.3 draws squarer than one on 27.2 by the study's arithmetic (`STUDY.md` section 6; no Safari has read it). The note at `radius.css:208-211` that Safari gives no sign of the property is corrected. The Sheet's rule stays as it is: no element wears `.sheet-animate`, so it paints nothing (`squircle.css:44-46`).
- The continuous corner ships when a WebKit that draws it has read gate 10. The simulator here is iOS 26.5 and draws the round form.

### 1.8 Where three numbers are not enough

| What three numbers cannot say | What carries it |
|---|---|
| a capsule for one row, not for three | the rung, R / 2 (1.2) |
| a control whose row is not known | half a touch row, 22 (1.1, 1.2) |
| a field against a button | the bound at 16 (1.3) |
| a plate by its size | the pad (1.4) |
| a plate inside a plate | one step down, 16 (1.4) |
| a Badge against a Checkbox | the Badge reads the control's capsule; the Checkbox the mark, bounded at 4 (1.5) |
| a square avatar at any size | a quarter of its side, between the mark and the surface (1.5) |
| a continuous corner | its own radius, 1.35 times (1.7) |

None is a fourth number a theme sets.

**The count of three.** `restraint.md:114-115` asks for three radius tokens a view or fewer, and its test counts the distinct corners a page paints, with a pill counted once and sixteen pages listed as over (`tests/styles/radius-budget.browser.test.ts`, `BUDGET`, `OVER`). Under 11.4 a token and a painted value were the same thing. Under this law a view paints the capsule, 16 and 20, and by arithmetic from them 8 inside a plate, 28 on a room and 4 on a tick box. The prototype made the test pass by adding two pages to the list (`rows/6-tests.patch`, lines 113-114). The list does not grow. The test leaves out the corners the law derives from a token (8 inside a plate, 28 on a room, 4 on a tick box, a square Avatar's quarter) and counts every other distinct corner as before; the budget stays 3 and the list stays the head's sixteen. If either of the two pages still paints a fourth corner, that corner is cured on the page. The precept's check line takes the same sentence, by the orchestrator's word, since the precepts are the owner's.

## 2. What was warm, what took it, what returns

Read side by side by the study, light and dark: `shots/four-controls-*.png`, `four-surfaces-*`, `four-menu-*`, `four-popover-*`, `four-dialog-*`, with tones in `log/read.log`.

| Loss | Taken by | What is done | Release |
|---|---|---|---|
| **Corner.** Capsules, 16 and 24 became 6, 10 and 4 (`STUDY.md` section 1) | 11.4.0 | section 1, whole | 11.5.0 |
| **Tint, light.** Grey panes, L 0.895 | older than 11.4 | already back: cream cards at L 0.980, a honey primary at L 0.811 (`log/read.log`) | in 11.5.0's head |
| **Tint, dark.** A card reads L 0.147 on a page of 0.146: an outline on black (`shots/four-surfaces-dark.png`) | never there | the Card takes the theme's own dark card, solid: section 2.1. Menus, popovers, dialogs and sheets follow in 12.0.0 | 11.5.0 for the Card; 12.0.0 for the rest |
| **The Slider's amber** (`v11.3.1 slider/styles.css:213`) became the theme's ink | 11.4.0 | held until every "on" has one colour: section 2.2 | 12.0.0, or 11.5.0 by the owner's word |
| **The chosen Chip in light** is white, paler than the Chips that are not chosen (`shots/chosen.png`) | older than 11.4 | the wash that whitens it goes, and its fill is the cream, deeper: section 3 | 11.5.0 |
| **Shadow.** Two layers under a card became one; 6 px below a light card L 0.910 became 0.946 | 11.4.0 | stays at one. The owner has asked for less shadow since (`docs/precepts/restraint.md:53-55`), and a Select's stacked shadow stays gone | none |
| **Light.** A card rose to a larger shadow on focus; fields in a popover had their own fill and rim | 11.4.0 | a card holds still, by the ruling. A seated field keeps one edge: with its 16 px corner back it reads as a field again (`shots/three-popover-light.png`) | none |
| **Answer.** A Chip under a pointer shows nothing at all; a press on a Button shrinks to 0.97 and changes no tone (`log/read.log`, `v1150` rows) | never there; the shrink is older | a Chip deepens under a pointer and again under a press: section 3. The shrink goes, and the Button's press takes a tone, in restraint-1200's cut | 11.5.0 for the Chip; 12.0.0 for the rest |

**Is enough left once the gleam and the shrink are gone?** Yes, on three conditions: the corner returns, the dark plate has a colour, and every control answers the hand. 11.5.0 meets the first whole, the second for the Card, and the third for the Chip, the one control that showed nothing. With those, a control at rest is a warm capsule on a warm plate, a hover deepens it, a press deepens it again, and every change is a tween. Nothing is put in the place of the gleam or the shrink: `restraint.md` rule 4 says a cure removes and never swaps one ornament for another.

### 2.1 The dark plate: the Card in 11.5.0, what floats in 12.0.0

The cause is one line: in dark the plate is `oklch(0.17 0.03 70)` at 0.18 over the page (`src/styles/tokens/dark-arm.css:283-284`), which stands 1.00 off it (`design/tone.log`, block 1). The theme's own dark card, `hsl(26 22% 17%)` (`dark-arm.css:99`), is the plate 12.0.0 draws: L 0.295 at hue 59, 1.42 off the page (`design/fold.log`, block H).

The first design held all of it for 12.0.0, because over a light ground the muted ink reads 3.86 on a plate at 0.892 (`design/tone.log`, blocks 1 and 7). That figure is for a plate that lets its ground through, which a menu or a popover does. **A solid Card has no ground behind it.** At full strength every ink holds on it: ink 11.17, strong muted 7.23, muted 5.43, primary 5.70, red 4.85, success 8.14, warning 7.55, info 5.44 (`design/fold.log`, block H). The other reason given, that every dark page would change days before a tag, is what 11.5.0 already does to every light page (`challenge.md`, finding 8).

- **11.5.0:** in dark the Card, and only the Card, paints the theme's own `--card` at full strength. The plate is composed at the element from `--glass-veil-ink` and `--glass-veil-tier` (`src/styles/glass/veil.css:66-92`), so the rule is two values on `.card` in dark. Its blur is left as it is: an opaque fill hides what the blur draws, but taking the filter off changes what a Card contains and stacks, and material-1200's cut sets every plate's blur in 12.0.0.
- **12.0.0:** every plate is the card at one ladder in both themes, with dark inks lifted on the plates that float (`docs/tranches/BL/design/material-1200/LANDING.md`, row W-H.1). That cut replaces this rule; the colour is the same.
- Atlas paints its own dark paper, so its pages do not change by it. The other sites' dark cards do.
- It is question 1 for the owner. If he refuses it, 11.5.0 warms light only, and the CHANGELOG says so in one sentence.

### 2.2 The Slider's fill, and one colour for "on"

The slider has no thumb, so the end of its fill is the value and must stand 3:1 off the track (`src/components/slider/styles.css:228-241`). The track is the ink at 50 % in light.

| Fill | Light, off the track | Dark, off the track |
|---|---|---|
| today: the ink in light, `hsl(48 10% 70%)` in dark | 4.99 to 5.07 | 4.43 to 6.82 |
| 11.3.1's amber, `--glass-capsule-warm` | 2.38 to 2.41, under 3 | 1.04 to 1.60 |
| the warmest that holds: `oklch(0.35 0.07 70)` in light, `oklch(0.84 0.10 75)` in dark | 3.27 to 3.32; read 3.28 to 3.30 | 5.39 to 8.29; read 8.23 to 8.27 |

True amber cannot return to a slider without a thumb in light (`design/tone.log`, block 3; `gates/marks-chromium.log`, gate 15).

The bronze was built as row 10 and **is held**. With it one light card shows four colours for "on": the Switch, Checkbox and Badge near black, the primary Button honey, the chosen Chip grey, the Slider brown on a cold grey track. In dark the Slider is amber beside a violet Switch and Checkbox (`shots/proto/page-1440-light.png`, `page-1440-dark.png`, middle column; `challenge.md`, finding 6). It is also a default that stops following the theme's `--accent-color`, in a minor. Of the sites, value.js, keyframes.js, fourier-analysis and daraksha set `--slider-range-bg` and would see no change; atlas sets it too (`atlas:src/filter/ui/RangeFacet.vue:261`). speedtest uses the Slider and sets nothing (`git -C /Users/mkbabb/Programming/speedtest show origin/HEAD:src/components/dashboard/DashboardMapControls.vue`, lines 65 and 135), so its map's sliders would turn brown.

- **Default:** the Slider keeps the theme's accent in 11.5.0. The Switch, the Checkbox, the Slider and the chosen mark move to one colour together in 12.0.0, where the theme's accent in dark is violet and changing what reads it is the owner's.
- **If the owner wants the bronze now** (question 2), row 10 ships as built with its track warmed to the same hue at today's lightness, `oklch(0.631 0.03 70)`, which keeps the fill 3.28 off it and the track 3.30 or more off its ground (`design/fold.log`, block I), and speedtest is told.
- `LANGUAGE.md` section 3 counts on the bronze. Atlas's own sliders set their fill, so they are atlas's either way; atlas is told which way the default went.

## 3. A chosen control on a page

Six drawings of "on" stand today, four of them a fill with an edge (`STUDY.md` section 4). The owner's answer on the dock settles the drawing: the mark is soft, and the state is told at 3:1 by the word and icon in the same shape, never by a ring, a line or a second edge (`dock:RULING.md`, "The owner's answers on the frosted page"). The dock's run draws that mark and the strip's lens (`docs/tranches/BL/driver/dock-liquid-1230.js`; `dock:liquid/LIQUID.md`). A page takes that mark as the dock's run leaves it and adds only what a page needs.

**One shape.** The control's own shape, filled with its tone at the soft strength: 17 % in light and 13 % in dark, the dock's figures (`dock:frosted/trees/arm/src/components/dock/styles/controls/mark-soft.css:5`, `:11`); if the dock's run moves them, the page's follow.

**One edge.** The fill's own boundary. Nothing is drawn on it or over it.

**One colour, and it is warm.** Mixed from the theme's ink, the soft fill in light is a grey capsule among cream ones: L 0.871 at chroma 0.005 beside a neighbour at chroma 0.024, the coldest thing on the light page (`PROTOTYPE.md`, "What the browser showed", 5; `challenge.md`, finding 5). The dock's run mixes its mark from the ink too where a seat has no colour (`dock:liquid/DESIGN.md` section 3, the fill's row). Where no colour is set, the tone in light is the theme's warm hue at depth, `oklch(from var(--glass-capsule-warm) 0.35 0.07 h)`: the hue that already colours the primary Button (`src/styles/tokens/glass-fx.css:114`), so a theme that sets its own warm colour gets its own mark. That is this track's request to the dock's run, with the numbers; the mark is the dock's to settle, and a page draws whichever it settles, so the two cannot differ.

| Control | Goes | Line |
|---|---|---|
| Chip | the wash added over the fill with `plus-lighter`, which turns the light fill white | `src/styles/glass/glass-chip.css:76-101` |
| ToggleGroup item | the 55 % rim and the inset rim lines; the fill moves from 20 % ink to the soft strength | `src/styles/glass/control-surfaces.css:135-141`; `src/components/toggle-group/styles.css:176` |
| ToggleGroup tile | the 2 px perimeter and its second pixel on `::before` | `control-surfaces.css:240-263` |
| Segmented option | its frame and recess line: the dock's run | `src/components/tabs/styles/segmented.css` |
| Menu row, option | nothing: a tint and no edge already. Its dot or tick stays | `src/components/_shared/menu/menu.css:24-25` |
| Checkbox, Switch | nothing: each is its own mark | |

**At rest, a fill and no outline.** As built for 12.0.0 the tile that is on is a soft fill and the tile that is off keeps a hard 1 px outline at 55 % ink, so the control that is not chosen has the edge, and in dark the outlined one is the first thing the eye finds (`shots/proto/chosen-chromium-whole-light.png`, `-dark.png`; `challenge.md`, finding 10). A tile and an item at rest keep their resting fill and lose the outline. `LANGUAGE.md` section 3 rules the same for a chip: "a faint fill, never an outline".

**A Chip with a tone of its own.** At rest it wears 12 % of its tone (`src/components/chip/Chip.vue:72-79`), so chosen it is no darker than not chosen: 0.942 and 0.941 as built for 12.0.0, and only the tick tells it. In 12.0.0 a selectable Chip at rest takes the neutral fill, and its tone shows when it is chosen.

**What tells it, in numbers.** The first row is arithmetic (`design/tone.log`, blocks 2 and 6); the rest were read in pixels with the 12.0.0 patch (`gates/marks-chromium.log`, `chromium whole`).

| | Light page | Light card | Dark page | Dark card |
|---|---|---|---|---|
| the soft fill against its ground, by sum | 1.42 | 1.42 | 1.32 | 1.44 |
| the same, read | 1.42 | 1.42 | 1.32 | 1.33 |
| the chosen word on it, read | 11.82 | 11.59 | 14.94 | 14.83 |
| a quiet word at rest, read | 4.76 | 4.73 | 7.21 | 7.17 |
| chosen word against quiet word, read | 3.33 | 3.33 | 2.54 | 2.55 |

- The chosen word and glyph are the ink in light and white in dark; the words that are not chosen take the quiet ink. That is 3:1 in light.
- **In dark two inks cannot stand 3 apart** while the quiet one keeps 4.5: 2.54 to 2.59 was read on the page and on a card, where the first design's sum gave 3.09 on the page (`PROTOTYPE.md`, gate 12). The dark card's two columns were read on the near-black card 11.5.0's head draws, and are read again on the solid card of section 2.1, where the sum gives the chosen word 9.71.
- So a control that turns on by itself also draws a **tick**: a selectable Chip, a tile, a ToggleGroup of `type="multiple"`, a menu's checkbox row. An `icon` Chip draws none: a square box has no seat for it.
- **A set where one choice moves** (a ToggleGroup of `type="single"`, the strip) has no tick, and in dark it was told at 2.59 and by weight alone. It takes a second cue of the same shape, as the dock's run built it: the chosen word and icon carry a 0.7 px stroke of their own ink in the same box, and an icon marked `data-fill` fills (`dock:liquid/LIQUID.md`, "Mark", and "Where the build leaves the design"). It is held to that design's gate 6: the pixels that change by 3:1 or more are a quarter or more of those the resting word inks. Every item carries the stroke, transparent until chosen, so no word changes width.

**The tick moves nothing.** A selectable Chip keeps a seat for it: its inline pad is 22 px where it is 14 (`chipVariants.ts:10`), and the tick stands in the start pad. The word and the box never move; a selectable Chip is 16 px wider than today, chosen or not. A tile keeps 28 px at its end for the tick, 16 more than its pad (`PROTOTYPE.md`, "Where the build differs").

**It answers.** Hover deepens the fill to 22 % in light and 16 % in dark, press to 27 % and 19 %.

**Focus.** One 2 px ring, 2 px off the control on a bare page, at offset 0 where the control sits on another part's glass (`dock:DESIGN.md` section 5).

**Forced colours.** The fill is `Highlight` and the word and tick `HighlightText`, set together on the chosen selector. The rules are written and not read.

### In 11.5.0: the Chip alone

The rest of this section is 12.0.0's, built with the dock's mark. 11.5.0 changes the Chip alone: the first three below are row 7, and the fourth is row 12.

1. **The light Chip's wash goes** from 60 % to 0 (`glass-chip.css:77`). Read: the chosen Chip was paler than its neighbour by L 0.033 and is darker by 0.156 (`gates/marks-chromium.log`, `today light page` and `warm light page`).
2. **Its fill is warm.** The band under the wash is the card mixed with the Chip's tone (`src/components/chip/accent-tone.css:37-41`), and with no tone set that is the theme's `--primary`, near black in light. So with the wash gone the chosen Chip read L 0.811 at chroma 0.010 beside a neighbour at 0.967 and 0.024: under half its warmth, and it looks disabled (`challenge.md`, finding 5; `shots/proto/chosen-chromium-warm-light.png`). In light, a Chip with no tone mixes the warm tone above. At the band's 22 % (`glass-chip.css:9-10`) that is L 0.842 at chroma 0.024, the neighbour's own chroma, 0.125 darker than it, with the ink at 10.7 on it (`design/fold.log`, block A). It is a sum and has not been drawn.
3. **A toned Chip is told too.** Green read 0.934 chosen against 0.967 at rest, 0.033 apart, where gate 11 asks 0.05 (`gates/marks-chromium.log`, `warm light page`, "toned chip"). In light the band's strength goes from the tint floor plus 10 points to the floor plus 18, 30 %. By the rate read (0.033 for 10 points) that is 0.059 for a toned Chip; the warm untoned Chip at 30 % is L 0.791 at chroma 0.029 with the ink at 9.05 (`design/fold.log`, blocks A and B). The dark arm is not changed.
4. **A Chip answers the hand.** An unchosen selectable Chip reads L 0.967 at rest, on hover and on press in light, and 0.195 at all three in dark (`challenge.md`, finding 9; `STUDY.md` section 3). It takes the step restraint-1200's cut gives it, so 12.0.0 does not change it again: under a pointer its resting fill mixes 12 % of the ink in light and 8 % in dark (`docs/tranches/BL/design/restraint-1200/cure.patch:1804-1814`), and a press mixes twice that, as a Button's press doubles its hover step (`button/styles.css:48-49`). A ToggleGroup item, which deepens on hover and shows nothing on a press, takes the same second step. It adds a state and removes nothing. Each is a colour on the control's own node, tweened both ways on the control's clock.

## 4. Row 5: what jitters by the dock

Glass draws one thing there: `ScrollProgressRim edge="border"`, the line round atlas's dock (`STUDY.md` section 5; `shots/fault-row5-rim.png`). No Skeleton, Progress or dot ring of glass is on /sci.

| Cause | Whose | State after 11.5.0 |
|---|---|---|
| The ring is drawn by script once a scroll event, and the page's frames are long: 28 of 235 over 50 ms, each followed by a step of up to 24 px (`log/row5-sci-5174.log`) | atlas's frames (order G4); glass's construction | **not cured.** Every notch is still drawn in one frame |
| The same wheel notch is drawn in one frame four times and glided twice (`log/rim-read-sci.log`) | glass | cured by row 9 |
| The dock's seats jump as the page loads: Find stood at x 870, 723, 626 and 593 within 320 ms | atlas's plan and the dock's run | theirs |

**What row 9 does.** A change over 2 % of the sweep is drawn in its frame only if a wheel or touch came in the last 100 ms (`src/components/scroll-progress-rim/ScrollProgressRim.vue:122-123`, `:170-171`). After a 92 ms frame the test fails and the ring glides, so the rule measures how slow the page is. Row 9 makes the test count frames: the reader's wheel or touch stamps the frame counter the component already keeps (`:19-32`), and a change is the reader's when it comes within two frames of that stamp. Read on 115 ms frames: with the row no notch of six glides, where on the head six of six did in the builder's run and one of six in the critic's (`gates/marks-chromium.log`, gate 14; `challenge.md`, finding 7).

**What it leaves.** All six now step. On the track's page a 60 px notch moved the ring 12.97 points of 100, 88 px of its 680, with nothing between. The study read up to 24 px on /sci, and atlas read 6.3 points in one frame with its own main cause removed (`PERF.md:145`). The owner's word was jittery and his rule is that nothing changes at once (`docs/precepts/motion-canon.md`, P0). So row 9 removes a difference between notches and does not cure row 5. Its CHANGELOG line and the note to atlas say that.

**Why no ease on the page's thread.** The ring's length is a `clip-path` moved by a registered custom property (`src/components/scroll-progress-rim/styles.css:88-93`, `:151`), which WebKit runs on the page's thread. An ease there is drawn only when that thread yields: on 100 ms frames a 100 ms ease is one step of the whole change, and a 167 ms one is two steps, the first 94 % (`design/fold.log`, block F). `motion-canon.md` P5 gives that thread no scroll-linked change and lets nothing write a custom property each frame.

**The cure: the ring on the compositor, eased.** The dock's own device carries it: the rim's root clips and slides one way by `translate`, the stroke inside slides back by the same amount, and what shows is the stroke up to the root's edge. Two translates, in percentages of one box, no node added (the root and the stroke exist, `ScrollProgressRim.vue:203`, `:215`). It is built as `later/c-ring-translates.patch`, which still draws a reader's notch in one frame (`challenge.md`, finding 7: "the same in `whole`"). With it, **every** change is a transition of the two translates, which the compositor draws at 60 Hz whatever the page's thread is doing: a reader's step on the control's clock, 167 ms, ten frames with 27 % in the largest (`design/fold.log`, block F), and a jump on the dock spring's clock. The ring then has one way of moving, the 2 % test only picks the clock, and a wrong pick changes a duration and never the kind of motion. A change that comes during a glide aims it again from where the ring stands (`PROTOTYPE.md`, "Where the build differs").

It is the first row after 11.5.0's tag. Its unit tests are not rewritten and no WebKit has drawn it (`PROTOTYPE.md`, "Not read, and not done"), and WebKit is where it matters.

**For atlas before then.** Under order G3 a figure turns by story points, so on its pages the ring moves in jumps, and a jump already glides: 24 frames, 8 % at most in one (`gates/marks-chromium.log`, `chromium warm motion`).

**Row 7 of the order**, the Filters panel that starts late and steps: glass's Sheet, with a 109 ms frame as its body mounts (`log/owner.log`). It is the sheet lane's, which is curing the moments round a rest (`git log -1 52fb99653`), and this track adds only the sheet's 28 px corner.

## 5. Motion, start to stop

Under the law no corner changes value. What moves is a control's colour, the tick, and the ring.

| Motion | Release | Start | Travel | Stop | Reduce Motion |
|---|---|---|---|---|---|
| **A Chip under a pointer, and under a press** | 11.5.0 | the pointer | the fill's colour on the 180 ms clock glass's controls already use, the same way out | the same way back | the same: a colour |
| **A control is chosen** | 12.0.0 | the press | the fill's colour eases to the soft strength and the word's ink with it, 180 ms on `--ease-standard`; the tick fades in as it grows from four fifths, 150 ms on `--ease-out` | all three at rest inside 180 ms; nothing has moved but the tick's own scale | the same fades at 150 ms or less; the tick fades and does not grow |
| **It is let go** | 12.0.0 | the press | the fill and the ink return on the same clock; the tick fades where it is in 90 ms and does not shrink | 180 ms | the same |
| **The ring, a jump** | as today | a change the reader did not make | the lag runs from where the ring stood to 0 on `--spring-dock-duration`; glides add up (`ScrollProgressRim.vue:138-160`) | on the value, exactly | `--duration-control` on `--exit-curve`, as today (`styles.css:183-190`) |
| **The ring, a scroll** | 11.5.0 | the reader's wheel or touch | drawn in the frame it arrives: a step | when the page stops | the same |
| **The ring, a scroll** | the row after the tag | the same | two translates ease to the value on the compositor, 167 ms | on the value | the same ease |

- **One clock, 180 ms**, for choosing, hover and press on a page: CSS cannot tell a choice made under the pointer from a hover, so the first design's 167, 120 and 100 were built as one (`PROTOTYPE.md`, "Where the build differs"). It is inside the canon's range for a colour on the page's thread, 167 to 200 ms, so a leg still shows five frames at 30 frames a second (`motion-canon.md`, P0a, "At 30 fps").
- Read with the 12.0.0 patch: at least 10 frames a leg, at most 30 % of the change in one, no box moves; reduced, no scale (`PROTOTYPE.md`, gate 13).
- Counts against `restraint.md`'s ceiling: a chosen control animates two properties on its node (colour and background colour) and one pseudo-element, the tick; no wrapper, no listener, nothing at rest. A Chip's hover and press animate one.

## 6. Public names, and what is deleted

**Added:** one, `--chip-size` (1.2). `--_row-end` and `--_chip-pad` are private.

**Changed in value:** `--radius-mark`, `--radius-control`, `--radius-surface`; `--radius-dialog` (the surface plus the mark); `--radius-strip` and `--radius-badge` (bounded at the pill); `--radius-button` (bounded at half a touch row); `--pad-plate` and `--pad-room` (same values, new sum); `--corner-shape-panel` (`round`); `--accent-band-strength` on a Chip in light (30 %); the Select's list inset (the plate's pad). `--radius-bar` keeps its name and its 12 px for a site's own bars; glass's controls stop reading it.

**Deleted in 11.5.0:** no name. In rules: the 100 ms clock on the ring, and the three declarations that map `data-shape="bar"` to a corner. The prototype's rule that gave every nested Card the mark is not shipped.

**Deleted in 12.0.0**, beyond what its tree has already deleted (`useBarShape`, `--radius-bar`, `--radius-strip`, `--radius-badge`, `--radius-panel`, `--radius-dialog`, `--radius-button`, `--radius-tab`): the Chip's wash and its `::after`; the ToggleGroup item's on-rim and the tile's outline at rest and its second pixel; `--corner-shape-panel` and the Sheet's unworn rule; the preset chips' hard shadow, which its tree still has (`git show 5d01bf65a:src/components/configurator/Configurator.vue`, line 415). The Chip's `shape="pill"` stays (the ruling reverses PLAN 3.10): `rounded` and `pill` both draw the capsule of 1.2, and `pill` keeps it under a theme's small control corner.

## 7. The rows, by release

### 11.5.0, before its tag: values and rules

Rows 1 to 6 and 14 land in one commit: row 1 alone rounds a three-line Chip into an ellipse and notches the Configurator. Rows 7 to 13 each stand alone and can be left out without touching the others. "Change" is what the fold asks beyond the prototype's patch of the same number.

| # | Row | Where | Change over the patch as built | Finding | Gate |
|---|---|---|---|---|---|
| 1 | The three numbers | `radius.css:135-136`, `:164` | `--radius-button` bounded at half a touch row (`:154`) | 2 | 1, 23 |
| 2 | Controls read half of one row through `--_row-end`; the bar rules take it too | `button/styles.css:86`, `:510-512`; `toggle-group/styles.css:76`, `:89-91`; `glass-capsule.css:79`; `glass-chip.css:106-109`, `:152-156`; `chipVariants.ts:8-13`; `tabs/styles/segmented.css:224-229` | `--chip-size`; the Button's block pad | 11, 13 | 2, 3, 25 |
| 3 | Headings, tiles and the vertical strip bounded at 16; the Badge a capsule | `disclosure.css:45`; `glass-chip.css:111-114`; `radius.css:161`, `:165` | none | | 3, 7 |
| 4 | Plates by their pad: the room at 28, the hint and small card at 16, the pads as "the corner less the mark" | `radius.css:151`; `dialog/styles.css:21`; `sheet/styles.css:593-609`, `:844-857`; `card/styles.css:51-56`; `overlay-plate.css:161`; `sizing.css:158-159` | a Card inside a plate at 16 by one rule of one class's weight, in place of the three-class 8; the Select's list at the plate's pad (`overlay-plate.css:433`) | 3, 4 | 5, 6, 21, 23 |
| 5 | Checkbox and keycap bounded at 4 px; the square Avatar by a quarter of its side; the Skeleton by the relay | `checkbox/styles.css:10`; `base-misc.css:286`; `avatar/styles.css:137`; `Skeleton.vue:114` | none | | 8 |
| 6 | The tests that hold 4, 6 and 10 take the new values | `tests/styles/radius-role-canon.test.ts`, `radius-dialog-bind.test.ts:117-125`, `radius-budget.browser.test.ts`, `tests/components/card/card-corner.test.ts` | the budget test leaves out the derived corners; its list keeps the head's sixteen pages | 12 | 1 |
| 14 | The Configurator's sections stand flush in their frame; its preset chips lose the hard shadow | `configurator/styles.css:136-157`; `Configurator.vue:336`, `:435` | new | 1 | 22, 10 |
| 7 | The light Chip: the wash to 0, a warm fill, a band of 30 % | `glass-chip.css:9-10`, `:77`; `accent-tone.css:37-41` | the warm tone and the strength | 5 | 11 |
| 8 | `--corner-shape-panel: round`, and the note on Safari corrected | `radius.css:208-211`, `:251` | none in code; the Configurator joins the gate page | 1 | 10 |
| 9 | The ring's reader test counts frames | `ScrollProgressRim.vue:6-17`, `:122-123`, `:170-171` | none in code; its CHANGELOG line says the steps remain | 7 | 14 |
| 10 | The Slider's fill, a light and a dark value | `slider/styles.css:249` | **held.** If the owner asks for it: the track warmed with it | 6 | 15 |
| 12 | A Chip answers a pointer and a press; a ToggleGroup item answers a press | `glass-chip.css`, beside the selected rule at `:50`; `control-surfaces.css:152-153` | new | 9 | 24 |
| 13 | The dark Card paints the theme's own card, solid | `card/styles.css:39`; `dark-arm.css:99`, `:283-284`; `veil.css:66-92` | new; question 1 | 8 | 20 |
| 11 | `CHANGELOG.md`, `MIGRATION.md`, and the role table and the bar's paragraph in `radius.css:13-73` rewritten to this law | | the opening list's first bullet; the three corrections; the lines of 1.1, 1.2 and 1.4 | 14, 2, 11 | 19 |

**Row 11's opening bullet.** 11.5.0's CHANGELOG opens with "These defaults change how a page looks or answers without you doing anything", and the eleven patches left that list untouched while every site's silhouette changes (`challenge.md`, finding 14). Its first bullet is the corners, with the five lines that keep 11.4's and the three parts those lines do not restore (1.1). The same bullet says `--radius-bar` no longer reaches a Button, an item or a strip.

**Before the tag, on Safari.** Nothing here has been drawn by a WebKit. The run stood in the WebKit line from 08:46 to 11:43 and again from 11:51 to 13:16 and never got a turn (`PROTOTYPE.md`, "WebKit and the simulator"; `challenge.md`, "Not read"). Gate 17 is open, and the tag waits for it.

### The first release after the tag

- The ring on two translates with every change eased (section 4). Gate 14's second half is its gate.
- The continuous corner on Dialog and Sheet, and on a Card if gate 10 passes it (1.7).

### 12.0.0

- The chosen mark of section 3, with the dock's: the soft fill in the warm tone, the tick and its seat, no outline at rest, a toned Chip neutral at rest, the stroke on a set where one choice moves.
- One colour for "on" across Switch, Checkbox, Slider and the mark (2.2).
- The dark plate on what floats, and the tone on hover and press for every control: built in material-1200's and restraint-1200's cuts; nothing to design here.

**What changes there.** The roles are literals in 12.0.0 (`12:styles/theme/radius.css:122-124`: 4px, 6px, 0.625rem), so row 1 is three literals. The aliases are gone, so each sum is written at its element: the room's `calc(var(--radius-surface) + var(--radius-mark))` at `12:components/dialog/styles.css:21` and the sheet; the hint's bound at `12:styles/glass/overlay-plate.css:180`; the Badge's at `12:components/badge/index.ts:47`, which reads `rounded-mark`. `--radius-button` is one of the names gone, so its bound has nothing to stand on there, and fourier-analysis moves its line to a name that stays. The Button's rule is the bare control corner there (`12:components/button/styles.css:89`), and its canon says a wrapped control "rounds the same way, half its taller height": with a capsule control that is a 64 px ellipse-ended box, so row 2 is needed there as written, with `--_chip-pad`, `--chip-size`, the 22 px bound and the Button's block pad. The Select's list still pads by 4 (`12:styles/glass/overlay-plate.css:269`), and the preset chips still wear the hard shadow, so rows 4 and 14 apply. Row 13 is dropped for material-1200's plate and row 12 for restraint-1200's Chip, which are the same drawings. The vertical strip is already bounded at the pill. The pads are the same two lines (`12:styles/tokens/sizing.css:158-159`). Every rule sits in `@layer components.glass`. Nothing has been built on that branch by this track.

## 8. What each site changes

The new corners reach a site only where the site does not write its own (`STUDY.md` section 2).

| Site | Glass | For 11.5.0 | By 12.0.0 |
|---|---|---|---|
| atlas (rc.13, due 2027-01-07) | 11.4.1 | delete its own `--radius-surface` and `--radius-dock` (`atlas:src/design/tokens/radius.css:27`, `:30`); point `--radius-plate-control` at `--radius-control`; drop the corner and flattening blocks of `src/design/recipes/containers.css` sections 1 to 6 and the corner at `DockPlate.vue:166`; let `tests/unit/design/radius-audit.spec.ts:85-99` hold 16, 20 and 28 and the capsule. If it kept its 10 px `--radius-surface` and nothing else, its dialogs would draw 18 (10 + 8). Its S3 strip keeps `--radius-bar`, 12 px. The Card in its Filters panel draws 16 (`src/filter/ui/SelectionSetPane.vue:188`). Its dock is the dock track's | the chosen chip of its Filters can become glass's Chip |
| sci-report /eddiediff | 11.4.1 | delete `dashboards/eddiediff/styles/eddiediff-tokens.css:67-76` and `eddiediff-controls.css:15-20` beside it. The second sets `--radius-stadium: 6px`, which squares every capsule of glass inside it | |
| fourier-analysis | 11.1.4 | its search results read `--radius-button` (`web/src/components/paper/search/PaperSearchDropdown.vue:265`): 10 px today, a capsule on one line and 22 px on more with the bound. The matched letters inside read `--radius-floor` (`PaperSearchResultRow.vue:95`), which goes from 4 to 8: on a line of text that is a round end, and `--radius-sm` keeps 4. Its 24 px on large panes (`workspace.css:114`) is 4 under the room's 28: keep or delete | `--radius-button` is gone: read a name that stays |
| value.js | 11.1.0 | it reads `--radius-control` on a toolbar and a dock field (`demo/workbenches/generate/GenerateControls.vue:477`, `demo/shell/dock/ColorInput.vue:482`): one row each, so capsules, though the note beside the field says 16; `--radius-field` gives that. Its debug overlay reads `--radius-button` (`demo/picker/debug/PointerDebugOverlay.vue:328`). Its `rounded-full` and `rounded-md` are Tailwind's | |
| keyframes.js | 11.1.0 | its critical CSS repeats the card at 1rem (`scripts/build/vite/critical-css.ts:57-58`): 20 | |
| daraksha | 11.1.4 | `--radius-xl: var(--radius-card)` (`src/portraits/frames.css:26`) becomes 20 with the card | |
| speedtest | 11.0.1 | `--radius-dock: var(--radius-card)` is the dock's (`dock:DESIGN.md` section 7). Its map's two Sliders set no fill (`src/components/dashboard/DashboardMapControls.vue:65`, `:135`): they change only if row 10 ships | |
| slides | 10.1.4 | its 14 and 18 px were "the deck rounds softer" than 10 (`src/styles/deck.css:89-91`); at 20 the default is rounder than they are: delete | |
| every site | | a card, popover and dialog keep their pads, so no layout moves. A dialog and a sheet go to 28. A Select's list is 16 px taller. A Button that wraps is taller by its block pad. A square Avatar is a rounded square at every size. In dark, a Card has a colour | a selectable Chip is 16 px wider |

A site that wants small corners in one dense toolbar sets `--radius-control: 6px` on that toolbar: fields and buttons read the role at their own element, so a subtree's value reaches them (`field/control.css:148-152`).

### Against the dock

One row is a capsule, a taller part keeps the one-row number, and the mark is soft: the same law (`dock:DESIGN.md` section 1; `dock:RULING.md`). The strip's mark, lens and its rounder ends are the dock's run's (`dock:liquid/DESIGN.md` section 5); this track gives the strip's corner on a page and the vertical strip's 16. Until the dock's own rows land, a dock of `shape="rounded"` and a pill dock's scrolled edge read `--radius-card` and go from 10 to 20 px by row 1 (`src/components/dock/styles/run.css:802`, `:815`; `shell.css:463`).

### Against atlas's `LANGUAGE.md`

It was written at 13:01 on this law and agrees on every corner of its section 2: the capsule for one row and the same number grown, 16 for a field, tile, hint and preview tab, 20 for a plate, 28 for a room, 8 inside a plate and for a menu's row, 4 for a tick box, no fixed corner over 28, no `50%`, the continuous corner on rooms at 38, and no tweened corner. It agrees on the soft mark, the tick in a kept seat, and a chip at rest with a fill and no outline. Four places differ.

| | `LANGUAGE.md` | Here | Settled |
|---|---|---|---|
| A tray | pad 12 holding a 16 px preview tab | the first design wrote pad 8 holding a 20 px slide | both are 28 less what is held. 1.5 now states the subtraction and atlas's case |
| A room on a phone | 24, where the pad is 8 | 28 at every width | glass's Dialog and Sheet keep their 20 px pad at every width (`sizing.css:150-159`), so they keep 28. Atlas's 24 is its tray on a phone, 16 plus a pad of 8: the same sum, on a part that is atlas's or the story track's |
| A chosen word | weight 600 against 500 | a stroke of the word's own ink, 0.7 px as the dock's run built it | the same intent. A stroke changes no width in any face; a heavier weight does unless the width is kept. A site whose face has a 600 may use it where it keeps the width |
| Hover | 120 ms | 180 ms | 120 fits a fill drawn by `opacity` on its own layer, as the dock's plate is. A page's control changes a colour on the page's thread, where the canon asks 167 to 200 ms (`motion-canon.md`, P0a) |

`LANGUAGE.md` section 3 fills a slider in glass's bronze; 2.2 says where that stands. The first design said it differed from `APPLE.md` "in two places". There were more: `APPLE.md:60` made a search field a capsule. `LANGUAGE.md` has since taken 16, so that sentence is gone and this table stands in its place.

## 9. Gates

Read in Chromium's headless shell (GPU lane) and Playwright WebKit, light and dark, at 390 and 1440, on the gate page (`demo/Gate.vue`, grown as the last column of gates 20 to 25 says) and on the demo's ten pages of `quick/three.mjs`. Gates 2 to 8, 21, 22 and 25 are read once more in the iOS 26.5 simulator's Safari, which is gate 17. For 11.5.0: gates 1 to 10, the 11.5.0 clause of 11, the first half of 14, 15 if row 10 ships, and 16 to 25. All for 12.0.0. The dock is not read here. "Read" is Chromium 149 with the rows as built, before the fold's changes (`PROTOTYPE.md`; `challenge.md`).

| # | Reads | Passes when | Must fail on | Read |
|---|---|---|---|---|
| 1 | the three roles at `:root`; `vitest --maxWorkers=2` on `tests/styles/radius-*`; the budget test with the head's list of sixteen | stadium, 20 px, 8 px; the tests pass; `/compositions/settings` and `/dock/corner-controls` are not on the list | 11.5.0's head: 6, 10, 4. A page that paints the capsule, 16, 20 and a 10 | roles pass; the budget passed only with two pages added (`gates/budget.log`); 22 browser test files were cut off at 13 minutes and are not read |
| 2 | every control at one row: Button xs to lg and icon, ToggleGroup item sm to lg, Chip xs to lg in each shape, Badge, the strip; fine and coarse pointer. Added: a Button at `--button-size` 48 and 56, a Chip at `--chip-size` 48 and 56, the strip at a touch row of 60 | corner is half the height, within 0.5 px | 11.5.0's head: 6 on 40. A Chip bounded at the pill: 16 on a 44 px touch Chip. A Button set 56 tall by `height`: 20 | pass on 33 controls; the added rows not read |
| 3 | the same controls at three lines, set 90 and 110 px tall, and 360 px wide on one row; on the first painted frame and two frames later | corner equals that control's one-row corner at both times; a part over 64 px tall draws 30 px or less | the three lines alone: 45.6 on a 91 px Chip, 64.5 on a 129 px heading (`log/parts-three.log`) | pass |
| 4 | every part of glass set to 24, 44, 64, 90, 130 and 300 px tall, 60 to 600 wide: computed horizontal and vertical radius | the two are equal on every corner; apart from a square box drawn as a circle, none over 30 px, and none over 28 on a part that is not a control | a rule with `50%` on a wide box | pass on 378 boxes |
| 5 | Card in its four forms, Tooltip, Popover, menu, Select's list, Command, Dialog, Sheet: the corner, the pad, and the corner of a Skeleton, a row and an option; a Card inside each plate | corner is pad plus 8; a Skeleton, a row and an option are the outer less the pad, 8; a Card inside a plate is 16 | the three lines alone: a nested box at 4 in a card and at the floor in a dialog (`STUDY.md` section 1). The rows as built: a nested Card at 8, an option at 16 | passed as first written, with the nested Card at 8 and the option at 16 |
| 6 | the study's card and popover boxes; a Select's list | card 113 at 390 and 129 at 1440, popover 168 and 153, as on 11.5.0's head; the dialog's pad 20; the list 16 px taller than the head's and no wider than its cap | the three lines alone: 121 and 154 | pass; the list not read |
| 7 | Input, Select trigger and Command field at 40 and 44; Textarea at 68 and 200; a heading of one and three lines; a tile | 16 on each | | pass |
| 8 | Checkbox's box; keycap; square Avatar at 24, 32, 40, 64, 96; Skeleton alone and in a card | 4; 4; 8, 8, 10, 16, 20; 20 and 8. No Checkbox and no square Avatar is a circle | the three lines alone: the 40 px Avatar at 20 | pass |
| 9 | the gate page's parts with five lines at `:root`: 6 px, 10 px and 4 px for the roles, `--radius-dialog: 10px`, `--radius-badge: 4px` | every reading equals 11.5.0's head within 0.5 px, the bars at 6. Three read otherwise, each to its number: a square Avatar of 24 draws 6 and of 32 draws 8; a Skeleton in a Card draws 4; a `pill` Chip draws half its height | | passes on the study's parts; **fails as first written** on those three (`gates/gates-chromium.log`, `warm 1440 light gate 9`). See "What the fold did to the gates" |
| 10 | computed `corner-shape` on every element, the Configurator's among them. In the release that carries the continuous corner: a Dialog's and a Sheet's outline at 45 degrees, round and continuous; a Card at 44, 54, 64 and 121 px; a room Card at 64 | 11.5.0: `round` everywhere but the spectrum Slider's thumb. Later: 8.2 px off the box's corner in both forms, within 0.5; the 44 px card's ends as round as its capsule neighbours, or the Card stays round; the room Card round | 11.5.0's head: the Configurator, `superellipse(2)` at 10 px | pass on a page without the Configurator |
| 11 | a chosen Chip, ToggleGroup item and tile: a walk of pixels from the centre outward, and the computed `border`, `outline`, inset `box-shadow`, `::before` and `::after` | one change of colour, fill to ground, apart from the glyphs; no painted pseudo-element but the tick. 11.5.0, in light: a chosen Chip's fill is darker than the same Chip at rest by L 0.05 or more, with no tone and with one; with no tone its chroma is no less than its neighbour's at rest; its word 4.5 or more | 11.5.0's head: the light chosen Chip is white against L 0.967 at rest. Row 7 as built: chroma 0.010 beside 0.024; a green Chip 0.033 apart | untoned passes the lightness clause at 0.156; the chroma clause is new; the toned Chip fails at 0.033 |
| 12 | in pixels, on the page and on a card, light and dark: the chosen word and tick on the fill at rest, hover and press; a quiet word; chosen against quiet; a set where one choice moves | 4.5 or more for words and 3 for the tick in every frame; chosen against quiet 3 or more in light; in dark the tick carries it, and on a set with no tick the pixels that change by 3:1 or more are a quarter or more of those the resting word inks | a `single` group in dark told by 2.59 alone | words 8.54 or more, quiet 4.50 or more; chosen against quiet 2.54 to 2.59 in dark; a toned Chip 2.02 in light |
| 13 | frames of choose, let go, hover and press, both ways, and under Reduce Motion; the boxes of the control and its neighbours before and after | no leg draws over two fifths of its change in one 60 Hz frame; none is shorter than five frames; first and last frames are the rests; no box moves; reduced, nothing scales and no fade passes 150 ms | a tick that widens its Chip | pass with the 12.0.0 patch |
| 14 | the ring. First half: six equal wheel notches 280 ms apart with a 100 ms busy frame after each; a jump with no wheel in the two frames before it; the same under Reduce Motion. Second half, for the release that carries the two translates: the largest move of the ring in one frame during each of those notches, on the gate page and on atlas's /sci built for gate 16 | first half: the six are drawn one way (0 or 6 glides); the jump glides and no frame carries over two fifths of it; reduced, five frames or more. Second half: no frame carries over two fifths of a notch, and a notch takes five frames or more | first half: 11.5.0's head, six of six glided in one run and one of six in another. Second half: row 9 as built, 12.97 points of 100 in one frame | first half passes; second half fails on the rows and on `later/c` as built |
| 15 | the Slider's fill against its track, and the track against its ground, in pixels, on the page and on a card | 3 or more, light and dark | 11.3.1's amber: 2.38 | pass as built: 3.28 to 3.30 and 8.23 to 8.27. Row 10 is held |
| 16 | atlas at rc.13 and /eddiediff with section 8's lines removed, each built against the packed tarball | a 40 px Button draws 20, a card 20, a dialog 28, the Card in the Filters panel 16; atlas's `radius-audit.spec.ts` passes on its new values; no site's build fails | atlas today: 6 with the three lines (`GLASS-STOCK.md` section 3) | not read: no tarball was packed and no site built |
| 17 | Playwright WebKit and the simulator's Safari, first paint: `min()` with the stadium, `0.5lh`, `1lh` in a `calc()`, `clamp()` with a percentage | the same numbers as Chromium for gates 2 to 8, 21, 22 and 25 | | **not read by anyone** |
| 18 | the patch: `git diff --stat`, and a grep of added lines | no `ResizeObserver`, listener, `backdrop-filter`, gradient or shadow layer added; the ring loses its clock and gains none | | pass on the eleven rows (`gates/patch.log`): +982 bytes of CSS, 218 gzipped |
| 19 | `git grep` for every `--radius-*`, `--pad-*` and `--corner-shape-*` name of 11.5.0's head, and the Chip's `shape` values | each is still declared in 11.5.0 | | pass |
| 20 | the dark Card on the page, in a Dialog and in a Sheet, in pixels: its fill, and on it the ink, both muted inks, the primary, red, success, warning and info as words, a field's placeholder, a quiet word on a Chip at rest, the Slider's fill against its track; the boxes of the Card and of what it holds | the fill stands 1.3 or more off the page; every word 4.5 or more; every mark 3 or more; no box moves against the head | 11.5.0's head: the Card 1.00 off the page | not read. By sum: 1.42, and 4.85 at the least (`design/fold.log`, block H) |
| 21 | the highlighted row of a DropdownMenu, a Select's list and a Command, side by side, fine and coarse pointer; the gap from the row's corner to the plate's at 45 degrees | the three corners are equal within 0.5 px; the gap at the corner is no less than the gap at the side | the rows as built: 8, 16 and 8 | not read |
| 22 | the Configurator, docked and as a sheet, at 390 and 1440, light and dark: a walk of pixels across each corner of the frame; the preset chips' computed `box-shadow`; the focus ring of a section's heading | one hairline at the frame's edge and no corner drawn inside it; no pixel of a section outside the frame's outline; no offset shadow on a chip; the ring whole on all four sides | the rows as built: four 8 px notches and a second hairline 1 px in; a dark crescent at each chip's start | not read |
| 23 | a box of the page's own reading `--radius-button` at 28, 44, 60 and 80 px tall; a Card in the middle of a Sheet, in a grid inside a Card, and under one class that sets `--radius-ctx: 4px` | 14, 22, 22, 22; 16 and 16; 4 | the rows as built: 14, 22, 30, 40; 8 and 8; 8 | not read |
| 24 | an unchosen selectable Chip and a ToggleGroup item at rest, under a pointer and under a press, light and dark, on the page and on a card; frames both ways; under Reduce Motion | hover stands 1.05 or more off rest and press 1.05 or more off hover; the word 4.5 or more in every frame; no leg over two fifths in a frame or under five frames; no box moves | 11.5.0's head: a Chip at L 0.967 in all three | not read |
| 25 | a Button of each size at one row, and wrapped to two and four lines at 120 px wide: its height; the first line's top and the last line's foot against the box | one row: the head's height, to the pixel, on the gate page and for every Button of the demo's ten pages, those with an icon among them; wrapped: each stands off the edge by 15 % of the rung, within 0.5 px | 11.5.0's head: the first line starts 1 px above the box | not read |

### What the fold did to the gates

None is loosened in what it tolerates. Each change is listed so the next reader can check that.

- **Added:** gates 20 to 25; the second half of 14; the Configurator in 10; 48, 56 and the scaled touch row in 2; the chroma clause and the toned Chip in 11; the pixel count for a set with no tick in 12; the track against its ground in 15; the Filters Card in 16; gates 21, 22 and 25 in 17.
- **Changed in value, with the rule they read:** gate 5's nested Card, from 8 to 16 (finding 3), and its Select option, from 16 to 8 (finding 4). Both readings stay exact.
- **Tightened:** gate 1 no longer passes by a longer list.
- **Narrowed, and the only one:** gate 9. As first written it asked that five lines give every reading of the head, and it fails on three. No rule can pass it without drawing a `pill` that is not a capsule, a Skeleton that is not concentric, or a small Avatar that is nearly a circle. The gate keeps every other reading and holds those three to the exact numbers the law draws. The sentence it tested is corrected in 1.1 and in the CHANGELOG. If the orchestrator wants the five lines to restore those three too, that is three more rules that draw 11.4's faults on request.

## Questions for the owner

Three, each with a default the work goes on with. `OWNER-READ.md` asks them beside the pictures.

1. **Dark cards in 11.5.0.** Default: the Card takes its own warm colour now (2.1). The other answer: wait for 12.0.0, and 11.5.0 warms light only.
2. **The colour of "on".** Default: 11.5.0 warms only the chosen Chip; the Slider, Switch and Checkbox keep the theme's accent until all move together in 12.0.0 (2.2). The other answer: the Slider turns bronze in light and amber in dark now, with a warm track. Amber in light is not on offer without a thumb.
3. **A control of one row that is very wide** (a Button across a phone, 360 by 44). Default: a capsule, as the one-row dock is by his order of 29 December and as iOS draws it. The other form is today's: past 20rem it takes a 12 px corner, from the order of 19 October that "a pill that large is too round" (`useBarShape.ts:4-6`), which was said of a strip of text. The other form is one declaration a control and one new value of `data-shape`, since `useBarShape` sets `bar` for a wide box and a tall one alike (`src/components/_shared/shape/useBarShape.ts:19-25`); gate 3's 360 px row shows both.

## What the fold took from the challenge

| Finding | Taken as | Where |
|---|---|---|
| 1 Configurator | whole | 1.4; row 14; gates 22, 10 |
| 2 round tokens | `--radius-button` bounded. `--radius-tab` is left as it is: see below | 1.1, 1.6; row 1; gate 23 |
| 3 nested Card | the rule deleted; one rule of one class's weight. 16, where the challenge wrote 12: see below | 1.4; row 4; gates 5, 23 |
| 4 two lists | the Select's list takes the menu's pad; the other way recorded | 1.4; row 4; gate 21 |
| 5 grey chosen Chip | a warm tone, a stronger band, toned Chips in the gate; the request to the dock's run | 3; row 7; gate 11 |
| 6 Slider | held; the owner asked; speedtest named; the warm track ready | 2.2; row 10; section 8 |
| 7 the ring | row 9 kept and described as it is; the cure and its gate named | 4, 5; gate 14 |
| 8 dark Card | whole, as a row that stands alone and a question | 2.1; row 13; gate 20 |
| 9 dead Chip | whole | 3; row 12; gate 24 |
| 10 the edge on the wrong control | whole, for 12.0.0 | 3; gate 12 |
| 11 a taller one-row control | whole: `--chip-size`, MIGRATION, gate 2 | 1.2; row 2 |
| 12 the budget | the list does not grow; derived corners are not counted | 1.8; row 6; gate 1 |
| 13 a wrapped Button | a block pad | 1.2; row 2; gate 25 |
| 14 CHANGELOG | whole | row 11 |
| atlas's four differences, and the sentence on `APPLE.md` | settled one by one | 8 |

Three places where the fold does not follow the challenge's letter:

- **`--radius-tab` is not bounded.** The challenge bounds it at 22 and has the strip read the role in its place. `radius.css:171-173` gives `--radius-tab` to sites as the way to retune a strip, and a minor removes nothing: a strip that stopped reading it would drop that seam without a word. No site reads the name on a box of its own (`git grep` over the six sites and atlas at their `origin/HEAD`: fourier-analysis and value.js read `--radius-button` and `--radius-control`; none reads `--radius-tab`).
- **A nested Card is 16, not 12.** The challenge asks for one step down. On this law's ladder of plates, 16, 20 and 28, the step below a Card is 16; 12 is not a corner the law draws anywhere, and the budget test would count it as a stray.
- **The ring gets no ease in 11.5.0.** The challenge offers an ease of two to four frames on today's ring, or the two translates brought forward. The first is drawn by the page's thread, which is the thread that is late (section 4). The second is the cure and is not ready to tag: no WebKit has drawn it.

## Not read

- Anything in a browser, by the design seat or the fold. Every figure that cites `design/tone.log` or `design/fold.log` is a sum.
- **Safari, in any form.** No gate has been read in Playwright's WebKit or the simulator. The run needs no build: `~/.claude/guard/guarded --exclusive webkit --timeout 13 -- tools/webkit.sh`. `tools/sim.mjs` and the WebKit arms have been checked for syntax only.
- Everything the fold added: the warm Chip, the band at 30 %, the Chip's hover and press, the dark Card, the Select's list at the plate's pad, the nested Card at 16, the flush Configurator, the bound on `--radius-button`, `--chip-size`, the Button's block pad, the restated budget test. Gates 20 to 25 are theirs.
- Gate 16, every site; the dock with these rows in it. Atlas's dark dashboards were not opened with the rows.
- 22 of the browser test files, cut off at 13 minutes (`PROTOTYPE.md`, gate 1). Ten unit tests fail for a `dist/` or `docs/` the tree does not have (`gates/vitest.json`).
- A WebKit that draws `corner-shape`, and a phone on 27.3.
- Forced colours and more contrast, for the chosen mark and for the Chip's hover.
- The Select's list in its sheet form on a phone at the new pad, and a list aligned to its chosen item.
- Whether `.popover-content`'s `--radius-panel` (`base.css:75`) or the plate's relay draws a Popover's corner; `--radius-panel` is left alone so that neither changes.
- Whether the dock's run takes the warm tone. Until it answers, section 3's colour is a request.
- 12.0.0: nothing was built on its branch.
- Rows 16 to 26 of the order and `STORY-POINTS.md`, which are the story track's and /school-grades' own.
