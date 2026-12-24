# Part geometry and direction: landing record, round 3

- Seat: build, round 3, `claude-opus-5-6` (from its own system identity), 2026-12-24.
- Base: the tag `v11.4.0` (`380ec2b57`), `docs/` left out. `trees/tree` is its own git root, and its `node_modules` is a link to 11.4.0's.
- `cure.patch` applies to the tag with `git apply --check`. The seven patches in `rows/` are a stack: applied in order they give the same tree (`tools/patches.sh`).
- `cure-on-lanes.patch` is the same seven rows over the lanes ahead. Land this one. The section "On the lanes ahead" says what it was built on.
- Nothing under `src/components/dock/` is edited. No public name is removed, renamed or given a new meaning, so there are no MIGRATION lines and no row stopped for 12.0.0.
- New published names: `--ui-base-size` (read, never declared), `--pad-plate-sm`, `--pad-plate`, `--pad-room`, `--type-micro-floor`, and the theme's `--spacing`. The last one is in `.published-roster`.

## What round 2's critic found, and the cure

| finding | cause | cure | what reads it |
| --- | --- | --- | --- |
| 1. Home Assistant's letter deletes rules of the site's own | the letter took `scale.css` for a generated file to its last line. Its last 25 lines are the site's settings | the letter says which lines the base size replaces (1 to 160), keeps the file with the rest in it, and names each test that reads the file or its generator, and what becomes of it. `sheet.css:51` and `:55` are in the list. It is read at the site's newest branch, `apx/ui-w6` `411e70945`. The table below is corrected | read at that ref |
| 2. Four letters turn a test red and don't name it | only the source was searched, never the tests | `tools/site-tests.sh` prints every line in each site's own tests that names a token, a size or a file these rows move (`readings/site-tests.txt`, 14 refs). I read it through, and the tests that read glass's built files as text beside it. The four are named, and six more that it found, listed below | the script |
| 3. A touch costs a frame or more among crowded controls | every area on the page was read on each touch, and each neighbour was asked for with a hit test, which walks every positioned box on the page | on `touchstart` only the areas within 64px of the finger are read; after a change, only those on the screen. Two controls in one layer need no hit test. Limits that haven't changed are not written, so a touch where nothing moved writes nothing | `cost.mjs`, a table of 30 to 900 Buttons with a limit; `near.mjs`; three unit tests |

The six more tests of finding 2: atlas `FilterPanel.drawer.browser.spec.ts:418` and `w6-appendix-floor.spec.ts:39`; sci-report `n7-critical-css-caption-floor.spec.ts:42` and `:44`, and `tool-select-fit.spec.ts`, which the letter had walked into by offering to drop `w-auto`; Home Assistant's `residual_rem.test.ts:56` and `board_sheets.component.ts:24`. Two of these read glass's built CSS for a length in `rem`, which is now `calc(N*var(--ui-base-size,1rem))`; the CHANGELOG says so. The rest of what the script prints holds: the sizes on touch are 44px or more, the values are read from an element, or the text is the site's own.

Two more faults, found while curing the third:

- **A row that its scroller had cut off still stopped the area of a Button below the scroller.** The hit test found the box round both, and counted the row as a neighbour. It counts now only where the row lets the pointer through, as a disabled control does. `near.mjs` has the cell.
- **Home Assistant's letter promised 50px Buttons on touch.** The site holds `--ui-coarse-scale` at 1, so its Buttons stay at 44.

The critic's notes: a neighbour that slides over has its cell and its sentence in ruling 3; the CHANGELOG names `space-x-*` on a Button; fourier's letter says the switches stack on every screen; the Select's width is ruling 11; README and CHANGELOG say a control that clips itself clips its area.

## The rows

