# 11.5.0, part 1 of 2: six lanes merged and their carried faults cured

Branch `release/11.5.0` in `/Users/mkbabb/Programming/.glass-release-1150`, on 11.4.1's head `9898ed065`. Fifty-four commits, unpushed and untagged. It removes and renames nothing.

**State.** All six lanes are in. The seven carried faults are cured, and so are `perf:count`'s hundredths and three more that the merged tree showed: the demo's server render, a right-to-left route mirrored twice, and a chosen row that grew under more contrast. Every lane's witnesses were read on the head in both engines, but for two of upkeep's: forced colours, which Playwright's WebKit doesn't emulate, and the server render, which uses no engine. All pass but three cells of parts' `routes`, the same three in each engine, which are parts' own ruling. One unit test is red, the boot ceiling, and `npm run payload` is red on 29 entries: both are part 2's one rebind.

The main checkout's `node_modules` holds no `vite`, so the scratch tree links to 11.4.0's, as the release worktree does. The low-disk flag stopped browser runs four times (05:32, 06:07, 08:17 and 11:02 on 2026-12-24); each was waited out.

## The commits

Every lane's patch file is as old as its LANDING says. The rows were replayed on 11.4.0 in one scratch tree and compared with each lane's own tree there, then replayed on 11.4.1. Each commit's `src`, `demo`, `tests`, `scripts` and `package.json` equal the scratch tree's at that row.

| commit | row |
| --- | --- |
| **upkeep** | |
| `bd5b5c8a3` | a bound for what each entry loads, in place of the ratchet |
| `bc7da61eb` | the first render in the browser repeats what the server drew |
| `c3215bef8` | two rows under 5.0.0 in MIGRATION |
| `641e1b4e4` | `glass-top-layer` fades in in every engine |
| `fcf295092` | `--focus-ring-offset` |
| `016fd4748` | a selected part's edge under forced colours |
| `e43d9e1cf` | a class that sets a family replaces the part's |
| **material** | |
| `5d86a3fb8` | light glass is the page's own card |
| `e4d4badfe` | `--toggle-tint` |
| `efc242f0d` | glass painted solid where the CPU draws the blur |
| **accessibility** | |
| `bec0d330c` | Shift+F10 on a ContextMenu |
| `fe8360292` | one owner of an arrival in the demo |
| `48ccf219c` | reset, a disabled fieldset and a failed check |
| `aa32e8ab8` | `:unmount-on-hide="false"` keeps closed content findable |
| `755cc920c` | the Slider's target and name |
| `bea8a39f4` | text that was there twice |
| `f67c70a36` | captions at 14px or more |
| `83e8acfad` | a Select grows with its text |
| `e08c26607` | the stronger muted ink in Metric and Table |
| **defaults** | |
| `b1471b26e` | weights |
| `0e8a3ed3e` | StatusDot |
| `3bef97bb8` | a mounted surface's entry |
| `033d09cc2` | a lateral route |
| `9129dbafc` | a thrown body's landing |
| `184573e79` | EasingPicker |
| `1771dd236` | the words of a toggle that is off |
| `41f568cac` | what a control says to a hand |
| `b8441b8ed` | the lists for gradients and corners |
| **parts** | |
| `0ef767170` | `--ui-base-size` |
| `50eee749c` | a plate's padding by its role |
| `c6d9154eb` | the 44px target as an area |
| `9f3b2a2e4` | a horizontal field stacks by its own width |
| `ece5f889e` | a Select trigger as wide as its value |
| `f3c95da0b` | a large Chip |
| `3bfd744e9` | parts take the page's direction |
| **tile** | |
| `76a369bc2` | `--focus-ring-reach` |
| `5ca868836` | the arrow keys in a ToggleGroup |
| `6b6fc76eb` | `shape="cell"` and `shape="line"` |
| `27ca51625` | the README and the demo's tiles |
| `31fde9566` | the EasingPicker's props under test |

