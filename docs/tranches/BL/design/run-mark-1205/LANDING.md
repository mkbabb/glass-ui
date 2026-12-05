# The run mark marks only a seat, and the caption floors at 14 px below 768 px: landing

Build seat, `claude-opus-5-5`. Round 1 from 01:49, round 2 from 03:22, 2026-12-05 by this Mac's
clock. Nothing on any branch was changed, staged or committed. The causes, the cures and the
readings are in `ROOT.md`; what each site sees is in `SITES.md`; the critique of round 1 is
`critique.md`.

## The base

Round 1 read `release/11.2.0` at `7985347cf` (`v11.2.0-rc.4`) at 01:49. At 01:51 the rc.5 train
landed on it: the detented sheet (`6c1f96f17`), GM-12 (`a763218bb`), the capsule slot M-26
(`a3201a55f`), the spring's frame step (`a3ef59df9`) and the Dialog's origin (`4db900890`,
`76414be25`). Round 1 cut both patches on `76414be25`. At 02:57 the touch-press row landed over it
as `90cb12268`, which changes `useDockClickIntegrity.ts` and its keepalive test only.

Round 2 read the head at 03:22 and again before cutting: `90cb12268`. Its trees, readings and both
patches are on `90cb12268`. At 03:58, with every reading taken, the head read `544f552aa`: a menu,
popover or non-modal dialog inside a shadow root closes on its own trigger once. It changes the
overlay module, `DialogContent.vue`, `SheetContent.vue` and their tests, no file either patch
touches, and both patches apply on it unchanged (`git apply --check` in a scratch tree,
`readings/r2-apply-544f552aa.log`).

## The patches

| file | sha256 | bytes | applies on |
| --- | --- | --- | --- |
| `rows/r68-1-1120.patch` | `e99a0faaedcdfa6b14c767d4e33e0895224d02f6a5211e026f6b0e65ebc1cb57` | 13,381 | `release/11.2.0` at `544f552aa` and `90cb12268` (and `76414be25`). Not on rc.4 (`7985347cf`): its `run.css` context is GM-12's (below) |
| `rows/gr-1-1120.patch` | `9f4c92d59559d64e72fdf200aeb8dcc298c6fb0071bdaa0a4332854c33d2b094` | 5,254 | `release/11.2.0` at `544f552aa`, `90cb12268`, `76414be25` and `7985347cf`. Unchanged from round 1 |

`git apply` from the repo root. Each patch changes source, docs and its own tests only;
`CHANGELOG.md` and `.bundle-ratchet` are left alone so neither collides with another row. The two
touch no file in common and apply in either order.

### rows/r68-1-1120.patch (5 files, 120 lines in, 15 out)

- `src/components/dock/composables/useDockRunMark.ts` (+11 −7): `DESTINATION`, the one selector
  for where the run's destination stands: a current child of the run, a declared seat
  (`data-glass-dock-seat`) anywhere in the run that is current, or the current element inside one.
  `destinationOf` queries it and loses the PagerDots line. Six of the added lines are comments;
  round 2 rewrote two of them to say a composite keeps its marker while the seat rule leaves it
  undeclared, and is a seat once a site declares it.
- `src/components/dock/styles/run.css` (+8 −3): the rule that clears a marked seat's own fill, and
  the reduced-motion rule that paints it back, read the same three arms instead of any
  `[aria-current]` in the run; one comment line says so, with the same condition.
- `src/components/dock/README.md` (+6 −2): the interaction contract names the seats, and says a
  composite that is not a declared seat, such as `PagerDots`, keeps its own marker.
- `tests/components/custom/dock/GlassDock.run-mark.test.ts` (+94 −2): one helper,
  `visibleOverflow()`, for happy-dom's empty `overflow`; "a current item inside a seat that is not
  the run's destination draws no mark"; "still marks a declared seat that a site holds in a group
  of its own" and "still marks the current link inside a declared seat" (one `it.each`); the
  static case pins the seat-scoped rules and that no rule reads `[data-marked] [aria-current]` at
  any depth.
- `tests/components/custom/dock/GlassDock.run-mark-pager.test.ts` (+1 −1): its header said the
  mark lands on the first `aria-current` element; it now says the current seat.

### rows/gr-1-1120.patch (4 files, 24 lines in, 11 out)

- `src/styles/tokens/light-dark.css` (+15 −6): `--type-caption-floor: 0.875rem` leaves the coarse
  block for its own `@media (pointer: coarse), (width < 768px)` block, with the reason; the coarse
  comment drops the line that said width never carries the floor.
