# The corners and surfaces lane for 11.4.0: the critic

## Round 1

Critic seat, round 1, `claude-opus-5-5` (asserted from its own system identity), written
at 04:20 EST on 2026-12-16 (stamp from `date`).

**Verdict: does not hold.** Six items block:

1. The cure deletes `--card-cast-rung`, a name glass's own 11.2.1 changelog gave sites as a hook, in a minor.
2. `.glass-card` now drops its shadow on focus.
3. R-21's gate line "every `backdrop-filter` is `none`" is false for the deep rung, the veil and every primary Button.
4. The new G-5 comment says the perimeter ink holds 3:1, which the lane's own reading contradicts. The 55 % edge that replaces it is an unnamed second ink written four times.
5. The invitation's letter has no line that keeps pills.
6. The tracker's letter was written unread, though its deployed stylesheet can be read.

What holds:

- The stack, the cure and the rows reproduce byte for byte.
- The corner census, the Chip shapes, the theme and bar cells, the seated cells and one outer layer on the witnessed surfaces hold as LANDING says.
- The dock files are untouched.

Every probe finding below reads the same in Chromium and in Playwright's WebKit build.

### What I read

- **Lane records, read whole:** LANDING.md, ROOT.md, CHANGELOG-11.4.0.md, MIGRATION-11.4.0.md and SITES.md.
- **`cure.patch`, read whole:** 2,065 lines, 54 files, and the 13 rows.
- **The witness tools:** `tools/witness.mjs`, `judge.py`, `build.sh`, `serve.mjs` and the harness pages.
- **Readings:** the cells, census and unit JSONs.
- **`owner-95-1215/VEHICLES.md`:** §1 (with §1.3's shape test), the §2 rows the brief names, §4 lane 2, §5 and §7.
- **`BM.md:35`:** the release rule.
- **v11.3.0's `CHANGELOG.md`:** the 11.2.1 section, lines 712 to 730.
- **The sibling lane's `wcag-1131/critique.md`:** round 1.

**Consumers**, each read from its origin line:

- value.js `b447e4304`, `demo/app/embed/EmbedPicker.vue:110-114`
- fourier `8fa418825`, where `GalleryDraftsSection.vue:28` names the hook in a comment only
- Home Assistant `hassos/master` `0ffb9a396`: `tiles/chip.ts`, `capsule.ts:57` and the icon chips
- atlas `u/lv-atlas` `d581ebb85` (the brief's `.u-build/lv-atlas` does not exist) and sci-report `bbcbd503d`
- keyframes.js `fae4b7c45`
- daraksha `33b37e70c`
- gaggle `origin/site-redesign` `15780887e`
- slides `a1712668c`
- the invitation `5f77d4399`

I searched every one for `--card-cast-rung`, `--card-cast:`, the under-shadow tokens, `--radius-dialog` and `--radius-tooltip`. Only value.js's embed sets the removed name, and fourier's comment mentions it. The tracker's source folder is refused to this process too. I read its deployed stylesheet instead: `https://tracker.wedding.babb.dev/assets/index-cyhE-IBF.css`, one read-only fetch at 04:19, since deleted.

### What I ran

- **Tree.** `trees/critic` is a `git archive` of v11.3.0 without `docs/`, made its own git root, with `node_modules` linked to the main checkout.
- **Stack.** I applied these in order, each cleanly:
  - rows-1140 (18:07:54)
  - BM-3 without `carousel/styles.css` (18:22:40)
  - BM-5 (00:44:09)
  - BM-6 (00:22:16)

  The result is tree `a8e52417`, the seat's stack tree.
- **Cure and rows.** `cure.patch` gives `f33fd5ec`, the seat's cure tree. The 13 rows applied in order give the same tree.
- **Gate.**
  - I applied the stack, then `wcag-1131/cure.patch` (02:40:24), then `mix-crash-1131/rows/01-dock-edge-mix-warning.patch` as it stands now (03:18:52), then the cure. All four applied cleanly.
  - The result differs from the seat's gate only in `CHANGELOG.md` and `src/components/dock/README.md`, the mix-crash row's own files.
- **Unit JSONs.** I compared the seat's three unit JSONs. The stack and the cure fail the same 43 items; the gate adds the token-graph alias cycle LANDING names. I did not repeat the unit run.
- **Declared properties.** I diffed every custom property declared in `src` between the stack and the cure:
  - Removed: `--card-cast-rung`.
  - Added: `--radius-mark` and `--radius-surface`.
- **Probe builds.** Three harness-only demo builds (v11.3.0, the stack, the cure), each under `guarded`, with one page of cells the seat's harness does not carry:
  - Card `deep`
  - Card `surface="veil"`
  - Surface `tier="floating" deep`
  - Button primary and secondary
  - a `.glass-card` holding a button
  - a selectable Card
  - a Card under value.js's embed rule, copied verbatim
  - a Card carrying the 11.2.1 changelog's `--card-cast-rung` focus rule
  - an xs removable Chip
- **Probe runs.**
  - **Chromium headless:** light and dark, shipped, `data-glass="opaque"` on `<html>`, and emulated reduced transparency. Keyboard focus on three cells.
  - **Playwright WebKit**, under `--exclusive webkit`: v11.3.0 and the cure, light and dark, shipped and opaque. It waited on the lock from 04:14 and ran after 04:19.
  - Both used one browser, a context per view, and everything closed in `finally`.

### Blocking

**B1. `--card-cast-rung` is removed in a minor.**

The name has been the Card's cast leg since 11.1.0 (`card/styles.css:77-80` there). In 11.2.1, glass's changelog told sites to keep a Card's focus lift with it (v11.3.0 `CHANGELOG.md:716-727`):

```css
.my-card:has(.my-open:focus-visible) {
    --card-cast-rung: var(--glass-shadow-floating);
}
```

- **The deletion.** The cure deletes the name, the only declared property it removes, and MIGRATION:37 says "removed". `BM.md:35` puts a removed public name in a major, and VEHICLES §1 rests this step's minor on "No rule behind a public name is deleted".
- **Probe.** With that rule on a Card and its button focused:

  | | Rest | Focus |
  |---|---|---|
  | v11.3.0 | `0 4px 20px` 12 % | lifts to `0 8px 24px` 14 % |
  | cure | `0 4px 20px` 12 % | stays at `0 4px 20px` 12 % |

  The same holds in light and dark, in both engines. A site that followed glass's advice loses its lift without a sign.
- **value.js's letter is wrong as well.**
  - The embed sets `--card-cast-rung: none` beside `--shadow-card: var(--shadow-sm)`. On v11.3.0 the `none` inside the cast list makes the whole `box-shadow` invalid at computed-value time, so the embed's cards draw no rim and no shadow (probe: `none`, both engines).
  - On the cure they draw the rim and `0 2px 8px` 6 %.
  - So "still gives the small one" and "that line does nothing now" both misdescribe it: the embed gains a cast it has never drawn.
- **Cure.** Keep the name as the Card's one shadow leg:
  - `--card-cast-rung: var(--shadow-card)`
  - `--card-cast: var(--glass-material-rim), var(--card-cast-rung)`

  The 11.2.1 rule then lifts as published, `--shadow-card` keeps its meaning, and the cast stays one outer layer. value.js's embed keeps drawing nothing, as today.
- **Records to fix:**
  - MIGRATION's row and the CHANGELOG's "`--card-cast-rung` is removed".
  - The value.js letter: the embed's `none` is what leaves its cards bare. Dropping it, the cards draw the rim and the small shadow.

**B2. `.glass-card` drops its shadow when something in it takes focus.**

- **The rules.** `glass/surfaces.css:19` sets the rest rung to `--card-focus-shadow: var(--shadow-card)`. `:53` sets the `:has(:focus-visible)` rung to `var(--shadow-md)`.
- **The change.** The cure re-points `--shadow-card` to `--glass-shadow-resting` (`--shadow-lg`, `0 4px 20px` 12 %) and leaves the focus rung at `--shadow-md` (`0 4px 16px` 8 %).
- **Probe, both engines, light and dark.** v11.3.0 and the stack draw `0 4px 16px` 8 % at rest and on focus. The cure draws 20 px at 12 % at rest and 16 px at 8 % on focus: focus lowers the card, the inverse of the rung's stated job, and it switches at once (the rule says "no transition").
- **Public.** `README.md:228` documents `.glass-card` as a public convenience class.
- **Cure.** Point the focus rung one tier up (`var(--glass-shadow-floating)`), or drop both rungs together. Add a focused `.glass-card` to the shadow witness.

**B3. R-21's "every `backdrop-filter` is `none`" holds only on the surfaces the harness carries.**

- **Why the switch misses them.** `.glass-deep` re-declares all five `--glass-blur-*` tokens at its own element (`glass/deep.css`), and a veil plate computes `--veil-clarity` from radius times level (`glass/surface-axis.css:60-75`). So the root's `none` never reaches them.
- **Probe, both engines, light and dark.** Under `data-glass="opaque"` on `<html>` these compute `blur(0px) saturate(1.5)` to `saturate(1.8)`:
  - Card `deep`
  - Card `surface="veil"`
  - Surface `deep`
  - every primary Button (`Button.vue:132` adds `glass-deep`)
- **The paint.** Their plates match reduced transparency, so nothing shows. But each keeps a live backdrop pass and stays a backdrop root. 11.2.1 set the house rule: "A glass surface at level 0 samples no backdrop" (v11.3.0 `CHANGELOG.md:728`).
- **The gap in the witness.** `tools/harness/pages/surfaces.vue` carries none of the four, so the line was read on Card, the overlays and Toast. LANDING:96, the CHANGELOG ("no surface keeps a backdrop blur at all") and the reply to atlas generalise from those.
- **Cure.** Either:
  - let the switch reach the deep rung and the veil, with one `:where(:root[data-glass="opaque"])` twin as for the other five brackets, or
  - narrow LANDING, the CHANGELOG and MIGRATION to what holds, and say the deep rung and the veil keep a zero-radius pass.

  In either case the witness adds the four cells.

**B4. The perimeter-ink comment is false by the lane's own reading, and the 55 % edge sits outside the ink register.**

- **The comment.** The new lines above `--border` (`color-radius.css`, cure.patch:1455-1457) say a control's own edge is `--ink-perimeter` at 3:1.
- **The lane's own readings contradict it:**
  - The seated field read 0.48 at 2.82 to 2.93:1 on the light Popover plate (LANDING:47; `readings/probe-cure-chromium.json`, `contrast.field.ratio` 2.82).
  - The cure's own field comment (`_shared/field/control.css`) says the perimeter rung "falls under it on a glass plate".
- **The G-5 premise.** VEHICLES G-5 closed as "no change" because checkbox, radio and switch "already draw theirs at 3:1" in that ink. On a light glass plate, by this reading, they do not. The sibling critique found G-1's perimeter edge under 3:1 on a light glass Card too.
- **The lane's fix is a literal.** It writes `color-mix(in oklab, var(--foreground) 55%, transparent)` three more times:
  - the seated field in `control.css`
  - two seated rules in `control-surfaces.css`

  These sit beside the selected toggle item's existing copy. The ink register in the same token file says the control perimeter is "GAP-INDEPENDENT — always 0.48" and calls a second colour-valued ink a second colour system. This is a second rung, unnamed, in four copies.
- **Cure at the root:**
  - Name the rung once beside `--ink-perimeter` (or move the perimeter rung where a glass plate needs it), and read it in the four places.
  - Make the G-5 comment say what holds.
  - Give the checkbox, radio and switch reading on a glass plate, with its numbers, to the WCAG lane, or record it here. It predates the lane, but the lane's new comment asserts the opposite.

**B5. The invitation's letter has no line that keeps pills.**

The brief asks each site's letter for "the one line that keeps pills". The invitation's (SITES.md:135-146) offers `--radius-surface: 1.75rem;` and `--radius-control: 1.125rem;`. It never gives `--radius-control: var(--radius-pill);`, though its buttons, tabs and one-line inputs leave the pill.

**B6. The tracker's letter was written unread.**

- **It can be read.** The record says macOS refused the source folder, but the deployed stylesheet can be read.
- **What it shows:**
  - It bundles a glass from before 11.2.1: it still carries `.card:has(:focus-visible){--card-cast-rung:var(--glass-shadow-floating)}`.
  - Its dialog reads `--radius-3xl` directly.
  - Its own `:root` sets `--radius-card: var(--radius-3xl)` beside its `--hq-*` tokens.
- **What 11.4.0 does to it.** Its cards stay at 24 px while its dialogs, sheets, popovers, hints and toasts go to 10. The generic letter says only "if the tracker sets its own `--radius-card`".
- **Cure.** Write its letter from that reading: cards keep 24, the rest go to 10, `--radius-surface: var(--radius-3xl);` keeps them together, and the pills line. Put its version in the table.

### Held

- The stack and the cure trees, and the 13 rows composing to the cure.
- The gate re-applies over the current mix-crash row with no change to this lane's files.
- The stack and the cure fail the same unit items.
- R-6's three roles and their aliases.
- R-2: the Chip's new `rounded` default.
  - `shape="pill"` keeps `--radius-pill` by its own class. Home Assistant's `chipAttrs("pill", …)` gets `glass-chip--pill` and stays 16 px.
  - The icon chips go to the control rung, which §1.3 places as a look.
  - The xs removable Chip draws 6 px with its remove button inheriting it (v11.3.0: 16 px and 50 %).
- **The new public names:** `--radius-mark`, `--radius-surface`, `shape="rounded"`, `data-glass="opaque"` and `data-seats`. Each is one the brief allows (§1, R-21, and R-25's "an attribute name of its own").
- **The opaque switch's five twin brackets:**
  - They rank as their media brackets do.
  - The root and body paint what they painted.
  - The switch on a `<div>` is inert.
  - The witnessed surfaces match reduced transparency in background and rim.
- **One outer layer** on every witnessed surface, and on all ten of my cells at rest in both engines (v11.3.0: one to three, and none on the embed).
- **The coarse bar cell.** A wide strip under a coarse pointer reads 6 px on the cure, against 26 on v11.3.0, and the bar arm keeps its height.
- **The dock.** No dock file changes. The dock's triggers and seats carry none of the seated classes, so the seating rules do not reach them. The reach cell reads the dock seats unchanged at 20 px.
- **The seated indicator** outranks the WCAG lane's resting indicator edge by specificity in the gate, (0,4,0) against (0,3,0), whatever the order.
- **G-6** rides the WCAG lane's `--destructive`, as the brief allows.
- **The register lint** is clean on every record file and on the added lines.

### Notes

- **Mix-crash time.** LANDING records the mix-crash row at 01:34:32; the file now stands at 03:18:52. The cure applies over it, and the gate differs only in that row's own two files, so the readings stand. Update the line.
- **Moving gate base.** The WCAG lane's round 1 does not hold (five items, 03:52), so the gate base will move. Re-apply on its next patch.
- **Selectable Card focus.** On focus it draws two outer layers: the cast and its `0 0 8px` focus glow. The shadow witness reads rest only. Say whether a focus glow counts.
- **Seated Slider.** `judge.py` reads the seated Slider but does not judge it. It holds: no backdrop, no shadow.
- **Redundant rule.** The seated selected-toggle rule in `control-surfaces.css` repeats what the seated block rule already sets.
- **Ids in rewritten lines.** Lines the cure rewrote keep ids in src comments: "(U/B7 G1-7)" in `theme/radius.css`, "[2026-09-22 · O-23 L-6" in `overlay-plate.css`, and "F48" and "§L6" in DESIGN.md. Strip them while there.
- **DESIGN.md.** Its `--radius-dialog` row names the Dialog, which reads `--radius-surface`.
- **Runtime toggle.** `data-glass` set at load is what the brief asks for. A site that flips it while the page is open gets an instant change, since nothing tweens `--glass-level` on surfaces.
- **Atlas path.** The brief's atlas path is absent. The seat's choice of `u/lv-atlas` is the line BM-6 read.
- **My tree.** `trees/critic` (42 MB) was removed at 04:22 and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Its readings are the figures quoted above.

## Round 2

Critic seat, round 2, `claude-opus-5-5` (asserted from its own system identity), written
at 06:19 EST on 2026-12-16 (stamp from `date`).

**Verdict: does not hold.** Four items block. None is a defect in the default paint; all four are claims the record makes to the owner and to the sites that the readings contradict.

1. The one line offered to keep pills does not keep them, and it inverts a menu row against its plate.
2. The Home Assistant letter says its dialogs and sheets keep 24 px. They go to 10.
3. The keyframes.js letter misses the split its critical line causes: cards stay 16 while dialogs and hints go to 10.
4. The tracker letter gets three values wrong, one of them inverted.

Every reading below is the same in Chromium and in Playwright's WebKit build (0 differences over 30 cells and 26 corners each), and in dark as in light.

### What I read

- LANDING.md, ROOT.md, round 1 of this file, CHANGELOG-11.4.0.md, MIGRATION-11.4.0.md, SITES.md and `cure.patch` (2170 lines, 56 files), whole. The 13 rows, `owner-95-1215/VEHICLES.md` (§1.1 to §1.5, the R rows, §4 lane 2, §5, §7), the tools the seat built with, and `readings/r2-judge-chromium.md` and `r2-judge-webkit.md`.
- The cure's source for every corner and shadow it moves: `theme/radius.css`, `overlay-plate.css`, the button, toggle-group, segmented, control, control-surfaces, glass-capsule, glass-chip, a11y-fallback, deep, dialog, sheet, focus-veil, surface-axis, card, surfaces, ladder, ladder-undershadow, glass-fx, shadow and base stylesheets, and `Card.vue`, `DockTrigger.vue`, the dock's `adaptive-legibility.css` and `triggers.css`.
- Each site at the ref SITES.md names, read-only: `sci-report` `origin/master` `bbcbd503`, `atlas` `u/lv-atlas`, `hassio-config` `hassos/master` (`frontend/src/tiles/css/sheet.css`, `plate.css`, `tiles/sheet.ts`), `value.js`, `keyframes.js` (`scripts/build/vite/critical-css.ts`, its Dialog, Tooltip, menu, Popover, Select and Toast imports), `fourier-analysis`, `daraksha`, `gaggle` `origin/site-redesign`, `slides` `origin/main`, the invitation's `wedding` `master`. The tracker's deployed stylesheet `https://tracker.wedding.babb.dev/assets/index-cyhE-IBF.css`, one read-only fetch at 06:15, deleted after.

### What I ran

- **Tree.** `trees/critic2`: `git archive v11.3.0` without `docs/` (with `tests/docs/`, which a bare `docs/*` exclude also drops), made its own git root, `node_modules` linked to the main checkout. Branches built from the record:
  - master, tree `d095578`, the seat's.
  - stack: rows-1140, BM-3 without `carousel/styles.css`, BM-5, BM-6, each applied cleanly; tree `a8e5241`, the seat's.
  - cure: `cure.patch` over the stack, tree `813a8f6`, the seat's. `git diff stack cure` equals `cure.patch` byte for byte: 56 files, +545 −491.
  - rows: the 13 rows over the stack, tree `813a8f6`, the same as the cure.
  - gate: wcag-1131 and the mix-crash row over the cure, tree `e2b8706`, the seat's gate3.
- **File times** match LANDING: rows-1140 Dec 15 18:07:54, BM-3 18:22:40, BM-5 Dec 16 00:44:09, BM-6 00:22:16, mix-crash 03:18:52, the cure 04:40:19, wcag-1131 05:30:11.
- **Builds.** A demo build of master and of the cure, each through `guarded --timeout 30`; both built, with only lightningcss's `::highlight` warnings.
- **Probe.** One page with Buttons xs to lg and icon, a ToggleGroup, SegmentedTabs, an Input, a Textarea, a Select trigger, a Chip, a Badge, a `.glass-well`, a Card, and one overlay a cell. Modes:
  - plain;
  - `pill`: `--radius-control: var(--radius-pill)` inline on `<html>`, the line every letter gives;
  - `kf`: keyframes' unlayered critical `:root { --radius-pill: 1rem; --radius-card: 1rem; }`;
  - `ha`: Home Assistant's `[data-slot="dialog-content"].sheet { --radius-ctx: var(--radius-3xl); }`, with class `sheet` on DialogContent and SheetContent.

  30 cells at 1440 fine and 390 coarse, a context each, one browser a run, closed in a `finally`, Reduce Motion on. Chromium through `guarded`, WebKit through `guarded --exclusive webkit`, light; then 10 cells in Chromium dark. The harness and the JSON are in `readings/critic-r2/`. My probe's selectors missed the DataTable sort button and the checkbox, so for those two I rely on the seat's census.
- **Readings, v11.3.0 → cure (corner / height, px; both engines):**

  | Part | v11.3.0 | cure | cure + the pill line |
  | --- | --- | --- | --- |
  | Button xs, sm, md, lg (1440) | 14/28, 18/36, 20/40, 22/44 | 6 | 16 each |
  | icon Button, ToggleGroup item (1440) | 20/40 | 6 | 16/40 |
  | Button md, lg (390 coarse) | 30/44, 33/44 (a stadium) | 6/44 | 16/44 |
  | tab indicator (390 coarse) | 22/44 | 6/44 | 16/44 |
  | Input, Select trigger, Textarea, Chip | 16 | 6 | 16 |
  | Badge | 16/28 (a stadium) | 4 | 4 |
  | `.glass-well` | 6 | 6 | 16 |
  | Dialog close | 50 % on 44 (a circle) | 6 | 16/44 |
  | menu row in its menu | 10 in 16 | 6 in 10 | 16 in 10 |
  | Select option | 12 | 6 | 6 |
  | Card, Popover, menu, Select list, Toast | 16 | 10 | 10 |
  | Dialog, Sheet | 24 | 10 | 10 |
  | hint | 12 | 10 | 10 |

  Under `kf`, the cure draws the Card, Popover, menu, Select list and Toast at 16 (option 12), and the Dialog, Sheet and hint at 10. Under `ha`, the cure's Dialog computes `--radius-ctx: .625rem` and draws 10, and the Sheet 10. The class was on the element: WebKit light and Chromium dark both read it, and the inline `--radius-ctx: var(--radius-surface)` beside it. v11.3.0 drew 24 for both, from its own inline `var(--radius-3xl)`.

### Blocking

**B1. The pill line does not keep pills, and it inverts a menu row.**

- **The claim.** LANDING.md:5 takes Q2's default as "keeps pills with one line, `--radius-control: var(--radius-pill);`". CHANGELOG-11.4.0.md:5 ends "controls round to 16 px, a full pill up to 32 px tall, as before". The invitation's letter (SITES.md:143) says "To keep them as pills" and the tracker's (SITES.md:158) "To keep the controls as pills". VEHICLES §1.4 says a site "wants its stadium back" with this line.
- **What it does.** It sets every control to 16 px. That is a pill only up to 32 px. The default Button is 40, the large 44, the icon Button and a ToggleGroup item 40, and every Button and tab under a touch pointer 44. v11.3.0 drew all of these as stadiums (half their height: 20, 22, 30, 33). With the line they are 16-px rounded rectangles, in both engines. "As before" holds only for the xs Button and the fields, which were 16.
- **What else it moves.**
  - A menu row goes to 16 inside a 10-px menu, an inner corner rounder than its plate. DESIGN.md's concentric law (`max(floor, ctx − inset)`) forbids that. v11.3.0 drew 10 in 16, and the cure draws 6 in 10.
  - The Dialog's close button was a circle and becomes 16 on 44.
  - `.glass-well` was 6 in 11.3 and becomes 16.
  - The Toast's action button reads `rounded-button`, now the control corner: 10 in 11.3, 6 on the cure, 16 with the line. It is not probed, and no list names it.
- **Cure.**
  - Words: say what the line does, as MIGRATION's row 13 already does ("rounds every control to 16 px, a full pill up to 32 px tall"). Strike "as before", "as pills" and "keeps pills" from CHANGELOG, LANDING and the two letters.
  - The owner: put to him that Q2's default as he was given it cannot be met by one line on this canon. A 40-px Button gets 16 px back, not its stadium. He can take "rounder" as the one-line return, or ask for a second line, for example `--radius-control: var(--radius-stadium)` with the fields and the Textarea bounded at the pill rung.
  - Code: either way, a menu row must not round past its plate. Bound it by the relay, `min(var(--radius-control), max(var(--radius-floor), var(--radius-ctx) - var(--radius-inset)))`, so the documented line cannot invert it.

**B2. The Home Assistant letter is false about its dialogs and sheets.**

- **The claim.** SITES.md:121: "the sheet sets its relay to the same (`sheet.css:20`), so they keep 24 px while those lines stand".
- **What happens.** `frontend/src/tiles/css/sheet.css:18-20` sets `--radius-ctx: var(--radius-3xl)` on `[data-slot="dialog-content"].sheet`. DialogContent writes `--radius-ctx` inline, and an inline declaration beats any stylesheet rule. Since 11.2.0 that inline value was `var(--radius-3xl)`, so the site's line has done nothing and the 24 came from glass. On the cure the inline value is `var(--radius-surface)`: its confirm dialogs draw 10. SheetContent, its phone sheet, writes the same inline value and does not match the selector anyway: 10. Measured in both engines.
- **Cure.** Rewrite the paragraph:
  - The tiles keep 24 (`plate.css:18` sets `--radius-card`, which they read).
  - Dialogs and phone sheets go from 24 to 10.
  - `--radius-surface: var(--radius-3xl);` on the root, or on `.sheet` and the sheet content, keeps them at 24.
  - The `sheet.css` relay line has done nothing since 11.2.0 and can go.

  Fix the table row (SITES.md:14) to match.

**B3. The keyframes.js letter misses the split.**

- **The claim.** SITES.md:65: "The card line keeps your cards at 16 px while it stands; drop it, or set it to `0.625rem`, to take the new 10."
- **What happens.** keyframes' critical line (`scripts/build/vite/critical-css.ts:57-58`) is unlayered and stays after load. Under it the cure draws cards, popovers, menus, the Select list and toasts at 16, since the overlay plate reads `--radius-card` (`overlay-plate.css:64`). Its dialogs and sheets go to 10, and its hints from 12 to 10. keyframes mounts Dialogs (`demo/app/dock/menu/KeyboardShortcutsModal.vue:321`, `MbabbMenu.vue:338`), hints, menus, a Popover, Selects and toasts. On 11.1.0 its Dialog drew the card's 16, since there was no inline relay before 11.2.0. So 11.4.0 puts its dialogs at 10 over 16-px cards. This is round 1's B6, at another site.
- **Cure.** Name the split, and give `--radius-surface: 1rem;` in place of the card line to keep every surface at 16, or dropping the card line to take 10 everywhere.

**B4. The tracker letter gets three values wrong.**

- **Its popovers today.** SITES.md:154 says "its popovers, menus and hints 12". In the deployed stylesheet, the tracker's `:root { … --radius-card: var(--radius-3xl) }` is unlayered, and its bundled glass's `.glass-overlay-plate` sets `--radius-ctx: var(--radius-card)`, which `.glass-floating` paints. So its popovers, menus and Select lists are 24 today. Only hints, which read `--radius-panel`, are 12.
- **Its popovers on 11.4.0.** SITES.md:156 says "popovers, menus, the Select's list and hints go from 12 to 10". The cure's plate still reads `--radius-card` (`overlay-plate.css:64`), so they stay at 24, as the `kf` cells show at 16. Only hints go from 12 to 10, and dialogs and sheets from 24 to 10.
- **Which is rounder.** SITES.md:156: "A dialog over a card would then be the rounder of the two." The dialog is 10 and the card 24, so the card is the rounder.
- **Cure.** Rewrite the two sentences from these readings. The keep-together line (`--radius-surface: var(--radius-3xl);`, the card line can go) holds as written. Drop "as pills" (B1).

### Held

- **Reproduction.** The stack, the cure, the rows and the gate reproduce the seat's trees.
- **Semver.** From the stack to the cure the declared custom properties gain `--radius-mark` and `--radius-surface` and lose none. `--card-cast-rung` stays, with its new meaning in MIGRATION's row 37. The Chip's `rounded` comes from the shape keys and type-checks. The under-shadow tokens stay, read only by the liquid fill now, as MIGRATION's row 41 says.
- **Round 1's six items** are taken up as LANDING says. B5's and B6's letters exist; B6's carries the errors in B4 above.
- **The default corners.** The cure's corners match the CHANGELOG's lists in both engines and both schemes, at 1440 and 390, as in the table above.
- **The opaque reach.** `glass/deep.css` is imported at `glass.css:188`, after `surface-axis.css` at `:160`. Its `:where(:root[data-glass="opaque"]) :is(.glass-deep, [data-surface="veil"])` weighs (0,1,0), as the veil's own `[data-surface="veil"]` does, so it wins by order. The seat's cells read no backdrop on the deep rung, the veil or the primary Button.
- **Seated controls.** I did not measure the inks again. The seat's WebKit judge reads every seated field, trigger, indicator, toggle, checkbox, radio and switch at 3.41 or more in light and 4.68 or more in dark, at 1440 and 390, in the dock and the Popover.
- **The dock.** No file under `src/components/dock` is in the patch. The dock's triggers carry no seated class (`DockTrigger.vue:89-96`). The active DockControl's `[aria-pressed="true"]` rule paints `--dock-active-shadow`, so floating's lost ring does not reach it.
- **Shadows at the sites.**
  - daraksha (`--shadow-card: none`, `--glass-shadow-resting: none`, `src/styles.css:36-37`) and value.js's embed compose a list with `none` in it on 11.1.x and on the cure alike. Such a list is invalid, so their Cards drew no shadow and no rim before and draw none now. The cure's own comment gives the spelling that keeps the rim (`--shadow-card: 0 0 #0000`).
  - slides re-points the tier shadows (`deck.css:190-192`), as its letter says.
  - The atlas repository's under-shadow lines are named in its letter with their replacement.
- **The fourier, value.js, gaggle, atlas and daraksha letters'** corner values match the readings.
- **The register lint** is clean on SITES.md, CHANGELOG, MIGRATION and LANDING, and on what I add here.

### Notes

- **Opaque, two leftovers.** The CHANGELOG says "nothing outside a dock keeps a backdrop blur". Two things do:
  - `dialog.glass-top-layer::backdrop` (`animations.css:339-353`) keeps `blur(var(--top-layer-backdrop-blur, 7px))` under the switch. No shipped component and no site uses `.glass-top-layer`; only value.js's bench sheets mention it.
  - The Toast's vaporize exit (`dissolve.css:69`) runs `blur(0px) saturate(…)` while it leaves.

  One twin rule, or a narrower sentence.
- **README.** On the cure, `README.md:255` still calls the under-shadow tokens "the soft cast under a glass surface". Point it at the liquid fill, as MIGRATION does.
- **The invitation.** Its letter lists cards and toasts at 28. Popovers, menus and the Select list also read `--radius-card`, so they stay at 28 too.
- **Guards that do not bite.** The focus and bar cells hold on v11.3.0 (`r2-judge-chromium.md`). They are regression guards, not witnesses of the change. Label them so.
- **Coarse heights.** At 390 coarse, the icon Button, the ToggleGroup item, the Input and the Select trigger measure 60 on v11.3.0 and 50 on the cure, and the Textarea 86 and 80. The cure patch carries no height line, so this comes from the stack. I did not build the stack to confirm.
- **An id left in.** DESIGN.md's added line keeps "(§L6)", which round 1 asked to strip.
- **Atlas path.** `~/Programming/.u-build/lv-atlas` is still absent. The record's `u/lv-atlas` is the line read.
- **My tree.** `trees/critic2` (40 MB, two demo builds included) was removed at 06:18 and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The harness and its JSON stay in `readings/critic-r2/`.

## Round 3

Critic seat, round 3, `claude-opus-5-5` (asserted from its own system identity), written at 07:52 EST on 2026-12-16 (stamp from `date`).

**Verdict: holds after one fix.** One item blocks. Round 2's four items are cured, and the cure holds in both engines, light and dark, at 1440 and 390, with Reduce Motion on.

1. A Select's option does not follow the list-row law the cure gives menu and Command rows. Under the three-token theme at 4 px it draws 0 px, under the floor. Under `--radius-control: 2px` it draws 6 px over 2 px controls. A one-line bound cures it, measured in both engines.

### What I read

- LANDING.md, ROOT.md, CHANGELOG-11.4.0.md, MIGRATION-11.4.0.md, SITES.md, rounds 1 and 2 of this file, and `cure.patch` (2194 lines, 56 files, sha256 `2281d97e`, Dec 16 07:15:18), whole. The 13 rows; `owner-95-1215/VEHICLES.md` §1.1 to §1.5, the R and G rows, §4 lane 2, §5 and §7, and its critique's round 3; `tools/classify.js`; `readings/r3-judge-webkit.md`, `r3-sites.md` and `r3-census-chromium.md`; the seat's unit JSONs, `unit-stack-2.json` and `r3-unit-cure-b.json`.
- The cure's source for every corner, shadow and seat it moves, and the rules beside them that it leaves: `overlay-plate.css` (the Select's viewport and option), `utilities/base.css` (the row bound), `command/styles.css`, `_shared/field/control.css`, `utilities/components.css`, `tokens/offsets.css`, `avatar/styles.css`, `card/styles.css`, the dock's `DockControl.vue` and `icon-button.css`.
- Each site at the ref SITES.md names, read-only. I checked the letters' citations at those refs:
  - Home Assistant: `capsule.ts:57` (`chipAttrs("pill")`); the icon chips at `car.ts:118`, `sheet_head.ts:140` and `tile.ts:156`, `:191`; `plate.css:18`, `sheet.css:16-21`, `slide.css:194`, `tokens.css:183`.
  - value.js: `SearchFilterBar.vue:52`, `TagChipSet.vue:18`, `ApiStatusChip.vue:14`, `EasingSpecimenStrip.vue:114`, `GradientEasingEditor.vue:288-289`, `EmbedPicker.vue:111-113`, `foundation.css:544`.
  - keyframes.js: the three `<Chip size="md">` scenes, and `critical-css.ts:57-58`.
  - The rest: daraksha `src/styles.css:37-41` and `portraits/frames.css:26`; the invitation's `admin/style.css:118-121`; fourier `workspace.css:114`; atlas's germination tokens (`vft-tokens.css:89-91`).

  Each says what the letter says it does.
- The patches the cure stacks on, re-read at 07:46: rows-1140, BM-3, BM-5 and BM-6 as round 2 lists them; wcag-1131 `cure.patch` (Dec 16 05:30:11, `9bb9dabe`) and the mix-crash row (03:18:52), unchanged.

### What I ran

- **Tree.** `trees/critic3`: `git archive v11.3.0` without the top-level `docs/`, its own git root, `node_modules` linked to the main checkout.
  - master: tree `d095578`.
  - stack: the four patches, each `--check` clean; tree `a8e5241`.
  - cure: tree `e767414`. `git diff stack cure` equals `cure.patch` byte for byte.
  - rows: the 13 rows in order; tree `e767414`.
  - gate: wcag-1131 and the mix-crash row, each `--check` clean, then `cure.patch` without `--3way`; tree `f401a88`.

  Each tree is the seat's.
- **Semver.** Between stack and cure, the custom properties `--radius-mark` and `--radius-surface` are added and none removed. One class is added, `.glass-chip--pill`, beside the existing `--cell`, `--icon` and `--interactive`, as the shape axis's pill. The attributes `data-glass` and `data-seats` are added, and none removed. Each is one the brief allows (LANDING.md:182).
- **Builds and probe.** Demo builds of master and the cure, then of both again with a Select cell added, and of the cure plus my bound (below). Each through `guarded --timeout 30` or less.
  - The page has rows in the page, in a Card, in an inline Command, in a DropdownMenu, a Popover, a Dialog and a Sheet. It has the Chip at md, xs, sm, lg, pill, a selectable pill and cell; a square Avatar; a Button and an icon Button; and a block that sets `--radius-control: 12px; --radius-surface: 20px` on a subtree.
  - It has a GlassDock with an active, an idle and a tab DockControl, SegmentedTabs and an Input. The Popover holds an Input, SegmentedTabs and a Card with an Input. The Select is opened.
  - Modes:
    - plain;
    - `pill`: `:root { --radius-control: var(--radius-pill) }`;
    - `s24`: surface 24;
    - `s2`: all three tokens at 2;
    - `theme4`: all three at 4, the NC State theme of VEHICLES §1.1;
    - `ctl2`: `--radius-control: 2px` alone;
    - `sub`: the subtree block.
  - 37 cells: plain × 6 overlays at 1440 fine light, at 390 coarse light and at 1440 dark, then the modes. Each cell runs in its own context, with one browser a run, closed in a `finally`, and Reduce Motion on. Chromium ran through `guarded`, WebKit through `guarded --exclusive webkit`.
  - The first WebKit pass ran on the first builds, which had no Select and no `theme4` or `ctl2` style, so those cells read as plain there. The Select and menu cells then ran again in WebKit on the second builds.
  - The harness, the JSON, three short readers (`table.py`, `rows.py`, `outer.py`) and my bound (`option-bound.patch`) are in `readings/critic-r3/`.
- **Unit.** The 9 test files the cure changes, `picker-lane.test.ts`, and the chip, command and menu suites, on the cure plus my bound: 25 files, 249 tests, all pass (`vitest --maxWorkers=2`). The seat's full-suite JSONs give the same 43 failing tests on stack and on the cure. The 2-test difference is the radius suites the cure rewrites.

### Blocking

**B1. The Select's option skips the row law.**

- **The claim.** VEHICLES §1.1: "A theme sets three tokens and reaches every corner"; the NC State theme sets all three to 4. CHANGELOG-11.4.0.md:6 gives a list row the control corner bounded by its plate, "never under the 4 px floor". LANDING.md:225 reads the theme cell as "none off", on the controls page and the surfaces page with a Dialog open. Neither page opens a Select. The seat's census holds an option to the same bound as a row (`tools/classify.js:131-133`).
- **What it does.** The cure bounds `.interactive-item` (`utilities/base.css:224`). The Select's option has its own rule, which wins: `[data-slot="select-viewport"] [role="option"] { border-radius: var(--overlay-option-radius) }`, with `--overlay-option-radius: calc(var(--radius-card) - var(--overlay-viewport-inset))` (`overlay-plate.css:349-351`). The cure edits this file but not that formula. It has no floor and no control bound. Readings (px, the same in Chromium and WebKit):

  | Theme | controls | menu row | Command row | Select option, cure | with the bound |
  | --- | --- | --- | --- | --- | --- |
  | glass's defaults | 6 | 4 | 4 | 6 | 6 |
  | the pill line | 16 | 4 | 4 | 6 | 6 |
  | three tokens at 4 | 4 | 4 | 4 | **0** | 4 |
  | `--radius-control: 2px` | 2 | 2 | 2 | **6** | 2 |

  Under the NC State theme the highlighted option is a square inside a 4-px list, where the menu beside it draws 4. Under a control-only theme the options are three times rounder than every control and every other row. Select is used by Home Assistant, value.js, keyframes.js, fourier and gaggle.
- **Cure.** One declaration and the test that pins it (`readings/critic-r3/option-bound.patch`):

  ```css
  --overlay-option-radius: min(
      var(--radius-control),
      max(
          var(--radius-floor),
          calc(var(--radius-card) - var(--overlay-viewport-inset))
      )
  );
  ```

  `tests/components/select/picker-lane.test.ts:242` matches the old `calc(` text and needs the new form. Measured: 4 and 2 in the two themes, 6 at the defaults and under the pill line, in both engines. The unit run above includes it.

  Another way: drop the option rule and publish `--radius-ctx: var(--radius-card); --radius-inset: var(--overlay-viewport-inset)` on the viewport. The option is an `.interactive-item` row, so it would then read the one law. Either way, add a Select to the theme cell. The defaults do not move, so no letter changes.

### Held

- **Round 2's items.**
  - B1: the words no longer say the line keeps pills, and Q2 goes to the owner. Menu and Command rows are bounded: under the pill line they draw 4 in a 10-px plate, in both engines.
  - B2 to B4: the Home Assistant, keyframes.js and tracker letters now say what the readings show. I checked the Home Assistant and keyframes citations at their refs. I did not refetch the tracker's deployed stylesheet; round 2 read it.
- **Corners, v11.3.0 → cure** (both engines, light and dark, 1440 and 390):
  - The Button and the icon Button go from 20 px (30 under touch) to 6. The Input, Textarea, Select trigger and the Chip's default go from 16 to 6.
  - Card, Command, menu, Popover, Dialog and Sheet plates go to 10.
  - The pill Chip stays 16. The cell Chip is 10.
  - Chip heights are unchanged at every size.
  - The square Avatar reads `--radius-media`, on its identity element.
- **Rows.** 103 row readings an engine: each is `min(control, max(floor, plate − inset))` under the defaults, the pill line, `s24` (6 in 24), `s2` (2), `theme4` and `ctl2`. The exceptions are my Card row, which sits on the Card's edge outside its padding, a harness case; and the Select (B1).
- **One outer shadow (R-26).** Visible outer layers: a Card, the Command and the subtree's Card go from 3 to 1. Buttons and Chips go from 2 to at most 1. Both engines.
- **Seats (R-25).** In the Popover and in the dock, in light and in dark and in both engines:
  - Fields and SegmentedTabs tracks draw no fill and no backdrop.
  - The selected indicator is a 1-px inset edge in the perimeter ink at 0.55.
  - The field inside a Card inside the Popover is seated too.
  - The dock's own seats do not move: the active, idle and tab DockControls read 20 px with no shadow on both builds. The dock root reads 29.3 on both.
- **Consumers.** No site uses `.interactive-item`, `data-seats`, `.glass-dock` as its own class, or a `shadow-card` utility.

### Notes

- **A subtree theme splits the field.** With `--radius-control: 12px` on a subtree, the Input and the Button there go to 12. The Textarea, the tabs and the Card stay at the root's 6 and 10, in both engines. The aliases resolve at the root, and the record claims a theme at the root only. Still, the Input reads `--radius-control` and the Textarea `--radius-field` (`_shared/field/control.css:152`, `:183`). One name for both would keep a form's two fields together.
- **Comments the cure makes false.**
  - `utilities/components.css:16-17` calls `.input-bar`'s corner "the semantic `--radius-control` stadium (= --radius-pill, clamped to half-height)". It is 6 px.
  - `tokens/offsets.css:87-88` gives the option corner as "plate 16 minus inset 4 = 12". It is 6, and with B1's bound the control's.
- **The dock in a seat.** R-25 seats a dock's fields and tabs, so a 6-px Input sits in a stadium dock until the dock-redesign minor. LANDING names what that minor takes.
- **Q2.** The owner's default, pills kept with one line, is still open. LANDING puts three ways to him; the line shipped gives rounder controls, as the CHANGELOG now says.
- **The opaque switch** still changes at once when `data-glass` flips, as rounds 1 and 2 noted.
- **The reach cell.** The seat ran it with motion allowed. My dock cells ran under Reduce Motion and read the same on both builds.
- **My tree.** Removing `trees/critic3` (51 MB: the source, five demo builds of 3.6 MB each, the `node_modules` link) was refused by the permission check at 07:52. It remains, at branch `fix` (the cure plus my bound), with nothing logged as deleted. The seat's `trees/t` and its four `dist-*` builds also remain, as ROOT.md says.