Each lane's state on the branch as it left it: types pass, the library and the demo build, and the unit files it touches pass (upkeep 350 and one red, the boot ceiling, part 2's; material 268; accessibility 132; defaults 141; parts 164; tile 72). `readings/lanes/` has the logs.

The witnesses on the branch as each lane left it, in Chromium: upkeep (edge 64, ring 8, layer 32, render 80, hydrate 320) and material (measure, r3, r4) pass, and accessibility's `rest` at 57 of 57 in light at 1440. The low-disk flag then stopped every browser run from 05:32 to 05:57. I read the other cells once, on the finished head, and not again on each stage: the head has every row the stages have.

## The cures

| commit | fault | what changed | witness: before, after |
| --- | --- | --- | --- |
| `3acf22f56` | a cancelled tab drag chose a tab, and `onSnap` fired at the release for a plate let go past its rest | `useDragMorph.ts`: the drag stays on until the speed is held, and ends on the early return where there is no spring | `cures`, cancel, with motion on: 0 of 16, 16 of 16. Six unit cases: red, green |
| `5a9322f69` | a link to a field in a region closed before sent the focus to the trigger | `found.ts`: a find ends the closing listener. A region its page holds shut also hands the focus to its trigger: it was left on a field nobody can see, and on `body` a moment later | `cures`, link: 16 of 36, 36 of 36. Two unit cases |
| `84dc57989` | `useHydrating` read true under a component whose setup was awaited | the one condition the critic gave, and the file's comment | a unit case, red and green. The fault is in no painted cell of either engine: it needs an awaited setup and a part remounted under it, which no demo page has |
| `49c15ad1e` | a hidden neighbour cut a touch area to 3px | `crowd.ts` passes over one that is hidden, clipped away or inert. Its head comment says what a touch costs where each control has its own layer: 14ms over 900 sticky cells, against 1.5 | `cures`, crowd: 0 of 4, 4 of 4 (2px, then 8px). Four unit cases |
| `89d844c89` | the reach was worked out at `:root`, so an offset set on a part moved the ring alone | a shaped ToggleGroup works it out where it reads it, and the README says so | `cures`, reach: 0 of 4, 4 of 4 (4px of room for a ring standing 8px out, then 8px) |
| `90de32718` | the shadow-power level cell passed nothing and failed nothing | `tests/styles/shadow-level.browser.test.ts`, eight cells, and the lane's `r4.mjs` judges its own | the page's level alone does not reach a shadow root in WebKit 2370, light or dark. On the host, or with the one line, it does in Chromium, 2311 and 2370 |
| `9d2b055bc` | the primary Button sank into a light page | its own colour, inside the lane's recipe and with no new name: in light a deeper honey over the veil, in dark half the warm | `place.mjs`: below |
| `b47a0ea37` | the demo's server render threw: accessibility's title and arrivals call `document`, and upkeep's test renders every page on a server | the router names no tab and installs no crossing on a server | `tests/demo/server-render.test.ts`: red, green |
| `6596754d0` | three names in `./dark` were on no list | `scripts/data/surface.json` | `tests/entry-surface.spec.ts`: red, green |
| `4333bb8a1` | `perf:count` read a hundredth of a pass either way | it reads whole passes. Every budget is a whole number | 13 of 13 routes at their budget on the head, each a whole number (`readings/head/head1-count.log`) |
| `ade020bea` | found on the merged tree: in a right-to-left page a lateral route came in from the wrong side. Defaults mirrors it in the sheet and parts mirrored it again in the script, so the two undid each other | the sheet's turn stays, since it also reaches a crossing a site starts itself; `useRouteTransition.ts` writes the direction it is given | defaults' `route`: 30 of 40, 40 of 40, in both engines. A unit case: red, green |
| `537580540` | found by the browser tests on the head: with more contrast, a Select's list grew 3px under a pick as it closed. Parts' 32px row has no room for the 2px border that marks a chosen one | `accessibility.css` draws the edge inside a row, as upkeep does under forced colours | `exits.browser.test.ts`, a Select by a pick: 9 of 10, 10 of 10, in both engines |
| `517321067` | the same run: the menu's page counts four corners where three are allowed. Accessibility opens that menu inside `<main>`, so its round dot is counted | the page joins the listed ones, with the reason | `radius-budget.browser.test.ts`: red, green |
| `ef67abfac` | the ToggleGroup's README didn't say that a `--focus-ring-reach` set on the page or round a shaped group is not read | the README alone: another room is set on the group, and the token elsewhere follows the page's offset | `cures`, reach, a new cell: 4 of 4 in each engine. On `:root` or round the group a 12px reach leaves 4px; on the group, by a style, a utility or an unlayered rule, it gives 12. An offset round a plain box leaves the token at 4px, and one on `:root` makes it 8 |

