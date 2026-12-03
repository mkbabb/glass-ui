# Slider lane (B25), round 1: the roots

Rows 149, 152, 148, 208, 150, 151, 219, 204, 169, 172 and 188, then atlas's M-15. Row 210 is the ports lane's (its row 146) and has no patch here. No public API changes, and the `loupe` prop stays.

## Heads and trees

The two heads:
- **11.2.0:** release/11.2.0 at `d515ec44b` (rc.3), with `design/repin-leave/landing.patch` applied, then the ports lane's 11.2.0 order (44, 45 rc.3 cut, 47, 48, 51, 52a, 52b, 53, 54, 60, 61, 62, 64a, 146 M-12 cut).
- **11.1.2:** release/11.1.2 at `7d760cd54`, bare. A second line has the ports lane's 11.1.x order under it (44, 45, 47, 48, 51, 52a, 53, 54, 60, 61, 62, 64a).

Each tree is a `git archive` of the head, with `docs/` left out. Each has its own git root, and its `node_modules` links to the main checkout's. Nothing was checked out, built or committed in a release checkout or in the main checkout.

| tree | branch | what it holds |
| --- | --- | --- |
| `trees/b20` | `cure` | The 11.2.0 head, ports, then 149, 152, 148, 150, 219 and M-15. |
| `trees/b20p` | `ports` | The 11.2.0 head and ports (worktree of b20). It is the unit baseline. |
| `trees/bare12` | `bare12` | 11.1.2, then 149, 152, 148, 150 and 219 (worktree of b12). |
| `trees/b12` | `cure12p` | 11.1.2, ports' 11.1.x order, then the five rows. Its `ports` branch is the head plus ports. |
| `trees/base12` | detached | 11.1.2 at `7d760cd54` (worktree of b12). It is the 11.1.2 unit baseline. |
| `trees/dist` | n/a | Demo builds with the lane page: `cure` (b20 `de65f08`), `c12` (bare12 `6a00f3d`), `base12` (`07e9585`) and `base20` (b20 `ceef97d`, the 11.2.0 head without ports). `c219` and `cm15` are earlier builds of the 219 and M-15 rows, read in `w-c219.json` and `c-cm15.json`. |

The probe page is `tools/app/Page.vue`, and the cells are in `tools/probe.mjs`. The runner is `tools/run.sh`: one browser per run, a new context per cell, and every context and browser closed in a `finally`. Its server stops on exit. Builds are served static, so no Vite cache is shared.

## Unit and type readings

The unit set is in `tools/units.sh`: tests/styles, tests/gates, a11y, sheet, the slider files, chip, dock and easing. It ran with `--maxWorkers=2` under the guard.

| tree | passed | failed | failing set |
| --- | --- | --- | --- |
| 11.2.0 head + ports (`b20p`) | 1086 | 30 | the baseline |
| 11.2.0 cure (`b20` `de65f08`) | 1095 | 30 | the same 30 |
| 11.1.2 head (`base12`) | 1040 | 30 | the baseline |
| 11.1.2 cure, bare (`bare12` `6a00f3d`) | 1049 | 30 | the same 30 |
| 11.1.2 cure over ports (`b12` `cure12p`) | 1068 | 30 | the same 30 |

The 30 are the archive's own: gate-register, ci-sparse-checkout and the G-E10 seam read `docs/`, which the archive leaves out. boot-graph, the lightningcss polyfill, the backdrop prefix pair and dissolve's reduced-motion arm read a built `dist`. The lists are in `record/units-*.fail`.

vue-tsc on src reads 0 errors on every tree. On tests:
- each tree has the two `@mkbabb/glass-ui/fourier-math` resolution errors, which come from the archive and are on every head;
- the 11.2.0 trees also have `slider.range-end-ring.test.ts(54,28)` TS2347. Ports' 146 adds that file, and the error reads on b20p, so it is the ports lane's to fix.

The over-ports units ran with ports' 52b as it stood at 07:40. Ports revised 52b at 08:21. The revision changes only `toggle-group/styles.css`, `control-surfaces.css`, `defined.css` and `ToggleGroup.test.ts`, and none of this lane's files (`record/landing-check.txt`).

