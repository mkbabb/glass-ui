# 12.0.0, part 1, stage A: the five closed library lanes on one branch

Builder: `claude-opus-5-6`, asserted from its own system identity. Branch `release/12.0.0` in `/Users/mkbabb/Programming/.glass-release-1200`, cut from `release/11.5.0` at `222fe6487`. Nothing is pushed, tagged or published. The head is `5d01bf65a`, after a second round of three commits. It builds, its types and package check pass, and every suite and witness run on it passes but one test: the demo's byte ceiling, which the last stage rebinds.

## Round 2, the critic's two blocking items

| Item | Root | Cure | Read |
|---|---|---|---|
| keyframes.js's rail | The feather's room follows the attribute, so the site's switch moves the rows; but a feather left on fades whatever stands at the edge with more beyond it, and the site lands a whole row there. "Leave both on" answered only the first | `fa2c6b11b`. The room is already apart from the feather: the attribute makes the room and `--fade-start` and `--fade-end` make the mask. A site keeps both props on and sets the property to `0px` on the port at a landed edge. The recipe's rules do not change; the README, a comment in the recipe, MIGRATION's row, the CHANGELOG and the letter say so. README called the two properties internal, and no longer does | `fold`, a new group in `w/scroll/tools/witness.mjs`, runs the site's own `useFoldLanding` whole. With `rail`, 100 of 100 in Chromium 149 and in WebKit 26.5, light and dark, with four cells under Reduce Motion: every landed row is whole at the top and at the end, the ribbon stands 8 px under it, nothing moves when the feather goes or at the first px of scroll, and off a landed edge both feathers are back. With both left on beside it, landed rows are faded, so the cells can see the fault (`readings/scroll/r2-fold-*.json`) |
| the red edge under more contrast | `:where()` was put round the `:not()` alone; the `:is()` before it weighed (0,2,0) through `[aria-current]:not(…)`, over the invalid rule's (0,1,0) | `dd4a6cabd`. The list sits in `:where()`, so the chosen edge weighs nothing. `tests/styles/contrast-edge.browser.test.ts` computes the edge for six chosen states, alone and invalid, in light and dark; it fails on the sheet before the cure | The test passes in both engines. On the built sheet the invalid and pressed button draws red and a pressed one keeps its 2 px of ink, both engines, light and dark (`readings/r2/contrast-*.log`) |

**The message of `9dab64815` is wrong** where it says an invalid control that is also chosen keeps its red edge. It did not until `dd4a6cabd`. Commits are not amended.

**For 11.5.0's seat.** 11.5.0 has the same fault. The right cure is `for-1150/contrast.patch`, the rule and the test; it applies clean to `release/11.5.0` at `eb35d64db`. Read in Chromium on that branch's sheet: the ink edge as it stands, the red one with the patch (`readings/r2/contrast-1150.log`). A `:where()` round the `:not()` alone does nothing. Nothing was written on that branch and its seat has not been told from here.

What the `fold` cells found besides: at 0.5rem the site's `ROW_MAX_FADES = 6` reads a row over 48 px as a figure, and in one landing a line of text was lost. The letter asks for 12. A port that fills its frame needs `margin-block: 0`, or it draws over the frame's top edge; the first row then starts 8 px lower than today.

The critic's notes 1 to 4 are done as well, in `5d01bf65a`, the CHANGELOG and below.

**Order.** paths-1200, names-1200, scroll-1200, corners-1200, overlay-1200. Corners went before overlay because overlay's newest cut (`cure-on-1150-names-scroll-corners.patch`) stands on corners. Laid that way overlay met one conflict, a comment.

## The commits

Hashes read from `git log` after each commit.

