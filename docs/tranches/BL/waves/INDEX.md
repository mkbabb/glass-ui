# BL — wave index

One row per wave. The source of record for scopes, loop gates and edges is `../PLAN.md` (§3, §4, §5); this index restates §3's rows for lookup and carries no edges. "Loop" names the design loop whose convergence gate the wave waits on. Split families hold only the part PLAN §3 names.

**The release column is the one record of which release carries a wave.** No wave header, band table, progress line or PLAN section states a release of its own; where one still does (PLAN §1 and §2 name 10.2.0 and 11.0.0), this column wins. The column was rewritten from the release train on 2026-12-04 by the booking seat (`../driver/resume/totality/placement/PLACEMENT.md`; the rows are in `../driver/RELEASE-TRAIN-PLACEMENT.md` until the orchestrator merges them into `../driver/RELEASE-TRAIN.md`). Its values:

- **10.1.5, 11.0.1, 11.0.2, 11.1.0, 11.1.1, 11.1.2:** the release that shipped the wave or its named part.
- **11.2.1, 11.3.0, 11.4.0, 12.0.0, 13.0.0:** the release that carries it, with its train row (rows 225 and up for 11.2.1, T-, F- and Z- rows) and its lane. A lane reads each booked row's defect on its own base first and closes a row a later release met.
- **retired:** no release carries it, with the reason. A retirement that waits on an owner answer names its docket row; the default stands until he answers (`../driver/resume/totality/placement/OWNER-DOCKET.md`).
- **"Ahead of it":** INBOUND rows booked to a wave that shipped in a release before the wave itself. The row ids are INBOUND's.

The wave specs were written at 10.1.0 for 10.2.0 (band 0) and 11.0.0 (bands A to L). 10.2.0 was never cut, and 11.0.0 published as the u/b7 merge without the band waves. On 2026-12-04 each unplaced wave was re-measured by symbol on release/11.2.0's head (`b172fbfed`) and placed by the patch rule (`../driver/RELEASE-TRAIN.md`, "The patch rule"): a cure rides 11.2.1, a new default or a new public name a minor, a removed or renamed public name 12.0.0. A wave whose parts differ in kind is split, and its cell names each part.

