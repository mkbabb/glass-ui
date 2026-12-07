# The 11.2.x dock lane, round 4: landing

Seat: claude-opus-5-5, BUILD round 4, 2026-12-07 from 01:44 to 02:55 EST. Nothing on any branch was changed, staged or committed. Causes, cures and every reading are in `ROOT.md`.

Base: release/11.2.1 at `6eff5bca9` (cut from `v11.2.0` = `8c931641b`, with the dwell fold, reduced-1121, controls-1121 and the other 11.2.1 rows, its version commit and the ratchet rebind to 3,254,548), unchanged at 02:54, as is release/11.2.0 at `8c931641b`. It is not tagged or published.

## Version

These rows go in the first 11.2.x that takes them:
- **11.2.1**, if its landing takes them before 11.2.1 is published. They go in before the version commit (`0d247e5ba`), the changelog lines below join 11.2.1's section, and the ratchet is measured again after.
- **11.2.2** otherwise, over 11.2.1 as published, with the same patches: no row touches `CHANGELOG.md`, `package.json` or `.bundle-ratchet`, so the version commit and the rebind do not meet them.

No row adds or removes a public name (below), so none goes to 11.3.0.

## The patches

`cure.patch` is rows 01 to 10, 12 and 13 in that order, from release/11.2.1's head without `docs/` (sha256 `fa3e186831bad271d78cd52304fe451990d82a368b1decd0d5221283e4711381`, 61,042 bytes, 21 files, +684 −162). Each row patch is `git format-patch` of its commit on branch `r4` in `trees/d1`. Row numbers are round 1's; row 11 is withdrawn, and its round-1 patch stays in `rows-r1/`.

