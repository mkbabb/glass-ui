# The run mark and the caption floor: critique

## Round 1

Critic, `claude-opus-5-5`, from 02:59 to 03:21 on 2026-12-05 by this Mac's clock. I did not write
the rows. I read `ROOT.md`, `LANDING.md`, `SITES.md` and both patches in full, then applied the
patches to my own archive of `release/11.2.0` as it stood when the round began: `90cb12268`, the
touch-press row over `76414be25`. My trees: `trees/kb` (the base) and `trees/kc` (the base with
`r68-1-1120.patch`, then `gr-1-1120.patch`), each with `docs/` left out, its own git root, and
`node_modules` a link. I added a scratch tree, `trees/ks`, for the stack read. My page, probe,
verdicts and readings are in `critic/`. The page is the build seat's, plus two modes I added,
described below.

Verdict: **holds after fixes.** Both patches do what the brief asks, and every witness the record
reports bites on the base and holds on the cure. Three claims in the record are false or
incomplete as written, and each needs a fix before the row lands. Two are in `SITES.md`; the third
is in the README and CHANGELOG text of the run-mark patch.

### Blocking

1. **SITES leaves out atlas's second `md` carry.** The brief asks what "its two md carries" can
   drop. The atlas letter names only EntityDetail's `actionSize`. The second is sci's /usf "Show
   all" in `dashboards/usf/features/flow/StateDisbursementBars.vue` (`moreSize`, which is `md`
   when `isTouch` and `sm` otherwise). It is on `u/rc4-sci` at `ca962bf8`, the commit SITES says it
   read. That commit's message says the carry goes "with atlas's stopgap 4 ... when glass floors
   -sm under a mouse below 768 px". It keys on `isTouch`, so dropping it changes only what a finger
   reads, 16 px down to 14 px. The atlas letter should say it can go at rc.5 too.

2. **The atlas letter says the floors hold 14 px where they don't reach.** It says: "Your floors
   are what hold 14 px in that band, where EntityDetail sits in the right seat." EntityDetail's
   ten floors are on its text rows (`.entity-detail__rows`, `__hops` and others). The action
   buttons (Show only this, Compare, More and the by-period toggle) are `Button :size="actionSize"`,
   which is `sm` in the right seat, and no floor covers them. Under a mouse they read 12.97 px at
   768 and 13.51 px at 1024 on rc.4 and on the cure. That band is the ruling's to leave, but the
   letter must not tell atlas it is held. Say that the right seat's `sm` buttons stay on the fluid
   step from 768 px up, and leave it to atlas, or to a ruling, whether they take a floor there.