## The browser cells

Engines:
- **Chromium:** `record/c-final.json`, with the builds `cure`, `c12` and `base12`. Earlier readings of single rows are in `c-base20.json` and `c-c14*.json`.
- **WebKit** (Playwright's build): `record/w-final.json`, with `cure`, `c12`, `base12` and `base20`, and `record/w-c219.json`, which has earlier builds of the 219 and M-15 rows and `base20`.

Viewports:
- 1440 × 900 with a mouse;
- 390 × 844 (360 and 430 where a cell reads overflow), with touch and a coarse pointer.

Inputs:
- Chromium's swipes and drags are CDP touch sequences, which the compositor scrolls with.
- Playwright WebKit has taps only. Its move cells go through script pointer events or are left out, as each row says.

Some WebKit cells on `base20` failed. Each was read in the other run before being counted:
- `base20 mount` in `w-final` timed out in `page.goto` under load (57 against the guard's 36). It reads clean in `w-c219` (0 shifts).
- `base20 held` in `w-final` then hung for about 8 minutes, with the browser idle, so the run was stopped. Its `held`, `disabled` and `loupe` cells read "browser has been closed". All three read in `w-c219`: held 38.41 px, a disabled press holding with 2 carriers, and the loupe whole.
- `base20 chip` in `w-c219` timed out in `page.goto`. It reads in `w-final`: pans 11 px, as in Chromium.

Every cure and 11.1.2 cell in `w-final` read on the first run.

## Rows

### 149: a touch press shows its axis before it takes a value

**Cause.**
- The root declared `touch-action: none`, so a swipe that landed on a slider never panned the page.
- reka's `SliderImpl` captures the pointer and starts a slide at `pointerdown`, so the value jumped to the finger at once.
- A touch pointer is implicitly captured by its target. reka acts on any move whose target holds capture, so it slid on moves it never saw a press for.

**Cure** (`Slider.vue`, `styles.css`):
- The root takes `touch-action: pan-y`, and `pan-x` when vertical.
- A capture-phase listener on the root holds a touch or pen press. A mouse press and a disabled slider pass through as before. While the press is held, the held pointer's moves and release on the root are stopped, so reka sees none of them.
- Once the finger has moved 10 px further along the track than across it, the press goes to reka as a `pointerdown` with the same pointer:
  - a thumb press goes at the landing point, so the thumb does not jump;
  - a track press goes at the current point, so the thumb is under the finger.
- A move of 10 px across first leaves the press to the page, which pans.
- A release with less than 10 px of travel is a tap. The press goes to reka at the release point. A pointer that is up takes no capture: Chromium ignores `setPointerCapture` during `pointerup`. So reka's own commit never runs, and the component commits the tap's value once itself when the value changed.
- The dock hold waits for the slide (`useDockHold` is enabled only while no press is held).
- `sheet/detents/use.ts` changes a comment only, where it named the slider's old press.

**Readings:**

| witness | 11.1.2 head | 11.2.0 head | 11.1.2 cure | 11.2.0 cure |
| --- | --- | --- | --- | --- |
| vertical swipe on the track, 390, Chromium | page 0 px, value moved (2 updates) | same | page 232 px, value kept, 0 updates | page 228 px, value kept |
| vertical swipe from the thumb | page 0 px, 1 update | same | page 257 px, kept | page 212 px, kept |
| 8 px along | value 55 → 58 | same | no value | no value |
| 60 px along | 76, 1 commit | 76 | 76, 1 commit | 76, 1 commit |
| tap, Chromium | 1 update, 1 commit | 1, 1 | 1, 1 | 1, 1 |
| tap, WebKit | 1 update, **0 commits** | 1, 0 | 1, 1 | 1, 1 |
| a page of sliders at 360, 390, 430 | no added width | none | none | none |

- WebKit's tap on the head sets the value and never commits it. That is the "a tap sets the value once at its release" half: the cure commits once in both engines.
- The unit file is `tests/components/ui/slider/touch-intent.test.ts` (7 tests):
  - across;
  - a held press's moves kept from reka;
  - under the threshold;
  - along;
  - vertical;
  - tap, with capture failing at the release as in the engines;
  - mouse unchanged.

**Not run:**
- A real touch swipe in WebKit, since Playwright WebKit has no touch moves and safaridriver is not allowed.
- iOS Safari on a device.

### 152: the coarse floor on the short axis only, and a selected Chip keeps its size

**Cause:**
- The root carried `data-control-target`. Under a coarse pointer, the shared floor (`utilities/responsive.css`) sets both `min-block-size` and `min-inline-size`.
- The slider's own coarse block also floored both axes, at 24 px. That minimum replaced a site's `min-w-*`.
- A slider with `min-w-40` in a row was 92 px wide at 390 (min-inline 24 px) instead of 160 px.
- A selected interactive Chip scaled up by 1 + 0.12 × flood × 0.618 (1.074). A full-width chip in a padless 300 px scroller was 322 px wide, scrolled 311/300 and panned 11 px.

**Cure:**
- `data-control-target` is dropped from the root.
- The coarse floor sets `min-block-size` on a horizontal slider and `min-inline-size` on a vertical one.
- The Chip's selected `scale` and its reduced-motion arm are removed. The selection reads by fill, border and flood. The chip's colour transitions are on its base rule and stay.

**Readings, both engines, both heads:**

| | head | cure |
| --- | --- | --- |
| axis at 390, horizontal | min-inline 24 px, width 92 | min-inline 160 px (the site's), width 160, min-block 24 px (44 px with M-15) |
| axis at 390, vertical | min-block 24 px | min-block auto, min-inline 24 px (44 px on 11.2.0, with M-15) |
| selected Chip, 300 px scroller | 311/300, pans 11, scale 1.074 | 300/300, pans 0, no scale |

**Tests:**
- `slider.contract.test.ts`: the root has no `data-control-target`.
- `coarse-target.test.ts`: the short-axis arm.
- On the lines with 52a, `no-overshoot-past-panel.test.ts` counts one less loud line (the chip's pop).

### 148: the thumb in place on its first frame

**Cause.** reka places a thumb at `calc(p% + thumbInBoundsOffset)` with `translateX(-50%)`. The offset comes from `useSize`, which measures after the first paint. In Chromium, at 0 and 100 % the thumb painted half a thumb out on its first frame and then moved (`thumbShifts` 1 at v = 0 and v = 100, at 1440 and 390, shown or hidden at mount). WebKit reads clean on both heads: its shift lands before the first paint.

**Cure:**
- Each thumb gets `--slider-p` (its fraction, from the same `fractionOf` the fill uses) and `--reka-slider-thumb-transform: none`.
- The sheet places it from the root's own box at `p × (100 % − H)` on the side the direction, inversion and orientation name.
- No measurement is involved, so the first frame is the resting one.

**Readings:**
- Chromium: 0 shifts on both cures in all 12 cells; on both heads, 8 of 12 show 1 shift.
- WebKit: 0 on all builds.
- Row 151's geometry cell also reads the thumb inside the track at 0 and 100.

**Not run.** No unit test: happy-dom lays nothing out. The witness is the browser cell.

### 208: the thumb's centre on the press point

**Reads clean on both heads. No patch.**
- A track tap at 390 puts the thumb's centre 0.27 px from the press point in both engines.
- A mouse press at 0.1, 0.35, 0.7 and 0.92 of the track (sm, md and lg) holds and rests within half a value step:
  - at most 2.65 px at 1440, where a step is about 13 px;
  - 1.38 px at 390.
- The "7 to 8 px off" was cured on both lines before this lane: "THE GRAB IS TAKEN AT THE PRESS" in `Slider.vue`.

### 210: the ports lane's

No patch here (the orchestrator's 07:34 ruling).

Ports' 146 carries the press half:
- **11.2.0 cure (with 146):** a tap leaves no ring, `focusVisible` false in both engines.
- **11.1.2 (ports' 11.1.x order has no 146):** a tap leaves the ring, true in both engines.

**The forced-colours half (CSP15) has no owner.** Ports routes it to "row 210's lane", and the orchestrator routes row 210 to ports. It is flagged in LANDING for the orchestrator.

### 150: the held fill keeps its shape

**Cause.** The held fill was scaled. The scale was `(1.02 + 0.16 s, 0.94 − 0.06 s)` about its start, where s is the drag smear. The release overshot on the punch curve, and a vertical arm did the same on the other axis. So the fill's far end ran past the thumb and out from under the finger:
- held: up to 42.9 px in Chromium and 31.8 to 38.4 px in WebKit;
- in the release overshoot: 8.3 px.

Under reduced motion it still squashed 0.97 on the cross axis (0.6 px).

**Cure.**
- The fill takes no transform. Removed:
  - the held scale;
  - the release's `transform` leg;
  - the reduced-motion squash;
  - the vertical arm;
  - `--slider-range-origin`.
- On 11.2.0 the held rule keeps rc.3's tint leg (`--liquid-fill-paint`). On 11.1.2 it has no held rule, and the reduced-motion list drops its two dead selectors.
- The velocity bridge's comment now names its reader in the slider, the loupe's `--flex-vel`. `useDragVelocity` still writes `--atom-drag-v`, which nothing in `src` reads now. The composable is public, so it stays, and its header comment still describes the old deform.
- This is the same deletion as `bl/slider/proto` (`87b3d259c`) and `design/slider/`'s prototype.

**Readings:**
- The far end is within 0.02 px of the thumb's far edge on every held frame. In Chromium that is 80 to 82 frames per run, in WebKit 46 to 50.
- That holds at release, with motion and reduced, on both cures. The height is off by 0.

**Design note, for the orchestrator.** `DESIGN.md:109` says "Sliders squish". After this row, the press on a slider shows in the tint, the hold and the loupe, not in a squash of the fill. The owner's liquid-weight law reads on that line. The slider's weight under the hand is `design/slider/`'s expanded view (grows on use), which is not built here.

### 151: the geometry cure

**Reads clean on both heads. No patch.**
- The geometry cell reads one height for the track, fill and thumb at 12, 20 and 28 px.
- The thumb is centred on the track's line, and every radius is H/2.
- The fill's cap centre is 0.25 px behind the thumb's centre (the tuck).
- The thumb is inside the track at v = 0, 50 and 100 for sm, md and lg, at 1440 in Chromium.
- W-B.18's geometry landed in 11.0.2.

### 219: no grasp carriers on the fill, and a disabled press takes no hold

**Cause:**
- The fill was the grasp register's second host. On a hold it mounted two filter carriers, which frosted the fill and shed 40 % of its ink through `--glass-veil-rung`. A third grasp optic sat under the finger beside the veil and the loupe.
- `useDockHold` was not gated on `disabled`. A press on a disabled slider set `data-held`, mounted the carriers and (with 150 not yet landed) squashed the fill.
- In Chromium, on both heads, a disabled press read `carriers 2` and a transform `matrix(1.04, 0, 0, 0.95)`. No value moved.

**Cure:**
- The hold is enabled only when the slider is not disabled.
- The carriers, `grasping`, `graspable` and the fill's `data-held` are gone.
- The veil and lens open with the hold and close when their own fades end. Where motion is reduced, no fade runs and they close at once. Opening is scrubber-only, as before.
- `liquid-fill.css` drops `--glass-veil-rest`, `--glass-veil-rung` and the grasp inputs. Its mix is the strength alone, which is byte-equal at rest, where the rung was 1.
- The release rule drops the rung's 0.21 s leg.
- `grasp.css` comments name the dock as the one consumer.
- `glass-subtlety.test.ts` drops the slider's exception arm.
- `Slider.loupe.test.ts` adds the close.
- New file `disabled-press.test.ts` (mouse and touch). It fails on the head and passes on the cure.

**Readings,** both engines, both cures: a disabled press reads `held` false, no transform, 0 carriers, 0 updates.

### 204: the loupe whole when opted in

**Reads clean on both heads and both cures, in both engines. No patch.**
- The lens is 120 × 52 at 256, 47, with opacity 1 and scale 1.
- The clone and the fill are laid out across it, light and dark.
- The shots are `record/*-loupe-*.png`.
- After 219 the lens closes on its own fade (the loupe unit test).

### 169: no full-page blur or per-frame paint during a drag, at 4x on the GPU lane

**Not run.** There is no GPU lane in this seat, and default headless Chromium is SwiftShader. The structure on both cures:
- The focus veil (the full-page blur) mounts only with `loupe` set, default false.
- After 219 the fill's carriers, a second `backdrop-filter` under the hand, are gone.
- The frame budget with `loupe` on is the GPU lane's reading.

### 172: the focus veil's transitions on tokens

**Reads clean on both heads. No patch.**
- `focus-veil.css` transitions `opacity` on `--duration-fast` out, and on `--duration-normal` in after `--duration-instant`.
- The literal `0.21s` on the slider's release rule (the rung's clock) goes with 219.

### 188: the empty track at 3:1 on a light warm ground

**Routed to design, with readings** (`record/track-ink.txt`).
- The head's empty track reads 1.01:1 on the light warm ground: (247, 242, 233) on (249, 241, 227).
- Foreground ink mixed into the track input reads:

| ink | ratio |
| --- | --- |
| 30 % | 1.92:1 |
| 45 % | 2.85:1 |
| 50 % | 3.27:1 |

- 3:1 needs about 47 %. That track is a mid brown-grey (138, 133, 125), darker than the light gold fill beside it, so the empty side would outweigh the value.
- The fix is a choice of the fill and the track together: O-339a's fill. It is design's call, not a token bump here.

### M-15 (atlas): the 44 px slider target

A new 11.2.0 default, built last over 149 and 152. Not for 11.1.2.

**Cure:**
- `--slider-touch-target` is 2.75rem (44 px; was 1.5rem).
- On a coarse pointer, the box is 44 px on its short axis only (152's floor).
- Each end of a range gets a target of its own: the thumb's `::after`, 44 px along and as tall as the box. It paints nothing. A press on it is the thumb's, so it grabs that end.
- It leads the thumb by `p × (floor − H)`, so at either end of the travel it ends at the box's own end. No slider is wider than its page.
- `coarse-target.test.ts` holds the 44 px floor and the ends arm. Its sortable arm keeps its own 24 px fine floor.
- A CHANGELOG line is in the patch.

**Readings, both engines:**
- At 390, ranges at 20/70, 10/90 and 0/100: every end's target is 44 × 44 with a transparent background.
- From each thumb's centre, points 20 px across and 14 and 20 px toward the box's middle hit that thumb. Toward the box's own end the target is shorter by its lead, p × 24 px, and ends at the box's end.
- The page reads 390/390, and a Filters body of sliders at 360, 390 and 430 adds no width, with every root 44 px tall.
- At 1440 nothing changes: 20 px, no target.
- Single-value sliders get the 44 px box and no `::after`.

**Not run:**
- A range whose two ends sit closer than 44 px. The later thumb's target is on top there, so a press between them takes the upper end.
- A real finger.

## Shared hunks

**With ports:**
- **52a** (11.1.x and 11.2.0):
  - `glass-chip.css` (the chip's pop, which 152 removes);
  - `slider/styles.css`'s release rule at `:320` (52a moves its `transform` leg onto the panel clock; 150 removes the leg, and 219 then removes the rung leg in the same rule);
  - `no-overshoot-past-panel.test.ts`'s count (152 and 150).
- **146** (11.2.0; its 11.1.x cut is kept but not ordered):
  - `Slider.vue`, beside `onPointerDown` and the `data-range` hook (149's listeners and 152's root attribute sit beside them; 219's hold line is two lines above its press-ring block);
  - `styles.css`, the range ring beside 150's rules.
- M-15's `::after` keys on 146's `data-range`.

**With rc.3's slider tint** (`--liquid-fill-paint`): 150's held rule and 219's release rule keep its leg on 11.2.0, and `liquid-fill.css` keeps its transition. 11.1.2 has no tint, so its cuts carry none.

## Trees left in place

The permission check refused the removal of two superseded builds (`trees/dist/c219`, `trees/dist/cm15`). Per the brief, it was not retried, so every tree above stays under `trees/` for the owner. They are logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted. Each tree's `node_modules` is a link to the main checkout's. Together they come to 133 MB.