| patch | what changed | what 11.4.0 already had |
| --- | --- | --- |
| `1-base-size` | `vite.base-size.ts`, a postcss step in each build, writes every declared `N rem` as `calc(N*var(--ui-base-size,1rem))`. `useBarShape` reads the same size through `_shared/shape/baseSize.ts`. `--touch-target` and `--slider-touch-target` are held at 44px. README: "The base size" | nothing |
| `2-density` | the three `--pad-*` tokens and their use in Dialog, Sheet, Card, Toast, the menus and the hint; menu rows; micro on touch; display-1's floor; the SegmentedTabs label and its 44px floor under 640px. README: "The plate pads" | the caption and small steps' touch floors, and 44px rows on touch |
| `3-hit-area` | `_shared/hit/HitArea.ts` draws `<glass-hit>` in Button, SelectTrigger, the sortable grip, ExpandableContainer and the Timeline's marks; `crowd.ts` keeps it off a neighbour, reading only what is on the screen | the slider's own target, left as it is |
| `4-labeled-field` | the horizontal layout wraps by the field's own width, with no container and no media rule | nothing |
| `5-select-trigger` | `fit-content`, and 100% in a LabeledField; three demo uses take `w-full` | nothing |
| `6-type` | Chip `lg` moves from `text-base` to the body step | every other part: `ddc20dc44` moved the parts off `text-xs` and `text-sm`, and none is left in `src/components` |
| `7-direction` | `composables/dom/useDirection.ts`; the seven reka parts that take `dir`; Carousel, deck, PagerDots, Timeline, SortableList, Sheet grip, tables, fades, the progress rim | `ps-*`, `me-*` and `text-start` in most parts, and FadingScroll's logical masks |

## Rulings

1. **A menu row on touch is 44px of row, not 32 with an area round it.** Rows stand edge to edge, so an area round each would have no room.
2. **What a control paints is its own.** Two controls closer than 44px from centre to centre can't both have a whole target, and the area is what gives way. The open space between them goes to the later one, as it did.
3. **When the areas are measured:** 80ms after a control comes into view or leaves, or it or the box it stands in changes size, and again round the finger as it goes down, which is before the click is given to an element. A neighbour that slides over with no change of size is caught by the second. There the click is the right control's, but `pointerdown` has already gone to the neighbour, so the press is drawn on it, and a drag would start there. Nothing short of reading every frame sees that move sooner. The same holds for the first 80ms after a scroll ends. A control in another shadow root is not seen.
4. **A pad token follows `--radius-surface` once the corner passes it** (corner less 4px, up to 32 and 52px). At glass's own 10px corner that is 12 and 20.
5. **A Button drawn `as-child` keeps the 44px box on touch.** Its element is the site's, and a part can't add a child to it. An element of a site's own with `data-control-target` keeps its box too.
6. **Dialog, Sheet, Popover, Tooltip and Toast keep the body's direction.** They're drawn at the end of the body, and nothing in 11.4.0 or the plan says they should take the opener's.
7. **These stay physical:** a Sheet's `side`, the toast's corner, the Skeleton's sheen, the music staff, the easing and Fourier plots, the light and the cast shadows.
8. **The breakpoints don't follow the base size.** CSS reads a `rem` in `@media` and `@container` from the root, and takes no variable there.
9. **The dock follows the base size through the build step**, with none of its files edited. `--dock-scale` is unchanged and is still a 12.0.0 row.
10. **A Switch at the far end of a horizontal field** is in W-E.9's text and in neither the plan nor MIGRATION, so it isn't built.
11. **A Select outside a field changes width when its value does, in one frame.** `w-auto` did this on the tag, and the row makes it the default. It goes against the owner's rule that nothing changes at once, and a tween of a width that text sets is a change to the part, not a size. Put it with `restraint-1200` in 12.0.0, which rules on motion.

## Each site's base-size line

The plan asked for the line that sets each site's scale. I read all thirteen.

| site | what scales glass there | the line |
| --- | --- | --- |
| Home Assistant | lines 1 to 160 of `frontend/src/styles/scale.css`, written by `codegen-scale.ts` | `:host { --ui-base-size: 16px; }` in their place. The file stays, with the site's own settings in lines 161 to 185. The generator, its gate and `residual_rem.ts` go |
| slides | `DeckView.vue:233-247`, the dock's own scale | none needed at a 16px root. The dock lines stay until 12.0.0 |
| speedtest | `Dock.vue:570-600`, the dock's own scale | the same |
| keyframes.js | nothing. `TransportDock.vue:458` is a comment | none needed at a 16px root |
| sci-report | nothing. `critical-css.mjs:225` is a comment on the inline touch block | none needed at a 16px root |
| parkway | its root is 93.75%, by the owner's word, and glass goes with it | none, unless parts are wanted back at 16 |

No site declares `--ui-base-size` today, so the name is free.

## Witnesses, for part 2 of the 12.0.0 landing

`witness/app` is a small site that installs a built `dist` and compiles it with Tailwind. `witness/build.sh <build>` builds it against `trees/pkg-<build>`. Each script runs as `~/.claude/guard/guarded -- node <script>.mjs --build <build>`, and in WebKit as `~/.claude/guard/guarded --exclusive webkit -- node <script>.mjs --build <build> --eng webkit`. `tools/queue.sh` runs every Chromium reading in turn, and `witness/wk2.sh` every WebKit one in two holds of the lock. The cells are 390 and 1440, mouse and touch, light and dark, unless the table says otherwise.

