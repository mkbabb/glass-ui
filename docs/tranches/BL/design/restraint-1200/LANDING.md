# The restraint rows and the height engine, for 12.0.0

Built 2026-12-29 and 2026-12-30 by one seat in four rounds, on `release/12.0.0` at `3f849818a`. Nothing was committed on any branch.

## Round 4: a press on a ground a site paints

**The root.** Round 3's press was a step of the control's own fill, written by glass on the control. A site that writes the `background` shorthand on that control, or a ground in a later layer, won over the step, and the press then showed nothing. It was so for each of these, and not for Button alone.

**The mechanism.** A press is one layer: the control's `::before`, over its fill and under its words and icon, in the ink of its words. It is one rule in `utilities/base.css` for 17 parts, and it only fades, `opacity` 0 to 1 and back, over 180 ms, 150 under Reduce Motion. It takes the control's border, clear, and its corner, so it has no edge of its own; nothing scales or moves. Under forced colours it isn't drawn. While pressed a part holds its hover's fill, so no control is darkened twice, and `--_press` says how far the layer steps. Every rule of it weighs nothing.

**What it costs.** No nodes. One pseudo-element's box for each of those controls, clear at rest, and a stacking context (`isolation`) with `position: relative` on each. The bytes are under Bytes.

**What was tried and left.** A background image over the fill goes with the shorthand, which resets it. An inset shadow is lost to a site's `box-shadow` and dies with glass's own on the quiet arm. The layer's opacity travels and not its colour, since the browser can fade a layer without painting it again.

| Part | On round 3's cut, under a site's ground | Now |
| --- | --- | --- |
| Button, every emphasis | silent | the layer |
| Chip, its two-button form, its remove and `chipVariants` | silent | the layer; the two-button form draws it on its toggle |
| Toggle, a tile (`data-shape="cell"`), Select's trigger, `.control-surface` | silent | the layer; a tile draws it in `::after`, since its `::before` is the tile's light |
| Menu, Select and Command rows, `.interactive-item` | silent | the layer |
| The Toast's close and action | silent | the layer |
| The Select's two ends | silent | the layer |
| The Accordion's header, the theme toggle, a Card as an option, the Configurator's four, a DataTable's sort, the ExpandableContainer's trigger | silent | the layer |
| Checkbox, Radio, Switch, the Timeline's marks, PagerDots, the Dialog's close | never silent: each draws its press in a part inside it | as they were |
| A DataTable's row | silent under a site's ground on the row, never a scale | left, since it never shrank: its press is a step of the row's own fill. sci-report's `GradesTable.vue` (241) paints over it |
| A segmented tab | answers in ink, never a scale; a site that fixes its ink silences it | left. sci-report's `grades-controls.css` (69) does it |

**Read** with `witness/masks.mjs`, new: 41 controls under the sites' own rules, hovered to pressed, light and dark, with motion and under Reduce Motion. A cell is red under 8 of 255, on a scale, on any change outside the box, on an edge that differs from the middle, and on a press that lands or leaves in one frame.

| | Round 3's cut | This one |
| --- | --- | --- |
| Sites' controls, Chromium | **152 of 164 red**, each at 0 of 255 | 164 of 164, 13 to 34 of 255 |
| Glass's own, Chromium, on the page, a Card and a grey ground | read for the steps | 192 of 192 |
| A Button glass paints itself, pressed (`moves.mjs`) | | within 2 of 255 on every channel, every emphasis, tone and state, both themes, three grounds |
| Sites' controls, WebKit | **152 of 164 red** | 164 of 164, 13 to 34 of 255 |
| Glass's own on the page, WebKit | not run | 64 of 64 |

The twelve that pass on round 3 are the three controls whose site sets a colour and not the shorthand.

What moved past 2 of 255 outside Button: a chosen Chip in dark (24 of 255 under a press where it was 11: its light comes back under the finger and no longer goes out, and its words turn near white so they hold 4.5:1), a Toggle and a Select's trigger (13 to 15, was 8 to 10), the Accordion's header (16, was 10), and the Toast's two within 5.

**A press that stayed, found by it.** In WebKit, two controls kept `data-press` after the release, 12 of 45 presses in `witness/events.mjs`. A drag had begun: the pointer slid off one control, that selected words on the page, and the next press started a native drag of the selection. WebKit then sends `dragstart` and `dragend`, and no `pointerup`, `pointercancel` or `mouseup`, so nothing told the mark to lift, and it stood until the next press. The base has it too, where it was a button left small. The one writer of the mark (`engageMarks.ts`) now lets go on `dragstart`; `engage-marks.test.ts` holds it, and in WebKit 0 of 45 presses stay marked now.

