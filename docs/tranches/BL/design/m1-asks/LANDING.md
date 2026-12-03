# atlas's three asks, glass-wide: the landing

Seat: claude-opus-5-5, BUILD round 3, 2026-12-01 from 12:05. Base: release/11.2.0 at 27a8330cf, its head when the round started (`git log` at 12:05). release/11.2.0 was cut on Dec 1 at 11:15 from release/11.1.2 at 697e7b750 (§8, the amendment of 12-01 11:20), and carries atlas-minor's M-6, M-3 and M-1 since 11:18. During the round dock-frames landed on release/11.1.2 (0f76cef5b) and was merged into release/11.2.0 (816751aab), and atlas-minor's M-2 landed over it (101d6f95a, 12:25). The landed dock-frames equals the variant read below (b4e78f6f) in every dock and HandMark file, and the cuts were read again on 101d6f95a. The roots and readings are in `ROOT.md`; what each site sees is in `SITES.md`; the stacking reads are `readings/r3-stack.txt` (on 27a8330cf) and `readings/r3-stack-head.txt` (on 101d6f95a), both from `tools/r3-stack.sh`.

## The patches

| Patch (sha256) | Row | What it holds | State | Stacks with |
| --- | --- | --- | --- | --- |
| `M-13.over-M-10.patch` (3b500563) | M-13, the landing cut | M-13 over the M1 ports' `hoverIntent` (M-10): the prop's wait is the one the pointer's move starts (`startHoverIntent`), so it counts from the move too. The dock README and the prop's doc say so. The test file has one more cell than `M-13.patch`'s: a 300 ms `hoverIntent` on a dock scrolled under a still pointer stays shut, and opens 300 ms after the first move. | in review: round 3's cure for the round-2 critic's R2-1; the round-3 critic has not read it | Any tree with M-10 on it, as `M-10.patch` (27f92f2a) or `M-10.over-dock-frames.patch` (3c4c7bb1), with or without M-9 (`M-9.patch` a76ba4fe, its over-cut a05aac34 and that over-cut's 12:30 recut 306cee2f), dock-frames (its variant `cure-release-11.1.2.patch` b4e78f6f, and as landed on release/11.2.0) and the dock-and-rail lane's `cure.patch` (7d490fcc at 12:05, f654aed3 at 12:30). It misses on a tree without M-10. |
| `M-13.patch` (02bdc913) | M-13 on a tree without M-10 | Round 2's patch (59961ae9, kept as `tools/M-13-round2.patch`) with one doc comment changed (`onMouseEnter`'s, the round-2 critic's nit). | in review, with the over-cut: the round-2 critic read its behaviour and found nothing blocking but the landing | The head alone; dock-frames' variant and dock-and-rail, in either order. It misses over M-10 (`useDockState.ts:502`). |
| `M-14.patch` (f66d7cc7) | M-14 | HandMark holds still: no scroll ink lag and no hover, press or focus re-ink; the draw and its 200 ms fade stay; the stroke and the band read a host's `--hm-ink`, else `--primary`, and a mark's `color` still wins. | ready to land: unchanged since round 1, and the round-1 and round-2 critics each reproduced every claim in both engines with nothing blocking | The head alone; dock-frames' variant, which changes the draw's per-line delay in the same style block, in either order; every stack below. |
| (none) | M-15 | A Slider's own box 44 px tall on a coarse pointer, each end of a range a 44 px target inside it. | routed: it stands on the slider lane's rows 149 and 152 (K6), and that lane has not run (no record folder at 12:05; LIVE queues `bl-1112-slider.js` after Dec 2) | the slider lane's patch, when it exists |

## Landing order

One order, §6.2's: on release/11.2.0, the M1 ports land before the asks.

1. rc.1's lanes, as LIVE lists them: dock-frames (landed, 816751aab), the phone cure, repin-leave, atlas-minor's M-2 (landed, 101d6f95a) and its motion rows, the dock-and-rail rows. None of them needs anything from the asks.
2. rc.2: the M1 ports (B14). With dock-frames on the branch, M-10 lands as `M-10.over-dock-frames.patch`.
3. Then the asks: `M-13.over-M-10.patch`, then `M-14.patch`. B3's rows and the phone-register rows share no file with either, in either order.

The over-cut applies after either of M-10's cuts, so it is the one M-13 cut for step 3. `M-13.patch` is for a branch that reaches the asks without M-10 (M-10 held back by its critic, say). Then M-10 comes second and needs its own cut over M-13: the M1 ports' `M-10.over-M-13.patch` (fb37c3d7, recut as e8daf603 at 12:30) misses over dock-frames at `GlassDock.vue:29`, so on today's branch it would need one more cut.

So the M1 ports' LANDING steps 3 and 4 (M-10 cut over M-13, and once more over M-13 and dock-frames) are not used in this order, and M-10's README sentence on what the wait counts from goes with M-13, which lands second and carries it.

