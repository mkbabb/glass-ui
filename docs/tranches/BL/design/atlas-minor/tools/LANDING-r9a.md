# DataTable and Dialog for atlas: the landing

Seat: claude-opus-5-5, BUILD round 9, 2026-12-04 (the totality audit's run `atlas-minor-r9`, for 11.2.0-rc.5). The readings are in `ROOT.md`, what each site sees in `SITES.md`.

**The base.** release/11.2.0 read **b172fbfed** at 16:09 (rc.4's version commit 0c8e590a6 and the bundle ratchet's rebind; rc.4 not tagged yet, its slider press row still to land), read from `~/Programming/.glass-release-1120` with `git log` and `git archive` only, without `docs/`. On it the sheet lane's MB-08 is applied first, `sheet-rows/cure.patch` (sha256 5d200f87), which lands first in rc.5 and carries the phone lane's slide (`sheet/detents/travel.ts`). Every row here is cut over that tree. The other shas this round cuts over or reads: the phone cure cec95c8e5 and the leave fix c55b2add5 (both on the head), dock-frames' `frameStep` 0f76cef5b (on the head), m1-ports' M-11 with the shared origin module 0b0db9b70 (on the head), the dock-rail lane's `rows/GM-12.patch` 5c45888f (15:36) and the capsule slot's `rows/M-26.patch` 6af83e43 (14:07). Nothing on any branch was changed, staged or committed.

Each row is its own patch in `rows/`, cut from one tree (`trees/r9-work`: the base, MB-08, then each row as a commit), so each applies on the one before it. `cure.patch` is the three together over the base with MB-08, with an index of the rows at its top. Round 8's rows and `cure.patch` are kept in `tools/rows-r8/` and `tools/cure-r8.patch`; its records in `tools/*-r8.md`.

## The rows

| Patch | sha256 | Row | What it holds | State | Stacks with |
|---|---|---|---|---|---|
| `rows/4-M-5.patch` | e127c7d9 | M-5 | `useSpringMount`'s preset as a getter; every `useSpring` steps its spring on its own frame loop by `frameStep`; the detent engine's spring legs (rung changes, throws, releases, spring backs), its scrim floor's spring and the path it plays with no box step on `frameStep` too. Re-cut from round 8's `4-M-5.over-repin.patch` (c20f845d): its `useSpring.ts`, `useSpringMount.ts` and README hunks apply as they were; its detent hunks are rebuilt on MB-08's engine (`detents/use.ts`, and `travel.ts`'s `playPath`), with the detent clock test rewritten for the slide (the open with no box, and a rung change). | ready to land after MB-08: type-checks alone, its suites pass, its five new tests fail on the base, and a rung change across a 120 ms stall moves the sheet 68 px in that frame in Chromium and 88 px in WebKit, against 328 and 369 px on the base, where 33 ms of the spring is at most 114 px (`ROOT.md`, M-5) | MB-08 (it does not apply without it: `travel.ts` and `detents/use.ts` are MB-08's); GM-12 in either order (no shared file) |
| `rows/5-M-4.patch` | 6aa2aa68 | M-4 | `Dialog`'s `origin` and the plate's grow from its opener (as round 8, re-cut over surfaces' Dialog rows: the shadow-root modal and the 24 px corner); `useSpringMount`'s `hold` and `lead`, with R8-1's cure (the lead keeps coming in on its own clock after the hold lets go, and the handover stops it); and Q-9 on its default: a plate that fills the room (half the viewport or more each way) grows on `bloom`. | ready to land after M-5: type-checks on M-5, its suites pass, the round-8 critic's late-body cells read no stop in either engine with or without Reduce Motion, on light and dark pages, the builder's six Dialog cells and the four held closes hold in both engines on the room-sized row, and its three changed or new tests fail on round 8's source (`ROOT.md`, M-4) | M-5 (the preset getter); MB-08 below M-5 |
| `rows/7-M-11-dialog.patch` | 44b9892f | M-11, the Dialog's half | The Dialog reads the shared origin module (`_shared/overlay/origin.ts`, landed with M-11): `DialogOrigin` is `OriginSource`, and the frame is `originFrame`. Its `+` and `-` lines equal m1-ports' `M-11-dialog.patch` (310d8f8d); only the index lines differ. | ready to land right after M-4: it applies on M-4 as it is, the src type-check is clean, and the dialog and container suites pass | M-4 |
| `cure.patch` | 418da694 | the three | M-5, M-4 and M-11-dialog over the base with MB-08 | its tree equals `r9-work`'s | |

The table's rows landed on release/11.2.0 and shipped in 11.2.0-rc.1: M-6 af776209b, M-3 9f7fdfdaa, M-1 27a8330cf and M-2 101d6f95a, M-2 on dock-frames' `frameStep` (0f76cef5b, merged forward as 816751aab). M-7 has no code. Round 8's stand-in is not needed on either branch.

**The order in rc.5.** MB-08, GM-12, M-26 (if its round 4 holds), M-5, M-4, M-11-dialog, as the release seat's brief gives it. Over MB-08 and GM-12 the three rows apply in that order with `git apply`, and also with GM-12 after them; the src type-check of that stack is clean (`trees/r9-stack`), and its whole unit suite fails only the tests that read `docs/` or a build an archived tree does not have, the same tests by name as the base (`ROOT.md`, Units and types). The capsule slot's `rows/M-26.patch` is round 3's cut and applies neither on the base nor over GM-12 5c45888f (`dockMorphMeasure.ts`), as the audit records; it shares no file with these rows, so its re-cut changes nothing here. M-5 needs MB-08 under it; M-4 needs M-5; M-11-dialog needs M-4.

**New public names**, all on 11.2.0's CHANGELOG with the rows: `Dialog`'s `origin` (read now; was `DOMRectReadOnly | null`, read nowhere) and the type `DialogOrigin` (with M-11-dialog an alias of the shared `OriginSource`); `useSpringMount`'s option `preset` as a getter, its option `hold` and the returned `lead` (`useSpringMount` is exported from `@mkbabb/glass-ui/motion`). Nothing is renamed or removed. The rows add code, so the release's bundle ratchet takes a rebind with them; the packed size was not measured here.

## Round 8's items

- **R8-1, a late body stopped the scrim in mid-fade (blocking).** Cured as the round-8 critic's trial put it, in `useSpringMount.ts`: the hold watch no longer stops the lead when the hold lets go; the handover stops it as it clears it. The round-8 test that asserted the stop now asserts the lead's own clock running through the release, and a Dialog test reads the scrim rising on every frame after a body lands in mid-fade; both fail on round 8's source (`ROOT.md`, M-4).
- **LANDING's base line.** Above: release/11.2.0 at b172fbfed with MB-08.
- **M-2's type-check note.** M-2 landed after dock-frames, so the gap the critic named (`git apply --check` passes M-2 without `frameStep`; only the type-check catches it) did not bite. The same holds for these rows: `git apply` does not see that M-5 needs `frameStep` and `useSpringMount`'s getter, so each row's landing is type-checked on the rows before it (`ROOT.md`, Units and types).
- **DESIGN §5.2 and the note.** Rewritten to the reading: the scrim comes in on one clock from the press whatever the body's delay (DESIGN §5.2; NOTE-atlas, "The opening").
- **The dark cells.** The witness page now follows the context's colour scheme through glass's `.dark` class, and the dark cells read a dark page (`ROOT.md`, M-4).
- **SITES.** Home Assistant's deploy line now builds on glass 11.1.4; gaggle's newest site branch (site-r-w6) has the reach-row rule at `page.css:364` and opens three sheets at [0.5, 0.92], the feed sheet among them. Both are corrected.
- **Every open from an origin whose plate is not mounted waits a tick** (should-fix, not taken). With R8-1's cure the release no longer stops the lead; the handover does, in the same tick, because the position is still at 1 when the hold lets go. No frame shows it, as before. Reading the clock in the wait's first frame would drop a style read and an armed frame per first open; it is left as the critic described it.

## The owner questions this round settles on their defaults

- **Q-9, the panel row on a room-sized plate: `bloom` kept.** Read as the default's words say: the spring table keeps `bloom` for room-sized growth because the fired deploy's rebound on a room-sized plate reads as wobble, so a plate that fills the room grows on it. "Fills the room" is drawn at half the viewport each way; atlas's 1,248 × 828 plate at 1440 is in, a 512 px plate is not. If the default meant the build as it stood (`panel` everywhere), the reversal is the one preset line in `DialogContent.vue` and its test.
- **Q-10, a guard against `document.body` as an origin: no guard**, as built.
- **Q-7, the Dialog's reduced fade: the shared 200 ms hold in 11.2.0** (L5), as built; it moves with O-350 in 11.2.1.

## Not taken, and routed

- **atlas's `check:boxes`**: routed to 11.2.0's G-4, where atlas runs it on the candidate (`close-1120`).
- **D7 and the tag.** `fit` ships named in P5 with DESIGN §9's text; the precepts commit and the submodule bump are `close-1120`'s, before 11.2.0's tag.
- **A moving column's content mounting again** and **the cards' caption while they hold no rows**: the booking seat's (`placement-1204`), as later-minor items.
- **L5** stands: the reduced Dialog fade keeps the shared 200 ms hold in 11.2.0.