3. **"A composite that marks its own current item keeps its marker" is false for a composite
   declared as a seat, and the cure brings back the square in that case.** The cure deletes
   rc.4's guard (`el.closest('[data-slot="pager-dots"]')`), and its third arm,
   `:scope [data-glass-dock-seat] [aria-current]`, reaches into any declared seat. A PagerDots
   carrying `data-glass-dock-seat` (PagerDots passes the attribute to its root) is "a declared seat
   that holds one". Mode `pagerseat` is atlas's dock with that one attribute on the pager.
   Playwright WebKit 26.5, `critic/readings/webkit-adv-kb-kc.json`:
   - On the base it is 8 of 8 clean: no mark, and the dot stays transparent (rc.4's guard).
   - On the cure it is 0 of 8. With motion the mark draws 26.41 x 44 at 390 and 24 x 24 at 1440,
     at a 0 px corner. Under Reduce Motion the dot's button paints
     `color(srgb 0.204 0.148 0.083 / 0.18)` in light and `oklab(0.926 0.002 0.006 / 0.14)` in dark.
   - Chromium agrees (below).

   No site declares a composite today: the seat rule in `useDockRun.ts` keeps composites
   undeclared, and I found none in my sweep. The shape is already wrong on the base, where the
   open-seat rule squeezes the declared pager's dots to 26.4 px at 390 (44 px undeclared). The
   brief's own wording admits it. But the
   README line and the CHANGELOG line state the composite's marker without that condition, and
   the cure reopens atlas's exact square for this one attribute. Fix it one of two ways, and let
   the orchestrator choose:
   - (a) say "a composite that is not a declared seat" in both lines, and add to ROOT that a
     declared PagerDots now takes the mark where rc.4 skipped it; or
   - (b) keep rc.4's one guard line beside the new selector.

### Notes (not blocking)

- **A current link nested in a plain wrapper loses every selected state.** Mode `nested` puts the
  two RouterLinks each in a `span` that is neither a run child nor a declared seat, beside a pager.
  - On the base the mark lands on Home and glides to About. Under Reduce Motion the link paints its
    own plate, and the pager's dot paints too.
  - On the cure there is no mark, no `data-marked` and no plate, with motion and without, 8 of 8.
    The link shows no selection at all.

  The brief's definition asks for this narrowing, and no consumer has the shape. I checked value.js
  `b447e4304`, keyframes.js `fae4b7c4`, fourier-analysis `8fa4188`, daraksha `2ae018b`, Home
  Assistant `hassos/master`, gaggle `site-r-w6`, the tracker, the invitation, atlas `u/rc4-atlas`,
  sci `u/rc4-sci`, Gregg's working tree and glass's own demo docks. Every current item in a dock
  is a `DockControl`, a hand-declared seat or a run child; PagerDots stays out of docks except in
  sci's hero; menus and galleries are portaled or outside the dock. The package is public, though,
  so the CHANGELOG line should say what such a site does: declare the wrapper with
  `data-glass-dock-seat`.
- **The unit file does not pin the third arm.** Mutant A drops `:scope ${SEAT} ${CURRENT}` from
  `DESTINATION`. It passes all 11 cases in `GlassDock.run-mark.test.ts`, and the pager and lattice
  files as well (37 pass) (`critic/readings/mutant-A-*.txt`). Only the browser `wrap` mode holds
  that arm. A unit case would close it: a `div[data-glass-dock-seat]` holding an
  `<a aria-current>`.
- **The same mock is now written three times.** The `getComputedStyle` overflow proxy appears in
  both new cases and in the pager file. A shared helper in the test file would remove about twenty
  lines.
- **`tools/sum.mjs` never asserts that a marked seat's own fill is cleared.** The data does show
  it: across every motion cell of `link`, `wrap`, `composite`, `tabs`, `gregg` and `tracker`, in
  both engines, not one frame shows the seat filled. My verdicts check this.
- **The stack's dwell-fold sha is stale.** LANDING read the dwell fold at `88a75ae8c32ff9b0`; at
  02:36 it became `7ab178e10142c847`, and it now touches `constants.ts` too. Re-read in `trees/ks`
  on `90cb12268`:
  - the fold applies over both patches, and both patches apply over it;
  - the two orders give the same tree;
  - `DOCK_SEAT_ATTR` is intact.

  GM-12 neither applies nor reverses (M-26 changed its file after it landed), M-26 and the
  touch-press row reverse, as LANDING says.
- **For the orchestrator: the ruling makes the caption shrink as the window grows.** Under a mouse
  it reads 14 px at 767 and 12.97 px at 768, so widening a window across 768 drops captions and
  `sm` controls by 1 px in one step. That cuts against the rule that nothing changes instantly.
  ROOT's alternative, a 14 px floor at every width, removes both this step and the band under
  14 px, and frees atlas's and Gregg's floors.
- **The 768 px boundary differs from the library's other phone queries.** The floor reads
  `width < 768px`. The spacing set reads `max-width: 768px`, and toggle-group and the field control
  read `width <= 768px`. So at exactly 768 the spacing is the phone set and the caption is the
  desktop step. This matches the ruling ("768 as today").
- **CHANGELOG wording.** "such as a `PagerDots` dot" names the item, not the component; "such as
  `PagerDots`" is meant.

### What I read and what held

- **Base and patches:** `release/11.2.0` at `90cb12268` (rc.4 `7985347cf`, then the rc.5 train).
  Both patches apply there unchanged, and their sha256 values match LANDING (`bee51773…`,
  `9f4c92d5…`). Their counts match too: 4 files, +117 −14; and 4 files, +24 −11. They share no
  file.
- **rc.4's guard:** `3b342164e` is in `v11.2.0-rc.4` and not in rc.3; rc.3's `destinationOf` has no
  pager guard. ROOT's history holds.
- **Units** (guarded, `--maxWorkers=2`):
  - The cure's two test files on the base fail where they should: "a current item inside a seat
    that is not the run's destination draws no mark", the static seat-rule case, and the
    proportion register's width list (`critic/readings/unit-base-testonly.txt`).
  - On the cure, `tests/components/custom/dock` and `tests/styles` give 852 pass, 3 expected fail
    and 14 skipped. Two fail, and both fail on the base too: one wants a built `dist/`, the other
    reads a file under `docs/` (`unit-cure-dock-styles.txt`, `unit-base-two.txt`).
- **The open seat:** `openIndexOf` and the open-seat rule read only declared run children, so they
  never reached a pager's dot. The cure's header comment drops the old claim that they share the
  mark's predicate, which was false before the cure as well.
- **Reduce Motion:** GM-12's reduced-motion layer (the end of `run.css`) transitions the same three
  places the cure paints: run children, declared seats anywhere, and what a declared seat holds.
  The reached seat's plate fades and never cuts. On the cure it passes through 17 to 19 distinct
  values in the build seat's Chromium frames for `link`, `wrap` and `tabs`, and my verdicts check
  at least 3 in every reduced cell.
- **Playwright WebKit 26.5** (`guarded --exclusive webkit`, one browser, a context per cell;
  `critic/readings/webkit-adv-kb-kc.json`, `.sum.txt`):

  | mode | base | cure |
  | --- | --- | --- |
  | atlas | 8 of 8 | 8 of 8 |
  | link | 4 of 8: the four reduced cells paint the pager's dot | 8 of 8 |
  | pagerseat | 8 of 8 | 0 of 8 (blocking 3) |
  | nested | marked and gliding | unmarked |

- **Chromium 149.0.7827.55** (one guarded run, one browser, a context per cell;
  `critic/readings/chromium-all-kb-kc.json`, `.sum.txt`), all ten modes on today's head:

  | mode | base | cure |
  | --- | --- | --- |
  | atlas | 8 of 8 | 8 of 8 |
  | link, wrap | 4 of 8 each: the dot painted under Reduce Motion | 8 of 8 each |
  | composite | 4 of 8: the mark ends on the current step (x 141.61 against 209.41 at 390) | 8 of 8 |
  | alone | 0 of 8: the mark drawn on the current step | 8 of 8 |
  | tabs, gregg, tracker | 8 of 8 each | 8 of 8 each |
  | pagerseat | 8 of 8 | 0 of 8 (blocking 3) |
  | nested | marked and gliding | unmarked, with no plate |

  The base fails the same 20 cells the build seat reports, now on `90cb12268`, and the cure
  passes all 64. My verdicts add two checks to the build seat's, and both hold on the cure: with
  motion the marked seat is unfilled in every frame, and under Reduce Motion the plate fades (at
  least 3 distinct values).
- **GR-1:** the build seat's type readings agree in both engines, cell for cell. The base is under
  14 px at 320, 390 and 767 under a mouse; the cure reads 14 there; 768 and 1440 under a mouse are
  as on the base; touch reads 14 or more at every width, with `coarse` true in each touch cell.
  - The new block sits beside the coarse block, in the same cascade context.
  - `--type-caption-floor` already existed, so there is no new public name.
  - Range syntax already appears in `src` (toggle-group, the field control) under a Safari 16.4
    target.
  - Gregg's `:root` floor (`--text-label: max(0.875rem, var(--type-caption))`, on glass 11.1.0) and
    atlas's 22 floors are as SITES quotes them, and each has to stay while the 768 to 1257 px band
    under a mouse stays fluid.
- **Laws:** no ids in the patches' `src` comments. The register lint (`register-lint.pattern`) finds
  nothing in ROOT, LANDING, SITES or either patch. Every build, unit and browser run here went
  through the guard. None was refused or stopped; the guard warned that the zone leak is armed,
  which is a warning only.

### Deletions

`trees/kb`, `trees/kc` and `trees/ks`, 29 MB each, deleted at 03:21 once every reading here was
taken, each with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `critic/build.sh`, `git archive`
and the two patches remake them.

## Round 2

Critic, `claude-opus-5-5`, from 04:00 to 04:35 on 2026-12-05 by this Mac's clock. I did not
write the rows, and I am not the critic of round 1. I read `ROOT.md`, `LANDING.md`, `SITES.md` and
both patches in full, then applied the patches to my own archive of `release/11.2.0` as it stood
when the round began: `544f552aa`, the shadow-root overlay commit over `90cb12268`. My trees:
`trees/k2b` (the base) and `trees/k2c` (the base with `r68-1-1120.patch`, then `gr-1-1120.patch`),
each with `docs/` left out, its own git root, and `node_modules` a link. I added scratch trees for
the stack and for one fix. I used the build seat's page and probe (`tools/slim`, `tools/probe.mjs`)
after reading them, and its verdicts (`tools/sum.mjs`) with two checks of my own. My scripts are in
`critic/r2/`, my readings in `critic/readings/r2c-*`.

Verdict: **holds after fixes.** Both patches apply on `544f552aa` unchanged (sha256 `e99a0faa…`,
`9f4c92d5…`; 5 files +120 −15 and 4 files +24 −11, as LANDING says). Every witness the brief names
bites on the base and holds on the cure, in Chromium and in Playwright WebKit, light and dark, with
motion and under Reduce Motion. The three blocking items of round 1 are cured. One new item blocks:
the advice the CHANGELOG line and the letter to the other sites give a site whose current link sits
in a wrapper.

### Blocking

1. **"Put `data-glass-dock-seat` on the wrapper" sends a site to a broken keyboard path.** A
   declared child of the run is a roving seat (`useDockRun.ts`, THE SEAT RULE): the run writes its
   `tabIndex` and moves focus to it with the arrows. A wrapper `div` or `span` has no role and does
   nothing on Enter, and the link inside it keeps its own tab stop. Read in happy-dom on the base
   and on the cure (`critic/r2/critic-r2.test.ts`, `critic/readings/r2c-unit-adv-k2b.txt.data` and
   `-k2c.txt.data`), two links each in a `div[data-glass-dock-seat]`:
   - the first wrapper reads `tabindex="0"`, the second `-1`, and both have no role;
   - both links keep `tabIndex` 0, so Tab stops on the first wrapper and then on its link;
   - ArrowRight from the first link moves focus to the second wrapper `div`, not to its link.

   The same links with the attribute on the `<a>` and the wrappers left plain are marked on the
   cure, through the second arm (a declared seat that is current). The run writes into neither the
   spans nor the links. This is how Gregg's tabs and the tracker's pages already sit (declared
   seats inside a group of the site's own), and value.js's Home seat inside its layer.

   Fix, two sentences:
   - CHANGELOG: "put `data-glass-dock-seat` on the link itself";
   - the letter to the other sites: "put `data-glass-dock-seat` on the link and the plate finds it";
   - ROOT's matching sentence (the narrowing's cost) says the same.

   The README line describes the third arm and can stay. The open seat's comment in `run.css`
   already names a declared wrapper as a shape it reads. Glass should not hand that shape to a site
   as the cure.

### Notes (not blocking)

- **The mark does not hear a seat declared after mount.** The cure makes the destination depend on
  `data-glass-dock-seat`, but the mark's observer still filters on `aria-current` alone
  (`useDockRunMark.ts`, `attributeFilter: ["aria-current"]`). `useDockRun`'s two observers watch
  both. With a current link in a plain span, setting the attribute on the link leaves the run
  unmarked on the cure (`r2c-unit-late-k2c.txt.data`: before false, after false). The base marks
  it from the start, so this is the cure's own edge. Adding `DOCK_SEAT_ATTR` to the filter (one
  line, `critic/r2/observe-fix.diff`; the import is already there) marks it (before false, after
  true), and the run-mark, pager and late cases all pass, 17 of 17 (`r2c-unit-late-fix.txt`). The
  comment above the observer ("when a seat's `aria-current` changes or a seat is added or removed")
  would say "or a seat is declared" with it. No site toggles the attribute today: I found no bound
  `data-glass-dock-seat` in atlas, sci, value.js, gaggle, daraksha, keyframes.js, fourier-analysis
  or Home Assistant, so it is a latent edge. I would fold the line in with item 1.