| script | what it reads | cells |
| --- | --- | --- |
| `near.mjs` | what is hit all over a control's own box with others 4px away, in both directions; taps; a neighbour that moves in, and one that slides over; a Button below a scroller's cut rows; a crowd scrolled to; the height of a Button and a Select given `h-8`, with and without `min-h-8` | 36 |
| `rim.mjs` | how much of the progress rim is drawn at 0, 0.3 and 1, on both edges, in both directions; a `dir` passed to six parts | 24 |
| `look.mjs` | each plate's pad, menu rows and Select options, the type steps, the tabs' floor, the Select trigger in and out of a field, the computed type of every part | 113 |
| `cost.mjs` | what a touch and a change cost, against a limit: six demo pages and tables of 30 to 900 Buttons, as they are and slowed 4 times. 390, touch, light | 22, and 5 in WebKit |
| `hit.mjs` | what is hit 21px from the centre of each control alone, and a scroller's `scrollWidth` and `scrollHeight` with and without the area | 8 |
| `fields.mjs` | a horizontal field at 320, 560 and wider, in both windows | 16 |
| `rtl.mjs` | every part's boxes in a right-to-left page against the mirror of the same page left to right; the arrow keys; the PagerDots mark; a submenu; a deck's snap, turn and swipe; a page that turns while open. Light only | 66 |
| `base.mjs` | each part at a base of 14 and 20px against the tag's build at a root of 14 and 20px, with only the base set | 120 |
| `shadow.mjs` | the parts in a shadow root under a 14px page, with `:host { --ui-base-size: 16px }` and without, against a 16px page | 4 |
| `routes.mjs` | the same as `base` on fifteen demo pages: the configurator, the data table, the Slider and the twelve dock pages | 60 |

| build | Chromium | WebKit (build 2287) |
| --- | --- | --- |
| the tag | near 16 of 36, rim 16, look 52, hit 4, fields 8, rtl 27, base 0, shadow 2 | not run again: near 12 of round 2's 24, rim 16, look 52, hit 4, fields 8, and rtl 15 of round 1's 46; `base` and `shadow` not run |
| the cure on the tag | near 36, hit 8 and cost 22, this round; look 113, fields 16, rim 24, rtl 66, base 120, shadow 4, round 2's | not run |
| the cure on the lanes ahead | all: near 36, rim 24, look 113, hit 8, fields 16, rtl 66, base 120, shadow 4, cost 22; routes 57 | all: near 36, rim 24, look 113, hit 8, fields 16, rtl 66, base 120, shadow 4, cost 5 |

- **`near` on the tag** fails where the 44px box still is: an area past a small control, `h-8`'s height, marks that lie over each other, and the crowd it has no areas for. `rim` fails there on the Accordion's `dir` alone. `rtl` passes for Dialog, Popover, Sheet, the rim and the first slide of a deck, which had nothing to turn.
- **`routes`: 57 of 60.** The three that differ are at 20px, where a `@container` rule picks another layout: the configurator at 1440, and the demo's transport score on two pages. That's ruling 8.
- `captures/` has 112 pairs, the tag left and the cure right: sixteen demo pages and twelve witness pages, 390 and 1440, light and dark. Taken in round 2; this round changes nothing they show.

## What the touch areas cost

`cost.mjs`, Chromium, 390 on touch, the build that lands (`readings/cost-on-lanes-chromium.txt`). Rows of three `size-7` Buttons 4px apart. "touch" is the median of 21, "change" the slowest reading after a Button changes size. The script fails over 3 and 10ms, and over 12 and 30ms at a CPU slowed 4 times. Round 2's build, read at 03:10 with the same script, fails it at every size.

| Buttons | touch, round 2's build | touch | touch, slowed | change | change, slowed |
| --- | --- | --- | --- | --- | --- |
| 30 | 3.9ms, 20.6 slowed | 0.3ms | 0.7ms | 1.8ms | 8.2ms |
| 75 | 9.6ms, 42.9 slowed | 0.4ms | 1.3ms | 3.4ms | 13.1ms |
| 150 | 18.3ms, 78.9 slowed | 0.5ms | 1.5ms | 3.7ms | 9.5ms |
| 300 | 39.6ms, 172.2 slowed | 0.6ms | 2.4ms | 2.9ms | 10.2ms |
| 900 | 177.7ms, 860 slowed | 1.5ms | 5.9ms | 3.5ms | 15.5ms |