The counts of cells are for one engine. Chromium and WebKit 2287 read the same: 48 of 92 before, 92 of 92 after (and the four new reach cells), at light and dark, 1440 and 390, with and without Reduce Motion. Chromium's cancels are real touches; WebKit's are pointer events, since nothing outside the engine can send it a touch.

**The dock's layer switcher is the fourth body that reads the release rule**, after the detented Sheet, a sortable row and the tabs' plate. It drags through `useDragMorph.ts` (`DockLayerGroup.vue`, 154), it had the same fault, and its cancel and release are in the same cells.

**The primary Button's place.** The distance of each Button's plate from its ground, OKLab, over the demo's grounds and on a Card (`readings/place/`):

| | 11.4.1 | the lanes merged | cured |
| --- | --- | --- | --- |
| light page: cells where the primary stands at least as far as the secondary | 60 of 60 | 8 of 60 | 60 of 60 |
| light, on a Card | 6 of 6 | 6 of 6 | 6 of 6 |
| dark page | 9 of 60 | 9 of 60 | 60 of 60 |
| dark, on a Card | 0 of 6 | 0 of 6 | 6 of 6 |
| the label on a light primary: at rest, hovered, pressed | 10.8, 8.1, 7.0 | | 9.6, 7.5, 5.7 |
| on a dark one | 10.7, 8.7, 7.1 | | 9.0, 7.5, 6.1 |

The two earlier columns were read in Chromium alone; the cured one in both engines, with the same counts.

So the dark primary was no further out than the secondary on 11.4.1 either, and this changes it. The two still look alike there: 0.017 apart at the closest place on the dark page, 0.006 on 11.4.1.

## Where two lanes met

| file | the lines | what stands |
| --- | --- | --- |
| `.bundle-ratchet` | 11.4.1 rebinds it to 3,428,338; upkeep deletes it | deleted. The load bounds replace it |
| `package.json`, 526 | material adds `perf:count`; upkeep drops `profile:bundle` and adds `payload` | all three |
| `accessibility.css`, 36 | upkeep draws a selected part's edge as an inside outline; tile leaves it off a cell | upkeep's outline, with tile's `:not(.control-bit, .toggle-group__item[data-shape="cell"])` |
| `Slider.vue`, 1241 | 11.4.1 closes the body only while its popover is open; accessibility takes `anchor-name` and `position-anchor` off as it lands | both, 11.4.1's line first |
| `ToggleGroup.vue`, the imports | parts imports the direction; tile imports the shapes | both |
| six files, accessibility and defaults | `SelectTrigger`'s height; `NumberField`'s two `provide` calls; `SelectLabel`'s size and weight; and the captions' and heads' inks | the height is accessibility's. One `provide` carries the name and the hold. The label has accessibility's size with defaults' weight and ink. As in defaults' `cure-on-lanes.patch` |
| `useRouteTransition.ts` and `motion-registers.css`, defaults and parts | both mirror a crossing in a right-to-left page | defaults' rule in the sheet (`ade020bea`) |
| eight files, accessibility and parts | the 44px box a Select took on touch, against parts' area | the area; accessibility's growth with the text stands. As in parts' `cure-on-lanes.patch` |

The rows on 11.4.1 differ from the rows on 11.4.0 by 11.4.1's own changes and the ratchet, and by nothing else.

## Every witness on the finished head