- **Arm 1 of the clearing rule is witnessed nowhere.** The unit file reads `run.css` as text and
  pins only the third arm of the clearing rule, plus the absence of an any-depth reader. No case
  computes a style from it, so dropping arms 1 and 2 from both rules would leave every case passing
  (read, not run). The browser holds arm 1 of the reduced-motion paint (`link`: About, a RouterLink
  child of the run, paints its plate). It holds arm 2 of both rules through `gregg` and `tracker`:
  tabs inside a group, whose own active fill clears under the mark and paints under Reduce Motion.
  It does not hold arm 1 of the clearing rule, because the page's RouterLinks have no fill of their
  own. A RouterLink child of the run with a selected fill of its own would be the witness, such as
  a site's `.router-link-active` background.
- **The composite's colour check cannot bite on the base.** The page's step-list marker is outside
  every cascade layer, so it outranks `run.css` on both trees: its colour holds in every frame on
  the base too (`r2c-chromium-mark-k2b-k2c.json`, composite with motion, one value per cell on
  both). ROOT says so. The CHANGELOG's "leaves its fill alone while another seat is current" rests
  on the selector, which I read and which holds; a step marker styled in `@layer components` would
  give it a red on the base.
- **The CHANGELOG's "no square plate"** is the pager's case. For a composite in general it is "no
  plate under that item".
