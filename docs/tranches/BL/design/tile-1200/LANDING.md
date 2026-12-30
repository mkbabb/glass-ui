# Option and selection names, for 12.0.0

Built 2026-12-29 and 30 by one seat, round 3, on `release/12.0.0` at `5d01bf65a`. Nothing was committed on any branch.

## What round 3 changed

**A site's own border no longer jumps on a pick.** The jump came from round 2's `border-color: var(--control-surface-rim) !important` on the chosen item. That rule is gone, with its twin under forced colours, and nothing takes its place.

The critic's leg, `border-color` in the item's transition, was built and read first. In Chromium it holds, 1,128 of 1,128. **In WebKit it doesn't**: the leg runs its 180 ms and the border still changes at 0 ms, picked and left, under Reduce Motion as well (`readings/r3-leg-webkit.log`, 216 red of 1,056). WebKit drops a border colour's transition while a registered colour on the same element moves, and `--control-surface-rim` and `--control-surface-fill` both do. So no rule that takes over a site's border can be smooth there, and the border has to be left alone.

What stands: the layer's two pixels fade in over whatever border is there, so a 1px gold border goes to the ink and back by the layer's opacity, on one clock, in both engines. Four cases follow, each with a cell:

| A site's border | Chosen |
| --- | --- |
| 1px, or clear | two pixels of ink |
| 1.5px or 2px | the same two, with the border's outer half or whole pixel outside them |
| 1px on an item that clips (`overflow: hidden`, `content-visibility: auto`) | the border stays as it is, and one pixel of ink stands inside it |
| none of the site's, on an item that clips | two pixels: glass's own rim takes the ink |

The third row is what round 2 tried to make two pixels. A clipped item cuts any layer at its border, so the only way to ink that pixel is the border's own colour, which jumps in WebKit. One site has such an item, keyframes.js's easing tiles (`content-visibility: auto` under `1px solid var(--border)`), and its letter now says to delete that border, which leaves two pixels and a smooth pick. At slides and the invitation, the other two that give items a border, nothing clips. README and MIGRATION say it, and that leaving the border's colour to glass gives both pixels.

**The witness reads the fade.** `fade …` picks and leaves by the pointer 40 ms after it arrives, while the hover's fill still moves, and by a tap where coarse. It reads `main`, `site-rest`, `site-cutrest` and `tile-rest`, with and without Reduce Motion. At the moment the choice flips the edge is what it was, it goes one way to its end, and the layer's one fade ends uncut inside 200 ms. `fade painted …` reads the outer and the inner pixel off a screenshot with the clock held at 0, 60 and 90 ms. Round 2's build is red on them in both engines.

The other notes: README and MIGRATION name the picture that covers a pixel, and README says where the edge stands with `border: 0`. The letters to slides, the invitation, keyframes.js and atlas are read again against this rule. atlas's is one rule shorter: its own `border-color: transparent` clears the outer pixel by itself. Its forced colours line now names the 2px outline.

## What round 2 changed

**1. The item's `::before` paints both pixels itself**, outside an invalid group and in one, where a first pixel of red stands under the two of ink. The witness reads the pixels against the ink itself, not only for 3:1, since a gold border in dark reads 8.9 and passes that.

**2. The three letters are written again**, each against the border the site has at rest. `--selection-tone` gives the edge its hue at slides and the invitation. The invitation's is its own gilt, not `--btn-fill`. atlas keeps its underline, as the owner decided on 17 December. The opt-out is in MIGRATION too, with a cell of its own (`own mark alone`).

**3. "In any colour" is true now, and a test reads it.** The dark ink's chroma is bounded at 0.2. The least contrast over every OKLCH tone up to a chroma of 0.5, on a plate at the bound over white, is 3.89 on this lane and 4.08 on the lanes ahead (`tools/ink.mjs`); unbounded it was 1.66. Light needs no bound: 3.10 at the least, over black, at a chroma of 0.5. `tests/styles/material-bound.test.ts` reads 3,564 tones in both schemes, on the page and on the plate, and the same test reads the lanes ahead's plate on that tree. Three vivid tones are painted in a Popover over white and black in both engines.

From the critic's other notes: MIGRATION gives a search for a stray `selected` in place of `strictTemplates`, and names `<Chip :selectable="flag">`; the comment in `tests-visual/_r4-shell-config-capture.spec.ts` says `role=radiogroup`; a disabled chosen tile, whose ink is see-through, is drawn by its layer alone, so its edge is even.