`517321067`, light and dark, 390 and 1440. The one commit after it, `ef67abfac`, changes a README and no built file. A script exits with its own verdict; the material lane's three don't, so I read their rows. Logs: `readings/<lane>/head1-chromium/`, `readings/webkit/head1/`, `readings/head/`.

| lane | Chromium | Playwright WebKit |
| --- | --- | --- |
| upkeep | edge 64, ring 8, layer 32, render 80, hydrate 320: all, with 0 lazy parts drawn anew | ring 8, layer 32, hydrate 320: all, 0 drawn anew. edge and render not run (below) |
| material | measure, r3 and r4: no red row | the same on 2311, but for r4's mixed colours, which that build stops on; those and the rest of r4 on 2370: no red row |
| accessibility | rest 57, edges 19, find 11, loops 12, marks 9, forms 9, text 8, parts 14, routes 6, in each of the four cells: all | the same nine, in each of the four cells: all |
| defaults | all 21 groups | all 21 groups |
| parts | near 36, rim 24, hit 8, look 113, fields 16, rtl 66, base 120, shadow 4, cost 22: all. routes 57 of 60 | near 36, rim 24, hit 8, look 113, fields 16, rtl 66, base 120, shadow 4, cost 5: all. routes 57 of 60 |
| tile | probe 674 | probe 636 |
| this landing | cures 96, Buttons 132, shadow level 8, a Select left by a pick 10 | cures 96, Buttons 132, shadow level 8, a Select left by a pick 10 |

Parts' three on `routes` are its ruling 8: at a 20px base size a `@container` rule picks another layout. They are the configurator at 1440, the dock's page at 1440 and the dock's transport at 390, with 43, 12 and 12 boxes off in each engine. The same three stood on its own build. WebKit first read `routes` on 2026-12-24 at 11:50 (`parts-routes-1.log`, `-2.log`).

**Two of upkeep's have no WebKit reading, and part 2 owes none.** `edge` reads a selected part under forced colours, and Playwright's WebKit doesn't emulate them. `render` draws each page on a server in Node, with no engine. `hydrate` is 320 cells: 80 pages in four settings. WebKit read the 12 main pages first (48 cells) and the 68 pages under them after (272, in four runs).

The whole unit suite: 3,832 pass and one fails, the boot ceiling. Types pass, and `verify:package` is clean. The browser tests in Chromium: 552 of 554 on the head before the last two cures, and the two that failed pass on them. In WebKit I ran two of the browser files and not the other 20: they are the exit gate's.

The last two cures came after most of these cells. The rebuilt page was read again in Chromium for upkeep's edge, tile's probe, parts' look, base and routes, the cures and the Buttons, and in WebKit for the cells from 09:26 on. The route cure came after upkeep's, material's, tile's and most of parts' Chromium cells; it changes one line that a crossing alone reads, and defaults' and accessibility's routes were read on it.

### Cells restated by a ruling

- accessibility, `edges`, a Select on touch: `css` and `h8` go from 44px to 32. Parts rules that a trigger set lower keeps the height it is given, and the area round it makes the target.
- material, `one-field`, the page, Card, pane, island and host scenes: the trigger takes `w-full`. Parts rules that a Select is as wide as its value, so the sample fell on the word. With the width back, trigger and Input read one fill.
- defaults, the list for corners: the menu's page joins it, for the menu that accessibility draws inside `<main>`.


## Rulings this landing carries