- `src/styles/tokens/sizing.css` (+3 −3), `src/styles/typography/scale.css` (+1 −1): the comments
  on the floor say where it reads 12 and where 14.
- `tests/styles/proportion-register.test.ts` (+5 −1): the token layer's width queries are now two,
  the spacing transposition and the caption floor, and the case lists both.

No new public name. `--type-caption-floor` already existed.

## The unit reads (round 2, on `90cb12268`)

| read | result |
| --- | --- |
| the cure's two run-mark files over the base source (`r2-unit-base-testonly.txt`) | 2 fail, 14 pass: "a current item inside a seat that is not the run's destination draws no mark" (the mark is drawn on the group's item) and the static case. Both "still marks" cases pass: the base reaches any depth |
| the same files over mutant A, the cure without its third arm (`r2-mutant-A.diff`, `r2-unit-mutant-A.txt`) | 1 fails, 15 pass: "still marks the current link inside a declared seat". In round 1 this mutant passed every case |
| the cure: `tests/components/custom/dock` and `tests/styles` (`r2-unit-cure-dock-styles.txt`) | 853 pass, 3 expected fail, 14 skipped, 2 fail. The 2 are the tree's on the base too: `dissolve.test.ts` reads `docs/tranches/BJ/...`, which the archive leaves out, and `backdrop-prefix-normalization.test.ts` reads a built `dist/` |
| `vue-tsc -p tsconfig.test.json` on the cure (`r2-tsc-test-cure.txt`) | 2 errors, both in `FourierField.smoke.test.ts`, which imports the built package an unbuilt tree lacks; none in a file these rows touch. Round 1's `tsconfig.src.json` read (0 errors) stands: round 2 changed only comments in `src` |

Round 1's reads on `76414be25` (`r68-unit-*`, `gr1-unit-*`, `final-unit-*`) stand for the gr-1
patch, which is byte for byte the same.

## The browser reads (round 2, on `90cb12268`)

Chromium 149.0.7827.55 and Playwright WebKit 26.5, one guarded run per engine and tree, WebKit
under the machine's WebKit lock (`readings/chain2.log`). Eleven run-mark modes at 390 (touch) and
1440 (mouse), light and dark, with motion and under Reduce Motion, 88 cells a tree; `ROOT.md` has
the tables.

| | Chromium base | Chromium cure | WebKit base | WebKit cure |
| --- | --- | --- | --- | --- |
| the eight witness modes (atlas, link, wrap, composite, alone, tabs, gregg, tracker) | 44 of 64 | 64 of 64 | 44 of 64 | 64 of 64 |
| `pagerseat`, a PagerDots declared as a seat | 8 of 8 | 0 of 8 | 8 of 8 | 0 of 8 |
| `pagerlink`, links beside a declared PagerDots | 4 of 8 | 4 of 8 | 4 of 8 | 4 of 8 |
| `nested`, links in plain spans | marked | unmarked | marked | unmarked |
| the caption type set, 10 cells | 7 of 10 | 10 of 10 | 7 of 10 | 10 of 10 |

The base's 20 failures in the witness modes are the same cells, for the same reasons, as round 1
read on `76414be25` and the critic on `90cb12268`: the pager's dot painted under Reduce Motion
beside a current link (`link`, `wrap`), the mark ending on a step list's current step
(`composite`) or drawn on it (`alone`). The cure with rc.4's PagerDots line put back
(`tools/variant-guard.diff`, read in both engines) passes `pagerseat` 8 of 8 and fails the same 4
reduced `pagerlink` cells. atlas's own dock fails all 8 on rc.3 in both engines (round 1's
`*-atlas-r3` readings), which is atlas's report.

## The stack (rc.5)