- **The atlas letter's "16 px to 14 px, at any width"** holds up to about 1260 px. In a wider touch
  window `md` reads above 16 and `sm` above 14 (16.4 and 14.38 at 1440, from the tokens).
- **The proportion register's title** still reads "carries EXACTLY ONE width-conditional spacing
  declaration in src/styles" while its assertion now lists two queries, one of them type. The title
  is true for spacing; the case would read better split or renamed.
- **The dwell fold is moving again.** Its commit at 04:02 says round 4, the last, takes its critic's
  two cures. The stack below holds for `7ab178e10142c847`; it needs one more read when that file
  changes.
- **For the orchestrator, unchanged from round 1:** the ruling's 1 px drop when a mouse window
  widens across 768 (14 px at 767, 12.97 at 768) cuts against the rule that nothing changes at
  once. ROOT names the floor at every width as the cure for both.

### Round 1's blocking items

1. **Atlas's second `md` carry.** Read at `u/rc4-sci` `ca962bf8`: `StateDisbursementBars.vue` sets
   `moreSize` to `md` when `isTouch` and `sm` otherwise, and its comment ties it to EntityDetail's
   carry and to this row. At `u/rc4-atlas` `d9981d0`, EntityDetail's `actionSize` is `md` in the
   bottom seat, `MQ.phone` is `max-width: 767.98px`, and the 22 floors count as SITES lists them
   (1, 3, 1, 10, 3, 1, 3); sci has its two. The letter names both carries and says both can go.
   Cured.
