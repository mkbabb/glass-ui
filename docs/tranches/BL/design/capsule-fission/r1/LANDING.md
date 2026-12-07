# The dock's capsule fission: landing (BUILD round 1)

Seat: claude-opus-5-5, BUILD round 1, 2026-12-06 from 21:39 to 23:39 EST. Nothing on any branch was changed, staged or committed. The geometry, the focus rule and every reading are in `ROOT.md`; the notes to the invitation and to atlas are in `SITES.md`.

The owner's ask (relayed, 21:33): "the dock doesn't fission expand and collapse--the darkmode and music items should fission, but only on expand--on collapse they're hidden in the main dock!"

Base: release/11.2.0 at `24cb192d1` (`v11.2.0-rc.5`). At 23:08, `v11.2.0` was not on origin (its last tag is `v11.2.0-rc.5`). The release branch has since moved to `8c931641b`, adding the 11.2.0 version commit `dc0ea61fe` and a ratchet rebind to 3,233,910, and the final 11.2.0 release run was launched at 22:52 (`8cb879e60`). None of the twelve files this patch touches changed between `24cb192d1` and `8c931641b`, so the rows apply there exactly as they do on rc.5. If 11.2.0 is held for this lane, it lands as 11.2.0-rc.6. If `v11.2.0` tags first, it lands in 11.2.1 with the dwell fold, reduced-1121, controls-1121 and dock-1112 (see "How they stack"). Before applying on the tag, run `git apply --check`.

## The patches

`cure.patch` is rows 01 to 04 in order, from the base:
- sha256 `6b3ae6d495bf3d961f3c8940716fc5df805116edadb86d303fc93f2043e92a1b`;
- 72,300 bytes;
- 12 files, +393 −267.

Each row patch is `git format-patch` of its commit on `master` in `trees/c1` (tag `r1`). At 23:38, row 01's comment over the collapse hand-off was reflowed (`tools/reflow-01.sh`) so that rc.5's line naming an earlier review stays a context line, not an added one. It has the same words and the same length, and no code changed. Rows 02 to 04 replayed on it unchanged (their patches are byte-identical), and the cut and stacking checks were run again. The browser witnesses ran on the tree before the reflow; the capsule's unit tests ran after it (22 of 22 GREEN). The rows land together: 01 alone makes the folded capsule inert but still painted, and 02 alone hides it but leaves it in the roving set, the hover's persistent-part test and the fold's focus hand-off.

| # | row | state | stacks with | patch (sha256) | files |
| --- | --- | --- | --- | --- | --- |
| 01 | a folded dock's capsule is hidden and inert, and no part of the folded face: the region is inert unless the dock is open; the roving set, the hover's persistent-part test and `data-persistent` leave it out; the fold and Escape hand a capsule seat's focus to the folded face | for review (round 1) | alone over the base; with the fold by 3-way (one test-title conflict, below) | `rows/01-fix-dock-a-folded-dock-s-capsule-is-hidden-and-inert.patch` (`e8edbae0c26d…`) | `GlassDock.vue`, `useDockRun.ts`, `useDockState.ts`, `GlassDock.capsule.test.ts` |
| 02 | the capsule parts from the dock's trailing end as the dock opens and merges into it as it folds: the bud, the neck and part windows on `--dock-expand-t`, the folded region out of flow at the root's trailing edge, the dock's plate scaled to m and the capsule's to g, the run's clip with the bud | for review (round 1) | alone; under dock-1112 rows 01 and 12 (re-cut, below) | `rows/02-fix-dock-the-capsule-parts-from-the-dock-s-trailing-.patch` (`0aa6880933e6…`) | `dock/styles/capsule.css`, `dock/styles/index.css`, `dockMorphMeasure.ts` |
| 03 | under reduced motion the capsule's seats fade in where they land and out where they stood | for review (round 1) | alone; beside reduced-1121 in `dockMorphMeasure.ts` by 3-way | `rows/03-fix-dock-under-reduced-motion-the-capsule-s-seats-fa.patch` (`f22243038296…`) | `dockMorphMeasure.ts`, `dockMorphMeasure.capsule-fade.test.ts` |
| 04 | the capsule's README section and demo story | for review (round 1) | alone | `rows/04-docs-dock-the-capsule-s-README-section-and-demo-stor.patch` (`fab8a256d749…`) | `dock/README.md`, `demo/stories/dock/capsule.vue`, `capsule.stage.vue`, `routes.ts` |

