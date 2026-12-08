# The 11.3.0 API lane, round 4: landing

Base: v11.2.1 (`fd26daf23`, the tag), published. Master's tree equals it outside docs/ (checked at the cut, `readings/r4/cut.txt`). No 11.3.0 branch exists yet.

The tree is `trees/r1`, reused. It holds:

- `v1121` (tag): a git archive of v11.2.1, docs/ left out (`3fed899`), 1,709 files, as many as the tag's archive;
- `rows4` (branch): the 19 rows over `v1121`, head `7bdac43`. Round 3's rows (`rows3`, `c5fa84a`) took this round's cures as fixup commits, folded in with `git rebase --autosquash`; `r4-prefold` is the rows before the fold, and its tree equals `rows4`'s.

`cure.patch` is `git diff v1121 rows4`. Each row patch is `git format-patch` of its commit.

- `cure.patch`: sha256 0afc01cf8bb3d1b5f9ae758934ffb38c4d9cd63cbd38aa7cf5ca11a20325c1d8 (80 files, +3416 -299).
- Apply checks (`tools/r4/cut.sh`, `tools/r4/stacks.sh`, on a scratch index over `v1121`): the 19 rows in order apply; `cure.patch` applies; rows 01, 03, 06, 07, 08, 12, 13, 15, 18 and 19 each apply alone, and every other row applies on the rows its "Stack" column names (`readings/r4/stacks.txt`).
- Five rows change in content this round: 05 (M-20), 14 (M-19), 15 (Sweep 5), 17 (G-CH-2) and 18 (CHANGELOG). Rows 06 to 13, 16 and 19 have new sums only because the fold gave their commits new ids, which `format-patch` writes in each patch's header.

## The critic's two items

| Item | Cause | Cure | Reading |
|---|---|---|---|
| M-20: a weight changed on an open light glass plate snapped the plate and the Sheet's muted ink while the scrim cross-faded | The content's spring wrote `transition: none` inline, so `--glass-level` (registered, so it can interpolate) had no clock; the Sheet's muted ink was a plain custom property swapped by an attribute rule, so nothing could interpolate it. | The plate's legs are one list on the scrim's clock (`--_plate-fade` in `dialog/styles.css`: `--glass-level`, `--_plate-muted` and `--_plate-muted-strong`, each on `var(--duration-normal) var(--ease-standard)`, the scrim fill's clock). Where its spring drives the plate, the content writes `transition: var(--_plate-fade)` inline in place of `none` (`PLATE_FADE`, `sheet/motion.ts`), so the spring's values stay the only source of its motion. An inline list outranks the reduced-motion layer's zero clock. A detented sheet and a plate with motion off, where no spring writes a list, add the legs after the floating rung's own three. Under Reduce Motion a carve beside the scrim's keeps the plate's list on its clock (`transition: var(--_plate-fade) !important`). The light glass sheet's two muted inks ride registered `<color>` carriers (`glass/surface-axis.css`, `inherits: false`): the on-glass inks at any other weight, the seat under `strong`. | `plateLive` and `plateOff` (below): on the cure no leg lands in the first frame, in either engine, light or Reduce Motion, either way; the level's largest one-frame step equals the scrim's in the same frame in all 32 light cases. Round 3: the level, the fill and the Sheet's muted ink all land in frame 1 and stay, in both engines and both modes. Unit: three witnesses in `ModalOverlay.test.ts` fail on round 3's code. |
| G-CH-2: under Reduce Motion the list took its new height in one frame, and six leaving rows faded wholly outside its clip; at full motion its edge wiped the leaving rows mid-fade | `motion.ts` eased the list's block size only when rows travel, and from the moment of the key, while the rows that leave fade inside the list's clip for the whole press clock. | The list holds the block size it had while what leaves fades: the hold is the longest leaving fade (each is the press clock times the opacity the element starts from). Then, at full motion, it eases to the new size on the glide's easing, one animation of two phases; under Reduce Motion it takes the new size once the hold ends, when nothing is drawn in the space it gives up. A list that grows eases at once, as before. A query typed mid-hold reads the held size as its start and stops only the motion's own animation. | `shrink` (below): on the cure, no frame has a drawn leaving row with less of it inside the list than before the key, in either engine, light or dark, with or without Reduce Motion, and no row is cut. Unit: the two `keeps a shrinking list's size ...` witnesses in `motion.test.ts` fail on round 3's code (at full motion its ease holds for 0 ms; under Reduce Motion it writes no size at all). |