**A site that draws in a control's `::before` meets the layer.** Glass's place, size and `opacity: 0` reach into its drawing. Four do, and each letter gives the line: gaggle's arrow over the later days, sci-report's check on a chosen chip, the invitation's admin theme button, Home Assistant's lamp disc (master). MIGRATION has the general rule. `witness/masks.mjs` reads the first three with the letters' lines and `ha.mjs` the fourth.

**The sweep**, every site's newest ref, for a glass control whose ground the site sets (`witness/grounds.py`; the lines are in `readings/grounds-r4.txt`, and the `::before` ones in `readings/grounds-pseudo-r4.txt`):

| Site | Controls |
| --- | --- |
| atlas | the filter chips (`PlateFilterChips.vue` 285), the drawer's presets (`FacetRow.vue` 371 to 388), a reading's verb (`ReadoutDrill.vue` 174), the palette's rows (`DockSearchPalette.vue` 303, 317), four bare Collapsible triggers |
| sci-report | EddieDiff's doors and place chips (`eddiediff-controls.css` 49, 77; `PlaceField.vue` 839), and `grades-controls.css`'s chips (86, 130), quiet Buttons (233), select (238), bar (270 to 288) and 491; `grades-page.css` 425; `OneYear.vue` 251 to 278; `MapLegend.vue` 251; `ListDial.vue` 252; the herbarium's mounts, by an inline style |
| value.js | `PointerDebugOverlay.vue` 199, `ColorSpaceSelector.vue` 316, `GradientEasingEditor.vue` 321, the three admin panels' `hover:bg-destructive/10` |
| keyframes.js | the easing tiles (`EasingCatalogue.vue` 1344), Spring's presets (`SpringPhysicsFacet.vue` 431 to 449), Reverse and its row (`playback-idiom.css` 63, 108), `PlaybackRibbon.vue` 119 |
| fourier | the like (`GalleryCard.vue` 414, `GalleryCardModal.vue` 270, 277), the search (`GallerySearchBar.vue` 250; `PaperSearchInput.vue` 149, 165), the contents (`PaperTocTree.vue` 235, 240, 246), `EditorControlsDock.vue` 365, the hue chips (`style.css` 394, 403) |
| invitation | the faces switch (`FacesSwitch.vue` 107), Directions (`Details.vue` 235, 238), `ExtrasPop.vue` 1143, the reply's answers (`RsvpForm.vue` 306, 325), `pictures.css` 38, `styles.css` 2682, 2707, 3963 |
| Home Assistant | `pages.css` 266 and 288 on master |
| slides, speedtest | `CodedTurnBank.vue` 141 to 171; `AddressAutocomplete.vue` 69 |
| gaggle, daraksha, parkway, gregg | none |

A bare Collapsible trigger has no press of glass's, on the lanes ahead or here: it is the site's to dress.

The smaller items: MIGRATION sends a fold's padding to its `class`; the floor of `@starting-style`, the Reduce Motion row and `region.mjs`'s reading of the Configurator's fade are under Height; Home Assistant's `pages_wide.css` line is 309; the route's blur and the ten older visual cells are listed for the owner and for land-1200.

## Round 3: the critic's five

| | Root | Cure | Read |
| --- | --- | --- | --- |
| 1. a site's wrapper round a fold stopped a server render | `scope.ts` walks `parent.subTree`, and a wrapper compiled for a server keeps none | the walk stops there. On a server Vue hands a wrapper's scopes down as `data-v-` attributes, so the box takes them from the part's own `attrs`, and `:slotted` scopes from the vnode | `disclosure-scope.ssr.test.ts` compiles a page and its wrappers as a prerender does: 5 of 5, the box and the region with the same scopes in the markup, a wrapper in a wrapper included. The critic's own two crashed before |
| 2. Home Assistant's tiles answered nothing | the Chip's hover and press hung on `[data-selectable]` or `[data-action]`, which only the Chip part writes | they hang on `glass-chip--interactive`, the class `chipVariants({ interactive: true })` gives, so any control built from the recipe answers. A test holds it | hovered to pressed, 0 before: 30 and 26 of 255 off and on in light, 14 and 12 in dark; no scale; both engines |
| 3. its folded floors were not in the letter | the class sits one box in, and the state stays on the region | the letter gives each rule, its wide-page rule, its test's selector and two more places that read a state by a class, found by `folds.py` over every site | with the site's rules and the letter's lines: folded, 0 px, the cards skipped, its test's count 0; opened, whole, 5 |
| 4. atlas still stopped at load | a second `row("press")`, in `variant-registers.ts` | the letter gives both files and moves the pair into `springClock.ts`. `letters.py` makes those edits on copies of the site's files and loads them over this lane | both stop before and load after; gregg's file too. The types are clean but for modules the tree lacks |
| 5. five WebKit cells | the guard had refused them for disk | run, on the final build | every one passes, below |

What reading it again turned up, and nobody had listed:

- **A chosen Chip's press was faint in dark**: 17 of 255 on the hover and 6 more on the press. The hover now dims the light to half in dark, so it is 11 and 12.
- **Home Assistant's branch marks its quiet Buttons with `data-press`** for a reason of its own, and glass now writes that name on a pressed part. Each would stand pressed at rest, 26 to 28 of 255. The letter renames the mark, and MIGRATION says the name is taken.
- **A closing region stretched by a grid or a flex row** showed its words below the edge until the end. It is as tall as its row now (`disclosure.css`).
- **The fold rule first written for that letter cut in WebKit**: the floor went from its full height to 0 in one frame, so WebKit did not hold the cards by a transition of `content-visibility` as Chromium does. The rule now waits for the region to drop `data-armed`, which it carries while its edge travels. With it a phone's floor passes 20 heights as it folds and 21 as it opens in WebKit, and the cards stay until the edge is over them.
- **Round 2's lines for value.js's capped panel opened it in 17 ms, three heights** in Chromium, and WebKit's red was the same thing. It is not a late frame, as round 2 guessed: the row travels to all of the content, 624 px, and the cap stops it at 180. The panel's own rule also lifts the cap as it closes, which the witness had left out: with those lines it stood 644 px tall on its way shut. The cap moves to the body, in the letter and in MIGRATION, and it passes 22 to 24 heights in about 175 ms each way, never over its open one, in Chromium.

## Round 2: the critic's six

Every cure below has a cell in `witness/marks.mjs`, which is new. In Chromium, round 1's build is red in 22 cells, each at the critic's own figures, and this one passes all 34. WebKit is below.

| | Root | Cure | Read, before and after |
| --- | --- | --- | --- |
| 1. a scoped rule lost the class it was written for | Vue marks a component's root alone with the parent's scope, and the class sits one box in | `_shared/disclosure/scope.ts` reads the scopes Vue would put on the root, by Vue's own walk, and the box that wears the class binds them. A wrapper whose one root is the part hands its own on as well | sci-report's grid, gap and padding: `block normal 0` to `grid 12px 10px`. `tests/components/disclosure-scope` holds it, a wrapper included |
| | A class that sized the region can't, by any scope | The box keeps its content's height. Round 3 has the lines for a capped panel | the list scrolls and its actions stay in the box |
| 2. the body couldn't take the region's height | round 1 dropped the box between a section's region and its body, and `align-self: start` was on every child of a region | the box is back in `ConfiguratorLayer`, fills the region and clips. `start` is on the Accordion's and the Collapsible's body alone | keyframes.js's Stagger figure: 60 to 415 px, as on the lanes ahead. Its bounded section scrolls by itself in 227 px on all three builds. The box fourier's spec skips is the region's child again |
| 3. a Toast's close answered nothing | `.glass-corner-affordance` had one fill | its disc steps 14% toward the mark in it under a pointer and 30% under a press, over 180 ms, 120 under Reduce Motion | three fills a theme, the mark at 7.2:1 or more. The Toast's action and a Select's two ends are read there too. The ends cut under Reduce Motion by the shared rule, and now ease |
| 4. the current page and an open Button lost their mark | the fill that replaced the still light was written for `aria-pressed` alone | the same fill for `aria-current="page"` and `aria-expanded="true"`, with its hover, its press and the red one's inks. W-B.17's R-14 lists all three as states a held fill marks | 0 of 255 from rest to 51 to 60 in light and 26 to 28 in dark, both emphases, both tones |
| 5. the press spring's row | it was kept because the dock's hook and the token's generator read it | **delivered.** `press` is out of `SPRING_PRESETS`, `SpringPresetName` and `springPreset`. The pair is `PRESS_CURVE`, which nothing public exports; it feeds the generator and the dock's `useSpringPress`, so every `--spring-press` value is byte for byte what it was. The ladder's hover and press rungs name no spring. No ruling is needed; dock-plate-1200 takes the hook with the seats' press, and the generator goes on reading the pair | `spring-authority.test.ts` |
| 6. a text field looked pressed | `.control-surface:active` matched the box round the Command's input | the press rule leaves out a surface with an input in it | the field keeps the hover's wash under a press, 20 of 255 of alpha; a Select's trigger still deepens, 20 to 31 |

**Item 5 reaches two sites hard, and round 1's letters missed both.** atlas (`src/motion/motion-director.ts:304`) and gregg (`src/lib/motion.ts:370`) call `springPreset("press")` as a module loads, so each stops at once. Both letters open with it and give the lines.

Item 1 has a second effect: a scoped rule on an `AccordionContent` applies again, for the first time since 10.0.0. One site has a dead one, value.js's `.easing-row-body`, and its letter says so. The invitation reaches its own by `:deep()`, which still works.

The critic's notes: `region.mjs` now counts the frames that travel apart from the ones that mount; `grain-hover.spec.ts` is deleted; the changed visual specs were run (below); Home Assistant's letter names the `@source` line; the CHANGELOG says a selected Chip's light changed its clock. And **for dock-plate-1200**: in a vertical dock the active bar now appears in one frame, where the still light faded it in.

