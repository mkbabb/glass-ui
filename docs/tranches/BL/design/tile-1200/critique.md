# Critique of the option and selection names

## Round 1

Read 2026-12-29 19:11 by an independent critic (claude-opus-5-6), on `cure.patch` 5f961a256385 over a fresh archive of `release/12.0.0` at 5d01bf65a.

**Verdict: holds after fixes.** The Card, Chip and strip rows hold. The perimeter row doesn't hold where a site draws its own border, and three letters give changes that make that worse.

### Blocking

**1. A site's own border takes half the perimeter.** The chosen look is split: the outer pixel is the item's own border in the ink, and `::before` draws only the inner one, under a clear 1px border (`src/styles/glass/control-surfaces.css`, the `::before` rule and the `--control-surface-rim` rule after it). A site that sets a border or a border colour on its items, outside glass's layer, keeps the outer pixel. Contrast with the ground, from the edge inward, Chromium at 2x:

| A site's item | Chosen, outer px | Chosen, inner px | Unchosen, outer px |
| --- | --- | --- | --- |
| no rule of its own, light / dark | 15.7 / 12.5 | 15.7 / 12.5 | |
| `border: 1px solid` gold, as the invitation, light / dark | 1.6 / 8.9 | 15.7 / 12.5 | 1.6 / 8.9 |
| `1.5px` cyan at 22%, as slides, light / dark | 2.1 / 1.4 | 8.1 / 8.5 | 1.5 / 1.4 |
| `border-color: transparent`, as atlas's dock, light / dark | 1.7 / 2.2 | 15.7 / 12.5 | 1.1 / 1.3 |

In dark the gold item's outer edge is the same chosen or not, and the inner pixel is 1.4:1 against it, so the fill still tells them apart. The lane's five `site` cells don't show this: `edgeless` clears the border on the chosen item alone and is asked for 1px, and none sets a border at rest. MIGRATION, the CHANGELOG and three letters all promise 2px.

The cure is in the layer: outside an invalid group, let `::before` draw both pixels (`border: 0; box-shadow: inset 0 0 0 2px var(--_item-ink)`). Tried on the same page, every 1px and 1.5px case above then reads the ink on both pixels, 8.1 or more, in light and dark. An invalid group keeps its clear first pixel for the red edge. Add a cell with a border at rest, one with `border-color: transparent` at rest, and one with a 2px border.

**2. Three letters in SITES.md give the wrong change.**

- **slides** (`CodedTurnBank.vue:171`): the new rule drops `border-color`. `.turnbank__item` at 153 still sets `1.5px` at 22%, so the chosen turn gets that faint line and 1px of ink, not a 2px edge.
- **the invitation** (`RsvpForm.vue:308`, `styles.css:2709`): the same. With those lines gone, `styles.css:2686` keeps the outer pixel in the gilt every answer has. The letter also says `--btn-fill` gives "a deep shade of the fill". In dark that token is `oklch(30% 0.11 4)` and glass lifts it to a lightness of 0.8, which is a pale pink.
- **atlas** (`containers.css:127`): the letter says to delete the underline and "let the edge do it". That sheet opens with the owner's words of 17 December ("too many containers here"), and says the chosen option shows by its weight and a 2px rule under its word. Keeping the underline should be the advice, with `::before { content: none }`. The sheet's `.glass-dock .control-surface { border-color: transparent }` at 135 also leaves 1px there today, not 2.

After the first fix, read each letter again against the site's resting border.

**3. "3:1 or more in any colour" is not true, and no test reads it.** README says it; the CHANGELOG says "in any tone". The perimeter's ink bounds lightness and leaves chroma alone, where the words bound both for this very reason. `color(display-p3 1 0 0)` in a Popover over white, in dark, paints 2.71:1. sRGB red paints 3.22. Over a grid of 4,096 P3 tones, 48 fall under 3:1 on that plate; no sRGB tone does. Bound the chroma in dark as the words' ink does, and add the perimeter to the tone grid in `tests/styles/material-bound.test.ts`, on the plates of the lanes ahead too.

### Not blocking