## Round 3's notes taken

- **`fuzzyMatch` past a letter whose lower case is longer.** `foldCase` (private, `composables/search/match.ts`) lowers the text at its own length: a letter whose lower case is longer ("İ" lowers to "i" and a combining dot) keeps that case's first unit. `fuzzyMatch` folds the pattern and the text with it, so the loop runs to the folded text's end and the positions it returns are the text's; the index and the query fold the same way, so `matchIndices` land on the label. `fuzzyMatch("bul", "İstanbul")` is `[5, 6, 7]`, as on v11.2.1, and "ist" and "İst" find `[0, 1, 2]`. Witness in `engine.test.ts` (fails on round 3's code).
- **A dev warning when `aria-label` sits beside a `DialogTitle`.** `warnTitleBeside` (`_shared/overlay/title.ts`), called from DialogContent and SheetContent inside `import.meta.env.DEV`, so a production build drops it (the eager graph carries none of it). After the content renders it looks for a `[data-slot="dialog-title"]` in the content and says once per surface: `[glass-ui] <DialogContent> was given aria-label "…" beside a <DialogTitle>. …`. The Dialog README, the CHANGELOG and value.js's note say so. Witness in `hidden-title.test.ts`, one per surface (both fail on round 3's code).
- **The CHANGELOG's T-30 line** now says TooltipContent declares `reference`, that a `reference` passed before already reached the placement and placed the hint the same way, and that its type and README line are what is new. fourier's and keyframes.js's notes say the same.
- **The README's non-modal line.** A non-modal surface's content no longer carries `data-scrim`, so `strong` does not firm a plate with no scrim behind it, and the README and CHANGELOG say `scrim` changes nothing there. The witness in `ModalOverlay.test.ts` reads both non-modal surfaces.

## Booked for 11.3.0's release cut

