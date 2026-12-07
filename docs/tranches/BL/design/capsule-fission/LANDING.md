# The dock's capsule fission: landing (BUILD round 2)

Seat: claude-opus-5-5, BUILD round 2, 2026-12-07 from 00:24 to 03:33 EST by this Mac's clock. Nothing on any branch was changed, staged or committed. The geometry, the focus rule and every reading are in `ROOT.md`; the notes to the invitation, Home Assistant and atlas are in `SITES.md`. Round 1's records are kept under `r1/`.

The owner's ask (relayed, 2026-12-06 21:33): "the dock doesn't fission expand and collapse--the darkmode and music items should fission, but only on expand--on collapse they're hidden in the main dock!"

## Base and version

- **Base.** release/11.2.0 as it stood when this round began: `8c931641b`, which is `v11.2.0` (tag object `560a98be1`, on origin). Round 1 built on `24cb192d1` (`v11.2.0-rc.5`). No file under `src/components/dock` or `src/components/_shared` changed between the two, so rows 01 to 03 replay byte for byte (their diffs are identical to round 1's; only the `index` lines and the series count differ).
- **Version.** `v11.2.0` is tagged, so this lane cannot land as 11.2.0-rc.6. It lands in the first 11.2.x after 11.2.0:
  - **in 11.2.1**, if it holds before 11.2.1 is published. The 11.2.1 landing stack (`driver/release/land-1121/trees/stack`) already carries the 11.2.1 version commit and a ratchet rebind at `468f14c`; this lane then goes in before that version commit, as `cure-over-1121.patch` (below), and the rebind is measured again;
  - **in 11.2.2** otherwise, over 11.2.1 as published, with the same patch.

## The patches

`cure.patch` is rows 01 to 06 in order, from `v11.2.0` without `docs/`:
- sha256 `55016aa092c2889e991541853271b9ce7f9e2e360b71e3777c11abe441671845`;
- 80,981 bytes;
- 15 files, +504 −279.

Each row patch is `git format-patch` of its commit on branch `r2` in `trees/c1`. The rows land together: 01 alone makes the folded capsule inert but still painted, 02 alone hides it but leaves it in the roving set and the hover's persistent-part test, and 05 is what makes the fold close what a capsule seat opened.

| # | row | state | stacks with | patch (sha256) | files |
| --- | --- | --- | --- | --- | --- |
| 01 | a folded dock's capsule is hidden and inert, and no part of the folded face | held by round 1's critic; byte for byte round 1's | alone over the base | `rows/01-fix-dock-a-folded-dock-s-capsule-is-hidden-and-inert.patch` (`900d3a9398d3…`) | `GlassDock.vue`, `useDockRun.ts`, `useDockState.ts`, `GlassDock.capsule.test.ts` |
| 02 | the capsule parts from the dock's trailing end as the dock opens and merges into it as it folds | held by round 1's critic; byte for byte round 1's | alone | `rows/02-fix-dock-the-capsule-parts-from-the-dock-s-trailing-.patch` (`c4e3b00f8348…`) | `dock/styles/capsule.css`, `dock/styles/index.css`, `dockMorphMeasure.ts` |
| 03 | under reduced motion the capsule's seats fade in where they land and out where they stood | held by round 1's critic; byte for byte round 1's | alone | `rows/03-fix-dock-under-reduced-motion-the-capsule-s-seats-fa.patch` (`96c927b9446b…`) | `dockMorphMeasure.ts`, `dockMorphMeasure.capsule-fade.test.ts` |
| 04 | the capsule's README section and demo story | changed this round: the story's lede (round 1's was 17 words and RED in `tests/demo/landing.test.ts`, whose limit is 16) | alone | `rows/04-docs-dock-the-capsule-s-README-section-and-demo-stor.patch` (`653172040c95…`) | `dock/README.md`, `demo/stories/dock/capsule.vue`, `capsule.stage.vue`, `routes.ts` |
| 05 | what a capsule seat opened closes as the dock folds (B1) | new, for review | on 01 | `rows/05-fix-dock-what-a-capsule-seat-opened-closes-as-the-do.patch` (`16fd67e40dcc…`) | `GlassDock.vue`, `dockContext.ts`, `participation.ts`, `useDockState.ts`, `dock/README.md`, `GlassDock.capsule.test.ts` |
| 06 | the capsule holds any number of seats, and a run that runs out of room gives way | new, for review | on 04 | `rows/06-docs-dock-the-capsule-holds-any-number-of-seats-and-.patch` (`d0b30ff312c0…`) | `CHANGELOG.md` (the 11.2.0 entry's "one to three" dropped), `dock/README.md` |

Row 05 in brief (the cause and the readings are in `ROOT.md`):
- `GlassDock.vue` renders `<slot name="capsule" />` inside `<DockFace>`, the renderless provide the run's slot already sits in. The face stamp's two readers then treat a capsule seat's overlays as the run's: `useDockParticipation` closes them on the collapse edge, and the fold's focus hand-off moves focus held inside one to the folded face.
- The comments in `dockContext.ts` and `participation.ts`, and the hand-off's, now name the capsule as part of the face. The README's "a pressed seat, a tooltip and a popover anchor survive the split" is replaced: the merge closes them, and a browser popover (`popovertarget`) is the host's to hold or hide.
- `useDockState.ts` `onPressStart` (the critic's S3): `seatAct = onSeat(e.target) && !onCapsule(e.target)`, and its comment says a folded capsule takes no press. A folded capsule is inert, so the posture test it dropped was always true when a capsule press arrived.
- Two unit cases beside the capsule's: a default Popover on a capsule seat closes on `collapse()` with focus moving from inside it to the summary, and a capsule seat's Tooltip closes on `collapse()`. Both RED with `GlassDock.vue` taken back to round 1, both GREEN on the cure.
- In the browser, Chromium and Playwright WebKit, light and dark, 1440 and 390, fine and coarse pointers, full motion and Reduce Motion: a default Popover opened from Music by a press or by the keyboard, and the dock folded by `collapse()` or by the idle window, stays open over the hidden Music seat on round 1 (RED in every folding cell) and closes on the cure with focus on the summary (GREEN in every folding cell). On 11.2.0 it stays open over a seat still live. The same holds over the 11.2.1 stack for `collapse()`; there the fold's `portalOpen` keeps the idle window from folding under it (`ROOT.md`, "B1: the witnesses").

## How they stack

### Over v11.2.0 alone

`cure.patch` applies to `v11.2.0` without `docs/`, and gives branch `r2`'s tree. Reversed on that tree, it gives the base.

### Over the 11.2.1 landing stack

The stack (`land1121`, fetched read-only into `trees/c1` from `driver/release/land-1121/trees/stack` at `468f14c`) is `v11.2.0` without `docs/` (the same tree as this lane's base), then the dwell fold (`190fc97`), reduced-1121, controls-1121, the other 11.2.1 rows, the 11.2.1 version and CHANGELOG commit (`019e708`) and the ratchet rebind to 3,254,548. dock-1112 is not in it.

`tools/stacked2.sh` (log `readings/r2/stacked.log`) applies `cure.patch` over it with `git apply --3way` in a scratch index of `trees/c1` and commits the result as tag `land-cure` (`262a0fd`, commit-tree, no checkout). The patch it writes, `cure-over-1121.patch` (sha256 `388f38e08c9a…`, 81,054 bytes, 15 files, +505 −279), is what the landing applies there.

| check | result |
| --- | --- |
| `cure.patch --3way` over `land1121` | two textual conflicts and one in type, all three resolved by the script (below); every other file merges, `GlassDock.vue`'s capsule region beside the fold's hunks included |
| the library build (`vue-tsc` and Vite) on `land-cure` | passes (`readings/r2/bytes-build-land-cure.log`). The first cut, `5797c24` (tag `land-cure-0`), merged with no conflict in `dockMorphMeasure.ts` but failed `vue-tsc` there (`readings/r2/bytes-build-land-cure-0.log`): see the third resolution |
| the dock's unit suite on `land-cure` | 39 files, 422 passed, 1 expected fail (`readings/r2/unit-dock-land-cure.log`; on `5797c24`, 421 passed, 1 expected fail, 1 skipped) |
| the popover witness on `land-cure` | `ROOT.md`, "B1 over the 11.2.1 stack" (read on `262a0fd`) |

**The dwell fold, above all.** The fold rewrites the idle window as the linger and holds the dock open while a portal it owns is open (`portalOpen`). The three resolutions, two for the fold and one for reduced-1121:
- `useDockState.ts`, `onPressStart`: the fold renames "the idle window" to "the linger" in the comment over `seatAct`, and row 05 drops the posture test from the line under it. The resolution keeps row 05's code and last sentence with the fold's word: "the pointer that leaves after it takes the linger, never the fold at once. Folded, the capsule is inert and takes no press."
- `GlassDock.capsule.test.ts`: the fold renames the test "open, the pointer that leaves after a capsule press takes the …" next to row 01's new hover case. The resolution keeps the fold's title and all of this lane's cases, as round 1's did.
- `dockMorphMeasure.ts`, reduced-1121's fifth part. reduced-1121 (`9695d99`, "a dock never writes its own style") gives each entry of `regionFades` a fifth part, the priority the face's own `filter` had, and puts an `!important` back after the fade. Row 03's new fade in (a region the change shows, the capsule on an expand) pushes four parts. The text merges cleanly and the type check fails (TS2345, `[el, fade, own, wrote]` against the five-part tuple). The resolution reads the priority there as reduced-1121's fade in does: `const priority = el.style.getPropertyPriority("filter");` before the fade, and `priority` as the push's fifth part. A capsule seat whose own `filter` is `!important` then keeps it after the fade, as a run seat does.

On the stack, the fold's `portalOpen` keeps the idle path from folding under a capsule seat's popover, so the idle-window half of B1 does not arise there. `collapse()` still folds under it, and row 05 is what closes it: on `land-r1` (round 1's cure over the stack) a `collapse()` leaves the popover open over the hidden, inert Music seat; on `land-cure` it closes, with focus on the summary (`ROOT.md`).

**Whichever lands second takes the merge.** If 11.2.1 publishes without this lane, the lane re-cuts over 11.2.1 with the same three resolutions, and the build (not the unit suite, which does not check types) is what shows the third.

## Dock-1112's rows over this lane

dock-1112's patches are as they were at 10:01 on 2026-12-06 (`cure.patch` `ea84a73773f7…`), and its round 3 critic's verdict is not in its folder. Over `land-cure` (`readings/r2/stacked.log`):
- rows 02 to 10 and 13 apply as they are;
- rows 01 and 12, and dock-1112's `cure.patch`, conflict in `dock/styles/capsule.css`, as they did over round 1's stack;
- row 12 also fails over `land1121` without this lane: its `run.css` hunk no longer meets the stack's `run.css`. That re-cut is dock-1112's own.

**Row 01 (CAPSULE-RADIUS), above all.** Unchanged from round 1's reading, since rows 01 to 03 here are round 1's byte for byte:
- (a) A card capsule dock gets `--_dock-capsule-lead`, the corner growing from the pill's to the card's with the scalar, set as the dock's own plate's `--dock-cap-rest`. Over this lane the bud's floor (`min(var(--dock-cap-rest), K)` in `--_dock-capsule-bud`) must be the corner the folded card shows at T 0. Round 1's critic read the card's and the rounded dock's first frame against the twin (its S4: columns 96 to 114 of the clip differ at the trailing cap, a half-disc bud against a rounded-rectangle leading end, with a seam line between); those readings are the re-cut's RED (`critic/r1/chromium-paint.json`, `critic/r1/shots/d-r1-light-card-dock.png`). The twin itself steps from an oval to a rounded rectangle in its own first frame on both trees, so the card's first-frame step is the dock's, and this lane adds a second shape at its trailing end.
- (b) The `.shape-pill[data-morphing]` block it deletes is unchanged here, so it re-cuts by offset. Its shorthand stays under this lane's five-class seam rule (`:is(.expanded, .always-expanded, [data-morphing]) > .dock-plate`), so the seam corners keep `--_dock-capsule-corner · seam / m`. Folded, the shorthand rounds the plate alone, which is now the whole folded face.
- (c) This lane counter-scales the capsule plate's corners by g on the morph axis. The lead goes in under that division: `calc(var(--_dock-capsule-lead, var(--dock-cap-rest)) / var(--_dock-capsule-g)) var(--_dock-capsule-lead, var(--dock-cap-rest))` horizontally, and the transposed form vertically.

**Row 12 (DOCK-BYTES).** The keyframes it moves into `run.css` are unchanged here, so that part re-cuts by offset. Its hunk that folds the two run-clip declarations into one must carry this lane's bud term: rc.5's clip is `clip + reach(1 − s) + G·part + run-inset`, and this lane's is `clip + reach(1 − s) + b + G·part + run-inset`, with b = `var(--_dock-capsule-bud)`.

**Rows 04, 08 and 10** change `GlassDock.vue` and `useDockState.ts`. Row 05 here changes one line of code in `GlassDock.vue`'s capsule region (and two comments) and one line in `onPressStart`, apart from all three, and they apply over `land-cure` as they are.

## Ruling 4: what happens to focus

As the dock folds, a capsule seat that has focus hands it to the folded face before the capsule goes inert: the summary, or, on a dock that folds to persistent seats, the first persistent seat that is not the capsule's. Focus inside what a capsule seat opened (a popover, a menu) goes the same way, and the overlay closes (row 05). Escape on a capsule seat folds the dock and moves focus to the summary. What opens the dock is unchanged: focus on the face, a hover on it, a tap. Folded, a hover where the hidden capsule lies is a hover on the face.

## The bundle

Measured with the library build and `npm pack --dry-run --ignore-scripts` (`tools/bytes2.sh`, `readings/r2/bytes.tsv`):

| | `v11.2.0` | + the cure (`r2top`) | change | the 11.2.1 stack (`land1121`) | + the cure (`land-cure`) | change |
| --- | --- | --- | --- | --- | --- | --- |
| `dist/dock.js`, raw / gzip | 94,213 / 27,478 | 94,654 / 27,577 | +441 / **+99** | 96,207 / 28,177 | 96,697 / 28,293 | +490 / **+116** |
| the same, minified, raw / gzip | 72,377 / 24,215 | 72,680 / 24,281 | +303 / **+66** | 73,842 / 24,809 | 74,184 / 24,904 | +342 / **+95** |
| the dock's CSS (`dist/components/dock/**/*.css`, 20 files), raw / gzip | 62,402 / 8,983 | 64,086 / 9,119 | +1,684 / **+136** | 63,389 / 9,087 | 65,073 / 9,221 | +1,684 / **+134** |
| npm pack, packed / unpacked | 1,171,039 / 3,233,910 | 1,171,359 / 3,236,214 | +320 / +2,304 | 1,176,968 / 3,254,548 | 1,177,303 / 3,256,901 | +335 / +2,353 |

Round 1's cure on rc.5 read +106 gzipped in `dist/dock.js` from the same base bytes (rc.5's dock files and 11.2.0's are the same). Row 05 adds 33 raw bytes, and the gzipped change falls to +99. The CSS is round 1's to the byte. Over the stack the same change costs +116 gzipped in the script, where it sits beside the fold's and reduced-1121's code in one chunk, and two bytes less in the CSS.

`.bundle-ratchet` must match exactly, so the landing commit rebinds it, measured with npm pack after the committed-tree build in the tree it lands in:
- over `v11.2.0` alone (an 11.2.2 cut over a tree like `r2top`): 3,233,910 → 3,236,214, with row 06's CHANGELOG edit and before any entry the landing adds;
- over the 11.2.1 stack: 3,254,548 → 3,256,901, read on `land-cure`, which sits on the stack's version commit and rebind. Put in before the version commit, the lane leaves the same tree, so the rebind after that commit reads the same figure unless something else lands between.
Both are this lane's measures. The landing measures again in the tree it commits.

## Semver

- **Where it lands.** In 11.2.1 or 11.2.2 it changes the folded posture of a slot 11.2.0 shipped. The only sites that author or plan `#capsule` (the invitation, and Home Assistant's people) asked for this posture. Under the owner's no-backwards-compat ruling, nothing keeps the old one: no prop, mode or attribute.
- **Names.** No name is added to or removed from any package entry. The private custom properties `--_dock-capsule-bud`, `--_dock-capsule-grow` and `--_dock-capsule-g` are new; the public `--dock-capsule-px`, `--dock-capsule-clip`, `--dock-capsule-reach` and `--dock-capsule-gap` keep their names.
- **Visible changes for a host.**
  - The capsule alone no longer sets `data-persistent` on the root.
  - The capsule region carries `inert` unless the dock is open.
  - A popover, menu or tooltip a capsule seat opened, and their portals' `data-glass-dock-face` stamp, now behave as a run seat's: stamped, and closed on the fold.
  - A dock with a capsule needs a folded face of its own (the `collapsed` slot or a persistent seat).
- A patch release that changes a shipped default is the owner's call. The slot is in no stable release before 11.2.0, and both sites that use or plan it asked for this posture.

## For the changelog

- **A folded dock hides its capsule, which parts from the dock as it opens.**
  - Folded, the `#capsule` slot takes no room in the dock, and its seats are hidden and out of the tab order and the accessibility tree.
  - On an expand the capsule buds from the dock's trailing end, its corners round and its gap opens as the dock grows, and its seats come in as it parts. A fold runs the same way back, and a reversal continues from where the dock is.
  - With Reduce Motion on, the capsule's seats fade in where they land and out where they stood.
  - A popover, menu or tooltip opened from a capsule seat closes as the dock folds, as one opened from a run seat does. Focus on a capsule seat, or inside what it opened, moves to the folded face, and Escape on a capsule seat folds the dock and moves focus there.
  - The capsule holds any number of seats. Where the run and the capsule outgrow the open dock, the run gives way and scrolls.
  - A dock with a capsule needs a folded face of its own: a `collapsed` face or a persistent seat.

## Should-fix items from round 1's critique

| item | what this round did |
| --- | --- |
| S1, the invitation's browser popover | SITES item 6 rewritten: what happens on a fold, and the two ways out (`keepOpen()`/`release()` on its `toggle`, or `hidePopover()` when the dock folds), with the first recommended. The README says the same for any host. |
| S2, ROOT named the page's mount wrongly | `ROOT.md` names the page as it is (`collapse="closed"`, with `mount=open` as a switch) and cites the critic's open-mount readings. |
| S3, the stale `onPressStart` comment | cured in row 05 (above). |
| S4, the card and rounded shapes | routed to dock-1112 row 01's re-cut, with the critic's readings as its RED (above). |
| S5, the WebKit seam line on the first frame | named here and in `ROOT.md`; routed to the tenth pass with the critic's readings (below). Not cured: the bud's plate reaching under the dock's own plate while the seam is closed is a change to the plates' stacking that needs its own paint witness in both engines. |
| S6, the WebKit face moving on the expand's first frame | recorded below and in the tenth pass's carries. |

## Open, with the reason

- **Many seats at a phone's width (the owner's question).** The capsule keeps every seat whole, and where the run and the capsule outgrow the open dock, the run gives way and scrolls (the dock's budget law: the run is its one flexible member). Six seats at 390 with a coarse pointer leave the run a 56 px port with no whole seat; three leave 206 px (two seats); at 1440 six fit (`ROOT.md`). The choices: (a) the run gives way (built, and what README now states); (b) the capsule takes the run's own overflow form past a share of the room, scrolling with a cut cap; (c) a wrap, which breaks the dock's one row. **Recommended default: (a) for 11.2.x**, with the README telling a narrow dock to keep its capsule short or hold many people in one seat (Home Assistant's stack of faces does this today). (b) is a second scroller beside the run, against the budget law, and belongs with the tenth pass's many-seats input (`dock/wi8/INPUT-many-seats-2026-11-15.md`: "one rule, not a per-site choice").
- **A vertical dock's first frame** (round 1): its cross extent steps from 58 to 64 px in the first frame of every expand, as a vertical dock with no capsule does on rc.5; over this lane it shows as a 3 px bud residual at T≈0. To the tenth pass.
- **The popover at 390** (round 1): a popover on a capsule seat sits 67.8 px off its seat's centre in every tree, as it meets the viewport's edge.
- **S5, WebKit's seam line at T 0.** In Playwright WebKit the two plates abut at the bud's leading edge in the first frame of an expand and the last of a fold, and the clip's column there differs from the folded rest by up to 22/255 over 62 rows (light); Chromium shows 10/255 over 18 rows. It is carried from rc.5, whose own seam reads 23/255 in WebKit, so it is no regression in size; the cure moves it from the pad into the folded face.
- **S6, WebKit's face on the first frame.** The face's centre moves 0.69 px (1440, light) and 1.06 px (390, dark) between the folded rest and the first morph frame, against rc.5's 0.48 and 0.75 and the twin's 0; through a reversal it steps up to 0.99 px against the twin's 0.59. Chromium reads 0. The likely cause is the larger counter-scale (E/F) of an open pair over a smaller folded face, rounded by WebKit.

## What the tenth dock pass carries (11.3.0, `dock/wi8/`, paused)

- **The scalar's law for the pair.** The silhouette's ends are linear in T between the folded and the open rest. The bud b = r + (K − r)·T, from the rest corner r. The gap is G·part, with part = clamp(1 − (1 − T)/w) and neck = clamp(T/w), w = `--dock-fade-window` (0.55). The dock's plate is scaled by m/s about its leading edge, and the capsule's by g/s about its trailing edge, with its corners counter-scaled by g. Read per frame against this law (`tools/probe.mjs` `lawOf`): this round, at most 0.02 px in Chromium for 1, 2, 3 and 6 seats.
- **The inert capsule, of the face.** It is out of the roving set, the hover's persistent-part test, `data-persistent` and the collapse's focus target; the hand-off sends its focus to the folded face; and its seats are of the dock's face (`DockFace`), so what they open closes on the fold. A redesign that renders the region elsewhere keeps all six.
- **The reduced-motion show/hide fade.** Regions the change shows or hides fade in place (the `hidden` set the measure takes in `first()`).
- **The run's clip carries the bud term** (`+ b`), and dock-1112 row 12's single declaration must too.
- **Many seats.** The question above, with its readings, joins the many-seats input.
- **WebKit's first frame:** the vertical cross step (58 → 64), the seam line (S5) and the face's move (S6), with the critic's readings.
- **Costs.** This lane's script and CSS deltas (above) count as the redesign's inputs, beside GM-12's fade and rc.5's capsule script.

## The orchestrator's ruling at the close (2026-12-07 04:36)

The lane closed after two rounds. Round 2 holds after fixes (`critique.md`, Round 2): nothing blocks, and row 05 cures round 1's B1 at its root. Rows 01 to 06 land on release/11.2.1 in one landing seat with dock-1112's rows (`driver/release/land-1121-2/`). They go on top of the branch's head (`ac9de04cd`): the version commit is not moved, the lane's lines join 11.2.1's CHANGELOG section in their own commit, and the ratchet is rebound after, measured on the committed tree.
- **S1, dock-1112's rows.** This file's "Dock-1112's rows over this lane" read dock-1112's `ea84a737` patch. Its current patch is `fa3e1868` (round 4, cut over release/11.2.1). The landing seat owns the re-cut of dock-1112's rows 01 and 12 over this lane: the bud's floor goes on `--_dock-capsule-lead`, the corner the folded card shows at T 0 (dock-1112's LANDING, point (a)), and row 12's single run-clip declaration carries `+ var(--_dock-capsule-bud)`. Round 1's first-frame readings for card and rounded (`critic/r1/chromium-paint.json`) are its RED.
- **S2, the CHANGELOG.** 11.2.0's published section stays as published. Row 06 lands without its `CHANGELOG.md` hunk; its README part lands, and "one to three" goes from every other living text. 11.2.1's section takes this lane's lines from "For the changelog" above, the any-number line with them.
- **S3, Home Assistant's letter.** The People-sheet line is wrong once the faces move into the capsule: the house folds the dock itself with `collapse()`, so the sheet's focus return finds a hidden, inert seat and drops to the body. The letter gives the two ways out: hold its fold rule while its sheet is up, or return focus to the folded face. The landing's `SITES.md` carries the corrected letter.
- **S4, the invitation's letter.** Its figures are refreshed from refine's head at the hour the letter is sent, not now: the all-JS cap (209.9 KB at `ee0e5a3`), eight seats on one plate (`65a0c74`), and 11.2.1's wait, half the dwell (0.4 s to 6 s).
- **The press a fold lands under** (the critic's note, read from source, not run). A capsule seat pressed while the idle wait or a host's `collapse()` folds the dock goes inert mid-press, and its click is lost; on 11.2.0 it landed. The landing seat reads it in Chromium and Playwright WebKit on `v11.2.0` and on the landed head, by `collapse()` mid-press and by the wait. If the head loses the click, the cure holds the capsule live for the press as `pressKeepaliveLayer` holds the run, in its own row with a unit case RED before and GREEN after; the template's "The region is inert while the run is" is then true without exception.
- **The `data-persistent` comment** in `GlassDock.vue` says the root carries it while any persistent region renders; it says the capsule does not count, in the row that lands it.
- **Version.** The capsule's folded posture changes in a patch release. The owner asked for it, both sites that author or plan `#capsule` asked for it, and no prop keeps the old one.