## What to apply

| File | Over | When |
| --- | --- | --- |
| `cure-on-ahead.patch` | the base, then sheets-1200's `cure-on-ahead.patch` (12-30 00:20:00, sha256 `490285e2a58b…`), material-1200's (12-29 12:06:24, `fa2a0f1e5989…`) and restraint-1200's (12-29 20:47:16, `f70edaba0b58…`) | the landing's, in PLAN's order |
| `rows/on-ahead/`, in number order | the same three | one commit a row; together they are `cure-on-ahead.patch`, tree for tree |
| `rows/docs.patch` | the branch's `docs/` | with the Card's row: the affordance map's Card line |
| `cure.patch`, and `rows/` | the base alone | only if this lane lands before those three |

paths, names, scroll, corners and overlay are in the base. `tools/ahead.sh` lays the three newer cuts and `tools/onto.sh` puts this lane on them. sheets' cut needs the layer's new name by `sed`; its newer cuts carry the hunk in `dialog/styles.css` that round 2 laid by hand. The CHANGELOG text of restraint is left out of the stack, since it lands from its own file.

**Six files conflict with the three lanes, and `tools/resolve.py` settles each one:**

- `chip/README.md`: both added a paragraph at the end. Both are kept.
- `card/styles.css`: restraint restyled the option arm's press. The arm is deleted.
- `toggle-group/styles.css`: material's well (`--glass-well`) is kept. restraint's two press rules are kept and keyed on the item's `aria-checked` or `aria-pressed`, not on `data-state`.
- `control-surfaces.css`: restraint's 14% press step for a tile is kept, on `--_item-tone`.
- `ToggleGroup.test.ts` and `material-bound.test.ts`: the same two names.

`cure.patch` and `cure-on-ahead.patch` were cut 12-29 23:56 and last on 12-30 at 01:09 (sha256 `7c073fb9d56a…` and `5b34b7300cdc…`), over sheets-1200's cut of 00:20. The last cut differs from the one read by two lines of MIGRATION. sheets-1200 and restraint-1200 are still live, so their patches may move once more. The branch's head is still `5d01bf65a`. If one of the three cuts again, run `tools/onto.sh` and then `python3 tools/cut.py`.

## The rows

**1 and 5. A Card is never an option.** (W-J.1 7, W-K.11 7; `rows/1-and-5-card.patch`.) `selected` is gone from `Card.vue`, with `role="option"`, `tabindex`, `aria-selected`, `data-selected`, `data-engagement`, `--card-fill` and the whole engagement block of `card/styles.css`. The two rows are one patch: a Card read `role` and `tabindex` out of the attributes only to write its own, so taking the arm out is what lets the page's land.

**2. The Chip's `cell` is gone.** (`rows/2-chip.patch`.) While testing it I found that no page's `<Chip>` was ever type-checked: `withDefaults` over a union with an intersection gave the published component the props `Record<string, any>`, in 11.4.0 as well. `Chip.vue` destructures its props now, and `shape="cell"`, `shape="pill"` and `mode` fail a page's check. MIGRATION says so, because a site may see new errors.