| Commit | Lane | What | Witness and state |
|---|---|---|---|
| `2af7886a4` | paths | each part brings its own stylesheet; a site's rules win over it | build, types, package check and demo pass. Unit: 280 of 282 files, the two red are the boot ceiling and a theme name, cured in the next commit. `own-classes` in Chromium 35 of 35. In plain Node exactly the nineteen entries MIGRATION names stop, none with the loader |
| `98c5726f3` | paths | a large Chip follows a site's sans face | cures what the merge with 11.5.0 broke: `font-sans` had gone from the large Chip |
| `fb373c04f` | names | the names that did nothing are gone | build, types, package. Unit 135 of 136 files (boot ceiling). Chromium 94 of 94, `metric` and `detached` read on the parent as well, where 4 of 20 are red |
| `63c0859ab` | scroll | a feather that stands still, a bar that turns once, a strip that is pressed | build, types, package. Unit 116 of 117 files (boot ceiling). Chromium 200 of 200, with 8 new `rail` cells |
| `9dab64815` | corners | three corners, Tailwind's own sizes, a Chip that says what it does | build, types, package. Unit 136 of 138 files (boot ceiling; the check roster, cured in `fff7a9ac1`). Chromium 60 of 60 in `parts`, `own` and `marks` |
| `ef5712bb8` | overlay | one contract for where an overlay stands, what closes it and which box holds it | build, types, package. Unit 212 of 214 files (the same two). Chromium 331 of 331 |
| `fff7a9ac1` | corners | the roster's pin follows two checks that corners renamed | `gate-register` passes |
| `ab9a1408e` | paths | MIGRATION, README, CHANGELOG and `styles/index.css` say what a part's own utility class beats | words |
| `4b7f8d9f1` | paths | the Slider sheet's note on Reduce Motion names its layer | a comment |
| `c592e00e0` | corners | a MIGRATION row for each theme name that leaves; two comments off the old chain; two lines of `design-idioms.md` | `tools/roster.mjs`: six names without a row before, none after |
| `99993c721` | scroll | set each side once; the Safari paragraph is out | the `rail` cells |
| `b4459bbaa` | overlay | a Dialog's plate crops what hangs outside it, and the line that shows it | words |
| `e9f540c45` | names | a ring drawn inside its box takes its offset at rest as well | words |
| `3f849818a` | names, paths | MIGRATION names the ring offset and the moved paths from 11.5.0 | words |
| `1f0648139` | all | the CHANGELOG's 12.0.0 headings and sizes | words; sizes from `npm run payload` and `one-part.mjs` |
| `dd4a6cabd` | corners | an invalid control that is also chosen keeps its red edge under more contrast | the new browser test, above |
| `fa2c6b11b` | scroll | a feather comes off a whole row by its width, and its room stays; replaces what `99993c721` said | the `fold` cells |
| `5d01bf65a` | names, paths | nine types of the sidebar marked as removed in MIGRATION; four pages of `docs/canon` and two comments no longer name what left | words |

## The conflicts, and how each was settled

Every lane was laid three ways between its own two trees, after `@layer components {` became `@layer components.glass {` in both outside the dock (`tools/layered.sh`, `tools/lay.sh`). The resolutions are scripts, `tools/1-paths.py` to `tools/5-overlay.py`, so each can be read line by line.

**paths over 11.5.0**, 16 files.

- `menu.css` keeps the minor's registered inks and 32 px row, and takes the lane's doubled class. The menu's interior left `overlay-plate.css` for `_shared/menu/rows.css`, with the minor's three changes in it: 0.25rem of block padding, the label's weight of 400, the chevron that turns right to left.
- `SelectTrigger`'s value lines held two utilities for one property, which the lane's build refuses. They are now a rule in a new `src/components/select/styles.css`, listed in `scripts/lib/part-sheets.mjs`. A site's own `flex` on a `span` in the trigger now beats the clamp, where the clamp won before; no site read here has one.
- `TableHead` and `TableCell` take the lane's variables with the minor's `start` and `end`, and its stronger muted ink. `ToastAction` takes the lane's string.
- `vite.style-assets.ts` calls the minor's base-size step before it minifies; `vite.iter.config.ts` imports both.
- `package.json` keeps the minor's `perf:count` and drops `prepare`. `payload.json` holds the lane's bounds plus the minor's growth.
- `--text-base` left MIGRATION and the CHANGELOG: no part reads it since the minor.