One claim of round 1 was wrong. It said a section's words were laid out again on the way on the lanes ahead. The reader was measuring the clip box and not the words.

## What to apply

| File | Over | When |
| --- | --- | --- |
| `cure-on-ahead.patch` | the base, then sheets-1200's `cure-on-ahead.patch` (12-30 03:29, sha256 `a661cdf9d6de…`), then material-1200's (12-29 12:06:24, sha256 `fa2a0f1e5989…`) | the landing's, in PLAN's order |
| `rows/1` to `rows/9`, in number order | the same three | one commit a row; together they are `cure-on-ahead.patch`, tree for tree |
| `rows/docs.patch` | the branch's `docs/`, after material-1200's `docs-canon.patch` | with row 8: a unit test reads these lines |
| `cure.patch` | the base alone | only if this lane lands before the two ahead of it |

`cure.patch` is sha256 `62b00a37283b…`, `cure-on-ahead.patch` `7cd0e158da44…`, both cut 12-30 07:14 by `witness/cut.sh`, and each gives its own tree on an index of what it goes over.

**sheets-1200's 03:29 cut, its last, applies clean**, with no `sed` and no hunk by hand, and material-1200's and this lane's go on it with no conflict (`witness/ahead4.sh`, then `ahead5.sh`). Round 4's readings were taken over its 14:16 and 00:20 cuts; they differ from the last in its own ten files, none of them this lane's to change. The types, the library, the package check and the unit run were taken again over the last one.

**tile-1200's cut of 12-30 01:09 meets this one in three files**, `card/styles.css`, `toggle-group/styles.css` and `glass/control-surfaces.css`, as sheets-1200's record found. It was cut over round 3's, so it wants cutting again over this one. **The two also ask for one box.** It draws every toggle item's perimeter in the item's `::before`, where a plain Toggle's press layer now is. One of them has to move there: the item can take its press in `::after`, as a tile's does here, if the tile lane leaves that free.

**The branch's head is `5d01bf65a`**, read at 07:14 on 12-30, three commits past the base. Merged three ways onto it, the whole stack meets no conflict. `git apply` alone still stops at `CHANGELOG.md:44`; there, `CHANGELOG-12.0.0.md` is the text.

## The rows

| Row | Patch | What changed |
| --- | --- | --- |
| §2.1 gleam | `1-specular` | `vSpecular`, `createSpecularWriter`, `useSpecularTracking` and their types, `glass-specular-track.css`, every `--glass-specular-*` and `--specular-*`, `property-regs-specular.css`. A glass Button that is on, current or open had only the still light to say so, so it takes a fill |
| §2.1 press indent, form (a) | `2-press-hover-tone` | `useLiquidPress` leaves `./motion` and every caller but the dock's; `tap-squish`, `.interactive-item`'s scale, `--scale-press`, `--scale-press-sm` are gone. `useLiquidPress.ts` and `useSpringPress` stay in the tree for the dock. `--scale-press-dock` is the literal `0.96` |
| §2.1 hover lift | `2-press-hover-tone` | `--scale-hover` and `scale-on-hover` are gone, with the Timeline's, the Dialog close's and PagerDots' growth. The Timeline's meniscus and its mark's swell read a constant, `MAX_SWELL` (1.08) |
| §2.2 deleted legs | `4-entrances` | no `filter` in an entrance or an exit, the Toast's words included; one movement a surface. Gone: `--lq-enter-blur`, `--lq-enter-origin`, `--lq-stretch-x`, `-y`, `--glass-reveal-blur`, `--enter-overlay-blur`, `--enter-menu-blur`, `--enter-menu-slide`, `--enter-tooltip-blur`, `--top-layer-enter-blur`, `--vap-ink-blur`, `--vap-height`, `.is-cel`, `gl-cel-slam` |
| Press spring | `2-press-hover-tone` | `press` leaves the presets; the token and its clocks stay, value for value |
| §2.3 press as tone | `2-press-hover-tone` | `data-press` or `:active` lays one layer in the words' ink over the control's fill, or gives the words their full ink, on every control outside the dock |
| §2.7, Z-25, W-F.4 | `7-height-engine` | one engine, `_shared/disclosure/region.ts` with `.disclosure-region`, for the Accordion, the Collapsible and the Configurator's section, and `scope.ts` for the class |
| Tests | `8-tests` | with `tests/styles/restraint.test.ts`, new |
| Records | `9-docs-and-records` | MIGRATION, CHANGELOG, DESIGN.md, READMEs, `.published-roster`, `scripts/data/surface.json` |

### Decided at build