- **MIGRATION and `strictTemplates`.** It tells a site to turn the option on to find a stray `:selected`. Under it vue-tsc refuses `@click` on glass's own Button, ToggleGroupItem and now `<Chip action>` ("'onClick' does not exist"), so the site gets an error at every handler. Give a search instead.
- **`<Chip :selectable="flag">`** with a plain boolean is refused now, without `strictTemplates` being the cause. No site writes one. MIGRATION should name it.
- **The wedding tracker's census is still open.** The brief asks for it through its desk; LANDING says it was not read. The landing needs it before the census row closes.
- `tests-visual/_r4-shell-config-capture.spec.ts:41` still says `role=group` in its comment.
- The 28 browser unit failures on the lanes ahead fail without this lane too (`readings/aheadonly-browser.log`). They are the landing's.

### What was tried and held

- `cure.patch` applies clean, and the five rows make the same tree. `cure-on-ahead.patch` and its five rows each make the seat's `work` tree on its `ahead` tree. `rows/docs.patch` applies to the branch. The branch's head and the three lanes' files are the ones LANDING names.
- `witness.mjs` on my own builds, Chromium: 680 of 680 on the cure, 266 of 680 on the base.
- `npm run typecheck` is clean. The Card and Chip fixture fails twice on the base, as it should.
- The published Chip was `Record<string, any>` and is its union now. An unset, a bound and a defaulted selectable Chip each keep their state through the new destructure. The Chip tags the sites write, moved to 12.0.0's booleans, pass the check outside `strictTemplates`' own limits.
- The Card carries no role, tab stop or state of its own. The dock's switcher is its own tablist and is untouched. The demo's and the easing picker's strips are named.
- Every file and line in SITES.md exists at its ref and is what the letter says it is, but for the advice above.

### Not read

**No WebKit reading of mine.** My run waited about 35 minutes for the one lock and never got it, so I withdrew it. The seat's logs say 608 of 608 on the cure, and I read those logs only. The next round needs WebKit cells for the border cases above. The lanes ahead were not rebuilt by me either.

My tree is `trees/crit`, 32 MB, a checkout of the cure with two probe pages in `demo/`. Nothing of mine is in it that the next round needs, so it can go with the lane's other trees.

## Round 2

Read 2026-12-29 23:00 by an independent critic (claude-opus-5-6), on `cure.patch` 27719ed6830e and `cure-on-ahead.patch` 92b4c0cbcb30, over a fresh archive of `release/12.0.0` at 5d01bf65a.

**Verdict: holds after fixes.** Round 1's three blockers are cured at rest. The cure for the first one brought a jump of its own.

### Blocking

**1. A site's own border jumps when its item is picked.** The chosen item's border now takes the ink by `border-color: var(--control-surface-rim) !important` (`src/styles/glass/control-surfaces.css`). `.control-surface`'s transition lists `--control-surface-rim` and not `border-color`. So the border leaves the site's colour for glass's faint resting rim in one frame, and the ink grows from there. On the base nothing jumped, because the site's border never changed.

The outer pixel of a 1px gold item, Chromium at 2x, no motion preference, animations stopped at each time. The figure is its contrast with the ground:

| | Before | 0 ms | 40 ms | 140 ms |
| --- | --- | --- | --- | --- |
| base, light | gold 1.6 | gold 1.6 | gold 1.6 | gold 1.6 |
| this lane, light | gold 1.6 | grey rim 1.5 | 3.0 | 16.5 |
| with the leg below, light | gold 1.6 | gold 1.6 | 3.3 | 16.5 |

In dark the gold it drops is at 9.4. Leaving the choice, the computed border goes from ink to gold at 0 ms. The fading layer hides that on an ordinary item; an item that clips has no layer over its border, so there the jump shows. Under Reduce Motion both ways are smooth, because `--_transition-reduced` does list `border-color`.

The owner's law is that nothing changes instantly, and LANDING says of a site's border only that "nothing moves". The witness's `motion` cells read `main` alone, which has no border of a site's.