**names over paths and 11.5.0.**

- The Chip's recipe and `SelectTrigger` keep the minor's lines, less `glass-capsule-hover`.
- `metric/styles.css` keeps the minor's cell ink and drops the stack's rules. `scale-paper.css` keeps `--focus-ring-reach` and drops the shadow. `engageClasses.ts` loses `handmark`.
- `Surface.vue` writes `backdropMode === 'live' ? undefined : backdropMode`. With that, paths' reader of class words finds nothing in it, and the build needs no `surface: []` in `scripts/lib/part-sheets.mjs`. corners' LANDING asked for that line; the merged tree builds without it.

**scroll over those.** `base-misc.css` takes the lane's feather whole, and the minor's right-to-left rule for `--_fade-to` goes, since the lane carries that cure under another name. `SegmentedTabs.vue` keeps `installPress` and loses `useMotionAxis`. `liquid-enter.css` names `v-latch`. `docs.patch` is applied, row 4 with it, and corners' `docs-canon.patch` after it. `scripts/data/surface.json` is written again by `scripts/surface.mjs`. The bundle ratchet scroll's LANDING wanted rebound no longer exists: 11.5.0 deleted it.

**corners over those**, 15 files.

- More contrast leaves out a menu row, a tile and a Chip's inner toggle in one `:where(:not(…))`; forced colours leave out the control's bit, the tile and that toggle. The merge was to cure a fault of 11.5.0 there, and did not until `dd4a6cabd`: see round 2.
- `glass.css` keeps the minor's rungs for a dark section and drops `--glass-fill-tinted`. A Card reads `--pad-room` and `--pad-plate` by `data-pad`.
- `useBarShape.ts` and `baseSize.ts` are deleted. Two 11.5.0 changes to them go with them, since nothing measures a box now.

**overlay over all.** One file, the opening comment of `styles/index.css`. It is paths'.

## The carried items

