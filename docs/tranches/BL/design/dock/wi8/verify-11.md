# W-I.8: the eleventh pass, verified

2026-12-15 14:59. Seat: adversarial verifier of MEASURE-11. Model: claude-opus-5-5 (asserted from its own system identity), in the seat written for Fable; the owner's order of 2026-11-19 puts every seat on Opus. I built nothing, changed no source and staged nothing.

I ran no browser cell. What I ran:
- `harness/s8/codelines.mjs` and `harness/m7/names.mjs` on `v11.1.0`, `v11.2.0-rc.5`, `v11.2.0`, `v11.2.1`, `v11.2.2`, `51be9b238` and `56e443d95`, each under `~/.claude/guard/guarded --light`;
- `shasum`, `tar -t` and the packed `package.json` on the pack;
- read-only `git show`, `git diff`, `git grep` and `git log` on the worktree, and Python over the banked JSON (a leaf-by-leaf diff of plant against tip, the corner and `open5` gaps, face11's rows);
- crops of the strips in the session scratchpad.

Paths starting `logs/` or `harness/` are under `.claude/worktrees/bl/dock/wi8/docs/tranches/BL/design/dock/wi8/measure/`. The strips are in `docs/tranches/BL/design/dock/wi8/fold/`. Branch head `56e443d95`; measured src `51be9b238`.

## Verdict

**NOT READY holds.** The code lines (6,548 against 4,741) and G-16 (111,736 B against 104,297) alone keep the build out, and I recounted both. None of the refutations below turns the build ready. Every one either adds a line to the reds or the unwitnessed, or says a record or a strip states something its own evidence does not show.

What does not hold:
- `:493` is read against a spec ORCH-LINES-10 item 15 ruled stale, and is still named as RU-246's witness.
- Seven GREEN lines stand on witnesses that did not run as their rulings name them, or on plants that cannot bite:
  - G-1's menu hold;
  - the vertical leaving pane;
  - a popover's neighbours;
  - the critic's press cells;
  - the toolbar's edge;
  - the scrolled-run corner and the reopened run;
  - hard cell 1's films.
- RU-240's 11.2.1 rows are recorded as "banked in both engines", but twelve of the browser cells its table names never ran.
- Two owner strips carry labels their frames contradict (q19, q25). q14 has half of question 29's pair. q23's title repeats the error RU-202 corrected in q18's.
- Smaller misstatements: the highest start load, face11's count, 5Y's reading beside the strip's, and `open5`'s WebKit runs.

## Refutations

### 1. `:493` is read against a spec ruled stale (major)

ORCH-LINES-10 item 15 (added 13:26 on 8 December, two hours before part M's first run at 15:31) rules `release-11-0-2.spec.ts:493` stale. 11.2.0's `d853acd8d` moved a static dock's edge to `--glass-border-dock`, so H5's "no later published change behind it" is corrected, `:493` is not an 11.2.x row, and G-14 reads the restated spec by its title. For the redesign, RU-246 cures the folded-end fallback to `--glass-border-floating`, with "a single-knob witness red on the tip and green on the cure".

MEASURE-11 never cites item 15. It cites items 12 to 14 and 16. The record still reads as if item 15 did not exist:
- H5 keeps "an 11.2.x row".
- S4 leaves the question "for the orchestrator to read".
- M2 says "`:493` fails in all four projects ... RU-246's one-level mix is not built".
- The top line's items 11 and 21 name `:493` as RU-246's witness.

The restated test is at v11.3.0's `tests-visual/release-11-0-2.spec.ts:496` ("... its --glass-border-dock a static dock's"). The failing clause H5 reads on both builds ("literal, static dock, t = 0": the static edge reads the dock's own hairline, not the host's literal) is the clause `d853acd8d` changed. So building RU-246 would not turn this `:493` green.

RU-246 is still not built, so a red belongs on the list. But its witness is the single-knob cell, which was not built either, and `:493` should be printed as superseded with item 15's citation. The source seat that takes this record would aim RU-246 at the wrong test.

Top line item 11 also carries a garbled duplicate fragment ("... as on v11.2.2. fails in all four projects (RU-246 not built); `:1386` fails in webkit at 1440 ...").

### 2. G-1's menu hold is printed "cannot fail on this build", but its plant is stale (minor)

`g8-nohold` (`harness/m9/plant9.py:57-60`) removes the three `keepOpenCount.value > 0` checks. On the merged tree, M0 ported 11.2.1's dock-linger hold. `holdsOpen()` returns true on `portalOpen()`, an open menu of the dock's own (`useDockState.ts:652-674` at `51be9b238`), and a lapsing linger restarts on it (`:688-700`).

So with the plant applied the menu still holds the dock (`logs/m11m-plant-g8-nohold.txt`: `after72s dockOpen true`). The clause can fail: a plant that also removes `portalOpen()` would fail it. "Cannot fail on this build" is the wrong reason, and 11.2.1's ported hold has no witness that it is what holds.

### 3. The vertical leaving pane is GREEN without its plant (major)

RU-228's witness: the pane's cross start moves 0 ± 0.5 px in the fold's first frame, both engines. "Plant: R-4's hold removed."

The `vpane` cell ran on the build (`logs/m11-cells-m11m.{chromium,webkit}.json`: `firstMove 0`). The R-4 plant (`ru209-nohold`) was read only on `p3-swap-color-fine`, `p3-swap-return-15`, `p3-seatset-fine` and `p3-region-fine` (`logs/m11m-plant-ru209-nohold.txt`). No log under `logs/` reads `vpane` under any plant. The line is neither witnessed by a bite nor printed "cannot fail on this build".

### 4. "A popover's neighbours" is GREEN, but no popover was opened (major)

RU-241 item 198 is "seats shift 4 px when a popover opens". Its witness: "a popover, a menu and a Select opened from a dock seat at 1440 and 390: every other seat moves 0 ± 0.5 px".

`popnb` (`harness/m11/cells11.mjs:542-556`) opens `w-trigr-h-run` and `w-trigr-h-start`. On the page these are `DockTrigger for="dropdown"` and `for="select"` (`demo/__anim/mounts/dock-wi8.vue:875`, `:881`). No popover is opened in either engine. The 390 Select case timed out in both engines (`logs/m11m-cells-{chromium,webkit}.log:43`). The case the item is about was never read.

### 5. The critic's press cells cannot fail on this build and are counted GREEN (minor)

RU-239's plant for them is B1's hold removed (`ru222-nohold`). With it, all four press cells still pass in both engines:
- page 2 moves 0.00 to 0.11 px and is chosen, full and reduced, page and shadow root;
- logs: `logs/m11m-plant-ru222-nohold.txt` and `.webkit.txt`.

The plant bites only on the pointer-press variant. With no glide and no length exchange, the pressed seat cannot move. The cells belong in M3's "cannot fail on this build" list, not in the GREEN list.

### 6. The toolbar's edge cannot fail on this build and is counted GREEN (minor)

RU-194 as amended: "The edge clause runs in both engines, and its plant is the stale-box read removed (hc3)." hc3 was read on the toolbar cell, and the edge stays 0 px folded and open (`logs/m11m-plant-hc3.txt`, `.webkit.txt`). The other plant (`ru194-atrest`) also reads 0 px on the edge.

So both of the toolbar cell's clauses lack a biting plant. The top line lists "the toolbar's edge" as GREEN, and M3's printed list names only "the toolbar's forced layouts".

### 7. The scrolled-run corner and the reopened run are GREEN on a quarter of their witness (major)

RU-241's witnesses:
- the corner: pill, rounded and card, with and without a capsule, 1440 and 390, "Plant: the arms back, RED";
- the reopen: "vertical and horizontal".

On the build the cell ran the pill only, horizontal only, in both engines (`logs/m11m-inv-tip.{chromium,webkit}.json`, 8 corner rows each). The arms plant was not built on this build (M3's last row). The bite is H3's reading on v11.2.2's build.

M8 names rounded and card as unread but not the vertical reopen. The top line still lists "the reopened run and the scrolled-run corner" as GREEN.

### 8. Hard cell 1's films are GREEN on two of the five ways RU-193 names (major)

RU-193: "opened and closed every way the films did (hover, press, Escape, a press outside, a pick), light and dark, 1440 and 390, both engines".

The `films` cell (`harness/m11/cells11.mjs:26-30`) is fine pointer and light only: a hover open, a press-outside close, and an Escape that never closes because focus is not in the dock (`logs/m11m-cells-chromium.log:37-38`). The press open, the pick close, a real Escape close and dark were not read, and M8 does not name them.

`films-held` bites, so the cell is not unwitnessed. It is unwitnessed in the ways the films themselves showed.

### 9. RU-240's 11.2.1 rows: twelve named browser cells never ran (major)

RU-240's table carries 11.2.1's published commits by named witnesses:
- `hold`, `long`, `menupress`, `expandpress`, `pressprobe` and `dblpress` for `8ae5c93d2`, `790b07b54` and `6414dddec`;
- `restcorner` for `811cee56e`;
- `rings` for `0f8134cdf`;
- `rings` and `pick` for `dcb0fa0c6`;
- `drag4`, `cedit4` and `capgap` beside `sel` for `5dc0a0a45`.

`harness/m11m/w1121.sh` runs only the reduced lane's eight cells and `sel`. None of the twelve names above appears in any `m11` log under `logs/`.

M1 says these rows' cells were "read on the one tree", and M8 says "RU-240's ten rows: banked in both engines, and only `sel` judged". For five of the rows, nothing was banked. Their unit halves exist on the tip and pass (`GlassDock.click-integrity.test.ts`, 16 cases; `GlassDock.press-focus.test.ts`), so the published behaviour is not shown broken. It is not shown carried in a browser.

### 10. The q19 strip's first frame shows no dialog; its label says the title is legible (major)

`strip-q19-11.{chromium,webkit}.png`, first frame: the dimmed page and the open dock. Below the dock there is only the faint edge of a shadow. No dialog, and no title.

The label "a dialog opened from a dock button, its title legible" is a fixed string in `harness/m11/owner11.mjs:205`, written whatever the frame shows. RU-202's correction was a crop holding both the dialog and the dock. The tenth's crop held the dialog and no dock; this one holds the dock and no visible dialog.

### 11. The q25 strip labels a stadium as the one-row corner (major)

`strip-q25-11.chromium.png`, second row: "a crossfading dock at its two-line face, as this build rests it: 101 by 82 px, its corner 41 px, a one-row dock's corner (choice 37's default)". 41 px is half of 82, the full stadium. The frame is the same as its neighbour labelled "choice 37's other way".

The record's own top line (item 7) says w-xf's stacked faces rest as capsules where RU-213 asks 28 px. The strip tells the owner the opposite.

### 12. Question 29's pair is half built, and q14's frame labels read as atlas's production (minor)

RU-193 sends question 29 "with the fact". H6 says the pair's second frame, the films' composition with atlas's lift, is not shot by owner11. M5 lists only `strip-q14-11`.

Each q14 frame is labelled "atlas's figure header, this build", over a no-lift dock that atlas does not ship. Only the strip's title says "(atlas's production lifts it)". The owner sees the legend jump 33 px in one frame with no frame of the lifted header beside it.

### 13. q23's title says "a hovered icon" over three worded tabs (minor)

`strip-q23-11.chromium.png`: three of its four docks hover a worded tab (People, Copy, All). RU-202 corrected the same wording in q18's title. q23 was not corrected.

### 14. Smaller misstatements (minor)

- *The start load.* "The highest logged is 27.9" (part M, "How the runs went"). `logs/m11m-q.log` shows run starts at 34.5 and 33.6 on 15 December (`7609d`, `7609e`, the owner's frames). Every run is still at 36 or under.
- *face11's count.* "face11 32 of 32 on the glyph clause". The log has 32 rows. Sixteen are one-glyph faces judged on the glyph clause, and all 16 pass. Six of those 16 fail the box clause: figure-tools at 102 by 56 and 110 by 60, listed under RULINGS-9's RU-154. The other 16 rows are empty or composed faces, not judged (`logs/m11-face-m11m.chromium.json`).
- *5Y.* G-15's one failing word is 5Y at 4.49 (`logs/m11m-ink-chromium.txt:40`). The q21 strip, on the same build, labels the same seat 4.51:1. The red rests inside the spread of two readings, and the record prints neither beside the other.
- *`open5` in WebKit.* RU-239 asks for two runs, and the record reads both as passing. Run 1's largest gap is 26 ms (`logs/m11m-inv-tip.webkit.json`). Under RU-196 as amended only run 2 (20 ms) counts as a position pass; run 1 is printed.

## What holds

- **The pack.** `.cache/glass-ui-dock11.tgz`: 1,177,216 bytes, 924 files, sha256 `d9e7b39ef22a8a2738f7270096ac32b892ddcf0c08d3fe7d023be82237230935`, `@mkbabb/glass-ui` 11.2.2.
- **The code lines**, by my count with the same counter:

  | ref | code lines |
  |---|---|
  | `v11.1.0` | 4,741 |
  | `v11.2.0-rc.5` | 6,248 |
  | `v11.2.0` | 6,248 |
  | `v11.2.1` | 6,492 |
  | `v11.2.2` | 6,886 |
  | `51be9b238` | 6,548 |
  | `56e443d95` | 6,548 |

  So the tip is 1,807 over the bound and 338 under v11.2.2. v11.2.0-rc.5 differs from v11.2.0 only in three token CSS files, none under the dock.
- **The names.** v11.1.0 80, v11.2.0-rc.5 83, v11.2.2 83, the tip 79 (+16 −17). `DOCK_CONTROL_COUNT_KEY` is exported from `dockContext.ts` only, not from the dock's `index.ts`.
- **G-16's fixture.**
  - It is the same file on both sides (`harness/m8/g16fix/main.js`), built against each ref's own `git archive` dist with the same `node_modules`. v11.1.0 reads 104,297 again.
  - The used plant adds 2,590 B and the unused one 0.
  - The tag rows' shas in the JSON are the tag objects; `v11.2.2`'s `ce8a5004a` is commit `3dcbcec54`.
  - The arithmetic holds: 111,736 − 104,297 = 7,439, 116,665 − 111,736 = 4,929, 111,736 − 102,631 = 9,105.
- **G-14.** `logs/m11m-g14cmp-1215.txt` lists 56 tip failures and 22 the snapshot lacks (Chromium: `:1319` ×8, ro-loop ×4, `:443` chromium-phone ×2; WebKit: `:1319` ×4, ro-loop ×2, `:1386` ×2). The master leg ran under `--exclusive webkit`. The 11.1.x specs were all run (`release-11-1-1`, `-controls`, `-reduce`).
- **The merges.**
  - Since v11.2.2, no published spec lost a test: `release-10-1-5` 55 and 55, `release-11-0-1` 6 and 6, `critic-12-r11` 9 and 9, `release-11-0-2` 40 to 43. Their changes since v11.2.2 come from earlier passes, each with its ruling.
  - The unit and browser cases M0 removed are the dwell growth's (question 32's default) and 11.2.2's open seat's (RU-28, RU-239), as recorded.
  - Every published spec that now fails is on the red list. None is recorded as superseded while it fails.
- **The leaf plants bite, though M3 does not show it.** `g7-provide` turns `contextIsThisDock` from true to false on all 8 leaves in both engines. `g13-safe` drops the 34 px safe-area dock from 50 to 16 px. So G-7 and the safe area are GREEN with biting plants; M3's "no failing line" understates them.
- **w-atlas-preset.** It was read fresh on the merged build (`logs/m11-atlashead-m11m.*.json`, not a copy of part H's file). The folded dock is the promised 52 px box, 0 px² over the title, the gap 8 px from the box. The words' gaps (9.27, 14.25, 66.95 px) equal the tenth tip's because nothing in that composition moved.
- **The one-glyph faces.** Every one-glyph face's glyph is nine tenths of its seat: 36 of 40 and 39.59 of 44. w-vert is a 64 by 64 disc, 68 by 68 at 390.
- **Start loads.** Every logged run start is 36 or under.
- **ORCH-LINES-10 item 14** holds: the open dock stands at least 8 px from the screen's sides.

## Dropped on the second reading

- *G-7's and the safe area's plants do not bite.* My first comparator counted booleans as numbers and missed `true` to `false`. Read again, both bite.
- *A mark under 1.2 (`minMark 1.178`).* That reading is the 8 % current-step variant (`m9-ink-m11m-cstep8`), not the build.
- *G-3's red is a clause outside its ruling.* RU-209 restates judge8's first-row clause itself, and judge8 has always judged G-3's reversal segments. Applying it there is within the ruling. A staying face 0.25 to 1.67 px off on a reversal may be a real seam.
- *The atlashead figures are part H's copied.* The merged build's file differs from part H's and was written on 8 and 9 December by part M.

## The strips, as the owner would see them

- **q31 (360 to 440, both engines).** The carousel reads clean: whole pages, the current page a visible disc, no slivers, flush at the ends. Beside it, 11.2.2's (c) row shows its long open seat and cut neighbours. But the capsule's theme toggle, at nine tenths, is a heavy black sun that dwarfs the dock's small Home and note glyphs. It is the loudest thing in every frame, light and dark.
- **q10.** In dark, on the grid page, the firmer plate still shows the grid and the text under it (0.10), so it reads as smoked glass. On the warm figure page it reads as a brown card (1.44 off the page). The nine-tenths sun and search glyphs outweigh the 14 px words in every frame.
- **q18, q23 and q23z.** In light, the hovered seat and the current seat are the same pill a shade apart (1.06 to 1.09). On canvas tools the current Grid's fill is fainter than the hovered Layers'. The hover is not distinct from the selection; that is question 23.
- **q19.** The first frame shows the dock over a dimmed page and no dialog (refutation 10).
- **q25.** The build's two-line face and the "other way" frame are the same 41 px stadium (refutation 11).
- **q14.** The legend jumps 33 px in one frame on the open and on the fold, with nothing to compare against (refutation 12).
- **q5, q20, q24 and q33** read as labelled. The folded discs are round, the controls dock folds to its round button, and question 33's two forms are clear.