What row 02 removes from rc.5:
- the folded capsule's room in the root's box (the folded face was `pad | summary | pad | seat | gap | seat | pad`);
- the whole capsule standing at T 0 (rc.5's first bud was 87.76 px at 1440, against a 28 px rest corner);
- the reduced-motion copy that carried the seats from the folded face to their open place (138.69 px of travel at 1440).

What it keeps from rc.5, byte for byte:
- the `.shape-pill[data-morphing]` leading-corner rules;
- the cut-cap block and its four `gl-dock-capsule-cap-*` keyframes (hashes in `ROOT.md`).

## How they stack

The checks ran in a scratch index of `trees/c1`, with no checkout (`tools/cut.sh` → `readings/cut.log`; `tools/stacked.sh` → `readings/stacked.log`). "Fold" is `dock-linger/cure.patch` (`126421447c89…`), "reduced" is reduced-1121's (`5e8352d0f97b…`), and "controls" is controls-1121's round 3 (`2bf37c692ab2…`).

| check | result |
| --- | --- |
| each row alone over the base | applies |
| the rows in order | give `cure.patch`'s tree |
| `cure.patch` reversed on the cured tree | gives the base's tree |
| the fold and `cure.patch`, in either order, plain `git apply` | fails |
| the fold, then `cure.patch --3way` | one conflict, `GlassDock.capsule.test.ts`; every other file merges, `GlassDock.vue`'s fold hunk at the capsule region's line included |
| the fold, reduced, controls, then `cure.patch --3way` | the same one conflict; `dockMorphMeasure.ts` (reduced's hunk near `:891`) and the capsule-fade test merge |
| dock-1112 rows 02 to 10 and 13 over that stack with this cure (`stack-cure`) | apply |
| dock-1112 rows 01 and 12, and dock-1112's `cure.patch`, over `stack-cure` | conflict in `dock/styles/capsule.css` |

In `cut.log`, the dock-1112 lines read FAIL because they used plain applies after the plain stack had already failed. `stacked.log` holds the 3-way results.

**The one conflict.** The fold renames the test "open, the pointer that leaves after a capsule press takes the …" next to row 01's new hover case. The fix keeps the fold's title and all of row 01's cases. `tools/stacked.sh` does this with `git merge-file` and writes the tags `fold-cure` (`71b1cb1`) and `stack-cure` (`ead93bb`) in `trees/c1`, both built with commit-tree and no checkout.

**Whichever lands second takes the merge:**
- If this lane goes first, as rc.6, the 11.2.1 lanes are re-cut over it.
- If 11.2.1's stack goes first, this lane is re-cut over it.

The resolution is the same in both cases.

## Dock-1112's rows over this lane

**Row 01 (CAPSULE-RADIUS), above all.** On rc.5 it does three things:
- (a) A card capsule dock gets `--_dock-capsule-lead`, the corner growing from the pill's to the card's with the scalar. It is set as the dock's own plate's `--dock-cap-rest`.
- (b) The `.shape-pill[data-morphing]` leading-corner rules are replaced by an all-shape `border-radius: calc(var(--dock-cap-rest) / var(--_dock-capsule-m)) / var(--dock-cap-rest)` on the dock's plate, with the vertical twin. A host's `border-radius` then stays on the root.
- (c) The capsule plate's trailing corners take `var(--_dock-capsule-lead, var(--dock-cap-rest))`.

How each part re-cuts over this lane:
- (b): the `.shape-pill[data-morphing]` block it deletes is unchanged here, so it re-cuts by line offset. Its four-class shorthand stays under this lane's five-class seam rule (`:is(.expanded, .always-expanded, [data-morphing]) > .dock-plate`), so the seam corners keep `--_dock-capsule-corner · seam / m`. Folded, the shorthand rounds the plate alone, which is now the whole folded face.
- (c): this lane counter-scales the capsule plate's corners by g on the morph axis (the plate is scaled by grow/s). The lead goes in under that division: `calc(var(--_dock-capsule-lead, var(--dock-cap-rest)) / var(--_dock-capsule-g)) var(--_dock-capsule-lead, var(--dock-cap-rest))` horizontally, and the transposed form vertically.
- (a): on a card dock, the bud's floor (`min(var(--dock-cap-rest), K)` in `--_dock-capsule-bud`) should be the corner the folded card shows at T 0. The re-cut checks this with the law probe on a card cell. This lane witnessed the pill only.

**Row 12 (DOCK-BYTES).**
- The keyframes it moves into `run.css` (via `--_dock-cap-m`, `--_dock-cap-seam`) are unchanged here (the same hash on rc.5 and the cure), so that part re-cuts by offset.
- Its hunk that folds the two run-clip declarations into one must carry this lane's term: rc.5's clip is `clip + reach(1 − s) + G·part + run-inset`, and this lane's is `clip + reach(1 − s) + b + G·part + run-inset`, with b = `var(--_dock-capsule-bud)`.

**Rows 02 to 10 and 13** apply over `stack-cure` as they are.
- Rows 08 and 10 change `useDockState.ts` beside the fold. Row 01 here changes one selector in `onPersistentPart`, apart from both.
- Row 04 (a press between seats keeps focus) changes `GlassDock.vue` too, and applies as is.

## Ruling 4: what happens to focus

As the dock folds, a capsule seat that has focus hands it to the folded face before the capsule goes inert. It goes to the summary, or, on a dock that folds to persistent seats, to the first persistent seat that is not the capsule's. Escape on a capsule seat folds the dock and moves focus to the summary. On rc.5 focus stayed on the seat (fold: music → music; Escape: folded, on the theme switch). The cure ends on the summary in both cases, in both engines.

What opens the dock is unchanged: focus on the face, a hover on it, a tap. Folded, a hover where the hidden capsule lies is a hover on the face: the inert region is no persistent part. Without that, the hidden region blocked the hover, which a unit case shows RED with `useDockState.ts` taken back to rc.5.

## The bundle

Measured with the library build and `npm pack --dry-run --ignore-scripts` on rc.5 (`base`) and the cure (`r1`), in `readings/bytes.tsv`:

| | rc.5 | cure | change |
| --- | --- | --- | --- |
| `dist/dock.js`, raw / gzip | 94,213 / 27,478 | 94,621 / 27,584 | +408 / **+106** |
| the same, minified, raw / gzip | 72,377 / 24,215 | 72,669 / 24,286 | +292 / **+71** |
| the dock's CSS (`dist/components/dock/**/*.css`, 20 files), raw / gzip | 62,402 / 8,983 | 64,086 / 9,119 | +1,684 / **+136** |
| npm pack, packed / unpacked | 1,171,040 / 3,233,902 | 1,171,309 / 3,235,994 | +269 / +2,092 |

`.bundle-ratchet` must match exactly, so the landing commit rebinds it. Measure with npm pack after the committed-tree build, from the tree it lands:
- on rc.5 alone, 3,233,902 → 3,235,994;
- on the release head (3,233,910), about 3,236,002 before the CHANGELOG line.

## Semver

- **Where it lands.** In 11.2.0-rc.6 it changes a slot no stable release has shipped. In 11.2.1 it changes the folded posture of a slot 11.2.0 shipped. The only site that authors `#capsule` (the invitation) asked for this posture. Under the owner's no-backwards-compat ruling, nothing keeps the old one: there is no prop, mode or attribute for it.
- **Names.** No name is added to or removed from any package entry.
  - New private custom properties: `--_dock-capsule-bud`, `--_dock-capsule-grow`, `--_dock-capsule-g`.
  - `--_dock-main-m` now subtracts the bud where it subtracted K.
  - The measure's public writes (`--dock-capsule-px`, `--dock-capsule-clip`, `--dock-capsule-reach`) and `--dock-capsule-gap` keep their names.
- **Visible changes for a host.**
  - The capsule alone no longer sets `data-persistent` on the root.
  - The capsule region carries `inert` unless the dock is open.
  - A dock with a capsule needs a folded face of its own (the `collapsed` slot or a persistent seat). The README says so.

## For the changelog

- **A folded dock hides its capsule, which parts from the dock as it opens.**
  - Folded, the `#capsule` slot takes no room in the dock, and its seats are hidden and out of the tab order and the accessibility tree.
  - On an expand the capsule buds from the dock's trailing end, its corners round and its gap opens as the dock grows, and its seats come in as it parts. A fold runs the same way back, and a reversal continues from where the dock is.
  - With Reduce Motion on, the capsule's seats fade in where they land and out where they stood.
  - A capsule seat with focus as the dock folds hands focus to the folded face, and Escape on one folds the dock and moves focus there.
  - A dock with a capsule needs a folded face of its own: a `collapsed` face or a persistent seat.

## Open, with the reason

- **A vertical dock's first frame.** A vertical dock's cross extent steps from 58 to 64 px in the first frame of every expand. A vertical dock with no capsule does the same on rc.5 (the twin in `tools/diag/cross.mjs`: 58 by 58 at rest, 64 wide in its first morph frame). Over this lane the step shows as a 3 px bud residual at T≈0 (the bud starts from 29, half the folded 58, while the rest corner reads 32). The seam is square and clear in that frame. It belongs to the tenth pass, which already reads the 64 by 58 vertical fold at a used corner of 29 (wi8 `MEASURE-9.md` item 9).
- **The popover at 390.** At 390, a popover on a capsule seat sits 67.8 px off its seat's centre in both trees: it meets the viewport's edge and shifts. The same happens on rc.5.
- **A stale comment.** In `useDockState.ts` (`onPressStart`), the comment "Folded, it is a seat's press like any other" no longer holds: folded, a capsule seat takes no press. It is left as is because the dwell fold rewrites that hunk. Whichever lands second should correct it.
- **Shapes.** The rounded and card shapes were not witnessed. Row 01's re-cut owns them.

## What the tenth dock pass carries (11.3.0, `dock/wi8/`, paused)

- **The scalar's law for the pair.** The silhouette's ends are linear in T between the folded and the open rest. The bud b = r + (K − r)·T, from the rest corner r. The gap is G·part, with part = clamp(1 − (1 − T)/w) and neck = clamp(T/w), w = `--dock-fade-window` (0.55). The dock's plate is scaled by m/s about its leading edge, and the capsule's by g/s about its trailing edge, with its corners counter-scaled by g. Any redesign of the dock's morph keeps the capsule on the same scalar, read per frame against this law (`tools/probe.mjs` `lawOf`; at most 0.18 px on the horizontal cells in both engines here).
- **The inert capsule.** It is out of the roving set, the hover's persistent-part test, `data-persistent` and the collapse's focus target, and the hand-off sends its focus to the folded face. A redesign that renders the region in another place keeps these five.
- **The reduced-motion show/hide fade.** Regions that the change shows or hides fade in place (the `hidden` set the measure takes in `first()`). This lane added it for the capsule. It generalizes to any region a posture shows or hides.
- **The run's clip carries the bud term** (`+ b`), and row 12's single declaration must too.
- **The vertical cross step**, 58 → 64 in the first frame (above).
- **Costs.** With GM-12's fade (+3,426 B gzipped in `dock.js`) and rc.5's capsule script (+1,688 B), this lane's +106 B gzipped (`dist/dock.js`) and +136 B gzipped of the dock's CSS count as the redesign's inputs.