1. **Why the hydration change is a cure for a minor.** A page that hydrated got the wrong markup from 11.4.0 and a mismatch warning; nothing a site calls changes, and a page that mounts afresh draws as it did.
2. **`useHydrating`, corrected.** Upkeep's LANDING says a part reads true only over a server's markup. Under an awaited setup it also read true on a plain page, for good. It doesn't now.
3. **The level in a shadow root, corrected.** Material's LANDING, README and CHANGELOG say that `--glass-level: 0` on the page or the host reaches a shadow root. On the host it does in every engine. On the page it doesn't in WebKit 2370, unless the shadow sheet has `@layer properties { :host { --glass-level: inherit } }` after glass's CSS.
4. **When the touch areas are measured** (parts' ruling 3) has one more case: a Button that changes size more often than every 80ms is not measured while it does, and is read again round the finger.
5. **A region its page holds shut** (a bound `open` that never changes) gives the focus of a link into it to its trigger. No lane had ruled on it.
6. **`cn`**: a class drops what it covers by family, and an important one gives way only to a later important one. Its own open note stands: `text-wrap`, `text-nowrap` and `text-balance` still drop under a later text colour, and `justify-center` under `justify-self-end`, as on 11.4.0.
7. **`--shadow-card`** reads what it reads on 11.4.0. Its own value goes to 12.0.0's material lane.
8. **Findability is an opt-in**, `:unmount-on-hide="false"`. Closed Collapsible and Accordion content leaves the page by default, as on 11.4.0.

## The sites that were owed a reading

From their newest five refs on 2026-12-24 (`readings/sites.txt`). gaggle's `origin/master` is from May and holds no site, so its live branches were read:

- **`unmountOnHide`**: gaggle, slides and parkway pass it nowhere, nor `forceMount`. gregg has no commits, so its working tree was read: nowhere.
- **WebKit 2311 and a mix of mixes**: daraksha (Playwright 1.61.0) and gaggle (1.61.1) write no `color-mix()` in `--card`, `--glass-veil-ink`, `--foreground` or the field's fill. parkway does in `--card` and `--glass-veil-ink`, and its pin is 1.64.1, which draws it.
- **Home Assistant, right to left** (`apx/ui-w6` `411e70945`). Home Assistant turns its page for a reader whose language runs right to left, and a part takes that through the host. A Slider there now turns, and what the site lays under it in physical terms does not. The Temperature rail's track is `linear-gradient(to right, …)` (`hues.ts`, 103 and 124; laid on by `light_sheet.ts`, 138-140), so the thumb stands on the wrong warmth. `pages/hours/HoursBar.ts` places its stretches by `left` (99, 103) and picks an end by `clientX` from the left (43-59), so the 6 o'clock thumb is drawn where the bar takes a press for 18. The rail's `marks` are glass's own and turn with it. `dir="ltr"` on those two Sliders puts both back. No page of the site sets a direction itself.

## For part 2

1. **The version**, and the joined CHANGELOG, README and MIGRATION. The lanes' own texts are `CHANGELOG-MINOR.md` (material's is `CHANGELOG-SECTION.md`) in each folder, applied nowhere. Changes to them:
   - tile: "Nothing here changes a page that doesn't ask for it" gains "apart from the three fixes below".
   - parts: in a right-to-left page a Slider turns, so a gradient, mark or pointer reading of a site's own over a Slider turns with it, or the Slider takes `dir="ltr"`.
   - parts, the Select row: an empty trigger is 50px wide, and one with only a `min-w-*` class shrinks to it.
   - parts: a neighbour that is hidden, clipped away or inert cuts no area.
   - material, lines 51-52, "A primary Button in light is a tan plate": it is a honey plate, further from the page than the secondary's cream. In dark it takes more of the warm, and stands further out than the secondary, which it did not on 11.4.0.
   - material, line 95, and README 228: the level goes **on the host**, not on the page or the host.
   - material, the WebKit 2311 paragraph stands.
   - tile and upkeep, `--focus-ring-reach`, in three parts:
     - A ToggleGroup with a `shape` works out its own room from the `--focus-ring-offset` it sees, set on the page, on a box round it or on the group.
     - To give that group another room, set `--focus-ring-reach` on the group itself. A value set on the page or on a box round the group isn't read.
     - Everywhere else the token follows the page's own offset, on `:root`. A clipping host inside a part that sets another offset pads itself by `calc(var(--focus-ring-width) + var(--focus-ring-offset))`.
   - accessibility: findability is an opt-in. Hold the README and the letters to it.
   - new lines for the cancelled drag (a fault of this minor's own, so perhaps none), the link to a field, and the awaited setup.
2. **The load bounds, once**, with the growth named by lane. `npm run payload` on the head names 29 entries (`readings/head/head3-payload.log`): the package 123,407 B against 123,136, `./dark` 2,115 against 2,048, and from `accordion` (8,736 against 5,888) to `popover` (74 B past). `node scripts/payload.mjs --bounds` gives what the rule sets. Look at `checkbox` first: 1,064 B on upkeep's build, 3,528 here, since it now loads the chunk the form fields share.
3. **The boot ceiling, once**, in `tests/gates/boot-graph.test.ts`: 577,025 B in 66 files on the head, against 565,248. Upkeep alone reads 566,946 on 11.4.1; read each lane's share by building the branch at its last commit.
4. **The census, the site builds and the whole exit gate**, parts 1 to 4. The browser suite last ran whole before `537580540`, in Chromium alone; the gate runs it whole in both engines.
5. **The letters**, in Mike's voice:
   - keyframes.js: keep `preset-cell` on the item and `items-stretch` on the group; name `spring-heatmap-reversibility.test.ts` 677, 678 and 687 with what replaces them; run the site's tests with the letter applied in a copy (89 of 89 pass today, 83 with the letter as drafted). Its two primary Buttons and the menu's initials go to weight 500.
   - value.js: the container threshold goes from 26.5rem to 26.75rem in the same edit. Under Increase Contrast `foundation.css` 1082-1085 raises `--muted-foreground` and `--on-glass-muted` and not the strong pair (`shell.css` 342): name the two lines to add. `ComponentSliders.vue` lays its own ramp on a track that now turns in a right-to-left page.
   - slides: Left and Right now choose a turn in the vertical bank, and a disabled bank turns to dashed edges at full contrast.
   - speedtest: four primary Buttons and its badges go to 500; the admin's Live and Test toggle reads the stronger ink; the `h-7` and `h-9` Buttons in `DashboardMapControls.vue` (54, 85, 123, 154) go from 44 to 50px on touch.
   - Home Assistant: the Temperature rail and `HoursBar.ts`, as read above; and one line for its shadow sheet, after glass's CSS, `@layer properties { :host { --glass-level: inherit } }`, or `--glass-level: 0` on the host.
   - every letter that names the primary Button's fill takes the new colours. fourier (about ten primary Buttons), value.js (four) and keyframes.js (two) hear of it even where their letter names no fill: a light primary now takes 58% of the house warm where the lane gave 24, and a dark one 50 where 11.4.1 gave 16, over the site's own colours. The readings here are over the demo's grounds alone, so capture one Button of each site from its build.
6. **A Select outside a field changes width in one frame** when its value does (parts' ruling 11): `restraint-1200` has it.
7. **An older fault, unchanged here:** the label of a hovered destructive Button in dark reads 4.0:1 (primary) and 3.9:1 (secondary) on glass over the demo's grounds, on 11.4.1 and on this head alike (`readings/place/`). At rest it reads 5.0 and 4.7. It wants a row.

## For the owner

`captures/before` is 11.4.1 and `captures/after` is this head: twenty of the demo's pages, light and dark, at 1440 and 390, with Reduce Motion on. The light docks are `dock-nav-light-*` and `dock-capsule-light-*`, and the Buttons `display-buttons-*`.

## Round 2

The critic found no fault in the code and two in this record. Each is cured above.

1. **The words for `--focus-ring-reach`** said that the token follows an offset set round any box, and that a value set anywhere gives another room. The first is true of a shaped group and of no other box. The second held on the tile lane's patch and stopped holding with `89d844c89`, which declares the reach on the group. "For part 2", item 1, now says what is read where; the README says it (`ef67abfac`); and a cell in `cures.mjs` holds each sentence, in both engines.
2. **`routes` was missing from WebKit** without a word. It has been run on the head: 57 of 60, the same three cells as Chromium, by the same number of boxes. The table names the two witnesses WebKit doesn't take, and `hydrate` now covers every page there.

The critic's notes on the shadow root, the Buttons on the sites, gaggle's branch and the browser suite are in their rows.
