# The M1 ports: critique

## Round 1, the critic (2026-12-01): holds after fixes, five items blocking

Seat: claude-opus-5-5, asserted from its own system identity. It did not build this lane. It read in full `ROOT.md`, `SITES.md`, `LANDING.md` and the ten patches; `driver/RELEASE-TRAIN.md` §1.2, §2, §5 (B13 to B15), §6.2, §7 and §8 with every amendment to 2026-12-01 11:20; round 2 of `RELEASE-TRAIN-CHECK.md`; CLASSIFY's M1 list, its rows 37, 39, 40, 43, 53, 57, 63 and 74 and its §3; atlas-minor's `LANDING.md` and its round-8 critique; m1-asks' `LANDING.md`; ports-1112's `LANDING.md`. No file on any branch was changed, and nothing was staged or committed. Every git command that moves files ran as `git -C` on the tree's absolute path after a check that its `.git` exists; nothing ran `checkout`, `restore`, `reset`, `clean` or `stash` in the main checkout.

This round was stopped by the owner's pause (Nov 29 22:40) and resumed on Dec 1. The stopped run had left `trees/crit1` (an archive of 697e7b750) and `harness/critic/stack-check.sh` (committed with the pause's records, and not used this round; `apply-matrix.sh` reads the stacks without touching a tree), and no critique. This run checked that the tree's top-level tree objects equal 697e7b750's without `docs/`, and used it.

### The base this round read

The 11:20 amendment cuts release/11.2.0 from release/11.1.2 at 697e7b750. When this round started (11:15), no `release/11.2.0` branch was listed in the worktree, and release/11.1.2 was 697e7b750, the head the builder's patches were checked on. So the tree is 697e7b750. At 12:08 the worktree shows release/11.2.0 at 27a8330cf: 697e7b750 with three commits, atlas-minor's M-6, M-3 and M-1. Applied to 697e7b750, those three row patches give the same blob for each of the five files the commits change, read at 12:09. So release/11.2.0 as it stands is this round's "am-rows-now" stack below, and the readings hold on it: M-8, M-9, M-10, M-12 and M-25 apply there, and M-11 does not. The browser and unit trees carry atlas-minor's whole cure, whose table rows touch none of the six rows' files. release/11.1.2 is still 697e7b750. The other lanes' patches as read: atlas-minor `cure.patch` d8b0a0e3 and its `rows/` (round 8), dock-frames `cure-release-11.1.2.patch` e1d25aca, the phone's `cure.patch` 6bc97806, repin-leave `cure-release-11.1.2.patch` 2da5a406, m1-asks `M-13.patch` 59961ae9 and `M-14.patch` f66d7cc7, and ports-1112's patches as saved at 22:33 on Nov 29 (45 33d253ae, 146 bb2cbdb7, 54 9b7cc3e2, 57 5dd6b36e, 51 3689a2d8, 53 e533faf4, 60 220befba).

### What this seat ran

Scripts are in `harness/critic/`, readings in `harness/critic/readings/`, logs in `harness/critic/logs/`.

- **Applies** (`apply-matrix.sh`, `logs/apply.log`), each stack in a scratch index:
  - On the base, and over atlas-minor's M-6, M-3 and M-1 (the rows the 11:20 amendment lands now): M-8, M-9, M-10, M-12 and M-25 apply; M-11 does not, as LANDING says.
  - In landing order on the base with all of atlas-minor's rows: every row applies, M-11 last.
  - Over dock-frames' release cut e1d25aca: M-9 and M-10 fail and their `.over-dock-frames` cuts apply, together and with M-11 after atlas-minor's M-5 and M-4. dock-frames' ed2e5cf3, the patch LANDING names, no longer applies on 697e7b750 (`button/styles.css:102`).
  - dock-frames' release cut moved to b4e78f6f at 11:33, during this round. Read again at 12:04 in a second tree (`trees/crit1b`, 697e7b750 without `docs/`, deleted after): the same result. The two over-cuts apply together, and M-11 applies after atlas-minor's rows.
  - Over the phone's cure with atlas-minor's rows and `5-M-4.over-phone.patch`: every row but M-11, which fails in `_shared/overlay/index.ts:14`; its other five files apply.
  - Over m1-asks' current `M-13.patch` (59961ae9): M-10, `M-10.over-M-13` and `M-10.over-dock-frames` all fail.
  - Over ports' 45: `M-12.over-ports-45` applies and M-12 does not, as LANDING says. Over ports' 146 (22:33): M-12 and its over-45 cut both fail (`command/styles.css:13`).
  - Over ports' 44, 47, 48, 51, 53, 54, 57, 60, 61, 62 and 45 in their order, and over repin-leave's release cut: every row that applies on the base applies.
- **Units and types** (vitest with two workers, under `guarded`), on a branch with atlas-minor's `cure.patch` and the six rows in LANDING's order:
  - The constellation, dock, expandable-container, dialog, command, pager-dots and tooltip suites: 52 files, 379 tests pass, 1 expected fail, 1 skipped.
  - The six row test files on the base: 9 fail and 9 pass, and `still.test.ts` and `origin.test.ts` fail at their imports. The counts per file match ROOT.
  - `vue-tsc -p tsconfig.src.json` is clean on the cure branch.
  - This seat's `tests/pager-key-after-press.test.ts`: GREEN on the base, RED on the cure (item 5).
- **Browsers.** Two demo builds under `guarded`, the base and the cure branch, each carrying the builder's page (`?m1=1`) and this seat's page (`critic/app/`, `?crit=1`). Each engine ran the builder's `probe.mjs` (all cells) and this seat's `crit-probe.mjs` on both builds, headless, one browser at a time, a new context per cell, each closed in `finally`. Chromium ran 11:35 to 11:40. A first WebKit queue was stopped by this seat before it ran, so as not to overlap the Chromium run; WebKit then held the lock from 11:56:22 to 12:01:27. No run was refused, stopped by the guard or retried. The zone warning was armed (a warning only).

### The builder's witnesses, reproduced

In Chromium and in Playwright WebKit, every cell of the builder's probe reads RED on the base and GREEN on the cure, in all 34 variants (the two 390 intent variants skipped as the probe intends), light and dark, with Reduce Motion on the motion cells. The numbers agree with ROOT's: the slow dock opens at 310 ms against 65 ms for the default (68 and 65 on the base); the palette's top is 151.9 at 390 at the open, with no match and while typing (204.5, 352.5 and 344.2 on the base); the end dot's name sits at x 301 to 374 of 390.

### Verdict