2. **The floors' overclaim.** The letter now says the floors hold the text they cover, and gives
   the right seat's four `sm` buttons their own line (13.0 px at 768, 13.5 px at 1024, on rc.4 and
   rc.5), with the choice left to atlas. Cured.
3. **A composite declared as a seat.** Option (a): the README line, the CHANGELOG line and both
   source comments carry the condition, ROOT has the section, and the atlas letter asks atlas to
   keep the attribute off its pager. I accept the reason given against option (b): `pagerlink`
   paints the dot under Reduce Motion on the base, on the cure and with rc.4's line kept, so the
   line would mend half the shape for one component. Cured.

### What I read and what held

- **Base:** `release/11.2.0` at `544f552aa` (`v11.2.0-rc.4` `7985347cf`, the rc.5 train, the
  touch-press row `90cb12268`, the shadow-root overlay commit). The overlay commit touches no file
  either patch touches.
- **Units** (guarded; vitest `--maxWorkers=2`; one file per `--light` run):
  - the cure's run-mark file over the base source: 2 fail, 10 pass. The two are "a current item
    inside a seat that is not the run's destination draws no mark" and the static case
    (`r2c-unit-runmark-base-testonly.txt`);
  - on the cure: run-mark 12 of 12, pager 4 of 4 (`r2c-unit-runmark-cure.txt`,
    `r2c-unit-pager-cure.txt`);
  - the cure's proportion register over the base: 1 fail, 23 pass; on the cure: 24 of 24.

  I did not rerun the whole `dock` and `styles` folders; the build seat's read of them on
  `90cb12268` stands. The overlay commit changes no file in either folder.