| # | row | state | stacks with | patch (sha256) | files |
| --- | --- | --- | --- | --- | --- |
| 01 | CAPSULE-RADIUS: a capsule dock's plates keep the dock's own corner in every posture | in review (round 3's B1: the seam cured, the leading step narrowed out and routed) | alone; conflicts with capsule-fission (below) | `rows/01-fix-dock-a-capsule-dock-s-plates-keep-the-dock-s-own.patch` (`bd6df16b1998…`) | `dock/styles/capsule.css` |
| 02 | 95: the separator's ends are round | ready to land | alone | `rows/02-fix-dock-a-separator-s-ends-are-round.patch` (`f70c847c8174…`) | `dock/styles/layer-group.css` |
| 03 | 100: a tab seat's icon stands off its word | ready to land | alone; beside reduced's row 06 in the same file | `rows/03-fix-dock-a-tab-seat-s-icon-stands-off-its-word.patch` (`15f66a45c17e…`) | `dock/styles/controls/tab-button.css` |
| 04 | 97 (1): a press between seats keeps focus where it was; editable text and any button but the main one keep their press | in review (round 3's S1 and S2 cured) | alone | `rows/04-fix-dock-a-press-between-a-dock-s-seats-keeps-focus-.patch` (`22f0a64085c3…`) | `dock/GlassDock.vue`, `GlassDock.press-focus.test.ts` |
| 05 | 94 and 128: `data-reserve` passes presses through only on a dock's wrapper | ready to land | alone | `rows/05-fix-dock-data-reserve-passes-presses-through-only-on.patch` (`32da5bf90cc1…`) | `dock/styles/dock.css` |
| 06 | 195 with O-104 (14): tab seats, layer tabs and a dock-size toggle at the 44 px floor | ready to land | alone | `rows/06-fix-dock-tab-seats-layer-tabs-and-a-dock-size-theme-.patch` (`05dd4ace2156…`) | `dock/styles/density.css`, `dock/styles/controls/touch-floor.css`, `dark-mode-toggle/dark-mode-toggle.css` |
| 07 | 87: the dock waits on web fonts only with no ResizeObserver | ready to land | alone | `rows/07-perf-dock-the-dock-waits-on-web-fonts-only-where-no-.patch` (`bf499b431d65…`) | `dockMorphMeasure.ts`, `GlassDock.fonts-wait.test.ts` |
| 08 | 93: a tap into a frame folds an open dock | ready to land | on the dwell fold | `rows/08-fix-dock-a-tap-into-a-frame-on-the-page-folds-an-ope.patch` (`b919c998b97a…`) | `useDockState.ts`, `GlassDock.frame-tap.test.ts` |
| 09 | 57: the bare rail's end dot is whole (`3c24e5b4c`, unchanged) | ready to land | alone; beside controls' 0020 in `PagerDots.vue` | `rows/09-fix-pager-dots-the-active-end-dot-of-a-bare-rail-is-.patch` (`f5ce55145394…`) | `PagerDots.vue`, `worm-containment.test.ts` |
| 10 | a finger resting on a dock's control holds it open | ready to land | on the dwell fold | `rows/10-fix-dock-a-finger-resting-on-an-open-dock-s-control-.patch` (`15e22dfacc80…`) | `useDockState.ts`, `GlassDock.finger-rest.test.ts`, one case of `GlassDock.linger.test.ts` |
| 11 | withdrawn: controls' 0008 cures it | | | | |
| 12 | DOCK-BYTES: a capsule dock's plate runs the dock's own cut-cap keyframes (−141 B gzipped of the dock's CSS) | in review with 01 (its leading arm reads 01's corner) | on 01; conflicts with capsule-fission through 01 | `rows/12-perf-dock-a-capsule-dock-s-plate-runs-the-dock-s-own.patch` (`da4cd836526d…`) | `dock/styles/capsule.css`, `dock/styles/run.css`, `g-dock-lattice.test.ts` |
| 13 | 92 (c): a LabeledSwitch reads no label text at mount | ready to land | alone | `rows/13-perf-labeled-switch-a-LabeledSwitch-s-Switch-takes-i.patch` (`1e9d1c5ef963…`) | `labeled-field/LabeledSwitch.vue`, `labeled-switch-mount-read.test.ts` |

"Ready to land" marks a row whose lines the critics of rounds 2 and 3 held unchanged: 02, 03 and 05 to 09 are byte for byte round 3's patches, 13's sum is round 3's, and 10's lines are round 3's with only its `index` line moved (the fold's two Escape cases are on the base in the test file it changes). Rows 01, 04 and 12 changed this round and are in review for round 4's critic.

## How they stack

Checked in a scratch index in `trees/d1` (`tools/r4/cut.sh`; `readings/r4/cut.log`). "The fold" is the dwell fold as release/11.2.1 carries it (`5481c4655`, tag `fold1121`).

| check | result |
| --- | --- |
| each row alone over release/11.2.1 | applies, except 12 (it rides on 01) |
| each row alone over `v11.2.0` with the fold | applies, except 12 |
| each row alone over `v11.2.0` | applies, except 08 and 10 (they change `useDockState.ts` beside the fold's lines) and 12 |
| 12 on 01, over `v11.2.0`, over `v11.2.0` with the fold, and over release/11.2.1 | applies |
| the rows in order over release/11.2.1 | give `cure.patch`'s tree |
| `cure.patch` over release/11.2.1, and over `v11.2.0` with the fold | applies |
| `cure.patch` over `v11.2.0` without the fold | does not apply (08 and 10) |
| rings-1121's `cure.patch` (`0bf3dc68427a…`) before or after `cure.patch`, over release/11.2.1 | applies, in both orders |
| capsule-fission's `cure-over-1121.patch` (`388f38e08c9a…`) with `cure.patch`, over release/11.2.1 | does not apply, in either order |
| each row alone over release/11.2.1 with capsule-fission's patch | applies, except 01 (and 12, which rides on it) |
| `cure.patch` without `capsule.css`, over capsule-fission's patch | applies |
| `cure.patch` reversed on the cured tree | gives release/11.2.1's tree |

Files this lane shares with what release/11.2.1 carries, each in separate hunks: row 03 and reduced's row 06 (`tab-button.css`); rows 07, 08 and 10 with the fold or reduced's rows 09 and 12 (`dockMorphMeasure.ts`, `useDockState.ts`); row 10 with one case of the fold's `GlassDock.linger.test.ts`; row 09 and controls' 0020 (`PagerDots.vue`); row 12 and reduced's row 06 (`run.css`). No row touches `useDragMorph.ts`, `useLiquidPress.ts` or `Button`.

### With capsule-fission

The two lanes meet in one file, `dock/styles/capsule.css`, through rows 01 and 12. Every other row applies over capsule-fission's patch, and row 12's `run.css` hunk applies there too. Whichever lands second re-cuts `capsule.css` over the first. Against capsule-fission's three points (its `LANDING.md`, "Dock-1112's rows over this lane"), round 4 changes these:
- (a) Round 4's row 01 no longer sets the plate's `--dock-cap-rest`: the card's growing corner is `--_dock-capsule-lead`, read only by the outer corners and the cut cap's leading arm. So a bud floor written as `min(var(--dock-cap-rest), K)` reads the root's rest corner (24 px on a card), not the 16 px the folded card shows at T 0. The re-cut writes the floor on `--_dock-capsule-lead`, and the RED is the round-1 critic's first-frame reading that capsule-fission names.
- (b) Unchanged: the folded shorthand re-cuts by offset under the seam rule.
- (c) capsule-fission's form `var(--_dock-capsule-lead, var(--dock-cap-rest))` names the same property round 4 declares. Every capsule dock declares it now, so the fallback is never read, and the re-cut keeps the division by capsule-fission's g.
- Row 12's single run-clip declaration must carry capsule-fission's bud term (`+ var(--_dock-capsule-bud)`), as capsule-fission says. Row 12's keyframes now read `var(--_dock-cap-lead, var(--dock-cap-rest))` on the leading arm, which capsule-fission's capsule plate does not set: that plate's cut cap is the capsule's own.

## The bundle

Measured with the library build, `tools/r1/size.mjs` and `npm pack --dry-run --ignore-scripts` (`readings/r4/bytes.tsv`):

| state | `dock.js` minified, gzipped | the dock's CSS, gzipped (raw) | packed | unpacked |
| --- | --- | --- | --- | --- |
| release/11.2.1 (`h1121`) | 24,809 | 9,087 (63,389) | 1,176,968 | 3,254,548 |
| with round 3's cure (`r4-replay`) | 25,002 (+193) | 9,026 (62,362; −61) | 1,177,165 (+197) | 3,254,685 (+137) |
| with round 4's cure (`r4-d`) | 25,027 (+218) | 9,020 (62,440; −67) | 1,177,201 (+233) | 3,254,875 (+327) |
| rows 01 to 10 alone (`9107ef3`) | 25,027 | 9,161 (63,710) | 1,177,253 | 3,256,100 |

Row 12 takes 141 B gzipped (1,270 raw) off the dock's CSS: rows 01 to 10 alone against all twelve. Round 4's script is 25 B gzipped over round 3's, row 04's test for editable text and the button. The base's unpacked figure is the ratchet's 3,254,548. The landing measures the ratchet again with the tree it lands.

## DOCK-BYTES

The CSS slim lands with these fixes; the script costs go to 11.3.0 (the dock redesign).
- Row 12 is the CSS slim: the capsule's plate runs the dock's own cut-cap keyframes, −1,270 B raw and −141 B gzipped of the dock's CSS.
- GM-12's fade (+3,426 B gzipped in `dock.js`) and the capsule's script (+1,688 B gzipped) go to 11.3.0 with the dock redesign, which deletes `dockMorphMeasure.ts`, as the orchestrator ruled at 08:28 (`ORCH-RULINGS.md`). The tenth dock pass counts them as its inputs.
- The axis fold (at most 239 B gzipped) needs no row.

## Semver

Each row is a fix in a patch release. No name is added to or removed from any package entry:
- Rows 01 and 12 add private custom properties (`--_dock-capsule-lead`, `--_dock-cap-lead`, `--_dock-cap-m`, `--_dock-cap-seam`), underscored as the dock's other private properties are, and row 12 removes four private keyframe names.
- Row 04 adds a listener inside `GlassDock.vue`.
- Row 05 narrows a selector no site relies on (grepped at origin/master in round 2).
- Row 06 brings three targets to the 44 px floor the dock already promises on a coarse pointer. `SITES.md` tells each site with tab seats.
- Row 13 passes an attribute the Switch already accepts.

## Routed, with the reason

| item | to | reason |
| --- | --- | --- |
| A run scrolled from its start steps its leading corner at the morph's two ends (round 3's B1, its step half), on every capsule shape read | 11.3.0, the dock redesign | The cut cap comes off on the fold's first morph frame and comes back near the open's end. The base steps as much or more on every cell. Easing it is a change to every overflowing dock's cut cap, which the redesign rebuilds. |
| An overflowing dock with no capsule steps its leading corner at the morph's start | 11.3.0, the dock redesign, with the item above | The base's, the same on the three trees. A card's corner has no counter-scale through the morph on any card dock, so a cure changes every card dock's morph. |
| A reopened scrolled run comes back short of its end (4 px vertically, 44 px horizontally), so its trailing cut shows in part beside a capsule's seam | 11.3.0, the dock redesign, with the two above | The same on the three trees. It is the run's scroll restore, which `dockMorphMeasure.ts` holds. |
| A middle or right press between seats focuses the run, as on the base | 11.3.0, with the tenth pass's keyboard input | Holding that press back stops autoscroll. A focus that does not ring after a pointer press is a change to the run's focus rule. |
| DOCK-BYTES: GM-12's fade, the capsule's script | 11.3.0, the dock redesign | The orchestrator's ruling, 08:28. |
| The after-tap hold on a phone | the dwell fold's owner (dock-linger) | The fold reads a tap's `mouseenter` as a resting pointer; the same on the base. |
| A painted 44 px DockTrigger | the owner | The trigger takes taps over 44 px by its hit slop; its painted box is 34 px by design. |
| 193, fourier's play control | fourier | Its own `Button` at `size="md"`. The lighter centre at 390 is not read. |
| 2, G-RC1-6, O-436 (1); GM-12's two residuals; 91's muted step; `data-summary` in the markup | 11.3.0 | As round 1. |
| A long pager at the coarse floor | the pager's owner (design) | As round 1. |
| 64a on a touch laptop; the frame tap on an iPhone; a finger resting on a seat on a phone; the middle press's autoscroll on Windows and Linux | the owner | Device reads. |
| capsule-fission's re-cut of rows 01 and 12 | whichever of the two lands second | The note above. |

## Not built, with what each needs

Round 4 is the brief's last build round, and its time went to the critic's items and the move onto release/11.2.1. These stay open, each with what it needs (`ROOT.md`):

| item | to | needs |
| --- | --- | --- |
| 168, 96 (Escape and focus through a dock's Select, menu and Dialog) | the next 11.2.x | browser cells over the fold's Escape rule, now on the base |
| 88, 89, 90 (a pinned dock's pane measurer; layout reads in observer deliveries; writes only on change) | 11.3.0, the dock redesign | all three are in `dockMorphMeasure.ts`, which the redesign deletes |
| 35, 183, 99, 211, 198; dock-safari's (a) to (e) with B6 to B8 and the onset witness | the next 11.2.x, or 11.3.0 where the cure is the morph's `will-change` | frame captures in both engines at 1440 and 390; dock-safari's (a) changes `will-change: transform` on every dock |
| G-C1-1, 98 | the next 11.2.x | a read on the page they were seen on; glass's own docks do not show them in either engine |
| 201 (`#search` and the layers on one stage) | 11.3.0's decision on `#search` | gaggle's composition at 1440; `#search` is removed on `bl/dock/wi8` |
| dock-hover round 5's rest-measured wait; ports' key in a hover dock cancelling a fold | the next 11.2.x | cells against the fold's keyboard rule, now on the base |
| row 09 at the rail's own size; 193's lighter centre; atlas's two rc.1 notes | the next 11.2.x (the rail and the centre); 11.3.0 (atlas's notes, which `SITES.md` passes on) | a frame read at the rail's own size and at 390 light |

## Closed on the base

194, 92 (b), and round 1's 217, 214, 91's second half, 97's second half, the Aurora minor, and 195's DockTrigger, run buttons and in-dock toggle. Readings in round 3's `readings/r3/` and round 2's `ROOT.md` history.

## For the changelog

- **A capsule dock keeps its own corners under a site's corner.** A `border-radius` set on `.glass-dock` stays on the dock's root. The dock's own plate and the capsule's plate take the dock's corner at rest, folded and through the morph, for every shape, so the seam end stays round where a 999px host corner made it square. A rounded or card capsule dock no longer steps its corners in one frame as it folds and opens, while its seats fit or its run sits at its start.
- **Dock separators have round ends.**
- **A tab seat's icon stands 4px off its word.**
- **A mouse press between a dock's seats leaves focus where it was.** Before, it focused the run or the layer's face, and a key after it drew a ring around the whole run. A press on text the browser edits in the dock still puts the caret there. Only the main button's press is held, so a middle press still starts autoscroll. A keyboard user's focus on the run, where no seat can take it, keeps its ring.
- **`data-reserve` passes presses through only on an element that holds a dock.** A page's own `data-reserve` elsewhere keeps its presses.
- **On a touch screen, tab seats, layer tabs and a dock-size theme toggle are 44px**, as the dock's other controls are. Tab seats were 38px, layer tabs 28px, and the toggle outside a dock 40px.
- **A dock no longer waits on `document.fonts.ready` where a ResizeObserver runs**, which saves forced layouts in Chromium after web fonts land.
- **An open dock folds when a press goes into a frame on the page** (a map, a video, an embed): after a tap on a touch screen, and after a mouse press on a dock that opens on press. A frame inside a shadow root counts too.
- **A finger resting on an open dock's control holds the dock open**, as a resting mouse does. After the lift the dock behaves as after any tap.
- **A bare `PagerDots` rail whose parent squeezes it draws its end dot whole.**
- **A capsule dock's CSS is 141 bytes smaller gzipped:** its plate runs the dock's own cut-cap keyframes.
- **A `LabeledSwitch` no longer reads its label's text while it mounts**, a read that laid out the page. Its accessible name is unchanged.

## The orchestrator's ruling at the close (2026-12-07 03:42)

The lane closed after four rounds. Round 4 holds after fixes, with one item. Its rows land on release/11.2.1 in one landing seat with the capsule fission and rings, as each closes.
- **Row 04** lands with the critic's narrowing, built at landing. The press is let through when the climb from the target passes an element whose `draggable` is true, or when the target's computed `user-select` is not `none`, so a drag or a text selection that starts between seats still starts. The landing seat reads the `drag4` cell in Chromium and Playwright WebKit, light and dark. If the narrowing does not hold there, row 04 goes to 11.3.0 and the rest land without it.
- **S1:** a press in the capsule's padding still moves focus to the body. The landing states it in the CHANGELOG line, or the narrowed row covers the capsule.
- **S2:** rows 01 and 12 land whole, re-cut over the capsule fission. That tree fails row 12's lattice case without them (`c4-cfnocap`).
- **S3:** DOCK-BYTES names the touch press (+27 B) and the run mark (+13 B).
- **S4:** the unbuilt items routed outside the brief's two routes are inputs to the tenth dock pass (11.3.0). Its source seat reads this folder and records what the redesign carries, and its rulings decide each.