**What was read on the head as it stands** (`readings/r3-stack-head.txt`, `git apply --cached` on 101d6f95a, 12:30, with the neighbours' patches as they stood then: dock-and-rail f654aed3, M-9's over-cut 306cee2f, M-10's 3c4c7bb1):
- `M-13.patch` and `M-14.patch` apply on the head, together in either order, and over dock-and-rail.
- `M-13.patch` misses over `M-10.over-dock-frames.patch` (`useDockState.ts:502`); the over-cut applies over it, with or without M-9's over-cut, and over the landing stack (dock-and-rail, M-9's and M-10's over-cuts). M-14 applies after each.
- The rest of the train in LIVE's order (the phone's `cure.patch` 6bc97806, repin-leave's `cure-release-11.1.2.patch` 2da5a406, dock-and-rail, the M1 ports' six rows, B3's fourteen), then the over-cut and M-14: both rows apply at the end. Repin-leave misses over the phone, and B3's 45, 52a and 146 miss; those are their own lanes' rebases, and none touches the asks' files.

**What was read on 27a8330cf** (`readings/r3-stack.txt`, with dock-frames' variant applied in place of its landing):
- Both M-13 cuts and M-14 on the head: `M-13.patch` and `M-14.patch` apply, together in either order. The over-cut misses there, as it should.
- Over M-10: `M-13.patch` misses at `useDockState.ts:502` (R2-1). The over-cut applies over `M-10.patch` alone, after M-9 and M-10 in either order, over dock-frames' variant with `M-10.over-dock-frames.patch` alone or with M-9's over-cut, and over the landing stack: dock-frames' variant, dock-and-rail, M-9's and M-10's over-cuts. M-14 applies after each.
- The whole train in LIVE's order: dock-frames' variant, the phone, repin-leave, atlas-minor's M-2, dock-and-rail, the M1 ports' six rows, B3's fourteen, then the asks. The over-cut and M-14 apply at the end. On the way, repin-leave misses over the phone cure, M-11 misses without M-4, and B3's 45, 52a and 146 miss; those are their own lanes' rebases (L3 and their LANDINGs), and none touches the asks' files.
- The other order, for the record: `M-13.patch` then `M-10.over-M-13.patch` applies on the head, and misses over dock-frames' variant (`GlassDock.vue:29`), as the round-2 critic read.
- The M1 ports' round 2 is under way. At 12:22 its tree held M-9's round-2 commit (its README changed) and M-10 as `M-10.patch`; the diffs of those two branches against its base, then the over-cut and M-14, apply on 27a8330cf (scratch index). The over-cut rewrites two of M-10's doc lines (its README paragraph and the prop's doc comment), so if M-10's next cut changes either, the over-cut is cut once more over it, a doc-only merge.

**The suites on the landing stack** (`readings/r3-units.txt` and `readings/r3-units-head.txt`, `tools/r3-units.sh`, vitest with two workers):

| tree | dock and HandMark suites |
| --- | --- |
| 101d6f95a, dock-and-rail (f654aed3), M-9 and M-10 over dock-frames (306cee2f, 3c4c7bb1), `M-13.over-M-10.patch`, `M-14.patch` | 37 files, 365 passed, 1 expected fail, 1 skipped; `vue-tsc` on the source passes |
| the same stack without the asks, with the asks' two test files | 20 of 57 fail, as on 27a8330cf |
| 27a8330cf, `M-13.patch`, `M-14.patch` | 33 files, 341 passed, 1 expected fail, 1 skipped |
| 27a8330cf, `M-10.patch`, `M-13.over-M-10.patch`, `M-14.patch` | 34 files, 347 passed, 1 expected fail, 1 skipped |
| 27a8330cf, dock-frames' variant, dock-and-rail (7d490fcc), M-9 and M-10 over dock-frames (a05aac34, 3c4c7bb1), `M-13.over-M-10.patch`, `M-14.patch` | 37 files, 366 passed, 1 expected fail, 1 skipped |
| the same stack without the asks, with the asks' two test files | 20 of 57 fail: the 16 intent cells of ROOT's RED list (the new `hoverIntent` cell among them) and the 4 HandMark cells |

The full suite and the browser cells on the landing stack are in `ROOT.md` (round 3).

## Neighbours not in the order above

- **The dock lane (rows 168, 217, 93).** Its rows edit `useDockState.ts` and `GlassDock.vue`; it has not run (no record folder; LIVE queues `bl-1112-dock.js` behind rc.2's lanes), so this round has nothing of it to take. Its rows land after the asks and are cut over M-13 as landed.
- **The dock-and-rail lane.** Its patch is new and moving (7d490fcc at 12:05, f654aed3 at 12:30) and touches the dock README two paragraphs below M-13's. Both M-13 cuts apply over both. If its README hunk moves before it lands, the over-cut is read again over it.
- **The slider lane.** No file in common with M-13 or M-14. M-15 is built over it.

## M-15 and the dates

B15 closes for rc.2 (Dec 3) with M-13 and M-14. The slider lane runs after Dec 2, so rc.2 ships without the 44 px box. M-15 then rides a later 11.2.0 candidate if the slider lane lands before 11.2.0's tag, or 11.2.1 if not; either way it is built over that lane's patch. §2.1's line that 11.4.0's BM-5 builds on "11.2.0's coarse box (M-15)" moves with it. Which release carries it is the orchestrator's choice.

## What the CHANGELOG says (for the 11.2.0 close)

- A collapsed dock that opens on hover now opens 60 ms after the pointer moves onto it, as before, but no longer when the page scrolls it, or its own layout slides it, under a still pointer: then it waits for the pointer to move. The same holds when the page could not see where the pointer went (it was over an embedded frame, or a drag, a context menu, a select's list, another window or another tab had it). Focus still opens it at once. A dock's `hoverIntent` counts from the same move.
- HandMark holds still once drawn: it no longer trails its word while the page scrolls, and a hover, press or focus no longer redraws it. The draw and its fade are unchanged.
- New: `--hm-ink`. Set it on any ancestor to give HandMark its ink, and the highlight its hue, when a mark has no `color`; it falls back to `--primary`.