| Item | State |
|---|---|
| **scroll 1.** keyframes.js's rail switches its feathers | The ruled proof failed: with both left on, a row the fold lands on is faded. So the feather comes off by `--fade-end: 0px` or `--fade-start: 0px` and its room stays. The recipe's rules do not change. See round 2. The `rail` cells still hold for what they read: with both on nothing moves, and the rows at the two ends of the scroll are whole |
| **scroll 2.** the README on Safari | the paragraph is out |
| **scroll 3.** docs, ratchet, `surface.json`, the sheet by eye, the patch over names and paths | done; the ratchet is gone. The Configurator's sheet was read by eye on the head, `look.mjs --only configurator`, light and dark at 390 and 1440 (`readings/scroll/look/`): the head of the list is a hard edge, a row cut at the foot fades, and at the end the last row is whole with the feather's 16 px of room under it. That room is new: a sheet as tall as its controls stands 16 px taller than on 11.5.0 |
| **overlay 1.** an overlay across a shadow boundary | **not finished.** The cure is sheets-1200's row 0, and sheets-1200 is not closed. Nothing in `layer.ts` changed here |
| **overlay 2.** a plate that crops | CHANGELOG, MIGRATION and the table of defaults below |
| **overlay 3.** six Popovers in atlas, `sheet.css` in Home Assistant | in SITES.md. `FacetRow.vue:183` holds a search field; `LegendTierSeat`, `FigureNote` and `PlateDock` set a largest width or none |
| **overlay 4.** the stacks, the exits, `motion.mjs` | the merged head is the stack `on1150.sh` and `onpaths.sh` stood for, so both were read on it and not apart. In Chromium `motion.mjs` passes 32 of 32 and the 11.1.1 exits 274 cells with none failed. In WebKit `motion.mjs` passes 32 of 32 and the exits pass in every group. |
| **overlay 5.** MIGRATION in the patch's commit | done |
| **names.** the inset ring | value.js's letter, MIGRATION's sentence. The names LANDING's claim that every ring line was read again was wrong: `PointerDebugOverlay.vue:219-220` is on a part that already rests as a clear outline, and was not read for that |
| **paths 1, 2.** two promises too wide, one old comment | done. In paths' LANDING, ruling 3 reads: a site's rule in `components` wins over every rule in a part's *sheet*; a part's own utility classes are in `utilities.glass`, over all of `components` |
| **paths 3.** the Slider in use, in WebKit | read: 420 of 476 the same, and the 56 are the readout's width, as in Chromium |
| **paths 4.** where a later lane writes a rule | below |
| **paths 5.** one Button | below: the page is over its bound |
| **paths 6.** sci-report | `u/school-grades-sci` is at `3dc96fe61`; corners' census and letters were read there |
| **corners 1.** Home Assistant's `u2_marks.ts:155`, the bare `"pill"` | in the letter. `census.py` counts a bare `"pill"` in any file that names a Chip, and `u/eddiediff-readers` joined its refs. 189 lines cited at the newest refs, none wrong. `covered.py` names 17 lines with no letter; each was read, and every one is a dock's `shape`, a tab strip's `variant` or a test's word for them |
| **corners 2.** four names without a row | One row a name, for all thirteen that leave the roster. **The check does not read MIGRATION for a name once the roster is rewritten in the same commit**, which is what corners' row 8 does, so its LANDING was wrong to say the build would catch one. Put to the check with 11.5.0's roster, MIGRATION lacked six rows: `--radius`, `--radius-md`, `--radius-xl`, `--radius-2xl`, and also `--shadow-focus-ring` and `--z-index-fullscreen`. Now none (`tools/roster.mjs`) |
| **corners 3.** two comments | done |
| **corners 4.** `surface: []` | not needed, above |
| **corners 5.** Tailwind's four sizes | `--radius-xs`, `-sm`, `-lg` and `-3xl` stay declared in `src/styles/theme/radius.css`, because the dock's sheets read them. When they go, Home Assistant, keyframes.js, fourier and value.js need a line each |

**scroll's readings, set right.** Its LANDING did not say that `rules` read 8 red in WebKit at 06:28 on 24 December (`design/scroll-1200/readings/r3/cure-a-webkit.json`): the last tile, brought to the clear edge by its rectangle, came to rest under the feather with no scroll left, 492 of 492, at both widths and in both schemes. `tools/join.py` also drops every cell with `inline` in its name, four of them, so the joined file does not show that they were read. The harness page and the witness were both rewritten at 06:56:52. The later page scrolls to 508 on the same strip and is green. The earlier page was not kept, so which line of it cost the 16 px can't be read back; the critic's probe tried the likely ones (no width, a grid, an inline block, no doctype) and got 16 px of room for each strip in both engines. On this head `rules` is green in WebKit, all cells.

## Defaults this stage changes

The first ten are overlay's, from its LANDING, with its last row added; the rest are scroll's and corners'.

| Default | 11.5.0 | 12.0.0 |
|---|---|---|
| submenu's gap | 0 | 4 px |
| Popover's width | 21rem | its content's, up to 21rem |
| Dialog's height | none | the screen less 12 px a side (8 px on a phone) |
| `--overlay-max-block` | `min(24rem, 60dvh)` | `24rem` |
| `--z-toggle` | 999 | 9999 |
| where a modal paints | `--z-modal` in `body` | the top layer |
| where an overlay opened in a box is drawn | `body` | that box, in a layer of its own where it is native |
| Escape on a Dialog, Sheet, CommandDialog, enlarged figure | unmarked | marked |
| the focus goes into a frame while a menu, list, popover or hint is open | stays | closes |
| what a site hangs outside a Dialog's plate | drawn | cropped; `overflow: visible` on a `DialogContent` that fits the screen shows it |
| a FadingScroll's room | none | `--fade-scroll-width` on each side that feathers, outside its place |
| what a FadingScroll's width and height measure | its box | its content |
| a Select's feather | 16 px | 4 px |
| a Command list's feather | 16 px | 12 px |
| a Configurator as tall as its controls | | 16 px taller |
| the collapsing bar | dims and rises | keeps its ink and its place |
| a tab strip | pressed or dragged | pressed |
| `rounded`, `rounded-xs`, `rounded-lg` | 10, 4 and 10 px | 4, 2 and 8 px |