M-9, M-10 and M-12 hold as built; each has should-fix items below. M-9's swipe, which the builder did not read, holds in Chromium. M-8, M-11 and M-25 do not hold as LANDING states them:
- M-8 inks atlas's story ground with glass's lattice tokens where atlas's line inks it with the host's colour.
- M-11 changes the content's painted size several times over in one frame at full opacity, at both ends of the travel, and again under Reduce Motion switched on while open. It also cannot land "after the atlas minor": it rests on M-4, which is in review, and it does not apply over the phone's cure.
- M-25 swallows the next keyboard activation after a touch long press whose lift sends no click.

### Blocking

**1. M-8: the still field ignores the host's ink, and its edges are not the lattice's material.**
- What the record claims. ROOT names `editorial/StoryGround.vue:159` as a site the row serves. README: "Every pair within `link` ... joins with the live lattice's weight, `1 − d²/reach²`, so the two registers draw one material." SITES to atlas: "the inks you set in the atmosphere carry over"; it asks atlas to point `StoryGround.vue` at the package.
- What atlas's line does. Its `StillConstellation.vue` strokes `var(--constellation-edge, currentColor)` and `var(--constellation-node, currentColor)`. StoryGround sets no `--constellation-*` token. It sets `color: color-mix(in oklab, var(--foreground) 14%, transparent)` (18 % in dark) on `.story-ground__constellation` and relies on currentColor (lv-atlas 13f7c6e, `StoryGround.vue:190-199`). Only Atmosphere sets both tokens (`Atmosphere.vue:285-293`).
- What the cure paints (`crit-probe.mjs` cell `ink`, a host styled as StoryGround's, both engines alike). The host's colour is `oklab(0.216 0.003 0.005 / 0.14)`. The nodes stroke `rgb(127, 119, 108)` at full opacity, the edges `rgb(41, 35, 31)` at 0.167, 0.5 and 0.833. Dark: host at 0.18; nodes `rgb(190, 186, 177)`, edges `rgb(224, 221, 215)`. The root's tokens resolve on every element, so the fallback to currentColor never applies.
- The edges are not the lattice's material either. The live lattice paints an edge at its weight times `--constellation-edge-alpha` (0.22 light, 0.20 dark; `constellationRender.ts:74`). The still field paints the same ink at the bucket weight alone, so an edge in the top bucket is 0.833 where the lattice's is about 0.18.
- So on the candidate atlas's story grounds draw darker than on its line: nodes at about 46 % lightness at full opacity where the line drew them at 14 % foreground.
- The cure is one of two choices, and the choice is the builder's. Either keep atlas's line's fallbacks (`currentColor`), or keep glass's tokens, multiply the edge weights by `--constellation-edge-alpha`, and tell atlas that StoryGround must set `--constellation-node` and `--constellation-edge`. Either way, ROOT's, the README's and SITES's sentences must say what is painted. The witness is the `ink` cell's host, read on the cure.

**2. M-11: the content jumps in size at full opacity on the travel's first and last frames.**
- What the record claims. ROOT: "The panel travels at full opacity: it is the content the reader saw, moved." SITES: "the figure leaves its frame and returns to it ... at full opacity." The brief: "so a Dialog and an ExpandableContainer open from their opener the same way."
- The mechanism. The panel's content is laid out at the layer's size, and the origin frame scales that layout down onto the origin's rect, at `scale(0.222, 0.2)` at 1440. So on the open's first frame the reader sees the full-screen layout squashed into the frame, not the content as it sat there. On the close's last frame the same squashed layout gives way to the content in its frame. The base hides that swap under the panel's fade from about 0. The Dialog hides it under its own `1 − p` fade. The container travels at opacity 1, so nothing hides it.
- The witness reads the panel's box, not what it paints (`crit-probe.mjs` cell `expand`; a label 179.2 × 24 at (126, 184) in the frame):

  | cell | the open's first frame | the close's last frame in the layer, then the next |
  | --- | --- | --- |
  | Chromium 1440 light, cure | label 46.8 × 5.8 at (218, 280), opacity 1.00: 0.242 of its height | 40.5 × 4.9 at (198, 272), opacity 1.00, then 179.2 × 24 at (126, 184): 4.9 times |
  | Chromium 390 light, cure | 0.254 of its height, opacity 1.00 | 4.5 times, opacity 1.00 |
  | WebKit 1440 light, dark and 390, cure | 0.217 to 0.229, opacity 1.00 | 3.4 to 4.9 times, opacity 1.00 |
  | base, both engines | 0.78 to 0.79 of its height in the screen's centre, panel opacity 0.14 to 0.25 (Chromium) and 0.02 to 0.04 (WebKit) | panel opacity 0.00 to 0.10, then the frame |
  | Reduce Motion, both trees | the panel fades in place; no step | no step |

- So the cure adds a one-frame step that the base does not show, against the owner's law that nothing changes instantly. The container and the Dialog do not open the same way: one fades from its opener and one does not.
- The cure at the root is the Dialog's rule. The panel's opacity follows the same `p` as its frame (`1 − p`), or the edges cross-fade over the travel's ends. The witness must read the content's painted box and opacity across both edges, in both engines.

**3. M-11: Reduce Motion turned on while the panel is open makes the close a jump.**
- The origin is decided once, at the open (`readReducedMotion()`), and the close always writes the origin frame. Under Reduce Motion, the stylesheet's `!important` transition is opacity only, and the origin's leaving rule holds opacity at 1. So the transform lands on the origin in one frame, at opacity 1, and stays there until the scrim's 120 ms fade lets the subtree go home.
- `crit-probe.mjs` cell `rmswitch` (opened with motion, Reduce Motion emulated after the open's settle, then closed):
  - On the cure the panel reads 320 × 180 at (56, 184), the origin, from the close's first frame, at opacity 1.00. That lasts 14 frames in Chromium and 7 in WebKit.
  - On the base the panel stays at its full box and fades: 0.95, 0.89, 0.82 in Chromium, and 0.99, 0.96, 0.83 in WebKit.
- The cure: the close reads Reduce Motion again and, when it is on, drops the origin and fades in place. The builder's Reduce Motion cells start reduced, so they never take this path.

**4. M-11 is not ready to land after the atlas minor.**
- It edits the Dialog's origin code, which is atlas-minor's M-4. M-4 is in review, and its round-8 critic blocks it (R8-1). The 11:20 amendment lands M-4 only after dock-frames, the phone and repin-leave are merged forward. So M-11 waits for M-4, not for "the atlas minor".
- Once the phone is merged forward, M-11 does not apply over it with M-4's over-phone cut. Only `_shared/overlay/index.ts:14` fails (the phone adds an export beside the new line). LANDING's stack table never reads the phone.
- State: "waits for M-4". Cut once more over the phone's cure and M-4 as M-4 lands, and read again in both engines over that tree. If M-4 changes `DialogContent.vue` when R8-1 is cured, rebase M-11's three hunks there onto it.

**5. M-25: after a touch long press whose lift sends no click, the next keyboard activation selects nothing.**
- The mechanism. `onDotDown` arms the long press, and the timer sets `pressNamed`. Only `press()` (the click handler) or the next `pointerdown` clears it. When the lift sends no click, the flag outlives its gesture. iOS Safari's long press sends none, and neither does a press the browser turns into a context menu. The next click with no pointerdown before it is swallowed: Enter or Space on a focused dot, or an assistive technology's click.
- `crit-probe.mjs` cell `pagerkey` at 390 (a long press on the last dot, then focus on the second dot and Enter):
  - WebKit, pointer events with no click, as iOS sends: on the cure the press selects nothing, as intended, and Enter selects nothing either (active stays 0). On the base Enter selects the second dot.
  - Chromium's CDP long press sends a click on the lift (`clicks: 1`), which clears the flag, so Chromium reads clean. The builder's WebKit cell dispatches a `click` after its `pointerup`, so it never reads this path.
  - `harness/critic/tests/pager-key-after-press.test.ts` (happy-dom): RED on the cure, GREEN on the base.
- The cure at the root: swallow only the click of the press itself. In `press()`, `if (pressNamed && event.detail > 0)` swallows a pointer-made click (a keyboard or AT click has `detail` 0), and `press()` clears the flag on every call. Then read the cell again in both engines.

### Should fix, not blocking

- **LANDING's stacks have moved.**
  - Name dock-frames' release cut (e1d25aca, now b4e78f6f) in place of ed2e5cf3, which no longer applies on the head. The `.over-dock-frames` cuts apply over both.
  - M-13 is now 59961ae9, and `M-10.over-M-13.patch` does not apply over it. §6.2 lands B14 before B15, and m1-asks' LANDING rebases M-13 onto M-10, so mark the over-M-13 cut as stale rather than ready.
  - Ports' row 146 (22:33) edits `.command__input-wrapper` in `command/styles.css`. M-12 and its over-45 cut both fail over it. Name it, say which lane rebases, and agree whose rule draws the field's keyboard ring. With M-12 the finder wears the Select trigger's look, but unlike the trigger it shows no ring on keyboard focus until 146 lands.
- **The CHANGELOG list misses `DockRun`**, a type the dock barrel now exports. 11.2.0's hard gate asks for every new public name.
- **SITES says Home Assistant and gaggle see nothing.** Home Assistant's deploy line (hassos/master 55eeb0351) mounts glass's `Tooltip` (`frontend/src/tiles/tip.ts:14`) and `DialogContent` (`sheet.ts:462`). gaggle's site branch (4f55305) mounts `Tooltip` and `Dialog`. Each sees the 16 px tooltip gutter and the centring's move into the stylesheet. Home Assistant's own `[data-slot="dialog-content"].sheet[data-pinned]` rule (`css/sheet.css:39`) still wins over the new `:where()` rule; this is read from source, not in a browser.
- **The 16 px tooltip gutter is row 130's fix.** Row 130 is booked for 11.2.1, in B6's brief as G2, and M-25 builds it for every Tooltip in 11.2.0. The patch rule allows it. B6's brief should drop G2's gutter, and the orchestrator should know that M-18's default is now in place without its prop.
- **M-10's README** does not say what the wait counts from. CLASSIFY row 74 (a) asks that it does, and m1-asks' LANDING asks for the move wording once M-13 lands.
- **M-9's third unit case** pins `run.css` text with a regex. The browser cell reads the computed overflow, which is the witness, so the text pin is the kind of gate the owner's ruling struck.
- **M-11's `moved` with an origin.** The hold waits over the origin at full opacity, so content that redraws at its new size is seen redrawing, squashed, over its frame. That contradicts the README's "so a canvas or a map ... enters drawn". It is unread in a browser; no site passes `moved` today.
- **M-9 cuts seats at the dock's edge**, and focus can still land on a cut seat, with no scroll to show it. The README states the cut but not this.
- **ROOT's still-field clock reading** ("the park keeps the field's clock") reads the same on the base. It guards M-8's shared law; it does not bite.

### What holds

- Every witness of the builder's, in both engines, light and dark, with Reduce Motion on the motion cells (above).
- **M-9's swipe**, unread in the build round (`crit-probe.mjs` cell `swipe`, Chromium 390, CDP touch, a vertical swipe of 200 px that starts on the run). On the cure the plain run reads `touch-action: pan-x pan-y` and `overflow: clip/clip`, and the page scrolls 273 px. On the base the same run reads `pan-x` and `auto/hidden`, and the page does not move. WebKit has no touch input and was not read. The cell's second dock folded after the first touch (a press outside it), so it is not a control; the base's reading of the same run serves as the control.
- **M-9's folded posture**, both engines, 1440 light and 390 dark: the plain dock's only element with a clipping overflow is the 1 × 1 live region, on the cure and on the base.
- **Semver.** Nothing is renamed or removed. `_shared/overlay` and `command/register.ts` are not reachable from a published entry. The new names are `StillConstellation`, `StillPoint`, `DockRun`, `run`, `hoverIntent`, `origin`, `moved`, `settle` and `data-phase`, and the changed defaults are in LANDING's list.
- **Consumers**, read-only:
  - atlas, lv-atlas 13f7c6e:
    - `PlateDock.vue:354-355` and `PlateReadingDock.vue:70` pass `hover-intent` and `run="plain"`.
    - `ChartFrame.vue:572` passes `:origin="expandEl"` and `@settle`. Its own height hold is written in a pre-flush watch before the container reads its origin, and dropped on `"closed"`, which M-11 emits once the subtree is back.
    - `DockSearchPalette.vue:46` mounts the `CommandDialog`.
    - `StoryGround.vue` and `Atmosphere.vue` mount `StillConstellation` (item 1).
  - sci (sci-report HEAD): `HeroStage.vue:122` passes `slide-label`; `SciFilter.vue:149` and `EcfSearchSelect.vue:42` are the inline finders.
  - fourier 8fa4188: `PaperSearchModal.vue` puts a Command in a plain Dialog, so its row becomes a field, as SITES says.
  - daraksha b32d598: `Contents.vue` mounts the `CommandDialog`. Its list is at most min(0.618 × the page's height, 26rem), so the plate's foot stays inside an 844 px and a 390 px tall screen at 18dvh.
  - value.js b447e4304 and keyframes.js 67654b86 mount none of the six components.
  - No consumer selects a pager dot by "Go to slide".

### Housekeeping

- `trees/crit1` (36,100 KB, with both builds) and `trees/crit1b` (27,480 KB) were deleted once their readings were taken, and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` at 12:01 and 12:04. Its stacks rebuild from the patches at the hashes above with `harness/critic/apply-matrix.sh`, and its builds with `build-crit.sh`.
- No server, browser or run marker of this seat's is left.

## Round 2, the critic (2026-12-02, resumed after the reboot): holds after fixes, three items blocking

Seat: claude-opus-5-5. Run wf_9d5b5df7-c33, resumed at 19:27 after the reboot. Read in full: LANDING.md, ROOT.md, SITES.md, round 1 above, and every patch in the folder. No patch changed between this seat's two halves (sha256: M-8 6d2942b1, M-9.over-dock-frames 306cee2f, M-10.over-dock-frames 3c4c7bb1, M-11 0d7f6460, M-11-dialog 310d8f8d, M-12 25866ded, M-12.over-ports-45 210f3859, M-25 30114bdc, M-10.over-M-13 e8daf603).

### The base this round read

release/11.2.0 at `2ffa97b9e` (rc.2), taken by `git archive` without `docs/` into `trees/c2`, made its own git root, `node_modules` a link to the main checkout. Its tree equals `2ffa97b9e` less `docs/`. Branches: `base`; `cure` (M-8, M-9.over-dock-frames, M-10.over-dock-frames, M-11, M-12, M-25, applied in turn, the same tree as the replay); `cure13` (cure and `M-13.over-M-10`); `hover` (the dock-hover lane's `cure.patch` and `press-idle.patch`); `basetests` (base with the rows' test files).

### What this seat ran

- **Stacks** (`harness/critic2/apply3.sh`, `apply4.sh`; `readings/apply3.txt`, `apply4.txt`), each patch in turn in a scratch index.
- **Units**, one file at a time under `guarded --light`: each row's own files on `basetests` and `cure`; the suites on `cure`; `tsc -p tsconfig.src.json`; the lib build. Then the gates and contracts on `base` and `cure`: `public-surface.spec.ts`, `gates/overfit-structure.test.ts`, `gates/orphan-css-partial.test.ts`, `gates/boot-graph.test.ts`, `components/tooltip.contract.test.ts`, `components/popover.contract.test.ts` (`logs/units-gates-{base,cure}.log`).
- **Browsers**, one demo dist per tree, served by `vite preview`, one browser per run, a context per cell: WebKit under `guarded --exclusive webkit` (19:43 to 19:51), then Chromium (19:51 to 19:58). Every cell of the builder's (`harness/probe.mjs`: still, run, intent, expand, palette, pager; `harness/r2/probe-r2.mjs`: ink, expand, rmswitch, pagerkey, field), round 1's `fold` (and `swipe` in Chromium), and four cells of this seat's (`harness/critic2/c2-probe.mjs`):
  - `palette`: the CommandDialog's plate against the screen at 1440×900, 1280×600, 1024×480, 390×844, 844×390 and 740×360.
  - `vrail`: PagerDots `orientation="vertical"` with `slideLabel` at the right edge; hover the third dot, read the tip and the dots it covers, move up to the second dot, press, read the active dot.
  - `reverse`: close an ExpandableContainer with an `origin`, reopen it mid-close; the settles, the opacity against `1 − p`, the size steps, the end state. With Reduce Motion as well.
  - `close`: atlas's P2A-04 on the candidate (frames sampled from the second Escape until `data-phase="collapsed"`; atlas asks for 10 or more sizes and 150 to 450 ms).
- **The first browser run of this seat (18:23 to 18:30) is set aside** (`readings/pre-reboot-1830/`). Its demo dists preloaded only one probe page's stylesheet, so the r2 and c2 pages ran unstyled; that run's WebKit `ink` RED on the cure was the missing page stylesheet, not M-8. `build-c2.sh` now gives each page its own dynamic import, the dists were rebuilt, and every reading below is from the rebuilt dists.

### The builder's witnesses, reproduced

Every builder cell reads as ROOT says, in both engines, light and dark, and with Reduce Motion on the motion cells:

- On `cure`: still 4/4, run 4/4, intent 2/2 (390 is the phone's tap, as ROOT), expand 8/8, palette 8/8, pager 8/8, ink 2/2, r2 expand 6/6, rmswitch 2/2, pagerkey 2/2, field 2/2, all GREEN.
- On `base`: every m1 cell RED, and r2's ink, expand with motion and field RED. rmswitch and r2's expand under Reduce Motion are GREEN on the base (it fades in place), and pagerkey is GREEN on the base in WebKit only (no click, so nothing selects), both as ROOT's table says.
- **ink with the page's styles**, both engines: in StoryGround's host (colour only) the edges draw the host's colour at 0.14 and the nodes glass's root node tone `rgb(127, 119, 108)`; in Atmosphere's host the two tokens (nodes at 0.22, edges at 0.07 of the foreground); bare, the node tone and the text colour. Each equals the reference drawn by atlas's line's two rules in the same host, weights included.
- intent: a 300 ms intent opened at 348 ms (Chromium) and 319 ms (WebKit), the default at 72 and 71 ms.
- swipe (Chromium 390): on the cure the plain run reads `touch-action: pan-x pan-y`, `overflow: clip/clip`, and a swipe that starts on it scrolls the page 290 px; on the base the page does not move.

### Verdict

Holds after fixes. The six rows apply on rc.2, their witnesses reproduce, the units and gates pass, and the change is additive. Three edges break, one per row, each a regression against the base in a public configuration, and each with a short cure. Until those three are cured, M-11, M-12 and M-25 are not ready to land as LANDING states. M-8, M-9 and M-10 hold on their own.

### Blocking

**R2-B1. M-11's close fails atlas's P2A-04, and SITES describes the close wrongly.**

- CLASSIFY row 74 rules that atlas's close by the same path is replaced by 11.1.1's exit, and M-11 does that: the return rides `--spring-dock-exit-duration` (about 126 ms) on `--exit-curve` (`M-11.patch` hunk at `expandable-container/styles.css`, the `[data-origin][data-leaving]` panel rule). The open rides the dock spring.
- `close` cell, on the cure: Chromium 15 to 16 sizes, gone in 125 to 134 ms; WebKit 8 sizes, gone in 130 to 136 ms. P2A-04 (`VizPlate.st-p2.browser.spec.ts`, atlas `u/o45-atlas` 9ccb920) expects 10 or more sizes and 150 to 450 ms, so it fails in both engines on the time and in WebKit on the count. Atlas needs M-11 in rc.3 and SITES asks it to run this spec.
- SITES says the figure "returns to it on the dock's spring". It returns on the exit clock, about 130 ms.
- **Cure, in the note:** SITES says the figure returns on the family's exit, about 130 ms on the exit curve, as glass's overlays have since 11.1.1, and that P2A-04's lower bounds (150 ms, 10 sizes) read 125 to 136 ms and 8 to 16 sizes on the candidate, so atlas moves them. If the owner wants atlas's slower return (response 0.30) instead, that reverses row 74 and is a new ruling, not a recut.

**R2-B2. M-12's palette crosses the bottom of a short screen.**

- At `top: 18dvh` with the list bound `min(24rem, 60dvh)` and about 89 px of header and padding, the plate passes the screen's bottom edge on any screen under about 405 px tall: landscape phones.
- `palette` cell, identical in both engines: at 844×390 the plate runs 70.2 to 393.2 (3.2 px below the screen); at 740×360, 64.8 to 369.8 (9.8 px below). The last row is still inside; the plate's foot and rim are cut. The base, centred, fits both (52.5 to 337.5; 46.5 to 313.5). 1440×900, 1280×600, 1024×480 and 390×844 fit on the cure.
- daraksha's `Contents.vue` sets its own unlayered list bound, `min(0.618 × 100dvh, 26rem)`, which wins over glass's: computed, its plate runs about 10 px below an 844×390 screen and about 16 px below a 740×360 one. Round 1's daraksha line ("the plate's foot stays inside ... a 390 px tall screen") does not hold.
- **Cure:** the palette's plate is bounded by the room below its seat (`82dvh` less a gutter) and the list takes what is left of it, so a consumer's own list bound is held too; or the seat rises on a short screen. The `palette` cell at 844×390 and 740×360, with glass's list and with a 0.618 list, is the witness.

**R2-B3. M-25's name covers the neighbouring dots on a vertical rail, and takes their click.**

- PagerDots has a public `orientation: "vertical"` (`PagerDots.vue:41`). M-25 hardcodes `<TooltipContent side="top">` (`M-25.patch` line 187).
- `vrail` cell, both engines, light and dark: hovering the third dot puts the name (67×37) over the first two dots (216 and 569 of their 576 px²). Moving up to the second dot keeps the hoverable tip open, the press lands on the tip (`elementFromPoint` reads the tooltip), and the active dot stays 0. On the base the same press selects the second dot.
- No consumer mounts a vertical named rail today (sci's hero rail is horizontal), but the row adds the tip to a public configuration it breaks.
- **Cure:** the side follows the orientation (`vertical ? "left" : "top"`; reka flips to the right where the left has no room), read again with the `vrail` cell.

### Should fix, not blocking

- **M-8's shared law still says the two registers "draw one material"** (`constellationField.ts`, the doc comment over `edgeAlpha`). ROOT's round-2 note says that sentence is gone. The live lattice tints by its palette on a canvas; the still field inks by atlas's two rules in SVG. They share the falloff, not the material. Cut the clause.
- **LANDING's "ready to land" sentence** says every witness reads RED on the base. rmswitch, r2's expand under Reduce Motion, and WebKit's pagerkey hold on the base by design, as ROOT's own table says. The sentence can say so.
- **Repin-leave's release cut does not apply on rc.2** (`DialogContent.vue:19`), before any of these rows. M-12 also edits `DialogContent.vue`; that lane's recut is read over M-12 if both go into one candidate.

### What holds

- **Stacks on 2ffa97b9e:** M-8, M-9.over-dock-frames, M-10.over-dock-frames, M-11, M-12 and M-25 apply in turn; with `M-13.over-M-10` after M-10; with the slider lane's G-RC1-7 tint (3252ce2a) before, after or between them; with `press-idle.patch` (5d5173cf) before or after; with the dock-and-rail `cure.patch` (f654aed3) before or after. M-11-dialog applies after atlas-minor's M-5 and `5-M-4.over-phone`, with M-11 before or after. The base cuts of M-9 and M-10, M-11-dialog alone, M-12.over-45 and M-10.over-M-13 do not apply on rc.2, as the release already carries dock-frames and not ports' 45.
- **reverse** (this seat's cell), both engines, light and dark: an open closed 120 ms in turns round from where it stands and settles `"closed"` once with no `"open"`; a close reopened 50 ms in turns round and settles `"open"` once with no `"closed"`. On both legs the opacity tracks `1 − p` within 0.009, no frame steps the size by more than 0.13 of the resting width, and it ends open at opacity 1. Under Reduce Motion it fades in place and each leg settles once.
- **Units:** each row's tests fail on `basetests` as expected (still and origin at import; run-plain 1, hover-intent 3, field-register 2, named 2) and pass on `cure`. The suites on `cure`: 53 files, 389 passed, 1 expected fail. `tsc` exits 0. The lib builds.
- **Gates**, the same on base and cure: public-surface 100/100, overfit-structure 15/15 (so `_shared/overlay/origin.ts`, with one site until M-11-dialog lands, passes EXPORT-REACH and ONE-SELECTION), orphan-css-partial 9/9, the tooltip contract 7/7 (its `collisionPadding: 99` still wins over M-25's 16), the popover contract 10/10. boot-graph's build arm fails 3 cases on both trees for want of a built `dist-demo` in an archive tree, not because of the rows.
- **Semver:** additive. The new exports are `StillConstellation`, the type `StillPoint` and the type `DockRun`, all in feature rows of a minor. M-12 and M-25 add no export. `command/register.ts` and `_shared/overlay` are not reachable from an entry, and `ExpandableContainer.vue.d.ts`'s import of `OriginSource` resolves in the built `dist`.
- **The owner's laws:** the open and close tween in both engines and under Reduce Motion fade; no row adds a fallback that hides a failure (an origin that has left the page keeps the opening's rect, which the doc comment states); the falloff is shared at its root; the rows are smaller than atlas's line.

### Consumers, read-only, each at the commit named

- **atlas** `u/o45-atlas` 9ccb920 (on `^11.2.0-rc.1`; its `origin/master` is still the 6.0.0 line): `StoryGround.vue:159` and `Atmosphere.vue:285-293` draw as their line does (ink, above). `PlateDock.vue:387-388` and `PlateReadingDock.vue:70` pass `hover-intent` and `run="plain"`. `ChartFrame.vue:572-576` passes `:origin` and `@settle`, and drops its height hold on `"closed"`, which M-11 emits once. `DockSearchPalette.vue:45` mounts the CommandDialog (R2-B2). P2A-04 fails (R2-B1).
- **sci** `u/o45-sci` 36ec397d: `HeroStage.vue:119-122` is a horizontal named rail (R2-B3 does not reach it). `SciFilter.vue:148-151` and `EcfSearchSelect.vue:41-49` become fields.
- **daraksha** 2ae018b: `Contents.vue` (R2-B2, computed). `PortraitsPage.vue:556` passes no `slideLabel`.
- **Home Assistant** `hassos/master` 55eeb0351: `frontend/src/core/sheet.css` imports glass's dialog stylesheet; `tiles/css/sheet.css:19,39`, unlayered, still wins over the `:where()` centring for a pinned sheet.
- **fourier** 8fa4188, **value.js** b447e4304, **keyframes.js** 64535530, **gaggle** 648b2b05: as SITES says.

### What rc.3's landing order needs

1. On release/11.2.0 at rc.2, in any order: M-8, `M-9.over-dock-frames`, `M-10.over-dock-frames`, M-11, M-12 and M-25, the last three recut for R2-B1 (the note), R2-B2 and R2-B3. Atlas's G-RC1-1 to -3 need M-8 to M-11.
2. `M-13.over-M-10` after M-10 (G-RC1-9), and the slider lane's G-RC1-7, in any order with the six. `press-idle.patch` and the dock-and-rail `cure.patch` apply before or after.
3. **The dock-hover lane's `cure.patch` (11.1.4) and M-10/M-13 cannot both apply as cut.** On rc.3 with M-13 the hover cure misses at `useDockState.ts:66`, and at `:520` without M-13. In the other order, after the hover cure and `press-idle.patch`, `M-10.over-dock-frames` misses at `:534`. A three-way merge of `useDockState.ts` gives 1 conflict for M-10 alone (its `setTimeout(..., hoverIntent)` against the cure's `startHoverIntent` with `HOVER_INTENT_MS`) and 5 for M-10 with M-13. Since atlas needs M-10 now, land the rows in rc.3, and have the hover lane cut the forward merge of 11.1.4 into release/11.2.0 over rc.3, with M-10's wait read inside `startHoverIntent` and M-13's gate before `followHover` with the point from `pointerenter` (`design/dock-hover/ROOT.md`), and read both lanes' dock suites on that tree before it merges. If 11.1.4 merges forward first, M-10 and M-13 each need a new cut over it; none exists.
4. `M-11-dialog.patch` lands right after atlas-minor's M-4, not in rc.3 unless M-4 is.

### Not run

- atlas's own VizPlate spec, against a built candidate (P2A-04 was read from its source and replayed by the `close` cell).
- The cures named under Blocking (none written here, by the seat's brief).
- Real Safari, Firefox, a touch device: the bar is Chromium and Playwright WebKit, headless.

### Housekeeping

- `trees/c2` (41,064 KB: the archive, its five branches, `dist-base`, `dist-cure`, the lib `dist`) and `harness/critic2/.merge` (400 KB) were deleted once their readings were taken, and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` at 20:02. The stacks rebuild from the patches at the hashes above with `harness/critic2/apply3.sh` and `apply4.sh`, the dists with `build-c2.sh`, and the cells with `run-c2.sh`.
- Readings: `harness/critic2/readings/` (`c2-{chromium,webkit}-{m1,r2,crit,c2}-{base,cure}.json`, `apply3.txt`, `apply4.txt`); logs in `harness/critic2/logs/`.
- No server, browser or run marker of this seat's is left.

## Round 3, the critic (2026-12-02): clean

Seat: claude-opus-5-5, asserted from its own system identity. It did not build this lane. Read in full: `LANDING.md`, `ROOT.md`, `SITES.md`, rounds 1 and 2 above, and the eight patches LANDING lists by state (M-8, M-9.over-dock-frames, M-10.over-dock-frames, M-11, M-11-dialog, M-12, M-12.over-ports-45, M-25). The folder's other three were compared rather than read: `M-9.patch` and `M-10.patch` change the same lines as their dock-frames cuts, and `M-10.over-M-13.patch` is the stale cut LANDING keeps as a record. From `driver/RELEASE-TRAIN.md`: §1.2, §2.1 to §2.3, the 11.2.0 briefs in §5, B5's brief, §6.2 and §8. Also round 2 of `RELEASE-TRAIN-CHECK.md`; CLASSIFY §2's M1 and DM lists and §3, with the rows the record cites; and the resume notes' lines on m1-ports, rc.3 and the seat queue (`PAUSE-2026-12-01.md`, `PAUSE-2026-12-02-reboot.md`, `LIVE-2026-11-29.md`). No file on any branch was changed, and nothing was staged or committed. Every git command that moves files ran as `git -C` on the tree's absolute path after a check that its `.git` exists; nothing ran `checkout`, `restore`, `reset`, `clean` or `stash` in the main checkout.

### The base this round read

release/11.2.0 at `2ffa97b9e` (11.2.0-rc.2), read with `git log` at 20:42, equal to `origin/release/11.2.0`: the head the builder and round 2 read. `trees/c3` was one `git archive` of it without `docs/`, made its own git root, `node_modules` a link to the main checkout and kept out of the index; its top-level tree entries equal `2ffa97b9e`'s less `docs/` (`harness/critic3/seed-c3.sh`, `logs/seed.log`). Branches: `base`; `cure`, the six patches applied in LANDING's order, whose tree is `175bdf11`, the tree LANDING names; `basetests`, the base with the rows' six test files. The patches read, by sha256: M-8 f8a045aa, M-9.over-dock-frames 306cee2f, M-10.over-dock-frames 3c4c7bb1, M-11 0d7f6460, M-11-dialog 310d8f8d, M-12 8e11a13e, M-12.over-ports-45 d60670e0, M-25 55ec73ce. M-11's hash is the one round 2 read. The other lanes' patches LANDING names carry the hashes it gives.

Round 3 changed three things in code: M-12's `.command-dialog__content` rule (a flex column held to `calc(100dvh - 18dvh - 1rem)`), M-25's `<TooltipContent :side="vertical ? 'left' : 'top'">`, and one doc comment in M-8 (`constellationField.ts`). M-12's over-45 cut has the same changed lines as M-12; only its context differs.

### What this seat ran

- **Stacks**, each patch in turn in a scratch index over `base`:
  - The builder's `harness/r3/apply-r3.sh` on `trees/c3` (`readings/apply-r3-rerun.txt`): every line equals `readings/r3/apply-r3.txt`.
  - This seat's `apply-c3.sh` (`readings/apply-c3.txt`), the chains the build round did not read:
    - Atlas-minor's `4-M-5` and `5-M-4.over-phone` first (§2.3 puts B14 on release/11.2.0 with B13's patch), then the six and M-11-dialog: every patch applies; so do M-4, M-11-dialog, then M-11.
    - dock-rail's `cure.patch` before rc.3, and each of its four row patches after rc.3: every patch applies. So does `press-idle.patch` before rc.3.
    - Ports' patches over rc.3 (the six, `M-13.over-M-10`, `G-RC1-7`): 44, 47, 48, 51, 52b, 53, 54, 57, 60, 61, 62, 64a and 146's over-M-12 cut apply. 45 and 146 fail at the lines LANDING names, and their cuts are named. 46, 49, 50, 52a, 55 and 56 do not apply on rc.2 alone, before any row. Each of ports' patches that applies on rc.2, applied first, lets the six apply after it, except 45 and 146, as LANDING says.
- **Units** (vitest, one file at a time, under `guarded --light`; `logs/units-*.log`):
  - The rows' files on `cure`: still 9, run-plain 2, hover-intent 5, origin 12, field-register 2, named 9, all passed.
  - The same files on `basetests`: still and origin fail at their imports; run-plain fails 1 of 2, hover-intent 3 of 5, field-register 2 of 2, named 2 of 9. These are ROOT's counts.
  - On `cure`: `overfit-structure` 15/15, `orphan-css-partial` 9/9, `comment-ratio` 14 and 1 expected fail, `token-hygiene` 4/4, `type-hygiene` 7/7, the tooltip contract 7/7, the command contract 8/8, `CommandDialog` 2/2, `group-flex` 2/2, `inline-finder` 2/2, the pager-dots contract 7/7 and `morph` 4/4, and the dialog's `dialog-room` 16/16, `dialog-spring` 4/4 and `dialog-attrs` 5/5.
  - `vue-tsc -p tsconfig.src.json` exits 0 on `cure`.
- **Browsers.** Two demo dists under `guarded` (`build-c3.sh`), `base` and `cure`, each carrying the pages of rounds 1 to 3, round 2's critic's, and this seat's (`?c3=1`, `harness/critic3/app/`). For each dist: round 2's `ink` cell, round 3's `palette` and `vrail` cells, and this seat's five cells (`c3-probe.mjs`), headless, one browser per probe run, a new context per variant, each closed in a `finally`, the preview server stopped after each dist (`run-c3.sh`). WebKit (`guarded --exclusive webkit`) queued at 20:52:24, waited for the lock held by another lane's run, and ran 21:05:32 to 21:07:51. Chromium ran 21:08:16 to 21:10:17. No run was refused, stopped or retried. The zone warning was armed (a warning only).
- This seat's cells:
  - `exit`: the brief's "held height through the exit", which round 1's cell read only at 1440 and 390 tall. The palette is open with 40 rows and scrolled to its end, then closed with Escape. Per frame until it is gone, the cell reads the plate's laid-out height and top. Variants: 1440 light and dark; 844×390 light, with and without Reduce Motion; 740×360 dark.
  - `nobound`: R2-B2's "whatever its bound is". A consumer's unlayered rule drops the list's bound altogether (`max-block-size: none`). Variants: 1440×900, 390×844 and 844×390 dark.
  - `filter`: type "District 1z" a key at a time, and after each key read four frames of the search row's top and the plate's height. Variants: 1440×900 and 844×390.
  - `vfocus`: R2-B3 by the keyboard. A vertical rail of long names at the right edge: a key, then focus on the first dot, ArrowDown twice, read the name; then ArrowUp, read it again. Variants: 1440 light and dark, and a 390 phone.
  - `vmid`: the same rail across the middle of a 390 phone, where neither side has room for "Graduation rates by school year" on one line.

### Verdict

Clean. Each of round 2's three blocking items is cured. R2-B1 asked for a note, and SITES now carries it. The witnesses for R2-B2 and R2-B3 read RED on round 2's patches and GREEN on round 3's, in both engines. On round 2's patches (the builder's `cure2`), `palette` reads RED in 4 of its 14 variants (the short screens) and `vrail` in all 3. This seat's rerun reproduces round 3's readings. The edges this seat added hold on the cure, in both engines, light and dark, and under Reduce Motion where a motion is involved. The six rows apply on rc.2 alone, in either order, and in every stack LANDING and §2.3 name. The units, the gates and the types pass. No new public name is added this round, and no consumer at its read commit regresses. The six rows LANDING marks ready to land each hold on their own. M-11-dialog's state, waiting for M-4, holds.

### Round 2's blocking items, read again

- **R2-B1 (M-11's close, the note).**
  - SITES now says the figure grows on the dock's spring (`--spring-dock-settle` 0.43 s, read in `scheme-spring.css:119`) and returns on the family's exit: `clamp(0.12s, 0.43s × 0.293, 0.25s)`, 126 ms at tempo 1 (`:131`), over `--exit-curve` (`motion-registers.css:157`).
  - It gives P2A-04's failing floors with the candidate's numbers and asks atlas to lower them. The builder's `close` readings are on file (`readings/r3/webkit-c2-cure.json`: 8 sizes, gone in 137 to 144 ms). M-11 is unchanged from what round 2 read (0d7f6460).
  - Ruling the slower return out of this release is the orchestrator's, as LANDING names it.
- **R2-B2 (M-12's plate on a short screen).**
  - Round 3's `palette` cell, rerun here, gives the builder's boxes to the 0.1 px in all 14 variants of both engines (for example 844×390: 70.2 to 374.0, list 214.8 px, the last row inside). The base's centred plate reads RED there for want of the seat.
  - `nobound` goes further than the builder's 0.618 list. With no list bound at all, the cure's plate stops 16 px above the screen's edge at 1440×900 (162 to 884), 390×844 (151.9 to 828) and 844×390 (70.2 to 374). The list scrolls, and its last row ends inside the plate (871, 814.9 and 361.2).
  - On the base the same page centres a plate 1,835 px tall: it runs 467 to 722 px past both edges, so its field sits above the screen's top. The list does not scroll, so the rows past either edge cannot be reached. Identical in both engines.
- **R2-B3 (M-25's name on a vertical rail).**
  - Round 3's `vrail` cell, rerun here, gives the builder's boxes, both engines: the name at (1329, 432), `data-side="left"`, covering no dot, and the press on the second dot selects it. At the left edge reka flips it to the right, at (44, 432).
  - `vfocus` reads the keyboard path, which no round had read on a vertical rail. In both engines, on the third dot and then the second, the name sits to the left, covers no dot, and keeps 44 px from the screen's edge at 1440 and about 60 px on the 390 phone.
  - `vmid`: across the middle of the phone the long name wraps to two lines, 153 × 50 at x 16. That is the room between the 16 px gutter and the dot. It covers no dot.
  - The base shows no name in either cell.

### The new readings

| cell | variants | base | cure (both engines alike) |
| --- | --- | --- | --- |
| `exit` | 1440 light, dark; 844×390 light, and with Reduce Motion; 740×360 dark | GREEN: the centred plate holds its height (435, 285, 267) and top until gone, 193 to 315 ms | GREEN: the plate holds its height (451, 304, 279) and its top at the seat on every frame until gone, 195 to 344 ms; 844×390's list stays at its bounded 215 px on every sampled frame |
| `nobound` | 1440×900, 390×844, 844×390 dark | RED: 1,835 px tall, 467 to 722 px past both edges, the list does not scroll | GREEN: 16 px above the bottom edge, the list scrolls, the last row inside |
| `filter` | 1440×900, 844×390 | RED: the search row's top jumps 233.5 to 381 (1440) and 53.5 to 126.5 (844×390) as the rows go | GREEN: the row's top holds at 163 and 71.2 on every frame; the plate's foot steps 451 to 156 and 304 to 177 |
| `vfocus` | 1440 light, dark; 390 phone | RED: no name | GREEN |
| `vmid` | 390 phone | RED: no name | GREEN |
| round 2's `ink` | 1440 light, dark | RED: no component | GREEN: M-8's comment change leaves the paint as round 2 read it |

In `filter` the plate's foot changes height in one frame as the rows go. The base does the same with both edges, so it is not this row's regression. Easing that step is the held height LANDING routes (G8).

### Should fix, not blocking

- **PagerDots' README says the name shows "above the rail"** (`M-25.patch`, the "Named dots" section). Since R2-B3 a vertical rail puts it to the left, or to the right where the left has no room. The component's comment and LANDING's CHANGELOG line say so; the README should too. The same section could add that a key always selects, as SITES tells sci.
- **ROOT is silent on the brief's "dock lane's GlassDock rows taken in round 3".** The brief is B14 in the train, and §2.3 names the wait: "B5's GlassDock rows at the cut". B5 (`bl-1112-dock.js`, folder `design/dock-1112/`) has not run: the folder does not exist, and the resume notes still list B5 in LIVE's seat queue. So there was nothing to take. The dock lanes that did run (dock-rail, dock-hover) are read in LANDING's stacks. One line in ROOT's "Not run" would close the brief's item.
- **The train's M-12 row still names "CommandDialog's held height".** LANDING routes it to the minor that ships a height follower, with its reason. Rounds 1 and 2 accepted the routing, and this round does too. The row's scope in §1.2 is the orchestrator's to amend when rc.3 lands.

### What holds

- **The stacks:** as above. The six round-3 patches applied in order on `base` give tree `175bdf11`.
- **Semver:** round 3 adds no export and no prop. The release's new names are unchanged from round 2: `StillConstellation`, `StillPoint`, `DockRun`, `run`, `hoverIntent`, `origin`, `moved`, `settle` and `data-phase`. Each is in LANDING's CHANGELOG list. `command/register.ts` and `_shared/overlay/origin.ts` reach no entry: no patch edits `command/index.ts` or `_shared/overlay/index.ts`, and `package.json` exports no `_shared` path.
- **M-12's cascade:** the dialog's centring, its grid and its rebuff translate are `:where()` rules (`dialog/styles.css`, specificity 0). So `.command-dialog__content`'s `top`, `translate` (which keeps `--rebuff-x`) and `display: flex` win in whatever order a consumer loads the two stylesheets. In the palette, `DialogContent` renders only its anchor `span`, which is `hidden`, and the slot. The palette is `deliberate`, so the close button does not render (`DialogContent.vue:278-300` on the base). Nothing else in `src/` carries `data-slot="dialog-content"`.
- **The owner's laws:**
  - No row adds a step the base does not have. The exit holds the palette's height in both engines and under Reduce Motion.
  - No fallback hides a failure. A consumer's list bound is held by the plate rather than overridden.
  - The cures sit where the faults are: the plate's own bound, and the side read from the rail's own orientation.

### Consumers, read-only, each at the commit named

- **atlas** `u/o45-atlas` 9ccb920, the commit round 2 read (its `origin/master` is still July's e46ec71):
  - `DockSearchPalette.vue:45` mounts the `CommandDialog` (`surface="opaque"`) with grouped results and no rule on the plate. Its query clears on `leave-finished`, so it relies on the height holding through the exit (the `exit` cell).
  - `StoryGround.vue:159` and `Atmosphere.vue:216` mount `StillConstellation`.
  - `PlateDock.vue:387-388` passes `hover-intent` and `run="plain"`; `PlateReadingDock.vue:70` passes `run="plain"`.
  - `ChartFrame.vue:572` mounts the container with its origin and settle.
- **daraksha** origin/master 2ae018b: `Contents.vue` bounds its list unlayered at `min(0.618 × var(--page-h), 26rem)`. Whatever `--page-h` resolves to, `nobound` shows the plate holds it.
- **fourier** origin/master 8fa4188: `PaperSearchModal.vue` sets a Command in a plain Dialog, centred where glass's dialog sits. Its scoped `.search-palette-field > :first-child { flex: 1 }` is unlayered, so it beats M-12's layered `flex: none` on the field, as SITES says.
- **Home Assistant** `hassos/master` 55eeb0351: `tiles/css/sheet.css:19,39` style `[data-slot="dialog-content"].sheet` unlayered, so they still win over the `:where()` centring, as round 2 read.
- **value.js** b447e4304, **keyframes.js** 64535530, **gaggle** 648b2b05 (each origin/master): none mounts a `CommandDialog` or passes `slideLabel` (`git grep`; value.js's one hit is an audit note in its docs).

### Not run

- The library build and `public-surface.spec.ts`: round 3 adds no export, and the builder read it 100/100 on `cure`.
- The full unit suite; the rows' suites beyond the files listed.
- M-11's browser cells: the patch is the one round 2 read, and the builder's `close` readings on round 3's tree are on file.
- A real phone with its keyboard up (`dvh` follows the browser's bars, not the keyboard); Firefox; Safari itself; a touch long press on a vertical rail.

### Housekeeping

- `trees/c3` (35,736 KB: the archive, its three branches, `dist-base` and `dist-cure`) was deleted at 21:11 once its readings were taken, and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. It rebuilds with `harness/critic3/seed-c3.sh` from an archive of release/11.2.0 at `2ffa97b9e` less `docs/`; `build-c3.sh` builds the dists, `run-c3.sh` runs the cells, `unit-c3.sh` the units, `apply-c3.sh` the stacks.
- Readings: `harness/critic3/readings/` (`<engine>-{r2,r3,c3}-{base,cure}.json`, `apply-c3.txt`, `apply-r3-rerun.txt`), printed by `table-c3.py`. Logs: `harness/critic3/logs/`.
- No server, browser or run marker of this seat's is left.