The six demo pages take 0.3ms at most as a finger goes down. WebKit, whose clock counts whole milliseconds, reads 0 to 1ms for a touch and 1 to 2 for a change at every size (`readings/cost-on-lanes-webkit.txt`).

## a11y-minor's own cells on this build

`tools/a11y.sh` runs a copy of its witnesses (`trees/a11yw`) on the lanes build, in Chromium, light at 1440: `parts` 14 of 14, `text` 8 of 8, `forms` 9 of 9, and `edges` 18 of 19.

The one is "a Select on touch keeps 11.4.0's heights, and grows at 200 % text". **It is meant to change.** The trigger is no longer held at 44px, so one a site sets to 32px is 32px, with a 44px target round it. The cell's line becomes

    const want = { plain: 50, xs: 44, css: 32, h8: 32, sm: 45, floor: 50, cssauto: 36 };

in place of `css: 44, h8: 44`, and its name "a Select on touch keeps the height it is given, and grows at 200 % text". With that line `edges` is 19 of 19. At 200 % the 32px triggers still grow to 67.6px with nothing cut. The edit belongs with this lane's landing, since the old values are right until then.

## Units and types

Both type projects are clean on the cure and on the lanes build.

The unit suite on the lanes build has 32 failing tests. Thirty are the tag's own on this tree: they read `docs/` or built demo files that the tree leaves out. Two come from the lanes ahead, and failed with those four patches alone in round 2, without this one (`readings/units-lanes-alone.txt`):

- `tests/demo/server-render.test.ts`: `demo/router.ts:86` reads `document` on a server.
- `tests/entry-surface.spec.ts`: `@mkbabb/glass-ui/dark` exports three names its list doesn't hold, `GLASS_POWER_ATTRIBUTE`, `confirmGlassPower` and `glassPowerSyncScript`.

New tests: `base-size`, `useDirection`, `directionKeys`, `crowd`, and one for the rim's list. Tests that held the old pads and heights now hold the new ones.

## Bytes

All of `dist`, raw, with every stylesheet and every script joined and gzipped as one at level 9.

| | tag | cure | with the lanes ahead |
| --- | --- | --- | --- |
| CSS | 569,615 | 586,823 | 596,865 |
| CSS, gzip | 175,028 | 176,298 | 177,927 |
| JS | 1,172,247 | 1,181,541 | 1,213,631 |
| JS, gzip | 355,910 | 359,064 | 369,149 |

`tools/bytes.py` reads them.

## On the lanes ahead

Built over, in this order, by `tools/lanes.sh`, with `docs/` left out:

| lane | file | time |
| --- | --- | --- |
| upkeep-minor | `cure.patch` | 12-24 03:40:52 |
| material-minor | `cure.patch` | 12-24 00:57:59 |
| a11y-minor | `cure.patch` | 12-24 01:46:08 |
| defaults-minor | `cure-on-lanes.patch` | 12-23 22:23:21 |

Both patches were written at 03:42:23 on 12-24, on those four. upkeep-minor had written its patch again at 03:40, and it changes how two classes on one element are settled (`class-names.ts`), so I built the lanes again at 03:44. On that build are Chromium's `look`, `near`, `hit`, `fields`, `rtl`, `cost` and `base`, a11y's cells, the units and the types, and `near`, `look`, `fields` and `hit` in WebKit (04:24). On the build of 03:17, which has the same rows over upkeep's patch of 02:56, are `rim`, `shadow` and `routes`, and the rest of WebKit's.

The cure on the tag has round 2's readings for every script but `near`, `hit` and `cost`: this round changes `crowd.ts`, the one line of `responsive.css` it reads, README and tests.

Three of this lane's rows meet the lanes ahead, and `tools/resolve*.py` hold the answers:

- `2-density` with the comments in `sizing.css` and `light-dark.css`: both edits kept.
- `5-select-trigger` with a11y's trigger: its minimum height and value line are kept. Its extra padding on touch goes, since the target is an area now.
- `7-direction` with defaults' edits to the same parts: both kept.

`tile-minor` (12-23 19:55) lands after this. Over all of these, `git apply --3way` settles it but for one conflict at `src/styles/accessibility.css:36`, between it and upkeep-minor, which upkeep's LANDING answers. None is in this lane's rows.

If one of the times above moves, run `tools/again.sh`, then `tools/queue.sh` and `witness/wk2.sh`.

## Found, and not mine

- An inline `Command` leaves the rest of its page `aria-hidden`. The tag does the same.