Releases that carry INBOUND rows and no wave keep their own lists: 10.1.5 (the `release-10.1.5` worktree's `docs/release-10.1.5/`), 11.0.1 (`../driver/glass-11.0.1-scope.md`), 11.1.1 and 11.1.2 (`../driver/glass-11.1.1-scope.md`). 11.2.0 is atlas's adoption minor (M-1 to M-15, M-25, M-26) and carries no band wave. 11.3.0 is the dock redesign, W-I.8 on `bl/dock/wi8`. 12.0.0 carries W-R.1, W-G.7, W-J.1, W-J.2 and BM's removals. 13.0.0 is the blob run: W-G.1, W-B.9, W-G.5 and W-G.5b, in that order on one branch cut from master after `v12.0.0` is merged (`W-G.1.md` §0.1, §0.2); 12.0.0 never waits on it. BL closes with 12.0.0 (Z-28).

| id | band | release | families | scope | loop |
|---|---|---|---|---|---|
| W-0.1 | 0 | 11.4.0: F-19, lane B29 (`bl-1140-material.js`), re-derived over 11.3.0's plate. O-104 rows 3 and 4 (the ring's ink, a 3:1 floor) ride 11.2.1 (row 234, B9) | F-31 (split), F-24 (split) | O-62 light veil recut at the token; O-66 §1/O-66a Select and Input on one field surface; menu selected row off the veil-ink plate | D3 |
| W-0.2 | 0 | 11.4.0: F-20, lane B29 | F-71 (split: O-76) | per-item `--toggle-tint` for the pressed ToggleGroup item, mix values from D3 | D3 |
| W-0.3 | 0 | 11.2.1: row 225, lane surfaces-1121 | F-29 (split: O-77 as amended by O-77a; O-89) | ConfiguratorLayer header: no ellipsis on either line; inline when it fits, stacked when not. The easing readout literal and the row's token name wrap (O-89) | — |
| W-0.4 | 0 | the register's attribute leaves `data-reveal`: 12.0.0 (Z-19, lane B33), with a MIGRATION row, since 11.1.1's CHANGELOG documents `data-reveal="overlay"` on a site's own `.glass-reveal` element. Met: the z leg in 10.1.1 (`11cc55ea9`, the menu role takes `z-popover`); the menu contract's focus wait in 11.1.2 (`5269259a0`) | F-22 (split: O-78, O-81 (4)) | menu content on `z-popover`; `data-reveal` namespaced; menu-contract focus wait | — |
| W-0.5 | 0 | 11.3.0: T-32, lane B16 | F-63 (split: O-79) | MIGRATION: the 7.0.0 paper line and the Button variant → emphasis + tone table | — |
| W-0.6 | 0 | 11.3.0: T-28, T-17's lane (`bl-1130-marks-depth.js`) | F-65 (split: O-81 (5)) | constellation `z` from its own stream; the 3.13.0 draw order pinned | — |
| W-0.8 | 0 | 11.3.0: the carrier through W-I.8 (T-1) and the additive remainder (T-20), lane B19; Q-10 ruled in rulings-10. Its two breaks ride Z-15 (12.0.0) | F-16 (the extent and morph, with O-83 and O-88), F-17, F-29 (split: O-84a) | the dock collapse unit from D2's converged spec: collapsed form, one continuous morph, every facility, scroll compact, rim, the cap's rest a length, the metric token, the demo witness suite | D2 |
| W-0.9 | 0 | 11.3.0: T-29, lane B16 | F-71 (split: O-74b) | the card title rung as a named scale token, `--type-card-title`, at its current size | — |
| W-0.10 | 0 | 11.1.0 for PopoverContent (O-178). TooltipContent's half: 11.3.0, T-30, lane B16 | F-71 (split: O-82) | one declared `reference` on PopoverContent and TooltipContent | — |
| W-0.11 | 0 | retired: superseded by the low-blur register (Z-13, O-260) and W-R.1's budgets; O-87's token rows ride Z-18 (lane B32) | F-31 (split: O-87 lighting tokens) | O-87's token-level refinement: lower blur radii, one-layer modal shadow, no dock glow; values from D3 | D3 |
| W-0.12 | 0 | 11.3.0: T-21, lane B19, decided on W-I.8's carrier | F-16 (split: L04-M33, a disease row) | the zero-width morph window decided and built on W-0.8's landed carrier: `.dock-layer--full`'s state rule takes the morph gate or is struck | — |
| W-0.13 | 0 | none: a deploy, not a release. First from master, then on each published tag (`W-0.13.md`) | — (O-192) | the demo site at glass.babb.dev: CF Pages `glass`, deploy on each published `v*` tag, infra precepts rewritten for glass | — |
| W-0.7 | 0 | retired: 10.2.0 was never cut; each release's site letters carry the relay | F-68 (split: 10.2.0 relay) | the 10.2.0 cut and the consumer relay | — |
| W-R.1 | R | 12.0.0 (Z-7). Its paint half of O-221: 11.3.0 (T-19). G7 and G8: 11.2.1 (lane B6); G2, K2 and O-225's paint: 11.2.1 (lane B9). None of the five shipped in 11.1.1 | — (O-203, O-208, O-209, O-210, O-218, O-220, O-221, O-225) | restraint as 12.0.0: the gleam, the press indent, the enter blur and overshoot, `--focus-ring-shadow` and the dock grain deleted; one enter grammar; D5's engagement landing; weight; the budgets after their owed design pass; G4, G5, G6, G9, K1, G12; one height engine | D5 (closed) |
| W-A.1 | A | retired: a harness with no published surface, set aside by the owner's 2026-07-13 gates ruling; a release battery that meets a harness fault fixes it in that release's close | F-05 | visual harness repair | — |
| W-A.2 | A | retired: met by the BI and BK gate collapse (19 npm scripts, no proof scripts at `b172fbfed`); its five `it.fails` latches ride the waves that own their subjects | F-01, F-02, F-03, F-06, F-09 | W-REGISTER-COLLAPSE: 40-60 invariants, bites on shipped detectors, #10 sink struck, latches retired | — |
| W-A.3 | A | retired: superseded by O-310's browser-free CI (`4db0b22dd`) | F-04 | W-VISUAL-CI: the wired set in CI, both engines | — |
| W-A.4 | A | retired as a wave: the GPU lane is how each viz lane reads (B21, B30); the WebGPU floors and the chroma floor fold into W-G.1 (13.0.0) | F-08 | the GPU-backed leg with a chroma floor | — |
| W-A.5 | A | 12.0.0: Z-20, lane B34 | F-10 | W-PAYLOAD-INVARIANT | — |
| W-A.6 | A | 11.3.0: T-49, the owner's own reads in real Safari on the candidate, which release-1130 lists and records; a scripted Safari session runs only if he lifts the no-headed-browser law for one guarded session (owner note). Step 0 met: AllowRemoteAutomation true since 2026-11-04 (OW-3) | F-07 | W-SAFARI-BAND, step 0 the owner checkbox | — |
| W-B.1 | B | retired: a gate over the ledger, set aside by the gates ruling; the 2026-12-04 totality audit walked the ledger | F-11 | `verify-ledger.mjs` on the committed LEDGER's four terminals | — |
| W-B.2 | B | the reply letter drafted by the booking seat, sent with rc.5's letters; the intake retired (sites write to INBOUND through their relays); its 7.0.0 MIGRATION row 11.3.0 (T-32, B16) | F-71 (split: intake, reply) | W-MAIL-INTAKE and the reply letter | — |
| W-B.3 | B | retired: the 2026-12-04 totality audit carried every owner ask; D-3's laws stand in the precepts | F-14 (split: carry, D-3) | W-RECAP-CARRY; the eight laws' text of record | — |
| W-B.4 | B | retired into the owner docket (OW-7); each glance's subject rides its lane | F-15 | owner glances with captures (rim, cartoon under-stamp, aurora per category, header text, confirm, slider floor) | — |
| W-B.5 | B | retired, as the wave decided; its tracked drag e2e set aside by the gates ruling | F-13 (split: C-4) | decide V-A95 | — |
| W-B.6 | B | retired: HandMark leaves in 12.0.0 (Z-11) and TextMark ships in 11.3.0 (T-17). Ahead of it in 11.1.0: O-183, O-190, O-206 | F-13 (split: #51) | decide HandMark's colour windows and π-SCROLL | — |
| W-B.7 | B | retired, as the wave decided; its tombstone comments leave with W-C.2 (Z-20) | F-13 (split: #44) | decide the tags field | — |
| W-B.8 | B | 11.3.0: T-31, lane B16 | F-13 (split: #28) | decide DotRing's export and RT-28D | — |
| W-B.9 | B | 13.0.0, the blob run's second wave, with the four amendments of `W-G.1.md` §0.4 (owner question OQ-1 there) | F-13 (split: #45) | decide the constellation and move it onto WebGPU (built here); deletes the Canvas2D module with its last caller | — |
| W-B.10 | B | retired on OW-6's default (the Σwidth denominator kept); `useAnisotropicExtent` folded into W-I.6 as hallmark 1's mechanism (no symbol owed), not built with hallmark 1 on the owner note's default | F-13 (split: #46) | decide the Σwidth denominator and `useAnisotropicExtent` | — |
| W-B.11 | B | retired, as the wave decided | F-13 (split: #78) | decide the design-canon re-author | — |
| W-B.12 | B | retired, as the wave decided | F-13 (split: GAP-B2b) | decide the shadcn IDIOM-CLEARED column | — |
| W-B.13 | B | an owner act (OW-1, OW-2): the `release.yml` edit rides the first release after he turns on the Trusted Publisher | F-13 (split: C-1, C-3) | Trusted Publisher, then the `NPM_TOKEN` deletion and the `release.yml` env edit | — |
| W-B.14 | B | retired on OW-9a's default | F-14 (split: R2-06-03) | decide the source-derived colour registers | — |
| W-B.15 | B | R56: 11.3.0, T-21, lane B19. R11: retired on OW-9b's default | F-14 (split: R3-01-16) | decide scroll glide | — |
| W-B.16 | B | 11.3.0: TextMark (T-17, T-17's lane). HandMark's removal: 12.0.0 (Z-11) | — (the marks study) | TextMark and the mark-underline / mark-highlight / mark-clear classes, additive | — |
| W-B.17 | B | 11.3.0: the plate (T-4, B20), the glyph (T-25, B20), the no-snap check (T-26, B20), the dock seats' hover and current values (T-5). 11.2.1: the focus ring's tween (row 236, B9), the authorized fades (row 241, B11). 11.4.0: presence and follow (F-29, bm6-presentations). 12.0.0: the dock's controls onto `.plate` (Z-12), the press and the gleam's sites (Z-7). New rows: N3 (T-38, F-28), N4 (F-30), N7, N8 and N11 (Z-25) | — (O-278, O-284, O-285, O-286, O-332) | intent-first motion: the plate, the glyph, presence, follow, the authorized fades, the focus ring, the no-snap check | — |
| W-B.18 | B | 11.4.0 with BM-5 (F-3, F-10). The `loupe` prop's removal: 12.0.0 (Z-2) | — (the slider study) | the slider while held, the expanded view, the removals | — |
| W-B.19 | B | 11.3.0: T-17 (T-17's lane), on its six owner defaults with a Safari look at the close | — (the depth study) | depth and parallax: three placements, one stylesheet | — |
| W-C.1 | C | retired: drivers, tools and captures are this tranche's durable records under the owner's 2026-10-06 rule; the wave's premise is reversed | F-61 | one scratch root; no tooling in `docs/` | — |
| W-C.2 | C | 12.0.0: Z-20, lane B34; `DISSOLVE_DIALECTS` leaves with Z-27 | F-62 | W-DEMETA-II and the E-10 invariant | — |
| W-C.3 | C | 12.0.0: Z-20, lane B34 | F-63 (remainder) | W-DOC-TRUTH invariants | — |
| W-C.4 | C | 12.0.0: Z-20, lane B34. #47b's dead dock tokens: 11.3.0 (T-21) | F-64 | W-TOKEN-HYGIENE | — |
| W-C.5 | C | 12.0.0: Z-20, lane B34. Ahead of it: O-175 (1) in 10.1.5 (through O-182); O-175 (2) and (3) in 11.1.0 | F-65 (remainder) | W-DARK-ONE-ARM, generated tables, one colour leaf, one randomness source | — |
| W-D.1 | D | 12.0.0: Z-20, lane B34, with W-G.7 (Z-8). The three missing subpaths (`./alert`, `./skeleton`, `./accordion`): 11.3.0 (T-33, B16) | F-55, F-56, F-57, F-58, F-59 | W-COLOCATION and the placement seal | D1 |
| W-D.2 | D | 12.0.0: Z-20, lane B34 | F-60 | W-PERIPHERY | — |
| W-E.1 | E | 11.4.0: F-30, lane bm6-presentations | F-85 | W-SAFE-EDGE | — |
| W-E.2 | E | 12.0.0: Z-21, lane B35. The containment row (O-61 R-1): 11.2.1 (row 229, surfaces-1121). Ahead of it in 11.1.0: O-184 (the rounded table) | F-21 | W-SURFACE-GEOMETRY and the containment row (the state fill is W-H.1's) | — |
| W-E.3 | E | 12.0.0: Z-24, on BM-10's native sheet (Z-3's lane). The peek floor (O-137): 11.2.1 (row 248, sheets-1121). Ahead of it in 11.1.0: O-179 (the sheet shear) | F-32, F-74, F-65 (split: detent floor) | the Sheet: dock-reach inset, resolved detent ladder, anchored-edge bleed | — |
| W-E.4 | E | 12.0.0: Z-19, lane B33, with the top layer (O-358 (2), LF-6). Its fault riders: 11.2.1 (rows 246, 247). Ahead of it in 11.1.0: O-178 (the popover reference) | F-22 (remainder) | the overlay layer contract: z, edge, dismissal, host, outside, block ceilings | — |
| W-E.5 | E | 11.4.0: F-28, lane bm6-presentations | F-41 | W-TOAST: store, queue, announce channel, placement | — |
| W-E.6 | E | 12.0.0: Z-21, lane B35. Ahead of it in 11.1.0: O-158 (the bare Badge) | F-26, F-27, F-28 (less X-G1's selected fill) | W-CHIP | — |
| W-E.7 | E | 12.0.0: Z-21, lane B35, with LF-1's base size | F-29 (remainder) | W-DENSITY-DECIDE, then the sweep; one coarse type model | — |
| W-E.8 | E | 12.0.0: Z-21, lane B35 | F-30a | the off-role 12 px rung re-seated; role invariant | — |
| W-E.9 | E | the SegmentedTabs fold: 11.4.0 (F-11, bm6-presentations). The rest: 12.0.0 (Z-21, B35) | F-33 | W-CEL-CONTAINER (the configurator envelope is W-E.14's) | — |
| W-E.10 | E | 11.2.1: row 243, lane B12, read against the rebuilt demo | F-34, F-25, F-20 | the demo remainder, OKLCH stills, the shell at the phone cell | — |
| W-E.11 | E | 12.0.0: Z-20, lane B34. Ahead of it in 11.1.0: O-173 G2 (fonts as files) | F-35 | the brand face: one path, preloaded, a display ruling | — |
| W-E.12 | E | 11.0.2 (`065ae4240`) | F-36 | the pager worm's length read | — |
| W-E.13 | E | retired, met: the deck's `@page` half in 10.1.4, the print layer in 11.1.2 (`9cbb5a314`); a dark page's ink on paper is read in 11.2.1 (row 233) | F-80 | W-PRINT | — |
| W-E.14 | E | 11.2.1: row 230, lane surfaces-1121; `--configurator-stage-min` leaves in 12.0.0 (Z-27) | F-33 (split: C-13c) | the configurator envelope, decided and built (a disease row) | — |
| W-F.1 | F | 11.4.0: F-31 with BM-3, lane B23; its removals Z-27. Ahead of it in 11.1.0: O-168 (2), O-180's three sites | F-44 | W-SPRING-ONE | — |
| W-F.2 | F | retired into 11.1.1's reversal rows (O-313, O-319, O-321), BM-6 (F-4) and BM-9 (Z-2); the end-of-gesture helper read in F-30. Ahead of it in 11.1.0: O-181 | F-78 | W-INTERRUPT and the end-of-gesture helper | — |
| W-F.3 | F | 11.4.0: F-32, lane f-rows-1140; the detent throw Z-24; `velocityGate` Z-27 | F-46 | offsets and releases from position | — |
| W-F.4 | F | 12.0.0: Z-25, on W-R.1's height engine (Z-7's lane). Ahead of it in 11.1.0: O-171 R-1, O-189 | F-76 | W-EXTENT-OWNED | — |
| W-F.5 | F | 12.0.0: Z-21, lane B35. Ahead of it in 11.1.0: O-173 G1 (the lateral card swap) | F-79 | W-DIRECTION | — |
| W-F.6 | F | 11.4.0: F-24, lane B30 (`bl-1140-idle-mount.js`); the indicator's parts F-34 (bm4-bm7) | F-45 | compositor-only idle life | — |
| W-F.7 | F | 11.3.0: T-27, through BM-1's one crossfade (T-3), lane B20; `disableTransitions` leaves in 12.0.0 (Z-27) | F-73 | W-THEME-SWAP | — |
| W-G.1 | G | 13.0.0, the blob run's first wave. It takes W-A.4's WebGPU floors and chroma floor | F-47 | W-ONE-ENGINE: WebGL2 deleted (the stroke cascade is not ported), device limits, the backing store under a CSS scale, the CSS ground, the pixel floors on WebGPU, the run's probe folder and harness | — |
| W-G.2 | G | 11.4.0: F-21, lane B30 | F-49 | one device-loss subscription | — |
| W-G.3 | G | the clock half: 11.4.0 (F-23, B30). The luma half: 12.0.0 (Z-18, B32) | F-50 (remainder) | W-LUMA-EVENTED and W-AURORA-CLOCK: no readback, no sourceless loop, a 30 Hz clock | — |
| W-G.4 | G | 12.0.0: Z-23, lane B37 (`bl-1200-aurora.js`), design first | F-48 (split: aurora) | W-AURORA-GREENFIELD | — |
| W-G.5 | G | 13.0.0, the blob run's third wave. Ahead of it in 11.1.0: O-204 (3) | F-48 (split: blob), F-50 (split: blob settle seam) | W-BLOB-GREENFIELD: the colony, one settle signal, no shader shadow, one neutral stamp (O-153, O-204 (1) and (2)) | — |
| W-G.5b | G | 13.0.0, the blob run's last wave | O-172 | blob interaction: the membrane modes, pointer (hover, grab, fling, touch), stir(); after W-G.5 | — |
| W-G.6 | G | 11.4.0: F-22, lane B30 | F-51 | the mount-path pass | — |
| W-G.7 | G | 12.0.0 (Z-8), built in lane B34 with W-D.1 | F-52 | the shader-free aurora derive subpath, one door per binding; CSS per subpath (`./styles/<entry>`), which is also O-208's G11 | — |
| W-H.1 | H | 12.0.0: Z-18, lane B32 (`bl-1200-material.js`), with the low-blur register | F-23, F-24 (remainder), F-75, F-21 (split: #84a), F-28 (split: X-G1's selected fill) | W-INK-COMPOSITE: ink on the composite, state separation, state fills on the fill register (D3 FL-6), PRT recession, the live dock (and D3-B's luma publisher, if D3 converges there) | D3 |
| W-H.2 | H | 12.0.0: Z-18, lane B32; OW-8 asked with the blur register | F-31 (remainder) | W-FROST-II: the frost detector, blur rungs at the element (the well is W-H.5's) | D3 |
| W-H.3 | H | retired: its RETIREs on OW-9c's default; its coverage invariant set aside by the gates ruling, its subject W-H.2's detector (Z-18); S6 rides W-J.2 (Z-17) | F-14 (split: R2-06-02) | W-GLASS-REGISTER-DECIDE on the converged ladder | — |
| W-H.4 | H | the boot shell: 11.2.1 (row 244, B12). The low-power register: 12.0.0 (Z-18, B32). The count gates: retired by the gates ruling | F-53 | W-PERF: count gates, boot shell, the low-power register decide | — |
| W-H.5 | H | 12.0.0: Z-18, lane B32 | F-31 (split: #25, #82 G-F2) | the transmissive well (a disease row) | D3 |
| W-H.6 | H | 12.0.0: Z-18, lane B32 | F-13 (split: L06-08, T-45) | the backdrop's edge sample, decided BUILD and built (a disease row) | D3 |
| W-I.1 | I | 11.3.0: T-21, lane B19, its additive parts on W-I.8's carrier; the cut cap's tokens leave in 12.0.0 (Z-27). Ahead of it in 11.1.0: O-169 (border progress), O-188 (the gliding mark) | F-16 (split: corner, edge witness), F-18, F-71 (split: badge seat) | the rest of the dock on W-0.8's carrier: plate and cut cap, run and paint, edges, the state attribute, the crash-free edge, O-85's fold, W-0.8's cap length kept or struck | D2 |
| W-I.2 | I | 11.3.0: T-21, lane B19 | F-19 | one marker-based member query; toolbar name | — |
| W-I.3 | I | 11.2.1: row 239, lane B10 (the script half). Ahead of it: O-161 (the CSS half) | F-77 | W-HOVER-GUARD, CSS and script | — |
| W-I.4 | I | retired: three RETIREs on OW-9d's default (the fullscreen bloom, three islands, the detached satellite); the split leg and the goo returned by the owner's later word (M-26 in 11.2.0, BM-12 in 12.0.0); S1's link verb rides W-K.6 (Z-22); its BUILD rows are T-11's inputs (T-21, B19) | F-14 (split: R2-06-01) | W-DOCK-COMPOSE-DECIDE inside D2 | D2 |
| W-I.5 | I | retired: fission returned as the owner's capsule slot (M-26, 11.2.0) and BM-12's goo (12.0.0); the comment sweep rides W-C.2 (Z-20) | F-16 (split: #48) | the retired facilities, Q-9 (a disease row) | D2 |
| W-I.6 | I | 11.3.0: T-21, lane B19: hallmark 5 (the stagger); hallmark 2 (the overpull at the run's edge) built as a follow past the end that returns without passing it, with its witness; hallmark 1 (the plate's stretch while it moves) not built under the owner's November restraint ruling (`restraint.md:125-127`), quoted in its LEDGER row, unless he names the dock's growth among his morphs (owner note item 1); the R-7 captures on OW-5's default | F-54 (split: #67, #90) | the dock hallmarks, OWED-3, the R-7 captures (disease rows) | D2 |
| W-I.7 | I | 11.3.0: T-21, lane B19 | F-21 (split: C-8) | the dock run's box: border-box, the seat transition, the ring reserve (a disease row) | D2 |
| W-I.8 | I | 11.3.0: T-1, lane B19 (`bl/dock/wi8`, the tenth pass); its `beside` slot and `.plate` move in 12.0.0 (Z-12) | — (O-195, O-200, O-202, O-222, O-224, O-171 R-2, O-129 rows 3 and 4, O-180 (3), the carrier half of O-88) | the dock redesign: the bare `#beside` seat, the width glide with the timed fade, D2's carrier on master's dock; no DockCluster | D2 (closed) |
| W-J.1 | J | 12.0.0 (Z-9), with W-K.11 (Z-26) | F-30b | the selectable multi-line tile | D4 |
| W-J.2 | J | 12.0.0, inside W-R.1 §2.3 (Z-17) | F-54 (remainder: the engaged rung) | the engagement register, component-wide: D5 is closed (`../design/engagement/LANDING.md`) and its landing is built in W-R.1 | D5 (closed) |
| W-K.1 | K | 11.3.0: T-46, lane B28 (`bl-1130-asks.js`), with O-358's shadow-root rows | F-81 | W-ROOT-RELATIVE | — |
| W-K.2 | K | 12.0.0: Z-21, lane B35 | F-37 | W-COMMAND | — |
| W-K.3 | K | 11.4.0: F-30, lane bm6-presentations; O-104 (11)'s dock half 11.3.0 (T-21) | F-38 | W-FOCUS-LIFECYCLE | — |
| W-K.4 | K | its paint and forced-colours arm: 11.2.1 (rows 234, 235, B9). Its removals: 12.0.0 (Z-10) | F-39 | one ring register with its forced-colours arm | — |
| W-K.5 | K | 11.4.0: F-30, lane bm6-presentations | F-40 (remainder) | one current-row channel (C-9 is W-K.11's) | — |
| W-K.6 | K | the naming misses: 11.2.1 (row 237, B10). The rest: 12.0.0 (Z-22, B36) | F-42 | the a11y sweep and one keystroke predicate | — |
| W-K.7 | K | 12.0.0: Z-22, lane B36 | F-43 | W-ARRIVAL | — |
| W-K.8 | K | 12.0.0: Z-22, lane B36 | F-82 | W-FORM-PARTICIPATION | — |
| W-K.9 | K | 12.0.0: Z-22, lane B36 | F-83 | W-FINDABLE | — |
| W-K.10 | K | 12.0.0: Z-22, lane B36 | F-84 | W-TEXT-ONCE | — |
| W-K.11 | K | 12.0.0: Z-26, with W-J.1 (Z-9's lane) | F-40 (split: C-9) | options take their focus model from the listbox; Card's own role and tabindex (a disease row) | — |
| W-L.1 | L | 11.4.0: F-25 and F-26, lane B31 (`bl-1140-api.js`); its breaks Z-27; its four declines closed with their recipes | F-71 (split: API-ask cures) | each API ask cured, answered or declined (O-65 P-1/P-2, CardHeader actions, spectrum fill hook, theme menu row, #76's moving anchor, O-74 §5/§7/§13, O-86) | — |
| W-L.2 | L | 12.0.0: Z-22, lane B36; O-104 (7) 11.2.1 (row 237) | F-70 | the type surface, runtime witnesses, the strictTemplates fixture | — |
| W-L.3 | L | 12.0.0: Z-20, lane B34 | F-67 | W-PEER-TRUTH: the consumer matrix and SSR hydration | — |
| W-L.4 | L | 11.2.1: row 238, lane B10 (the `bank/segmented-tabs-8.0.2` legs); a peer floor raise Z-20 | F-69 | W-DRAG-MORPH-SETTLE, upstreaming scaena's fork fix | — |
| W-L.5 | L | 11.4.0: F-27, lane B31 | F-72 | the value.js 4.1.0 lock bump and its born-RED | — |
| W-L.6 | L | 12.0.0: B24's census, the whole-surface P-6 pass | F-66 | the P-6 census: wire or delete | — |
| W-L.7 | L | retired: 11.0.0's notices went out without BL's waves; each release's site letters relay | F-68 (remainder) | W-LANDING: 11.0.0 packets and relay | — |
| W-L.8 | L | 12.0.0: BL's close (Z-28), `FINAL.md` with 12.0.0's close | F-12 | the 11.0.0 cut, the close checklist, FINAL.md | — |

Counts: 110 rows (band 0: 13, R: 1, A: 6, B: 19, C: 5, D: 2, E: 14, F: 7, G: 8, H: 6, I: 8, J: 2, K: 11, L: 8). PLAN §5's walk counted 102; W-0.13, W-R.1, W-G.5b, W-I.8 and W-B.16 to W-B.19 were added after it. Of the 110, 23 are retired (W-0.7, W-0.11, W-A.1 to W-A.4, W-B.1, W-B.3 to W-B.7, W-B.10 to W-B.12, W-B.14, W-C.1, W-E.13, W-F.2, W-H.3, W-I.4, W-I.5, W-L.7), W-B.13 is an owner act, W-0.13 a deploy and W-E.12 shipped (11.0.2); the other 84 name the release of each part they carry, and a split wave names more than one. 18 rows name a loop (D1 1, D2 7, D3 7, D4 1, D5 2); D2 and D5 are closed as design loops (`../design/dock/LANDING.md`, `../design/engagement/LANDING.md`). Every family F-01..F-85 (F-30 as F-30a and F-30b) is in at least one row; the families in more than one row are the splits PLAN §3 states: F-13, F-14, F-16, F-21, F-22, F-24, F-28, F-29, F-31, F-33, F-40, F-48, F-50, F-54, F-63, F-65, F-68, F-71.