## The finished head

The build, the types, the package check, the demo build and both suites were run again at `5d01bf65a` (`readings/r2-*.log`, `readings/r2/`). The lanes' witnesses were read at `1f0648139` and `3f849818a`; since then only the chosen edge under more contrast and comments have changed under `src`, and no witness asks for more contrast.

| Check | Result | Reading |
|---|---|---|
| library build, types, `verify:package`, demo build | pass | `readings/r2-*.log` |
| the whole unit suite, two workers | 420 of 421 files, 3,858 tests. The one red is the demo's byte ceiling, 584,575 B over 577,536 | `r2/unit.log` |
| the browser suite, Chromium, one worker | 23 of 23 files, 556 tests | `r2/browser.log` |

Each lane's witness, light and dark, at 390 and 1440:

| Lane | Chromium 149 | Playwright WebKit 26.5 |
|---|---|---|
| paths, `own-classes.mjs` | 35 of 35 | 35 of 35 |
| paths, `crit4-states.mjs`, the Slider in use against 11.5.0 | 420 of 476, the lane's own figure; the 56 are the readout's width, which follows the new stand-in face. A first run read 417: three thumbs caught in the middle of a move | 420 of 476, the same 56 |
| paths, `parts.mjs` against 11.5.0 | 3 of 15 pages the same. Every difference is one paths' LANDING lists, or what a later lane set out to do: the feather, the Chip's corner and its fade, the pressed strip, 16 px at the Configurator's foot | not run: it is a comparison and not a gate |
| names | 94 of 94 | 94 of 94, `metric` and `detached` against pages of the parent read in WebKit too |
| scroll | 200 of 200, `rail` among them; the strip pixel for pixel with the one at `fb373c04f`, 24 of 24 | 172 of 172 in `rail`, `fade`, `quiet`, `rules`, `sites` and `bar`, and `strip` 28 of 28 and 24 of 24 against `fb373c04f` |
| corners | 60 of 60, and 80 demo pages under `theme`, `open` and `twelve`, 12 of 12 | 60 of 60; `theme` 4 of 4 and `open` 4 of 4, read by the critic; `twelve` 4 of 4, read in round 2 |
| overlay, `contract.mjs` | 331 of 331, read at `ef5712bb8` | 307 of 308, and `host` 46 of 46, read by the critic. The red one is a finger's press on the page beside a live Sheet at 390, which leaves it open. It is red on overlay's own readings and, by its LANDING, on 11 as well: WebKit sends no click for a tap on plain text |
| overlay, `motion.mjs` | 32 of 32 | 32 of 32 |
| the 11.1.1 exits, both forms | 274 passed, 32 skipped by the spec, none failed | 175 passed, 43 skipped by the spec, none failed; `standing`, read by the critic, 71 passed and 17 skipped |

**What changed in the lanes' witnesses**, in the copies under `w/`:

- `own-classes.mjs` looks for `start` and `end` in a TableHead, the minor's weight in a toast's title and `--radius-mark` on a Badge. The row for `--text-base` is out, since nothing reads it. A Chip is asked for with its booleans, there, in `parts.mjs` and in names' pages.
- names' `detached/sheet` allows the controls 16 px of foot, which scroll gives them.
- scroll's witness has a new `rail` cell: a port under a written cap with a ribbon below it, both feathers on, and beside it the same port switching them. And a `fold` group, round 2's: keyframes.js's own landing script on that rail, in the two places it has, at four heights and two widths of feather, and with rows of 72 px.
- corners' `census.py` and `covered.py` count a bare `"pill"`.

