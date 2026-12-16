
**The mixed `--foreground` cells.** A page whose `--foreground` is
`color-mix(in oklab, var(--site-ink) 90%, var(--site-tint))`, one mix in `:root` and
another in `:root.dark`, light and dark, fine 1280 and coarse 390, on `dist-mix` (the
dock's 03:18 row with the cure). The pill's edge is one level of `color-mix()` over that
mix and `transparent`. Four cells turn the scheme 600 ms after load and are read in the
scheme they turned to. Chromium: 8 cells alive, no crash; the edge reads 4.78 or more in
light and 4.37 or more in dark, page and Card. WebKit 26.5 (the build Playwright 1.61.1
installs): 8 cells alive, no crash; 5.60 or more in light, 4.58 or more in dark.

**G-4 and G-5, read once.** The Select trigger's rim reads 1.43 to 1.66 against the page:
no criterion asks more of a labelled trigger with a chevron, and the cure leaves it alone.
The checkbox's edge (`control-bit__face`) reads 3.06 to 4.17 against the page, at or over
3:1, and no glass control draws its only boundary in `--border` or `--input`. No change.

## Types and units

- `vue-tsc --noEmit -p tsconfig.src.json` on the cure: clean (`logs/unit.cure2.tsc-src.txt`).
  `-p tsconfig.test.json`: the same two errors on v11.3.0 and on the cure, both in
  `tests/components/fourier-field/FourierField.smoke.test.ts`, which imports
  `@mkbabb/glass-ui/fourier-math` by its published name and needs an installed package.
- The whole unit suite, `vitest run --maxWorkers=2`, heavy, on the cure and then on
  v11.3.0 in the same tree (`logs/unit.cure2.full.txt`, `logs/unit.base2.full.txt`):

  | state | files | tests passed | failed | expected to fail | total |
  |---|---|---|---|---|---|
  | v11.3.0 | 380 of 388 | 3,293 | 30 | 5 | 3,328 |
  | cure | 380 of 388 | 3,299 | 30 | 5 | 3,334 |

  The same 30 tests and 2 whole files fail on both (`logs/unit.failing.r2.txt`), and each
  needs what the tree leaves out: `docs/` (gate-register 22, consumer-prose 2,
  ci-sparse-checkout 1, the easing contract's addendum 1, dissolve's motion record 1, and
  the drive-tokens and consumer-paths files, which fail to load), or a built `dist-demo`
  (boot-graph 3). The cure fails nothing v11.3.0 passes; it adds 7 tests and folds one
  row out of §2's table, +6 net. The alias cycle round 1 caused is gone.
- The unit rows on v11.3.0's source (rows 6 and 7 and row 8's test alone,
  `logs/apply-checks.txt`): 12 of the 107 tests in the two files fail there. They are the
  six restated figures for the light red, the four new form rows (the pill's edge and its
  light share, the table's strong rung, the placeholders' inks, the Button's plate ink),
  the light arm of "--destructive clears 4.5:1 as ink on the resting plate", and the
  seated red. The dark arm of that row passes on v11.3.0, since the dark red does not
  move; it holds that it stays put. The form rows pin the CSS text; the figures stand on
  the pixel readings above, not on arithmetic.

## Decisions and findings for the owner

1. **Row 5, the light Dialog's red, reaches past glass.** The token alone (row 4) leaves
   an error line in a light glass Dialog at about 3.4:1 (from 2.3:1; arithmetic on the
   measured plate, `#b9b2aa`), because the scrim makes that plate darker than the page.
   Glass already seats a deeper muted ink there; row 5 seats a red beside it, no lighter
   than that ink, the same way, and it reads 5.4:1 or more in both engines. VEHICLES
   asks for a token, and this is a seat. Because it sits on the Dialog element, it stands
   over a `--destructive` a site sets at its root: the wedding admin's remove-reply
   confirm turns its rose `--alert` plate into glass's deeper red, and Home Assistant's
   light Dialog sheets do the same over its theme. value.js seats its own red on
   `.glass-floating[role="dialog"]`, which outranks the seat. The seat also covers the
   firm plate, where no reading in this record shows a red text that needed it. Row 8's
   seam is the Button's own and cannot carry the error line, so the choice stands as in
   round 1. The other route is one darker token, `oklch(0.41 0.155 27.5)`, which holds on
   the Dialog without a seat (4.6:1 by arithmetic) but darkens every destructive fill to a
   deep crimson. The seat's recommendation: ship row 5. To leave it, drop rows 5 and 7,
   re-measure row 9, drop the last bullet of each block in CHANGELOG-11.3.1.md and SITES.md's
   Dialog paragraph and its wedding and Home Assistant sentences; the Dialog then goes to
   11.4.0's shape lane, which edits `dialog/styles.css` and `surface-axis.css` anyway.
2. **The light glass Sheet, found and not cured.** Under the default scrim over a blank
   page its plate is about `#75726c`: its title reads 3.8 to 3.9:1, an error line 1.5 to
   1.6:1, the pill's edge 2.0 to 2.4:1, the destructive Button's words 2.2 to 3.0:1 and
   the quiet arm's 2.0:1. That is the plate, not the inks. Under the strong scrim every
   reading holds but the error line, 3.9:1 (2.7 on v11.3.0); its cure is a red on the
   sheet's registered carriers, which tween with the scrim's weight, and that is a new
   property. Both are 11.4.0's, for the lane that edits `sheet/styles.css`.
3. **Stacked grounds.** On the tinted ground, a glass Card or Popover sits on a plate on
   the paper. There the error line reads 4.08:1 in the card and 3.78:1 in the popover
   (2.77 and 2.57 on v11.3.0), and the light Button's words hovered on a card read 4.13:1
   in Chromium (4.56 in WebKit; 1.28 and 1.38 on v11.3.0). VEHICLES names the page, the
   card, the resting plate and a site's paper, and on those every reading holds. Clearing
   the stacked card's error line too needs the token at about `oklch(0.44 0.17 27.5)`
   (4.8:1 by arithmetic).
4. **A site's own header rule.** Row 2 colours the header cells by a utility, so a rule a
   site writes on its header cells still wins. atlas's plate table colours its `thead th`
   with `var(--muted-foreground)`, and keeps that ink: about 3.7:1 on a ground like its
   data plate. SITES.md asks atlas to point that rule at the strong ink. Round 1 re-pointed
   the token instead, which reached such rules but made the alias cycle.
5. **The dark Command field.** Its placeholder takes the strong muted rung in both
   schemes. In dark that reads 10:1 on the page (7.5:1 on v11.3.0) and 12:1 in a dark
   Dialog, whose title reads about 15:1, so it stays lighter than the text.
6. **The bright-backdrop plates.** Inside a plate where `@container
   style(--glass-backdrop: light)` lifts the muted ink to the foreground, the table's
   header cells now read the strong rung rather than the lifted ink; the strong rung is
   not lifted. It still clears 4.5:1 on such a plate, which is light; it is a step lighter
   than the foreground there.

## The record

- `rows/`, `cure.patch`, CHANGELOG-11.3.1.md, SITES.md, ROOT.md, this file.
- `tools/`: `tree.sh` (the tree), `lib.sh` (state, build, serve), `builds.sh`, `cells.sh`
  and `wcag-cells.mjs` (the witness), `sweep.sh` and `sweep.mjs` (the edge and ink
  sweeps), `witness-r2.sh` (round 2's witness, one engine after the other), `table.py`
  (the tables above), `pack.sh`, `packs.sh` and `lib.config.ts` (the library build and
  pack), `suite.sh` (the whole unit suite), `rows.py` (cuts the rows),
  `apply-checks.sh`, `tsc-base.sh`, `sites-read.sh` (the sites' census), the harness and
  its Vite config, and `landing.*.md` (this file's two hand-written halves).
- `logs/`: `runs.log` (every state, build, run, refusal and stop, stamped); the cells'
  and sweeps' text and JSON per label, set and engine; `table.r2.md`; the pack readings
  (`lib.*.pack.json`, `lib.bytes.txt`, `lib.delta.txt`, `ratchet-verify.txt`); the unit
  and type logs; `apply-checks.txt`; `sites-read.r2.txt`; `mix-crash.0318.patch`;
  `r1-cure.patch`.
- In round 2 the first witness runs in the two engines were queued together and
  overlapped from 04:32 for about 12 minutes; both were stopped by this seat at 04:43,
  when a harness slot was found to drop the Card's error line, and every state was
  rebuilt and read again one engine at a time from 05:00. The permission check refused
  one removal (`trees/t/dist`, 05:38); it was not retried. No run was refused by the
  guard in round 2.