Re-read at 03:29 on `90cb12268` in a scratch tree (`tools/stack.sh`,
`readings/r2-stack-90cb12268.log`), each row at the sha given (the file's sha256, first 16):

| row | sha256 (16) | on the head | with these patches |
| --- | --- | --- | --- |
| GM-12, a dock never cuts under Reduce Motion | `d9774934a93c6046` | landed (`a763218bb`). The whole file no longer reverses, because M-26, landed after it, changes `dockMorphMeasure.ts` again; its `run.css` and README parts each reverse on the head | shares `run.css` and the dock README with the run mark. The run-mark patch is cut over GM-12: its second `run.css` hunk sits where GM-12 took the old reduced-motion transition rule out, and it leaves GM-12's reduced-motion layer at the end of the file as it is. That layer transitions the same three places the cure paints, so a reached seat's plate fades in under Reduce Motion (ROOT has the frames). On rc.4, without GM-12, that hunk does not apply |
| M-26, the capsule slot | `744e3df20877e883` | landed (`a3201a55f`); its file reverses | shares the dock README, at a different section. The capsule's seats are not in the run, so the run mark never reads them, before or after |
| the dwell fold | `7ab178e10142c847` (round 1 read `88a75ae8c32ff9b0`; it changed at 02:36 and now touches `constants.ts` too) | applies | applies over both patches, and both apply over it; the two orders give the same tree. It shares the dock README only, and `DOCK_SEAT_ATTR` in `constants.ts` is intact after it |
| the touch-press row | `bb4a4d2bdb597253` | landed (`90cb12268`); its file reverses | no shared file |

The caption patch shares no file with any of the four.

## CHANGELOG lines for 11.2.0-rc.5

- **A dock's run mark lands only on a seat.** The selected plate a navigation dock draws and
  glides now marks a seat of the dock: a child of its run that carries `aria-current`, or a
  declared seat (`data-glass-dock-seat`, which `DockControl` carries) anywhere in the run that
  carries it or holds the element that does. A composite in the dock that is not a declared seat
  and marks its own current item, such as `PagerDots`, keeps its own marker: the dock draws no
  square plate under that item, leaves its fill alone while another seat is current, and under
  reduced motion no longer paints it with the dock's selected fill. A current link held in a
  wrapper of the site's own, neither a child of the run nor a declared seat, is no longer marked;
  put `data-glass-dock-seat` on the link itself, not on the wrapper, since a declared seat takes the
  run's roving tab stop.

- **Captions and small controls read 14 px in a narrow window.** Below 768 px the caption step
  floors at 14 px under any pointer, as it already did under touch, so `sm` buttons, `sm` badges,
  menu labels and shortcuts, and captions read at least 14 px in a narrow desktop window (12.0 px
  at 320 and 12.2 px at 390 before). A mouse window 768 px or wider keeps the fluid step.

## For the critic: round 1's blocking items

1. **SITES left out atlas's second `md` carry.** The atlas letter now names both: EntityDetail's
   `actionSize` and sci's /usf "Show all" (`moreSize` in `StateDisbursementBars.vue`, read at
   `u/rc4-sci` `ca962bf8`). Both can go at rc.5. "Show all" keys on `isTouch`, so dropping it
   changes only a finger's reading, 16 px to 14 px. SITES lists what the letter rests on: the
   seat query (`MQ.phone`, `max-width: 767.98px`, the floor's band), and the `md` rung under a
   mouse (14 px to 480, 14.72 px at 767, computed from the tokens).
2. **The letter said the floors hold 14 px where they do not reach.** It now says the floors hold
   the text they cover, and gives the right seat's four `sm` action buttons their own line:
   under a mouse they read 13.0 px at 768 and 13.5 px at 1024 on rc.4 and on rc.5, no floor
   covers them, rc.5 keeps that band fluid, and whether they take `md` or a floor there is atlas's
   call. Round 2 also checked Gregg's letter for the same overclaim: Gregg's `--text-label` floor
   is the page's one caption-step reader, so its line holds.
3. **"A composite keeps its marker" was false for a declared composite.** Cured by option (a): the
   README line, the CHANGELOG line and the two source comments now state the condition ("not a
   declared seat", "left undeclared"), `ROOT.md` has a section on the shape rc.4 skipped and the
   cure marks, and the atlas letter asks atlas to keep the attribute off its pager. Why not
   option (b), rc.4's line: with a link current beside a declared pager, the two `run.css` rules
   still reach the pager's dot through the declared-seat arm, so under Reduce Motion the dot paints
   the dock's selected fill on the base, on the cure, and on the cure with rc.4's line kept
   (`tools/variant-guard.diff`), in both engines. The line would fix half the shape, for one
   component. ROOT gives the reads.

The notes: the third arm now has a unit case (item 2 of the unit reads), the mock is one helper,
`tools/sum.mjs` now checks that a marked seat stays unfilled in every frame with motion and that
its plate fades in under Reduce Motion, the dwell fold's sha is current, and the CHANGELOG says
"such as `PagerDots`" and what a site with a wrapped link does. The two notes for the orchestrator
on the caption floor (the 1 px step at 768, and the 768 boundary against the spacing set's
`max-width: 768px`) are in `ROOT.md` under GR-1.