- **`--spring-press` stays**, as PLAN 3.14 has it, on its readers: a Dialog's refused dismissal, the SortableList, the Command, a control's mark, `--transition-liquid-spatial`, and the dock's hook, which reads the same pair in script.
- **The height engine is the grid row.** The question asked for it if a 20-row Accordion holds its frames at four times the CPU cost. It does (below).
- **The size tween that keeps its speed through a turn was not built.** A CSS transition starts the turn from where the edge stands, at no speed. Nothing jumps. It is the owner's to ask for if he sees the pause.
- **`data-motion="reduced"` on a reveal no longer slides as well.** It scales from 0.97 and fades: one movement.
- **The Configurator's section moves on `--spring-present`**, where it read `--spring-dock`, so the three share a clock.
- **A region with `force-mount` closes.** On the lanes ahead it came back to its full height, 22.97 px in the witness, when the close had run.

### Already met by the base

- `--collapsible-gap` inside the clip: `8d3dc8d2d` (11-09). This lane only carries it to the new box.
- Closed content that a find opens, at its height from the first frame: `aa32e8ab8` (12-24). Kept, and read again below.
- `data-press` and its one writer: `41f568cac` (12-24). This lane puts the parts that lacked it on it.
- The Surface's rim class: the rim ruling changes nothing on Surface, so there was nothing to do.
- `--scale-hover-dock` was already read by nothing.

### Left as it is, and why

- **The dock's files were not opened for writing.** `controls.css:82` sets `--glass-specular-size` and `sizing.css:247` declares `--dock-control-specular-size` for it. Both are dead now, and dock-plate-1200's to take out. A selected dock control loses the still light and keeps its fill. In a vertical dock the active bar draws `--dock-selected-accent` without the mask it had.
- **A menu's row still lifts 1px under a pointer.** It is a translate, which no row here names.
- **Three clocks are shorter than the 167 ms floor for a colour**: `--engage-control-engage-attack` (60 ms), `--duration-instant` (100), `--duration-control` (120). They are the base's, on every control, and not a cut: each runs. Lengthening them changes how the library feels under a hand.

### For the owner to look at

- **The page behind a route change blurs and dims as it recedes** (`view-transition.css:431`, `:439`, with `--route-world-blur` at 20px and `--route-world-dim`). It is the one `filter` in motion outside the blob. It was ruled not this lane's, and the static test names it as its one exception, so a second can't be added unseen. Does it stay?
- **The Toast leaves without its blur.** He once asked for that dissolve. Its plate still clears while its words fade.
- **A selected Chip.** In light it is lit to white, so a deeper tint under the light showed nothing at all. A pointer now dims the light, and a press lays its layer over that. A control a site builds with `chipVariants({ interactive: true })` steps its plate the same way, and takes the band and its light if it writes `data-selectable`.

## The gate

Read on the lanes ahead with this lane on them. The Chromium readings of the parts, the words and the height were taken again on round 4's build; a line that is older says so. Red on the base is `release/12.0.0` at `3f849818a`; for the height engine it is the two lanes ahead.

### Parts

`parts.mjs` visits the demo's 68 pages and works every kind of control it finds: 57 at 1440 and 55 at 390.