**For whoever runs WebKit here next:** the machine's reaper takes a WebKit helper process older than 15 minutes for an orphan and kills it. The page then stops answering and the run looks hung. `contract.mjs` in one browser lost its helpers that way at 18 minutes, after 87 of 87 green, and the two cells it had in hand failed on a page that would not load. Give each group a browser of its own, under 13 minutes; `tools/hold.sh` runs several groups in one hold of the lock that way.

## Bounds, by lane

Read at each lane's commit, one build a commit (`tools/bounds.sh`, `readings/bounds/`). Bytes gzipped. **Nothing is rebound here;** the last stage does it once.

| | 11.5.0 | paths | names | scroll | corners | overlay | bound |
|---|---|---|---|---|---|---|---|
| the demo's eager graph | under | 581,818 | 581,827 | 578,301 | 577,829 | **584,575** | 577,536 |
| `styles` | 57,110 | 32,213 | 32,015 | 31,596 | 31,467 | 31,523 | 34,560 |
| `button` | 11,236 | 13,592 | 13,575 | 13,575 | 13,246 | 13,246 | 15,616 |
| `command` | 28,089 | 30,498 | 30,498 | 30,512 | 30,512 | **33,046** | 31,488 |
| `sheet` | 23,166 | 26,593 | 26,593 | 26,593 | 26,593 | **29,450** | 27,904 |
| `pager-dots` | 23,009 | 22,732 | 22,732 | 22,732 | 22,732 | **27,524** | 23,040 |
| `dialog` | 17,378 | 18,914 | 18,914 | 18,914 | 18,914 | **21,671** | 19,968 |
| `data-table` | 17,201 | **17,985** | 17,985 | 17,985 | 17,985 | 17,985 | 17,664 |
| `select` | 16,460 | 19,635 | 19,628 | 19,610 | 19,610 | **24,329** | 20,992 |
| `menu` | 14,891 | 16,660 | 16,660 | 16,660 | 16,660 | **19,730** | 18,432 |
| `popover` | 13,130 | 12,942 | 12,942 | 12,942 | 12,942 | **16,026** | 14,592 |
| `expandable-container` | 10,029 | 9,936 | 9,936 | 9,936 | 9,935 | **13,053** | 11,264 |
| `tooltip` | 7,796 | 7,704 | 7,704 | 7,704 | 7,704 | **12,585** | 8,704 |
| `toast` | 6,527 | 8,001 | 8,001 | 8,001 | 7,999 | **13,658** | 9,728 |
| `chip` | 5,499 | 7,339 | 7,343 | 7,343 | **8,029** | 8,029 | 7,424 |
| `styles/chip` | none | 1,860 | 1,870 | 1,870 | **2,193** | 2,193 | 2,048 |
| `styles/menu` | none | **1,953** | 1,953 | 1,953 | 1,953 | 1,953 | 1,792 |
| `styles/toggle-group` | none | **1,165** | 1,165 | 1,165 | 1,148 | 1,148 | 1,024 |
| `styles/number-field` | none | 454 | **547** | 547 | 547 | 547 | 512 |

Bold is where a row first passes its bound. `fading-scroll` fell to 536 B and its bound can come down to 768. overlay adds 2.5 to 5.7 kB to each part that opens; `tooltip` and `toast` grow most, by 63 % and 71 %, since a page with one hint now carries the whole contract. That is worth a look before the bounds are moved to fit it.

**A page with one Button loads 34,253 B of CSS, over W-G.7's 32,768 by 1,485.** 11.5.0's own page is 61,008. paths-1200 measured 9 B under on 11.4.0; 11.5.0's rules in the foundation brought 2,179 and the later lanes took 685 back. Not cured here. It needs a ruling, or a cut in the foundation by tokens-1200.

## For the owner