The cure is one leg: `border-color var(--engage-control-engage-release) var(--ease-standard)` in the item's transition. Tried on this build in Chromium, the gold, the clipped and the plain item all tween both ways and end on the same clock. The sheet's own comment says WebKit drops a border-colour transition that starts while the hover's fill is still moving, so the pick must be read there with the pointer on the item. Add `motion` cells for `site-rest` and `site-cutrest`, picked and left, that read the first frame against the frame before.

No site shows the jump today. slides and the invitation are the two that give items a border at rest, and each lists `border-color` in its own transition.

### Not blocking

- **"2px" is 1px in two cases**, and MIGRATION, the CHANGELOG and README promise 2px without a condition. A picture placed over the whole item (`position: absolute; inset: 0`) paints over the layer's inner pixel, on a tile and on a one-line item. An item with `border: 0` that also clips keeps 1px. Both still read 13:1 or more, and the tile was so on the base. A `z-index` on the layer would cure the first; check that it stays inside the item. Or say it in README.
- **With `border: 0` the layer stands 1px outside the item's box**, where README says "just inside its own box".
- **atlas's letter** says the item "keeps a 1px edge" in forced colours. It keeps the 2px `Highlight` outline of `accessibility.css` as well, since only a tile is left out of that rule.
- **The census is behind by a few hours again.** atlas `u/o95-r13-latch-atlas` is at d5882d4f, sci-report `u/school-grades-sci` at bad6d01d2, and gaggle at 680eab66 and cda5cc23. Read them once at the landing. The wedding tracker's row is still open.

### What was tried and held

- `cure.patch` applies clean and its five rows make the same tree. `cure-on-ahead.patch` and its five rows each make the seat's `work` tree on its `ahead` tree. The three lanes ahead are still the cuts LANDING names.
- `witness.mjs` on my own builds, Chromium: 840 of 840 on the cure, 305 of 840 on the base.
- `npm run typecheck` is clean. The styles, Card, tabs, ToggleGroup and motion tests: 893 pass and 2 fail, both for what my tree leaves out (`dist/` and `docs/`).
- `tools/ink.mjs` run again: any tone holds 3:1, 3.10 at the least in light.
- The slides, invitation and atlas letters now match those sites' borders at rest and their transitions.
- An invalid group, an item with its own `aria-invalid`, the dock's seat and the opt-out resolve as LANDING says, read through the cascade.
- The five text files pass the register lint.

### Not read

**No WebKit reading of mine.** The run waited from 22:08 to 22:59 for the one lock and never got it, so I withdrew it. The seat's logs say 768 of 768 in WebKit on the cure and on the lanes ahead; I read those logs only. They hold no cell for the jump above. I didn't rebuild the lanes ahead.

The probe is `tools/crit2-pick.mjs`, with its page in `tools/crit2-App.vue`; its readings are `readings/crit2-pick-*-chromium.log` (`inject` is the leg tried). It reads a build of that page from `trees/`, and its imports are written for a folder one level inside `trees/`. My tree is `trees/crit2`, with `trees/crit2-out` and the two `trees/dist-crit2*` builds. Nothing in them is needed, so they can go with the lane's other trees.

## Round 3

Read 2026-12-30 from 01:10 to 02:16 by an independent critic (claude-opus-5-6), on `cure.patch` 7c073fb9d56a and `cure-on-ahead.patch` 5b34b7300cdc, over a fresh archive of `release/12.0.0` at 5d01bf65a.

**Verdict: holds after fixes.** The code holds, and round 2's jump is gone. One row of the census is false, and the Home Assistant letter is wrong because of it. No code changes.

### Blocking

**1. Home Assistant paints its chosen items in three stylesheets, and the census says it paints none.** LANDING's table gives "0 (tests alone)". At the ref it names, `apx/regain-w13` 57425e84e:

| Rule | Lines | What it colours |
| --- | --- | --- |
| `.hp .hp-parts > button[data-state="on"]` | `frontend/src/tiles/css/pages_home.css:190`, and `:199` at half opacity | the part of the day in force |
| `.hp .hp-day-parts .hp-parts > button[data-state="on"]` | `frontend/src/tiles/css/pages_schedule.css:26` | the same, on Schedule |
| `.hp .hp-ctl .hp-modes-row > button[data-state="on"]` | `frontend/src/tiles/css/pages_tile.css:272` and `273` | a tile's modes, in the tile's own colour |