| Cell, Chromium | Base | This lane |
| --- | --- | --- |
| motion, light, 1440 | 51 red: 20 press scales, 2 hover scales, 26 with no tone past the hover, 2 animated blurs, the removed tokens | 0 |
| Reduce Motion, light, 1440 | 20 red: 18 with no tone, 1 blur, the tokens | 0 |
| motion, dark, 390, eight pages (the critic's) | 42 red | 0 |
| the other cells: both widths, both themes, both motion modes | not run | 0 of 448 in all eight, round 4's build |

- **Nothing scales, transforms or filters under a hover or a press**, on the control, its first 40 descendants or their `::before` and `::after`, and no page lists an animation of `filter`.
- **The exceptions, by name.** The dock's icon buttons (a scale to 1.004 by 0.943 and `brightness(0.96)`) and its tabs (0.96), until dock-plate-1200. The blob's own filter. The Slider's growth, a NumberField held and a SortableList's lifted row are let through by name too, and none of them showed one under a plain press.
- **What it can't reach, `marks.mjs` and `rows.mjs` read**: a Toast's close and action, a Select's two ends, the Command's field, and the rows of an open menu and Select (28 of 28).
- **Planted**, a sheet that scales a hovered Button, cuts its press and a Chip's, and blurs a heading in turns the reader red 20 times (`parts-planted.log`, round 1).

`restraint.test.ts` holds the same over the source: no removed name, no `filter` in a keyframe or a transition, no scale under 1 on `:active`, `[data-press]` or `[data-held]`, and now one fill for the three lasting states, a step on the Toast's close and none on a field. The first three have a plant each. A plate's `backdrop-filter` still crosses when its rung changes; that is the material, and the Toast's plate clears by it.

### Words

- **Buttons** (`buttons.mjs`, Chromium): 4,640 of 4,640 at 4.5:1 or more, light and dark, both widths, on the page, a Card and three pages' grounds, read again on round 4's build with the layer under the words. The lowest is a destructive primary that is on and held, 4.60 in dark; in light it is a neutral one, 4.81. Round 2 read the on cells as `aria-current="page"` as well.
- **Chips, Toggles, Buttons that are on** (`tone.mjs`, Chromium): 48 labels, each with a visible change under a press, on round 4's build. One is under 4.5: a Chip toned `#fafafa` in dark reads 3.98 at rest, as it did before, and 3.97 pressed.
- **A Toast's close**: its mark on its disc, 7.2:1 or more at rest, hovered and pressed.

### Height

`region.mjs`, 1440 and 390, light and dark. Chromium 46 of 46 on round 4's build and WebKit 45 of 45 on round 3's, whose height engine is the same file for file.

| Reading | The lanes ahead | This lane |
| --- | --- | --- |
| A turn at 70 ms, Collapsible | 8 of 8 red: it jumps 123 to 149 of 352 px, a third of the way | it turns within a frame's travel of where it stood |
| A turn at 120 ms, Configurator's section at either | pass | pass |
| The section's words, opening | at their final size from the first frame | the same |
| Shown again by its tab | plays its opening again, 25 heights | stands |
| `force-mount`, closed | 22.97 px tall and in reach | 0, `inert`, its words still there |
| Reduce Motion, a Collapsible and a Configurator's section | pass: both fade, the section on the box between its region and its words | full height at once, a fade of 150 ms |
| A find | pass | full height from the first frame, and fades |

**Below the floor of `@starting-style`** (Safari 17.5, Chrome 117, Firefox 129; the package's floor is Safari 16.4 and Firefox 114) a fold that was hidden opens in one frame, as the overlays' entrances do there. It closes and turns with its motion.

Round 3's reader called the Configurator's section red under Reduce Motion on the lanes ahead. The fade there sits on the box between the region and its words, which the reader skipped. It now reads every box between the two, and the cell passes on both (`region-ahead2-r4reader-chromium.log`).

No frame shows the far end. The most one 120 Hz frame carries is 38 of 352 px, so about a fifth at 60 Hz, over 23 frames.

**Twenty rows at four times the CPU cost**, one row pressed six or eight times, Chromium with no GPU, on a machine at load 20 to 25. A press's first frame mounts the words before the edge has moved, so the frames are counted in two kinds.

| | While the edge travels | The frames that mount |
| --- | --- | --- |
| the lanes ahead (the critic's, 3 rounds) | none over 20 ms, longest 17.9 | up to 49 |
| round 1's build (the critic's, 3 rounds) | none over 20 ms, longest 16.8 | up to 33 |
| round 2's build | none over 20 ms of 134, longest 18.0 | up to 34 |
| round 3's build | none over 20 ms of 136, longest 10.3 | up to 32 |

So the grid row holds its frames and is adopted. `region.mjs` is red on a travelling frame alone now.

### Motion rules

- **G-2.** The height runs `grid-template-rows` for 200 ms on the page's thread, at the limit. What runs longer on something else was there before: the menu's and the Select's `clip-path`, the Slider's, the MusicStaff's, a DotRing's extent (210 ms), the Timeline's tick (210), the dock layers' `visibility`, and the code block's colours in the demo.
- **G-3.** No control ran two movements at once in any cell. A Command row's press runs six or seven colour legs, since material-1200 gives each ink its own; it is one change of tone, and it carries no `data-motion-count`.
- **G-5.** Every press runs something. Under Reduce Motion nothing in this lane travels and no fade is over 150 ms. Three colour clocks are under 167 ms, above.

### WebKit

Playwright's build, 26.5. Every hold came through `guarded --exclusive webkit`. The first table is round 4's, on its own build.

| Cells, round 4's build | Read |
| --- | --- |
| `masks.mjs`, the sites' controls and glass's own | above |
| `buttons.mjs`, light and dark | 4,640 of 4,640 at 4.5:1 or more |
| `marks.mjs`, both widths and themes | 34 of 34 |
| `ha.mjs`, with the letter's lines | 17 of 17 |
| `parts.mjs`, motion, light 1440 | 57 controls, 0 red |
| `rows.mjs` | 28 of 28 |
| `press-layer.browser.test.ts` | 2 of 2 |

Round 3's and older, for what round 4 didn't touch or read again:

| Cells | Read |
| --- | --- |
| `buttons.mjs`, light and dark | 4,640 of 4,640 at 4.5:1 or more; the lowest 4.58, a pressed one in dark |
| `parts.mjs`, motion, dark 1440, light 390, light 1440 | 57, 55 and 57 controls, 0 red |
| `parts.mjs`, motion at dark 390 and Reduce Motion at light 1440, round 2's build | 55 and 57 controls, 0 red |
| `region.mjs` | 45 of 45 |
| `marks.mjs`, both widths and themes | 33 of 34; the one red was value.js's capped panel at 81.7 of 200 px in a frame, the finding above. With the cap on the body, three runs at each width: 6 of 6, 18 to 18 heights in 173 to 175 ms |
| `ha.mjs` | 17 of 17 with the letter's lines (`ha-cure4-webkit.log`) |
| `rows.mjs`, round 2's build | 28 of 28 |
| `tone.mjs`, round 1's build | 48 labels, as in Chromium |

## Census

Every removed name, over code and not documents, at each site's newest ref (`witness/census.py`; `readings/census-removed-r3.tsv` has the lines). A site with two refs in play counts each line once. The numbers are lines, comments and tests included.

| Name | atlas | sci-report | value.js | keyframes.js | fourier | daraksha | gaggle | Home Assistant | invitation | gregg | speedtest | parkway | slides |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `tap-squish` | 18 | | | 3 | | | | 2 | | | 5 | | |
| `--scale-press`, `-sm` | | | | 1 | | | 6 | | | | 1 | | |
| `--scale-hover`, `scale-on-hover` | | | | 3 | | | | | | | 3 | | |
| `useLiquidPress` | | | 5 | 3 | | | 3 | | | | 9 | | |
| the gleam's names | 1 | 1 | | 1 | | | 6 | 12 | | 2 | 4 | | |
| `springPreset("press")` | 2, by `row()` | | | | | | | | | 1, by `spring()` | | | |
| the blur and stretch tokens | | | | | | 2 | | | 1 | | | | |
| a fold's measured height | | | | | | | | 3 | | | | | |
| Accordion or Collapsible regions in use | 3 | 4 | 5 | 2 | 3 | | 1 | 7 | 3 | 1 | 1 | 3 | |

Refs read again for round 4, at 00:30 on 12-30, and the letters' lines with them: atlas `u/o95-r13-latch-atlas` 7020b750; sci-report `u/school-grades-p3` 8c4c10c1d and `u/school-grades-sci` 69fd8cf1b; gaggle `site-r-w6` 97930873; Home Assistant `apx/union-w12` 6b1a2f631 and master acf7a5225. The rest stand where round 3 read them. Refs read again for round 3, at 20:12: atlas `u/o95-r13-latch-atlas` f2b9cc20 and `u/r13-k3-atlas` c0a24970; sci-report `u/school-grades-sci` 3795c0459, `u/school-grades-p3` 6b6a2fb96, `u/eddiediff-data` 488f958eb and `u/o95-r13-latch-sci` ff4f32c8f; value.js `origin/master` b447e4304 and `val-431`; keyframes.js `origin/master` fae4b7c4 and `kf662`; fourier `origin/master` and `f62g`; daraksha `origin/master` 33b37e7; gaggle `site-r-w6` 6f267ab9 and `tranche-c`; Home Assistant `apx/union-w12` f77f4ddb6 and master 53ebcc226; slides `npig`; invitation `refine` ee04388 and `notes-1223`; speedtest `glass-10.1`; parkway `npig/v3`; gregg's working tree. The counts are round 2's but for one more line in Home Assistant, whose two refs have parted. A grep for removed names can't see a state rule on a fold's class, so `folds.py` reads those (`readings/folds-r3.txt`): only Home Assistant has any.

Six things break and are in the letters first: atlas and gregg ask for the `press` preset; Home Assistant's branch uses `data-press` as its own mark; Home Assistant imports `glass-specular-track.css`, which stops its build; value.js and speedtest import `useLiquidPress`, which stops theirs; value.js waits for an `animationend` on a Collapsible, which never comes. Nobody has a `>` rule on an Accordion's slot. gaggle and value.js each place a region in a grid by its class, which now sits one box in; the letters give the line that replaces it.

**The wedding tracker was not read.** Its source is closed to sessions, and its bundle goes through the wedding desk.

## Bytes

- **The demo's eager boot script: 586,319 bytes, 281 fewer** than the 586,600 of the lanes ahead. The ceiling is 577,536, so the stack is still 8,783 over and `boot-graph` still fails. This lane can't bring it back: what it removes was mostly CSS and small directives. sheets-1200's newer cut added about 2.4 kB since round 1.
- The demo's built CSS: 556,499 to 555,119 (121,259 to 120,943 gzipped, a file at a time).
- **Round 4's layer**: 2,079 bytes of CSS in the package (498,983 to 501,062; 616 gzipped, a file at a time), 4,345 in the demo's built sheets (555,164 to 559,509; 559 gzipped), and no script: the boot script is 586,319 before and after. sheets-1200's last cut and the line in `engageMarks.ts` take it to 587,438, 9,902 over the ceiling.
- The whole change: 133 files, 1,842 lines in and 2,989 out; `src/` alone, 84 files, 978 in and 1,943 out.

## Tests

- On the lanes ahead, round 4: **3,844 pass**, 3 are expected failures, 1 is skipped, and **one fails**: the eager ceiling above (`unit-r4-ahead.log`). `tests/styles/press-layer.browser.test.ts` is new and passes in Chromium: 18 parts under a site's `background`, the layer on the whole border box, under the words, eased, and gone when the control is disabled; `GLASS_BROWSER=webkit` runs it in WebKit. The library build, `npm run typecheck` and `npm run verify:package` are clean.
- `cure.patch` on the bare base, round 4: the types are clean, and of the 715 tests over the sheets, Button, Chip, Card, the toggles and the fold's scopes one fails, the digest named below (`unit-r4-base.log`). Round 3: the types are clean, and of the 657 tests over the sheets and the parts this round touched one fails, the digest named next. Round 2 ran the rest: the library builds, the types are clean, and 3,861 pass with 3 failing: the two boot-graph checks, which read a demo I did not rebuild there, and one digest in `docs/` that describes the Toast's reduced exit as it reads on the lanes ahead (`unit-r2-base.log`). No browser was run on it.
- **`tests-visual/`, the eight changed specs that check something**, Chromium (`witness/vis.sh`): 13 of their 23 cells failed here, and the same 13 fail on the lanes ahead without this lane, so none is this lane's. Three were the forced-colours cells, which asked for a layer to be hidden that no plate draws; that spec now asks that nothing is drawn, and its four pass. **The ten left go to land-1200's second stage**: `motion-one-clock.spec.ts`, six cells (tab-fling, dialog-open and dock-morph, light and dark), and `shadow-grammar.spec.ts`, four (the loud-CTA pill's cast and the Card's cartoon stamp, light and dark). `motion-one-clock` reads `--spring-snappy-duration` and `--spring-bouncy-duration`, which are long gone, and `shadow-grammar` times out looking for its scene. `_wdelta0-capture`, the ninth, takes pictures and asserts nothing; its first two pages never went idle on a dev server, so I stopped it.

## Witnesses

Each is run from `witness/` under `guarded`; WebKit under `--exclusive webkit`.

| Command | What it reads |
| --- | --- |
| `node parts.mjs <demo label> [engine]` | every kind of control on the demo's 68 pages at rest, hovered, pressed and opened: scale, transform, filter, tone, whether anything ran, the removed tokens, every animation the page listed. `PLANT` adds a sheet |
| `node region.mjs <build label> [engine]` | the height engine frame by frame: open, close, a turn each way at 70 and 120 ms, Reduce Motion, a find, a tab shown again, `force-mount`, 20 rows at four times the CPU cost |
| `node tone.mjs <build label> [engine]` | Chips in seven tones, off and on, Toggles and Buttons that are on: words against plate, and a change under a press |
| `node buttons.mjs <demo dist> <label> [engine]` | every Button's words in every state on the demo's grounds (material-1200's reader, with a wait for the press's mark to clear). `ON=aria-current=page` marks the on cells that way |
| `node roster.mjs <roster>` | land-1200's check of the names that left, against this tree |
| `node marks.mjs <build label> [engine]` | round 2's cells: four sites' scoped rules, value.js's capped column frame by frame, keyframes.js's two rails, a Button on, current and open in pixels, a Toast's two buttons, a Select's two ends, a field under a press |
| `node rows.mjs <demo label> [engine]` | the rows of an open menu and Select, rested, hovered and pressed |
| `node ha.mjs <build label> <old\|new> [engine]` | Home Assistant's tiles, quiet Buttons, floors and Climate's columns, with its sheet as it stands or as its letter leaves it |
| `python3 folds.py`, `python3 letters.py <tree> <motion entry>` | every site's rule on a fold's class; atlas's and gregg's motion files before and after their letters |
| `ONLY=sites TAG=-sites node masks.mjs <build label> [engine]` | round 4's cells: 41 controls a site paints, and glass's own with `ONLY=page,card,grey TAG=-page` |
| `node moves.mjs <build before> <build after> [engine]` | how far a press takes each control glass paints itself, from the two readings above; red past 2 of 255 on a Button |
| `node events.mjs <build label> [engine]`, `node leave.mjs <build label> [engine]` | which events a release off a control sends and whether the mark goes with it; the layer frame by frame as it leaves |
| `python3 grounds.py` | every site's rule that sets the ground of a glass control, or draws in its `::before` |
| `bash r4-build.sh both` | the witness page over round 3's cut and this one |
| `node build.mjs <tree> <label>` | the witness page |
| `bash ahead.sh`, `bash cut.sh` | the stack of the lanes ahead; the row commits, the whole patch and the change carried to the bare base |
| `bash vis.sh <label>` | the changed visual specs, over the tree as it stands |