- A part's script brings its own stylesheet, which overrides his rule that no script imports one (question 8). The exports are there either way.
- atlas, sci-report, gaggle, gregg, slides and parkway move to TypeScript 6 before 12.0.0.
- MetricStack and MetricRow leave, on question 7's default.
- A Select's list has a 4 px feather, where it had 16. On the phone sheet a cut row is what says there is more.
- The collapsing bar no longer dims or rises, and a tab strip is pressed and not dragged (question 6).

## For the next stage

**Building on this head.** The head is `5d01bf65a`.

- Write a part's rule in `@layer components.glass`, never in bare `components` or in no layer, and a `:root` token in `src/styles/tokens/`. A patch cut before 28 December needs one word: run `sed -E 's/^([-+ ].*)@layer components( *\{)/\1@layer components.glass\2/'` over it, then `git apply --3way`. A rule the patch adds needs the same word. `tests/styles/part-sheets.test.ts` fails on what is missed.
- A new part sheet needs its line in `scripts/lib/part-sheets.mjs`.
- A class string with two utilities for one property stops the build, and the message names both. Write them so they never hold together, or put the rule in the part's sheet.
- A name that leaves the package needs a MIGRATION row with that name alone in its first cell. `node tools/roster.mjs readings/roster-1150.txt` checks it against the last release; the package check does not, once `.published-roster` is rewritten.
- The entrance attribute is `data-glass-reveal`; `mode` on a Chip is `selectable`, `removable` or `action`; `corner` on a Card is `pad`. A lane cut before these needs each word.
- `scripts/surface.mjs` writes `scripts/data/surface.json` again after a lane changes what an entry exports.

**The dock's files.** One line changed, because the name in it left: `composables/useDockState.ts`, `data-reveal` to `data-glass-reveal`. Left for the dock group:

- `DockControl.vue:93` still wears `glass-capsule-hover`, and `src/styles/glass/glass-capsule.css:156` still styles it, with its case in `GlassDock.run-mark-pager.test.ts`.
- `dock/styles/layer-group.css:240` and `:351` read `--radius-sm`; they and the other readers hold Tailwind's four sizes in place.
- Four tokens a site may set stand in `dock/styles/density.css` in no layer (43, 84, 97, 98); they belong in the foundation, and the dock's `@layer components` blocks become `components.glass`. Then `settled` in `vite.part-sheets.ts` goes.
- Comments that name what left: `morph.css:77`, `index.css:257`, `layer-group.css:162` and `:309`, `shell.css:459`, `run.css:1077`, `controls.css:69`, `shape.css:38` and `:96`, `layers.css:75`, and `useDockSearch.ts:88`, `:93` and `:289`.

**Not finished.**

- An overlay opened across a shadow boundary: sheets-1200's row 0, once that lane closes. Its slotted-box and component-is-the-box cells go into `contract.mjs`'s `box` group then.
- The one-Button page is 1,485 B over its bound, and sixteen payload rows are past theirs, with the boot ceiling.
- The letters are gathered, not final. Later lanes add to them, and the sites' refs move: read each once more on the day.
- The final lock, from an install.
- Not read in WebKit: paths' `parts.mjs`, a comparison and not a gate.
- keyframes.js itself was not built with the letter's change. No copies of a site are made here; its landing script was run on a port of the rail's shape.
- `release/11.5.0` moved on by five commits, to `eb35d64db`, after this branch was cut. They merge in once 11.5.0 is tagged. A trial of that merge (`git merge-tree`, nothing written) meets one conflict, `scripts/data/payload.json`: take the lanes' bounds and add that branch's growth, or leave it to the last stage's rebind. If 11.5.0 takes `for-1150/contrast.patch`, `accessibility.css` meets there too: keep this branch's side.

**What 12.0.0's lock changes.** `2af7886a4` already carries paths' lines in `package-lock.json` as its patch wrote them; no install was run here: `tw-animate-css` and its package leave, and the root's peers become `vue ^3.5.25`, `typescript >=6.0` (optional) and `@vueuse/core` (now required). The version stays at 11.5.0's. The last stage writes the lock again from an install.
