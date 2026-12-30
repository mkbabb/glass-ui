# Option and selection names, for 12.0.0

Built 2026-12-29 by one seat, round 1, on `release/12.0.0` at `5d01bf65a`. Nothing was committed on any branch.

## What to apply

| File | Over | When |
| --- | --- | --- |
| `cure-on-ahead.patch` | the base, then sheets-1200's `cure-on-ahead.patch` (12-29 14:16:06, sha256 `7cc5d33dea27…`), material-1200's (12-29 12:06:24, `fa2a0f1e5989…`) and restraint-1200's (12-29 16:39:54, `711f78093a86…`) | the landing's, in PLAN's order |
| `rows/on-ahead/`, in number order | the same three | one commit a row; together they are `cure-on-ahead.patch`, tree for tree |
| `rows/docs.patch` | the branch's `docs/` | with the Card's row: the affordance map's Card line |
| `cure.patch`, and `rows/` | the base alone | only if this lane lands before those three |

paths, names, scroll, corners and overlay are in the base. `tools/ahead.sh` lays the three newer cuts and `tools/onto.sh` puts this lane on them. sheets' cut needs the layer's new name by `sed` and one hunk in `dialog/styles.css` by hand, as restraint-1200's own script does it. The CHANGELOG text of restraint is left out of the stack, since it lands from its own file.

**Five files conflict with the three lanes, and `tools/resolve.py` settles each one:**

- `card/styles.css`: restraint restyled the option arm's press. The arm is deleted.
- `toggle-group/styles.css`: material's well (`--glass-well`) is kept. restraint's two press rules are kept and keyed on the item's `aria-checked` or `aria-pressed`, not on `data-state`.
- `control-surfaces.css`: restraint's 14% press step for a tile is kept, on `--_item-tone`.
- `ToggleGroup.test.ts` and `material-bound.test.ts`: the same two names.

`cure.patch` and `cure-on-ahead.patch` were cut 12-29 17:20 (sha256 `5f961a256385…` and `fde997c7114a…`). The three lanes' files and the branch's head were read again at 18:27, unmoved. If one of the three cuts again, run `tools/onto.sh` and then `python3 tools/cut.py`.

## The rows

**1 and 5. A Card is never an option.** (W-J.1 7, W-K.11 7; `rows/1-and-5-card.patch`.) `selected` is gone from `Card.vue`, with `role="option"`, `tabindex`, `aria-selected`, `data-selected`, `data-engagement`, `--card-fill` and the whole engagement block of `card/styles.css`. The two rows are one patch: a Card read `role` and `tabindex` out of the attributes only to write its own, so taking the arm out is what lets the page's land.

**2. The Chip's `cell` is gone.** (`rows/2-chip.patch`.) While testing it I found that no page's `<Chip>` was ever type-checked: `withDefaults` over a union with an intersection gave the published component the props `Record<string, any>`, in 11.4.0 as well. `Chip.vue` destructures its props now, and `shape="cell"`, `shape="pill"` and `mode` fail a page's check. MIGRATION says so, because a site may see new errors.