- **A row whose label changes in place stays matched on its first label.** `CommandItem` reads its text in `onUpdated`, which does not run when only its slot's text changes; v11.2.1 does the same through reka's registered text. A theme row whose label flips with the theme is the plain case.
- **The ranking's cost a keystroke.** daraksha's 115-row palette, time to the next frame over "a", "al", "al-", "al-k" and back (the round-3 critic's `daraPerf`): Chromium 7.2 to 18.2 ms against 3.1 to 8.2 on v11.2.1, Playwright WebKit 33 to 62 ms against 10 to 33, about twice. At 400 rows: 58 ms in Chromium and 138 to 147 ms in WebKit, against 12 and 27 to 33 (`readings/r3/*-listperf-400.json`). Whether dropped rows should unmount is G-CH-1's design choice, for a phone reading before the cut.
- **DotRing wrapped directly leaves in one frame under Reduce Motion** (`transition: none`), as the wrapped-row arm already did on v11.2.1; a public door now carries it.
- **The boot-graph ceiling and the bundle ratchet** are taken by whichever of this lane and the dock-run centring row (design/run-centre-1121, going to 11.2.2) lands second, re-measured then on one build with both. This cure's eager graph measures 508,444 B in 58 files, 484 B under row 19's 497 KiB (508,928 B); round 4 adds 72 B (36 B in the Dialog's chunk, 36 B in the entry). The centring lane's patch at 19:50 does not touch `boot-graph.test.ts` (`readings/r4/lanes.txt`). t17-1130 rebinds the same ceiling on its own bytes; whichever cut takes it re-measures as well.
- **The light glass Sheet at the default weight** reads under the text floor on v11.2.1 itself (round 3's edge): for the owner and the sheets work.
- From round 3's record, unchanged: lightningcss's warning on `::highlight(glass-command-match)` (the rule survives the minifier), and the scrim weight's return of an earlier knob, which the brief books.

## Rows

"Alone" means the row applies over v11.2.1 by itself. "On" names the earlier rows whose files it shares.

| Row | State | What it adds | Stack | Patch | sha256 |
|---|---|---|---|---|---|
| G-RC1-4 | ready | `CommandDialog` re-emits and declares `leave-finished`; the Command README | alone | `rows/01-G-RC1-4.patch` | 338ec535ef78a69a890eb0fd39cd18c086ba6c9a4a495196edcbd0b1da4abebb |
| G-RC1-5 | ready | `LeaveFinishedDetail` and `LeaveKind` on the package root (types) | on G-RC1-4 | `rows/02-G-RC1-5.patch` | d016248bfc486f1be87110b55c9be97168186b209523453ac1b1776e6cbf9ef3 |
| M-18 | ready | `TooltipContent`'s `collisionPadding`, default 16; the Tooltip README | alone | `rows/03-M-18.patch` | e00a5fde6df6feaf1671314cdf3fc50e6c8ec5c94770c5714e06436894a8f212 |
| T-30 | ready | `TooltipContent` declares `reference` | on M-18 | `rows/04-T-30.patch` | 6f9036ed173e454883e16bb0d6a5afd6b09f2172565db7c5d6da14d96ac156af |
| M-20 | ready (cured) | `scrim` on `DialogContent`, `SheetContent` and `CommandDialog`; `DialogScrim`; `data-scrim` on a modal's content; the light glass plate firms under `strong`; the fill, the plate's level and the Sheet's muted inks fade on the scrim's clock | on G-RC1-4, G-RC1-5 | `rows/05-M-20.patch` | e22f685d67c4bbbe038d6d8dc2a35afc0cb5cfd73f3caac4e56bb87e2e3e11c7 |
| M-21 | ready | `FourierField`'s `data-unpainted` and `unpainted` | alone | `rows/06-M-21.patch` | a4bfa78cca86f4d093016bf82c9591645ed2083461f462e746d6059c3d247136 |
| M-23 | ready | `data-dock-reserve`, in its own rule; `data-reserve` kept until 12.0.0 | alone | `rows/07-M-23.patch` | 3337679114a0b48a17aeedf80a2b6c5d8061e131c2558d27268004c876f57a7d |
| T-29 | ready | `--type-card-title`, read by `CardTitle`, in the token manifest | alone | `rows/08-T-29.patch` | 12ff3038369ebde843c2ecd877708e1b935e5ec8bfca7f8068cf3ca6fb13d8a3 |
| M-17 | ready | `Card`'s `corner` (`"card"`, `"room"`) and `CardCorner`; the room's corner on the relay | on T-29, G-RC1-5, M-20 | `rows/09-M-17.patch` | 5587ecb1fd468418ed355b96a5c008cb88a25575357e9194fd8e0b1d7b6568a5 |
| T-31 | ready | `DotRing` on `./dot-ring` and the root; the direct-wrap leave arm | on G-RC1-5, M-20, M-17 (`src/index.ts`) | `rows/10-T-31.patch` | d4240d22a0b1df1da0930e2288f20d47a70f2f37563b7de1ac9ebc11c0d7b440 |
| T-33 | ready | `./alert`, `./skeleton`, `./accordion`; a README each | on T-31 | `rows/11-T-33.patch` | a5d29c61baccf78491035c176220bc2c00d1c7aba5953b572a43566098503da5 |
| T-32 | ready | MIGRATION's 7.0.0 rows | alone | `rows/12-T-32.patch` | 6bbc2a80bc8d1272f6d8ec640403f712c69bbe7b4ac861250501ab788977e298 |
| O-336 | ready | `PagerDots`' `#count` slot, its width held from the start; `--pager-text-ink`; the track shrinks | alone | `rows/13-O-336.patch` | a214f6c7e2be2e01f62424ba2dea8afa1dc0d4c615a0a2ac83c43bf598ae4313 |
| M-19 | ready (split) | `ariaLabel` on `DialogContent` and `SheetContent`; a dev warning when a `DialogTitle` is drawn beside it | on M-20 | `rows/14-M-19.patch` | ff83e4a2ba36b81f8feff397dd4b2605a6f43bf618e80d1c22e5d3b62fcabedd |
| Sweep 5 | ready (note taken) | the search engine, its floor per alignment; the ghost passes words the query holds; case folded at the text's length | alone | `rows/15-Sweep-5.patch` | 70b11009ebad626f665c68ebee0d20a94350f8f046b201b9d5a2864ae2e61392 |
| G-CH-1 | ready | `Command` ranks its rows on their drawn text, shortcut left out, a space between elements; marks; the walk by rank | on G-RC1-4, G-RC1-5, M-20 | `rows/16-G-CH-1.patch` | ddced0f658c3abb7906734834d7e8ac70169730ea5e4cba07880966599769b43 |
| G-CH-2 | ready (cured) | the rows' motion, read then written, bounded to the list's view, its own animations only; under Reduce Motion a moved row fades out and in; a shrinking list holds its size until what leaves has faded | on G-CH-1 | `rows/17-G-CH-2.patch` | e695338c7e91ef444357592d55e6506213111536a44ea43491a136a59ac87064 |
| CHANGELOG | ready | the 11.3.0 section above 11.2.1's | alone | `rows/18-CHANGELOG.patch` | 2e71c53214d9ee8238295c235b195a8db9eb2aa6f8224c0ce7a871bb3604cc15 |
| boot-graph | ready (re-measured) | the eager byte ceiling, 496 to 497 KiB, with the measured note | alone | `rows/19-boot-graph.patch` | 8b99a83d88bfcf8facb7e02f0ca7953165b2e5124a18b4ebd92baa0c8ff6aa94 |
| M-19's chip | held: a design pass and the owner's look | the close as a chip on the corner | not in the cure | `held/M-19-chip-round1.patch` (round 1's whole M-19 row, over round 1's stack) | 53b4ecad1d3d0310a4831473f54445e10773cc66d4b49181e2288a47eae4336e |

The same 11.3.0 text is in `CHANGELOG-11.3.0.md` (`tools/r4/changelog.py` applies this round's lines to both), so the release cut can take it without row 18 if other lanes also edit the top of `CHANGELOG.md`.

The record of each new name stands as round 3 gave it (the roster the gates read, the CHANGELOG, the READMEs). This round adds no public name: `PLATE_FADE`, `warnTitleBeside` and `foldCase` are internal, and `--_plate-fade`, `--_plate-muted` and `--_plate-muted-strong` are private custom properties. `regen-exports` reproduces exactly (`readings/r4/regen-exports.txt`).

## Witnesses

Unit (vitest, happy-dom, `--maxWorkers=2`, each a guarded light run; `tools/r4/witness.sh`):
- This round's eight witnesses, in the four files it changes, with src/ and demo/ at round 3's rows (`rows3`): 8 of 42 tests fail, in all four files (`readings/r4/vitest-r4-witnesses-on-r3.txt`). They are: the list's hold under Reduce Motion and at full motion (2); the sheet's carriers, the plate's legs on the scrim's clock, and the inline list with no weight on a non-modal plate (3); the "İstanbul" case (1); the dev warning on each surface (2).
- The 18 runtime witness files with src/ and demo/ at v11.2.1: 56 of 113 tests fail, in 17 files; `command.contract.test.ts` is the passing control (`readings/r4/vitest-witness-on-v1121.txt`).
- On the cure: 18 files, 116 tests pass (`readings/r4/vitest-witness-on-cure.txt`).

Gates on the cure (`tools/r4/gates.sh`, one guarded heavy run at a time): the library build emits `dot-ring.js`, `alert.js`, `skeleton.js` and `accordion.js` (`readings/r4/build-lib-cure.txt`); a fresh `dist-demo/` measures 58 eager files and 508,444 B (`readings/r4/boot-cure.txt`); the full suite, with the eight docs files CI checks out (from v11.2.1), passes 375 files, 3,243 tests, 5 expected fail, 1 skipped, `boot-graph` and `public-surface` among them (`readings/r4/vitest-cure-full.txt`); `vue-tsc --noEmit` exits 0 on src and on tests (`readings/r4/typecheck-cure.txt`); `regen-exports` reproduces exactly.

Browser (`tools/r4/probe.mjs`: the round-3 critic's `plateLive` and `shrink`, plus `plateOff`, the same plate with `motion="off"` from `tools/r4/mounts/zlive.vue`). Pages built by `tools/r4/build.sh` over v11.2.1 (`w-stack`), round 3's rows (`w-r3`) and the cure (`w-cure`), served by a Playwright route with no server; one browser per run, a context per cell, each closed in `finally`. Chromium 149 headless shell, and Playwright WebKit in one run under `guarded --exclusive webkit` (`tools/r4/webkit.sh`); each in light and dark, with and without Reduce Motion, 60 frames a case. Readings in `readings/r4/*.json`, read out by `tools/r4/summary.py`.

`plateLive`, light, a white page: the frames over which each leg changes after the weight moves (frame 1 is the first after it).

| Engine, mode | Case | Round 3 | The cure |
|---|---|---|---|
| Chromium | Dialog, default to strong | level and fill f1 and settled; scrim f2 to f14 | level f2 to f12, fill f3 to f12; scrim f2 to f12 |
| Chromium | Dialog, strong to default | level and fill f1; scrim f2 to f16 | level and fill f4 to f13; scrim f4 to f13 |
| Chromium | right Sheet, default to strong | level, fill and muted ink f1; scrim f2 to f24 | level and fill f2 to f21, muted f3 to f20; scrim f2 to f21 |
| Chromium | right Sheet, strong to default | level, fill and muted ink f1; scrim f2 to f24 | level and fill f2 to f22, muted f3 to f20; scrim f2 to f22 |
| Chromium, Reduce Motion | the same four | every leg f1 | Dialog f2 to f12 and f2 to f10; Sheet f3 to f20 (muted f5 to f18) and f2 to f19 (muted f3 to f17); the scrim over the same frames, within a frame |
| WebKit | the same four | every leg f1; scrim from f2, over 18 to 20 frames | Dialog f2 to f19 both ways; Sheet f2 to f19 (muted f3 to f17) and f2 to f20 (muted f3 to f18); the scrim over the same frames, within a frame |
| WebKit, Reduce Motion | the same four | every leg f1 | Dialog f2 to f19 both ways; Sheet f2 to f20 (muted f3 to f18) and f2 to f21 (muted f3 to f18) |

- In every light case on the cure, the level's largest one-frame step falls in the same frame as the scrim's, and the two are the same share of their change within 0.03 (32 of 32 cases, `plateLive` and `plateOff`). Chromium's largest is 0.14 to 0.47 of the change, in a long headless frame the scrim takes as well; WebKit's 0.12 to 0.21.
- `plateOff` (motion off): on the cure the level, the fill and the Sheet's muted ink tween with the scrim in both engines, with and without Reduce Motion, and none lands in frame 1 (the level starts at f2 or f3 and ends between f11 and f24 with the scrim; the muted ink starts between f3 and f6). On round 3, at full motion, the level and the Sheet's muted ink landed in frame 1 and the fill followed on the floating rung's press clock; under Reduce Motion all three landed in frame 1.
- Dark, both engines, with and without Reduce Motion: the plate's level, fill and muted ink hold still at every weight on round 3 and on the cure, since the plate's rules are light only, and the scrim cross-fades over 11 to 23 frames.
- At rest the cure reads as round 3 in both engines (the default Sheet's muted ink `rgb(112, 89, 66)`, the strong one `rgb(70, 55, 42)`, the same plate fills), so round 3's contrast readings at rest stand.
- v11.2.1 has no weight; nothing moves (the control).

`shrink`: eight rows, "durham" leaves one, and the list goes from 384 px toward 106. Per case: the frame the list first moves and the frame it comes to rest; rows cut (drawn in one frame, gone in the next); and clipped frames, where a drawn leaving row has less of it inside the list than before the key (the eighth row starts 69 % inside, below the list's scroll fold).

| Engine, mode | v11.2.1 | Round 3 | The cure |
|---|---|---|---|
| Chromium, light | 106 in f1; 7 rows cut | moves f2, 106 at f38; 1 cut; 198 clipped frames in 7 rows (Raleigh Charter at 0.94 opacity, 1 % inside) | 384 through f37, moves f38, at 101 (the glide's dip below 106) when the 60 frames end; none cut or clipped |
| Chromium, light, Reduce Motion | the same | 106 in f1; 6 cut, 231 clipped frames (Wake County at opacity 1, none of it inside) | 384 through f36, 106 at f37; none cut or clipped |
| Chromium, dark | the same | moves f3, 106 at f38; 1 cut; 198 clipped frames | 384 through f37, moves f38, at 102 when the frames end; none cut or clipped |
| Chromium, dark, Reduce Motion | the same | 106 in f1; 6 cut, 252 clipped frames | 384 through f38, 106 at f39; none cut or clipped |
| WebKit, light | the same | moves f2, 106 at f20; 2 cut; 99 clipped frames | 384 through f17, moves f18, 106 at f35; none cut or clipped |
| WebKit, light, Reduce Motion | the same | 106 in f1; 6 cut, 126 clipped frames | 384 through f18, 106 at f19; none cut or clipped |
| WebKit, dark | the same | moves f2, 106 at f20; 3 cut; 103 clipped frames | 384 through f20, moves f21, 106 at f39; none cut or clipped |
| WebKit, dark, Reduce Motion | the same | 106 in f1; 6 cut, 126 clipped frames | 384 through f20, 106 at f21; none cut or clipped |

Round 3's readings of the other cells (`readings/r3/`) stand. This round's code reaches the list's size when a query narrows it (`shrink`), the plate under a weight change (`plateLive`, `plateOff`), and, read by unit witnesses only, case folding, the non-modal content's attribute and the dev warning.

## Edges and choices a critic should read

- **A narrowing query takes longer to close at full motion.** The leaving rows fade first (37 frames in headless Chromium here, 17 to 20 in WebKit), then the list closes on the glide, so it comes to rest about as many frames later than round 3's did (WebKit f35 against f20; in Chromium past the 60 frames read, against f38). The rows that stay move into place during the fade, so the list answers the key at once; only its edge waits.
- **The stylesheet path restates the floating rung's three legs** (`background-color` and `box-shadow` on the press clock, `outline-color` on the instant clock, from `glass/ladder.css`) before the plate's, for a detented sheet and a plate with motion off. If the rung's list changes, that copy follows it. The live path writes only the plate's list, as it wrote `none` before.
- **The plate's legs run under Reduce Motion.** It is a fade of the plate's frost and ink, which moves nothing, as the scrim's fill does.
- **The ink carriers are the light glass sheet's at every weight.** At the default weight they hold the inks the floating rung gave (`--on-glass-muted` and `--on-glass-muted-strong`), read the same in both engines.
- **The dev warning reads the content when it renders and when the label changes**, so a `DialogTitle` added later by a `v-if` alone is not seen. It names the misuse; the README carries the rule.
- **`foldCase` takes a longer lower case's first unit.** "İ" folds to "i", so "istanbul" finds "İstanbul" and its marks land on the label's own letters. A text with no such letter folds as `toLowerCase` does.

## The running lanes

Checked with `git apply --cached --check` on a scratch index over v11.2.1 and over the cure (`readings/r4/lanes.txt`):
- run-centre-1121 (its patch as written at 19:50): applies over both. It shares `dock/README.md` with this cure and does not touch `boot-graph.test.ts`.
- t17-1130 is cut on round 2's stack (`63f2dc716`), so it applies over neither, as round 3 recorded. It shares `CHANGELOG.md`, `package.json`, `subpath-policy.mjs`, `fourier-field/README.md` and `boot-graph.test.ts` with this cure.

## The consumer and the owner's question

As round 3 recorded them (LANDING at `76f8d099e`): daraksha's contents palette ranks its surahs on the cure where v11.2.1 kept book order; its note in SITES says how to keep book order. The owner's question stands: should Command keep an in-order filter (for example `rank="off"`)? Nothing is built for it. No site passes `scrim` or `aria-label` on a DialogContent, SheetContent or CommandDialog at origin/master, so this round's changes to both reach no site's markup.

## Placed, not built here

As rounds 2 and 3 placed them, unchanged: M-19's chip (held for a design pass and the owner's look; round 1's whole row in `held/`); menus-1121's 120 (the grasp's subject rule, needs a re-cut and an owner for `GlassDock.vue`), 64/b (the hover note's links by keyboard, needs its own brief) and 190 (the firm plate, to the owner's look with a note to value.js first); PagerDots' restyle (a design pass first). B17 (AvatarStack, M-16) runs its own design loop; M-22 is dropped.

## Not run

- No live check on a deployed site, and no consumer rebuilt against the cure.
- The browser cells for a detented sheet under a weight change. The rule that carries its list is the one `plateOff` reads with motion off, and the unit witness reads it.
- `plate3`'s contrast at rest was not re-read: the resting values are unchanged (above).
- The `.bundle-ratchet` rebind and `npm pack`'s install arm, which go with the boot ceiling to whichever lane lands second.

## The orchestrator's ruling at the close (2026-12-07 21:01)

The run (`wf_c8ad8a56-df0`) ended at about 21:00 after four rounds. Round 4 cured round 3's two motion items in both engines, light and dark, with and without Reduce Motion. Its critic did not hold, on two items that round 4's own cures added. This lane is for 11.3.0, so nothing in it is urgent. The 19 rows go to the 11.3.0 landing, which builds these two fixes in their rows' places, each with its witness red on the row and green on the fix:

- **B1, the muted-ink carriers.** `--_plate-muted` and `--_plate-muted-strong` are registered `<color>` with an initial value of transparent. Only `:not(.dark *)` rules give them a value, so in dark they rest at transparent. A flip to light under an open light glass Sheet then blanks its muted lines in frame 1. keyframes' phone controls pane is that scene.
  - **Cure, as the critic names it:** give the carriers their on-glass value in every scheme (`:where([data-slot="sheet-content"][data-surface="glass"])` with no scheme scope), keeping the light-only `--muted-foreground` pointers and the strong seat.
  - **Witness:** a flip cell in both engines, with and without Reduce Motion, and a unit read that the carriers' declaration is not scoped to light.
- **B2, the dev warning that no site gets.** `warnTitleBeside` sits in `if (import.meta.env.DEV)`, which the library build replaces with a constant, so the warning is not in `dist/`.
  - **Cure at the root:** gate dev-only warnings on `process.env.NODE_ENV !== "production"`. Vite's library build leaves that in place, so the site's own bundler decides, as Vue's own builds do. Check `dist/` after the build for the warning's text.
  - **Apply the same gate to the warnings that should reach sites:** v11.2.1's Button warning (`Button.vue` ~143) has the same gap and calls itself loud for sites. Also read `MusicStaff.vue` ~59, `Slider.vue` ~815 and `timeline/geometry.ts` ~75, and give each the gate its comment intends. A guard `process` would throw on in a browser bundle with no define is not acceptable; read what the four consumers' bundlers do.
  - If that cannot be made to hold, drop the claim from the README, the CHANGELOG, value.js's note and LANDING instead.
- **Notes taken at the landing:** `motion.ts`'s "eases at once" comment (one word). **Booked for 11.3.0's cut:** under Reduce Motion a shrinking list takes its final size in one step at the hold's end (v11.2.1 does it in frame 1), and the final-sigma case beside a dotted capital I.
- **Rebinds:** the boot graph and the ratchet are taken by whichever of this lane and 11.2.2 lands second. 11.2.2 is landing now (`driver/release/land-1122/`), so the 11.3.0 landing measures them again over 11.2.2.
- The owner's open question in this LANDING stands: whether Command keeps a built-in way to filter in the host's order.
- **Added 2026-12-08 (ORCH-LINES-10, item 1):** M-23's `data-dock-reserve` is held out of 11.3.0 and waits for 12.0.0 with Z-14. The dock's names bound stays "fewer than 80", and that name would make 80. The rest of the lane's rows land in 11.3.0, which ships ahead of the dock redesign (ORCH-LINES-10, item 5).