- **Chromium 149.0.7827.55** (one run, one browser, a context per cell, 176 cells;
  `r2c-chromium-mark-k2b-k2c.json`, `.sum.txt`):

  | mode | base | cure |
  | --- | --- | --- |
  | atlas | 8 of 8 | 8 of 8 |
  | link, wrap | 4 of 8 each: the pager's dot painted under Reduce Motion | 8 of 8 each |
  | composite | 4 of 8: the mark ends on the current step | 8 of 8 |
  | alone | 0 of 8: the mark drawn on the current step | 8 of 8 |
  | tabs, gregg, tracker | 8 of 8 each | 8 of 8 each |
  | pagerseat | 8 of 8 | 0 of 8 (the declared pager, documented) |
  | pagerlink | 4 of 8 | 4 of 8 |
  | nested | marked; under Reduce Motion the link and the dot paint | unmarked, no plate, the dot clear |

  This is cell for cell what the record reads on `90cb12268`. My own comparison
  (`critic/r2/compare.mjs`, `r2c-chromium-compare.txt`) checks the dock's existing run-mark cells
  (tabs, gregg, tracker; 24 cells). The mark's box and corner, the reached seat's final fill and
  the marked state are the same on base and cure at rest and at the end in all 24. The reduced
  plate passes through 16 to 19 values on both, so it fades. The specificity the seat arms gain,
  (0,5,0) to (0,6,0), changes no paint: the own-fill rules they meet (`tab-button.css`,
  `touch-floor.css`) are far below both.
- **Playwright WebKit 26.5** (`guarded --exclusive webkit`, one browser per run, a context per
  cell; `r2c-webkit-mark-k2c.json`, `r2c-webkit-mark-k2b.json`, each with its `.sum.txt`):

  | mode | base | cure |
  | --- | --- | --- |
  | atlas | 8 of 8 | 8 of 8 |
  | link, wrap | 4 of 8 each: the dot painted under Reduce Motion (44 x 44 at 390, 24 x 24 at 1440) | 8 of 8 each |
  | composite | 4 of 8: the mark ends at x 141.59, About at 209.41 (390) | 8 of 8 |
  | alone | 0 of 8: a 28 x 28 mark on the current step | 8 of 8 |
  | tabs, gregg, tracker | 8 of 8 each | 8 of 8 each |
  | pagerseat | 8 of 8 | 0 of 8 |
  | pagerlink | 4 of 8 | 4 of 8 |
  | nested | marked; under Reduce Motion the link and the dot paint | unmarked, no plate, the dot clear |

  The same cells fail for the same reasons as in Chromium. In the dock's existing run-mark cells
  (`r2c-webkit-compare.txt`), rest and end match on base and cure in all 24, and the reduced
  plate passes through 8 or 9 values on both. Each run went through the machine's WebKit lock;
  the base run waited behind two other lanes' WebKit runs, and a lock wait is not a refusal.