**3. A strip without panels is a radio group.** (W-K.6's second half; `rows/3-strips.patch`.) `role="radiogroup"`, `role="radio"`, `aria-checked`, and all four arrow keys. It is a tablist only when it asks for one (`semantics="tabs"`, or the underline look with none set) and every option it draws names a panel in `controls`. State stays `[data-active]`.

**4. The perimeter carries the choice on every ToggleGroup item.** (`rows/4-perimeter.patch`.) The tile's 2px perimeter, from tile-minor, is every item's now: the item's 1px edge takes the ink and its `::before` adds the pixel inside it. The ink is `--selection-tone`, else `--toggle-tint`, else the foreground, made solid, with its lightness held for 3:1. The layer lies on the item's border box with `border-radius: inherit`, so it follows any corner a site sets. It is read from the ARIA, since a Tooltip's or Popover's trigger writes its own `data-state` over the item's. In an invalid group the edge is red and both pixels of ink stand inside it, under more contrast too.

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
| `witness.mjs`, Chromium | red, 266 of 680 | **680 of 680** | **680 of 680** |
| `witness.mjs`, WebKit | red, 237 of 608 | **608 of 608** | **608 of 608** |
| `tile-probe.mjs`, Chromium | | 674 of 674 | 674 of 674 |
| `tile-probe.mjs`, WebKit | | 636 of 636 | 636 of 636 |
| types, package check, library and demo builds | | clean | clean |
| unit suite | 420 of 421 files | 420 of 421 files, 3,867 tests | see below |
| browser unit suite | | 556 of 556 | 528 of 556, the same 28 red without this lane |

The least contrast of the chosen perimeter, over every theme, width and ground in Chromium:

| | Base | This lane | On the lanes ahead |
| --- | --- | --- | --- |
| on a Card | 1px at 5.6 | 2px at 13.0 | 2px at 11.2 |
| toned red, the weakest hue read | 1px at 5.6 | 2px at 6.7 | 2px at 5.8 |
| under a Tooltip's trigger | 1px at 4.1, an unchosen item's look | 2px at 13.0 | 2px at 11.2 |
| a site's clear background | 1px at 3.8 | 2px at 13.0 | 2px at 11.2 |
| a site's clear background and border | nothing | 1px at 13.0 | 1px at 11.2 |
| the words, at their least | 5.2 | 5.2 | 6.0 |

The one red unit test is the base's own: the demo's first load is 584,575 B over its ceiling of 577,536, the same number with this lane and without it. On the lanes ahead it is 586,319. There the unit suite's other 27 failures were files of `docs/` the stack doesn't carry. With the branch's `docs/` beside it all but one pass, and that one (`tests/styles/dissolve.test.ts`) reads a line of `docs/` from restraint-1200's own `docs.patch`.

`tools/witness.mjs` reads eight cells in one browser: light and dark, 1440 and 390, fine and coarse. It runs as `node tools/witness.mjs --label <cure, base or ahead> --engine <chromium or webkit>` under the guard. Contrast is read off painted pixels at 2x, on each of the four sides. `tools/tile-probe.mjs` is tile-minor's probe with its file names changed, on this lane's build of its page.

| Gate | Cell |
| --- | --- |
| a strip without panels reads as a radio group | `strip`, `read aloud` (both engines), `tree` (Chromium's own accessibility tree), `keys` |
| a Card's role and tabindex are the page's, and glass writes none | `card …`, for a plain Card, a button, two listboxes and a stray `selected` |
| a `:selected` Card fails a strict template | `tests/components/card/card-removed.fixture.vue`, checked by `npm run typecheck` |
| a site's `[data-state="on"]` carries no selection, and the perimeter does at 3:1 | `site clear`, `site flood`, `site edgeless`, `site round`, `site cut`. In `edgeless` the site takes the border off too, and the 1px inside it still reads |
| an invalid control that is also chosen keeps its red edge under more contrast | `red …, more contrast` |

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
| `styles` (the foundation) | 31,527 | 31,523 | −4 |
| `tabs`, and `easing` that draws it | 31,536 and 62,380 | 31,583 and 62,418 | +47 and +38, inside their bounds |

**A page with one Button gives back 17 B**: 34,497 to 34,480 of CSS by `tools/bytes.mjs`, whose page reads 244 B more than land-1200's 34,253 on the same commit. The page stays over W-G.7's bound. No bound was moved.

## Census

`tools/census.py` over every site's newest refs by commit time, read 12-29 16:59 at the commits below and again at 18:28 at the newest, where no Card, Chip, strip or ToggleGroup line had moved. The lines are in `readings/census.txt`. The wedding tracker's bundle was not read, since it goes through its own desk.

| Site and ref | Card `selected` | Chip `cell` | Card `role` or `tabindex` | Strips without panels | Tablists that must name panels | ToggleGroups | Own `[data-state="on"]` paint |
| --- | --- | --- | --- | --- | --- | --- | --- |
| atlas `u/r13-k3-atlas` c6af95d5 | 0 | 0 (one dead selector) | 0 | 1 | 0 | 2 | 1 |
| sci-report `u/o45-sci` 2be0fe7c3 | 0 | 0 | 0 | 23 | 0 | 1 | 0 |
| value.js `val-431` 8d68b2a4f | 0 | 0 | 0 | 1 | 0 | 3 | 0 |
| keyframes.js `kf662` d1265c38 | 0 | 0 | 0 | 1 | 0 | 2 | 3 rules |
| fourier-analysis `f62g` fdee343 | 0 | 0 | 0 | 1 | 1 | 7 | 4 rules |
| gaggle `site-r-w6` 718052e1 | 0 | 0 | 3 | 0 | 0 | 2 | 0 |
| slides `npig` 3cec2cb | 0 | 0 | 0 | 0 | 0 | 2 | 1 |
| the invitation `refine` ee04388 | 0 | 0 | 0 | 3 | 2 | 1 | 3 rules |
| speedtest `glass-10.1` 4af04ba0 | 0 | 0 | 1 | 2 | 4 | 2 | 0 |
| parkway `npig/v3` cc8e18a | 0 | 0 | 0 | 3 | 1 | 2 | 0 |
| Home Assistant `master` 52f45838c | 0 | 0 | 0 | 0 | 0 | 8 files | 0 (tests alone) |
| daraksha `origin/master` 33b37e7, gregg's working tree, gaggle `tranche-c` a5a50f3f | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

No site writes a name this lane removes. `SITES.md` has a letter for each site a row reaches, eleven in all; `python3 tools/sites.py` prints every line they name.

## For the orchestrator

- **28 browser unit tests are red on the three lanes ahead together, with this lane and without it** (`readings/aheadonly-browser.log`): 20 in `presentations/veil`, 4 in `shadow-level` and 4 in `shadow-root`'s sheet under Reduce Motion. The landing will meet them.
- **`semantics` is nearly spare.** With the panel rule, `controls` decides whether a strip is a tablist. The prop only lets a strip refuse. I kept it, because no row removes it and 23 of sci-report's strips pass it.
- **`--toggle-tint` and `--selection-tone` colour the same three things now.** One could leave. No row says so, and no site sets either.
- **A `:selected` left on a Card is silent at run time.** It lands as an attribute. Only `strictTemplates` refuses it, and MIGRATION says that. No site writes it.
- W-J.1 also asks that an item refuse a role of its own and that an unknown `shape` throw. Neither is in PLAN's rows, so neither was built.
- **A ToggleGroup of one, without `shape="cell"`, keeps its own arrow keys.** Only the strip changed.
- An item's `::before` is glass's now. No site draws on one.
- `tests-visual/selection-card.spec.ts` tests a Card variant that left long ago, on nodes it makes itself. It was so before this lane, and I left it.