Both groups are glass's ToggleGroup (`pages/home/Parts.ts`, `pages/parts/Tile.ts`). `master` has the same rules. The brief asks for each `[data-state="on"]` background at every site, and for the file and line in each letter.

The cause is in `tools/census.py`: it reads a chosen item's paint only in a file that itself says `ToggleGroup` or `toggle-group`. A stylesheet that names the items by the site's own class is skipped. I searched every other site's `.vue` and `.css` without that filter and found no other miss.

The letter is wrong in two ways:

- It says the edge "was a 1px line at 55% and a fill". These items have `border: 0`, so today they have the fill alone. On my page a chosen `border: 0` item goes from no line, 1.9 at most in light, to two pixels at 16.5, one of them outside its box. That is a new ring on a design that marks the choice by colour.
- It names none of these lines, so the site isn't told that the ring comes out in the text's ink round a tint of `--own` or `--part`.

The cure is in the records: read the paint without the filter, correct the row, and write the letter's lines. `--selection-tone: var(--own)` on `.hp-modes-row > button` and `var(--part)` on `.hp-parts > button` keep the hue; `::before { content: none }` on the chosen item takes the ring off. One more line belongs there: `pages.css:481` to `486` sets `transition: none` on `.hp *::before` under Reduce Motion, so the ring lands at once there until that rule lets it fade.

### Not blocking

- **The wedding tracker's row is still open**, as LANDING says. The landing needs it before the census closes.
- **Two sites have moved again.** sci-report `u/school-grades-p3` is at e066f9477, still with 23 strips and no removed name. Home Assistant has `apx/car-1` at d6c5252bf and `master` at b688e8fd6.
- **MIGRATION's search for a stray `selected`** stops at the first `>`, so it misses a Card with an arrow function or a comparison before `selected`. One word on that is enough.

### What was tried and held

- `cure.patch` applies clean, and its five rows make the same tree. I laid sheets, material and restraint myself, and `cure-on-ahead.patch` and its rows make the same tree on them. It is the seat's `work` tree but for `scripts/dist-tag.mjs`, which the seat's checkout leaves out and no patch touches. The three lanes' cuts and the branch's head are the ones LANDING names.
- `witness.mjs` on my own builds, Chromium: 1,160 of 1,160 on the cure, 1,160 of 1,160 on the lanes ahead, 417 of 1,160 on the base. These are LANDING's figures.
- A probe of my own, Chromium, light and dark, with and without Reduce Motion: 110 of 110 on the cure, 84 of 110 on the base. It holds the clock at 0, 60 and 100 ms and reads the pixels, for cases the witness leaves out: a disabled group, `border: 0`, a site with its own `border-color` transition, a change of tone, a group turning invalid with and without a site's border, a pick inside an invalid group, one of several, and a pick taken back halfway. Nothing moved at 0 ms in any of them.
- Types are clean on the lanes ahead. The styles, Card, Chip, tabs, ToggleGroup and motion tests there: 924 pass and 2 fail, both for what my tree leaves out (`dist/` and `docs/`).
- The slides, invitation, atlas and keyframes.js letters match those sites' rules. MIGRATION's text file matches the patch, and the text files pass the register lint.

### Not read

**No WebKit reading of mine.** The run waited from 01:14 to 02:15 for the one lock and never got it, so I withdrew it. I read the seat's WebKit files in place of it: 1,088 of 1,088 on the cure and on the lanes ahead, with frames for a gold border that starts at the gold, goes one way and ends uncut at 180 ms. The builds those runs served carry the same ToggleGroup rules as mine, rule for rule. The cases only my probe has were not read in WebKit.

The probe is `tools/crit3-probe.mjs`, with its page in `tools/crit3-App.vue`; it reads a build of that page from `trees/dist-<label>`. My trees are deleted and logged.