- **GR-1**, both engines on `544f552aa` (`r2c-chromium-type-k2b-k2c.json`,
  `r2c-webkit-type-k2b-k2c.json`). All five readers (`sm` Button, Badge `sm`, menu label, menu
  shortcut, caption) read the same in every cell:
  - base, under a mouse: 12.03 at 320, 12.18 at 390, 12.97 at 767;
  - cure, under a mouse: 14 at 320, 390 and 767;
  - both trees: 12.97 at 768 and 14.38 at 1440 under a mouse;
  - both trees, under touch: 14 at 320 to 768 and 14.38 at 1440, with `(pointer: coarse)` true in
    every touch cell and false in every mouse cell.

  The block sits after `sizing.css` in `tokens.css`'s import order. `scale.css` is the one reader
  of `--type-caption-floor`, so there is no new public name. A `-sm` box under a mouse is
  `--control-h-sm`, 36 px, so 14 px text fits it.
- **The stack** on `544f552aa` (`r2c-stack.txt`; row hashes as LANDING gives them):
  - GM-12 does not apply as a whole. Its `run.css` and README parts reverse on the base. On the
    cure its `run.css` part no longer reverses, because the cure's reduced-motion hunk sits beside
    it, which LANDING says.
  - M-26 and the touch-press row reverse on both trees.
  - The dwell fold applies on both. Both orders, the patches then the fold and the fold then the
    patches, give the same tree, and `DOCK_SEAT_ATTR` is intact in `constants.ts`. The fold touches
    neither the mark nor the seat attribute.
- **Sites.** I re-read every dock in the sites that could hold a current item in a plain wrapper:
  atlas `u/rc4-atlas`, sci `u/rc4-sci`, value.js, keyframes.js, fourier-analysis and daraksha at
  `origin/master`, gaggle `site-r-w6`, Home Assistant `hassos/master`, Gregg's working tree. In
  every dock the current item is one of:
  - a `DockControl` (Home Assistant's `dock_parts.ts`, gaggle's shell tabs in a `TransitionGroup`,
    Gregg's group, value.js);
  - a menu row outside every declared seat (fourier's `DropdownMenuItem`);
  - outside the dock (sci's hero RouterLink sits in the caption, keyframes' current stop sits above
    its dock).

  SITES' table holds. Gregg is on glass 11.1.0 with the `--text-label` floor at `style.css:110`.
- **Laws:** the register lint finds nothing in ROOT, LANDING, SITES, critique.md or either patch.
  There are no ids in the patches' `src` comments. The letters carry no internal ids and are signed
  "Thanks,\nMike". Every build, unit and browser run went through `~/.claude/guard/guarded`:
  WebKit with `--exclusive webkit`, single unit files with `--light`, vitest with
  `--maxWorkers=2`, one browser per probe run and a context per cell, each closed in a `finally`
  (`critic/readings/r2c-chain.log`). No run was refused or stopped. The guard warned that the
  zone leak is armed, which is a warning only. The zone read 15.83M at 04:32, close to the 16M
  line, so the next round's runs may be refused until the Mac reboots.

### Deletions

I deleted my trees as soon as their readings were taken, each with a line in
`~/.dev-logs/disk-reclaim/DELETED.tsv`:
- `trees/k2s1` and `trees/k2s2`, the stack's two orders, at 04:07;
- `trees/k2f`, the cure with the observer fix, at 04:10;
- `trees/k2c` at 04:32 and `trees/k2b` at 04:33.

Each was 28 or 29 MB. `tools/tree.sh`, `tools/slim/build.sh`, the two patches and
`critic/r2/observe-fix.diff` remake them.