**3. A strip without panels is a radio group.** (W-K.6's second half; `rows/3-strips.patch`.) `role="radiogroup"`, `role="radio"`, `aria-checked`, and all four arrow keys. It is a tablist only when it asks for one (`semantics="tabs"`, or the underline look with none set) and every option it draws names a panel in `controls`. State stays `[data-active]`.

**4. The perimeter carries the choice on every ToggleGroup item.** (`rows/4-perimeter.patch`.) The tile's 2px perimeter, from tile-minor, is every item's now: the item's `::before` paints both pixels, over a border of the site's too, and glass's own 1px edge under them takes the ink. The ink is `--selection-tone`, else `--toggle-tint`, else the foreground, made solid, with its lightness held for 3:1 and, in dark, its chroma. The layer lies on the item's own box with `border-radius: inherit`, so it follows any corner a site sets. It is read from the ARIA, since a Tooltip's or Popover's trigger writes its own `data-state` over the item's. In an invalid group the edge is red and both pixels of ink stand inside it, under more contrast too.

`rows/6-docs.patch` is CHANGELOG, MIGRATION and DESIGN.

## What the base already had

| | Commit |
| --- | --- |
| a tile's own 2px perimeter in `--selection-tone`, and room for the ring | tile-minor, in 11.5.0 and so in the base |
| the Chip's booleans, and `shape="pill"` gone | `9dab64815` |
| a chosen, invalid control keeps its red edge under more contrast | `dd4a6cabd`; this lane carries it to the perimeter |

## Readings

| Run | Base | This lane | On the lanes ahead |
| --- | --- | --- | --- |
| `witness.mjs`, Chromium | red, 417 of 1,160 | **1,160 of 1,160** | **1,160 of 1,160** |
| `witness.mjs`, WebKit | not read again; red in round 2 | **1,088 of 1,088** | **1,088 of 1,088** |
| `tile-probe.mjs`, Chromium | | 674 of 674 | 674 of 674 |
| `tile-probe.mjs`, WebKit | | 636 of 636 | 636 of 636 |
| types, package check, library and demo builds | | clean | clean |
| unit suite | 420 of 421 files | 420 of 421 files, 3,870 of 3,871 tests | 418 of 420 files, 3,853 of 3,855 tests |
| browser unit suite | | 556 of 556 | 544 of 568, the same 24 red without this lane |

Round 2's build on the new witness: 1,016 of 1,160 in Chromium, and 117 of 140 in WebKit's one cell read. Of WebKit's 23 red, 19 are `fade` cells and 4 are `own edge` cells whose rule changed.

The last column was read 12-30 00:07 to 00:49 on sheets-1200's cut of 12-29 23:03. Its cut of 00:20 changes `sheet/takes.ts` and one sheet test beside it, and nothing this lane touches; on it the types are clean and this lane's own 91 unit tests pass.

The least contrast of the chosen perimeter, over every theme, width and ground in Chromium:

| | Base | This lane | On the lanes ahead |
| --- | --- | --- | --- |
| on a Card | 1px at 5.6 | 2px at 13.0 | 2px at 11.2 |
| toned red, the weakest hue read | 1px at 5.6 | 2px at 6.7 | 2px at 5.8 |
| under a Tooltip's trigger | 1px at 4.1, an unchosen item's look | 2px at 13.0 | 2px at 11.2 |
| a site's clear background | 1px at 3.8 | 2px at 13.0 | 2px at 11.2 |
| a site's clear background, border and shadow | nothing | 2px at 13.0 | 2px at 11.2 |
| a P3 red in a Popover over white, dark | | 2px at 3.9 | 2px at 4.1 |
| the words, at their least | 5.2 | 5.2 | 5.4 |

The one red unit test is the base's own: the demo's first load is 584,575 B over its ceiling of 577,536, the same number with this lane and without it. On the lanes ahead it is 587,185, and there one more test is red: `tests/styles/dissolve.test.ts` reads a line of `docs/` that restraint-1200's own `docs.patch` carries. That tree's 3,853 other unit tests pass, with the branch's `docs/` beside it.

`tools/witness.mjs` reads eight cells in one browser: light and dark, 1440 and 390, fine and coarse. It runs as `node tools/witness.mjs --label <cure, base or ahead> --engine <chromium or webkit>` under the guard. Contrast is read off painted pixels at 2x, on each of the four sides. `tools/tile-probe.mjs` is tile-minor's probe with its file names changed, on this lane's build of its page.

| Gate | Cell |
| --- | --- |
| a strip without panels reads as a radio group | `strip`, `read aloud` (both engines), `tree` (Chromium's own accessibility tree), `keys` |
| a Card's role and tabindex are the page's, and glass writes none | `card …`, for a plain Card, a button, two listboxes and a stray `selected` |
| a `:selected` Card fails a strict template | `tests/components/card/card-removed.fixture.vue`, checked by `npm run typecheck` |
| a site's `[data-state="on"]` carries no selection, and the perimeter does at 3:1 | `site clear`, `site flood`, `site edgeless`, `site round`, `site cut` |
| a site's border at rest | `own edge …`, nine of them, by the ink's own colour; `own mark alone` for the opt-out |
| nothing changes at once | `motion …`, `fade …`, `fade painted …`, in both engines |
| any tone holds 3:1 | `vivid …`, and `tests/styles/material-bound.test.ts` |
| an invalid control that is also chosen keeps its red edge under more contrast | `red …, more contrast`, `red painted …` |

## Bytes

Gzipped, by `npm run payload`, over the base:

| | Base | This lane | |
| --- | --- | --- | --- |
| `card` | 6,641 | 6,071 | −570 |
| `styles/card` | 1,765 | 1,301 | −464 |
| the whole entry | 138,934 | 138,620 | −314 |
| `chip` | 8,029 | 7,963 | −66, and 539 past its bound |
| `styles/chip` | 2,193 | 2,131 | −62, and 83 past |
| `styles/toggle-group` | 1,148 | 1,143 | −5, and 119 past |
| `styles` (the foundation) | 31,527 | 31,523 | −4, inside its bound |
| `tabs`, and `easing` that draws it | 31,536 and 62,380 | 31,583 and 62,418 | +47 and +38, inside their bounds |

**A page with one Button gives back 15 B**: 34,497 to 34,482 of CSS by `tools/bytes.mjs`, whose page reads 244 B more than land-1200's 34,253 on the same commit. The page stays over W-G.7's bound. No bound was moved.

## Census

`tools/census.py` over every site's newest refs by commit time, read again in round 3 on 12-29 at 23:29. atlas, sci-report, gaggle and Home Assistant have newer commits since round 2, no name was added, and every line the letters name still stands. The lines are in `readings/census.txt`. The wedding tracker's bundle was not read, since it goes through its own desk, so its row is still open for the landing.

| Site and ref | Card `selected` | Chip `cell` | Card `role` or `tabindex` | Strips without panels | Tablists that must name panels | ToggleGroups | Own `[data-state="on"]` paint |
| --- | --- | --- | --- | --- | --- | --- | --- |
| atlas `u/o95-r13-latch-atlas` 7020b750 | 0 | 0 (one dead selector) | 0 | 1 | 0 | 2 | 1 |
| sci-report `u/school-grades-p3` f065d7d51 | 0 | 0 | 0 | 23 | 0 | 1 | 0 |
| value.js `val-431` 8d68b2a4f | 0 | 0 | 0 | 1 | 0 | 3 | 0 |
| keyframes.js `kf662` d1265c38 | 0 | 0 | 0 | 1 | 0 | 2 | 3 rules |
| fourier-analysis `f62g` fdee343 | 0 | 0 | 0 | 1 | 1 | 7 | 4 rules |
| gaggle `site-r-w6` 97930873 | 0 | 0 | 3 | 0 | 0 | 2 | 0 |
| slides `npig` 3cec2cb | 0 | 0 | 0 | 0 | 0 | 2 | 1 |
| the invitation `refine` ee04388 | 0 | 0 | 0 | 3 | 2 | 1 | 3 rules |
| speedtest `glass-10.1` 4af04ba0 | 0 | 0 | 1 | 2 | 4 | 2 | 0 |
| parkway `npig/v3` cc8e18a | 0 | 0 | 0 | 3 | 1 | 2 | 0 |
| Home Assistant `apx/regain-w13` 57425e84e | 0 | 0 | 0 | 0 | 0 | 8 files | 0 (tests alone) |
| daraksha `origin/master` 33b37e7, gregg's working tree, gaggle `tranche-c` 830d8e6e | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

No site writes a name this lane removes. `SITES.md` has a letter for each site a row reaches, eleven in all; `python3 tools/sites.py` prints every line they name.

## For the orchestrator

- **24 browser unit tests are red on the three lanes ahead together, with this lane and without it** (`readings/aheadonly-browser.log`): 20 in `presentations/veil` and 4 in `shadow-level`. The landing will meet them.
- **A registered colour that moves stops a border's transition in WebKit.** Any lane that gives a `.control-surface` a `border-color` that changes meets it: drive the colour through `--control-surface-rim`, or draw over the border.
- **`semantics` is nearly spare.** With the panel rule, `controls` decides whether a strip is a tablist. The prop only lets a strip refuse. I kept it, because no row removes it and 23 of sci-report's strips pass it.
- **`--toggle-tint` and `--selection-tone` colour the same three things now.** One could leave. No row says so, and no site sets either.
- **A `:selected` left on a Card is silent at run time.** It lands as an attribute. Only `strictTemplates` refuses it, and MIGRATION says that. No site writes it.
- W-J.1 also asks that an item refuse a role of its own and that an unknown `shape` throw. Neither is in PLAN's rows, so neither was built.
- **A ToggleGroup of one, without `shape="cell"`, keeps its own arrow keys.** Only the strip changed.
- An item's `::before` is glass's now. No site draws on one.
- `tests-visual/selection-card.spec.ts` tests a Card variant that left long ago, on nodes it makes itself. It was so before this lane, and I left it.
