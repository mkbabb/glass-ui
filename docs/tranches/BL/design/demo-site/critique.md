# The 11.2.1 demo lane: critique

## Round 1

Critic seat, `claude-opus-5-5`. Written from 07:33 EST on 2026-12-06 by this Mac's clock.

Base: release/11.2.0 at 24cb192d1 (11.2.0-rc.5), read with `git log` in `~/Programming/.glass-release-1120` at 07:03; v11.2.0 is not tagged. `cure.patch` and the four row patches match LANDING's sha256 values. My trees were `git archive` copies of 24cb192d1 without `docs/` (`trees/critic-r1/{base,cure,stack}`), each its own git root, `node_modules` linked to the main checkout's. The four commits of `cure.patch` equal the four row patches byte for byte (index lines aside), and each row applies alone over the base.

I read LANDING, ROOT, CHANGELOG-11.2.1, LIBRARY-FAULTS, each row patch and `cure.patch` in full, the brief (RELEASE-TRAIN B12, rows 165, 166 and 254, sections 8 to 10), INBOUND's O-369, O-390 and O-428, and the sibling lanes' LANDING files. Tools are in `tools/critic-r1/`, readings in `readings/critic-r1/`. Engines: Playwright's Chromium headless shell and Playwright WebKit from the main checkout's `node_modules`; every browser run went through the guard, WebKit under `--exclusive webkit`, one browser per run, a context per cell, the preview stopped by a trap. Safari.app was not read.

### Verdict by row

| Row | Verdict |
|---|---|
| 165, the icon set and the 404s | holds; notes N1 to N5 |
| F2, the scroll chrome at rest | holds in both engines and schemes; note N6 |
| O-390 (i), the loading Button | blocked: B1 and B2 |
| 254, the boot-graph hint | holds |

The lane holds once the Button row is reworked, or once that row leaves `cure.patch` for round 2 and the other three land.

### Blocking

**B1. The loading Button still cuts under Reduce Motion, and the CHANGELOG line says it should.** Under `reducedMotion: reduce` the Button and its neighbour move 24 px in one frame when the work starts and again when it ends: share 1 on the cure, the base and the full stack, in Chromium and WebKit, light and dark (`mark/*.json`, cell `plain-reduced`). The CHANGELOG line ships it as intended ("under reduced motion the change is immediate"). The owner's law is that reduced motion fades and never cuts, with no exemption for widths. The 2026-11-29 16:25 ruling applied it to the same case: under Reduce Motion M-2 keeps its eased widths because a stopped width moves its neighbours in one frame, inside P6's 150 ms. The glass layer already has the means to do this: a carve in `components` (as for the reveal, the dissolve and the Vue fade classes), or reduced-1121's `--_transition-reduced` once that lands. To show that a carve works, I injected an unlayered sketch: the slot's `inline-size`, `margin-inline-end` and `opacity` on 150 ms of `cubic-bezier(0.4, 0, 0.2, 1)` under reduce, with the slot entering from opacity 0. It brought the largest step down to 3.6 px (share 0.15) in Chromium, light and dark (`mark-carve/cure-chromium.log`). The cure:
- the slot keeps an eased width and the ring fades on a clock of 150 ms or less under reduce;
- the Button test that pins one reduced-motion block with no `transition` in it changes with it;
- the CHANGELOG line is rewritten.

**B2. A second press during the leave still jumps.** If `loading` turns on again inside the 250 ms leave, Vue's `<Transition>` removes the leaving slot at once and mounts a new one at zero width. The Button, its label and the next Button step back in one frame:
- 9.4 to 11.2 px in Chromium (share 0.39 to 0.47 of the 24 px), on the cure and the full stack;
- 11.1 to 11.6 px in WebKit (share 0.46 to 0.48);
- light and dark (`mark/*.json`, cell `press-in-leave`: work ends at 600 ms, a press at 690 ms).

`readings/critic-r1/mark/cure-chromium.json` shows the frame: the width is 82.16 px at 692 ms and 72.66 px at 701 ms, then it grows again from 72.66. The CHANGELOG's "the Button and its neighbours no longer jump by the mark and its gap in one frame" holds only for a press that is not interrupted. The reverse case reverses cleanly: when the work ends 90 ms into the enter, the largest step is 0.08 to 0.09 in Chromium and 0.15 to 0.17 in WebKit. The cause is that the slot's width rides the mount and unmount of the `<Transition>` child. A slot that stays in the DOM while the mark is present or leaving, with its width following `loading` through a CSS transition (which reverses from where it is) and only the ring under the register's `<Transition>`, removes this case and gives B1 one rule to carve. The probe holds the demo's own 2.4 s `setTimeout` so it can end the work on cue (`tools/critic-r1/mark.mjs`).

### What I read, and what held

- **Unit suite, base against cure** (`vitest-full-{base,cure}.txt`, guarded, `--maxWorkers=2`, `--no-cache`): 36 failures on each tree, and the same 39 FAIL lines (`fails-{base,cure}.txt`, identical). The cure adds four passing tests: 2,926 pass on the cure and 2,922 on the base. This replaces ROOT's reasoning about why its 36 failures are the archive's with a direct comparison. The gate register pins titles; the boot-graph rows are rostered by title, and row 254 changes only a message.
- **165 through Pages' handler** (`edges.txt`, with the build seat's bundle of workers-sdk 5f05841d): on the cure, `/favicon.svg` and `/manifest.webmanifest` answer their files. `/a.b.c`, `/sitemap.xml`, `/manifest.json`, `/browserconfig.xml` and `/apple-touch-icon-120x120.png` answer the 85-byte page with 404 and `no-store`. `/index.html?x=1` keeps its 308 to `/?x=1`. HEAD works, and `_redirects` parses with no invalid line. The built `dist-demo` root holds only `index.html`, `_headers`, `_redirects`, `assets/` and `icons/`, so no built file is shadowed today.
- **165 in a browser** (`live/`): the tree's own `scripts/check-live.mjs` against a guarded preview of the cure, with `_headers` emulated. Chromium passes all 8 loads, so the icon links bring no request at 400 or above, no console error and no CSP violation. WebKit passed one of three runs. Its failure is the ResizeObserver loop pageerror on `/` (O-391's class), and the base fails it as often (base 2 of 3, cure 2 of 3). It is not this row's.
- **165's icons**: the PNG is 180×180, RGB and opaque, and the SVG and the PNG are the same art. `.gitignore` keeps the PNG (`check-ignore` names the new exception), and the package's `files` (`dist`, `MIGRATION.md`) ship none of it. The library build copies nothing.
- **The Substrates tile** (165 (2)): met on the base, as ROOT says. I opened `readings/r1/tile-base/webkit-1440-light-home-hover-running.png`, and the corners are round.
- **F2** (`f2/*.log`): a `.scroll-chrome` box on the built demo at t = 0, 0.25, 0.5 and 1. On the cure, at rest the shadow is alpha 0 at `0 0 0` in Chromium and WebKit, light and dark, with motion and under reduce. At t = 1 it is `0 8px 20px` at 0.24 on both trees. On the base the rest is 0.06 at `0 2px 8px`. No consumer at origin/master composes `.scroll-chrome` or `useScrollChrome` in source (sci-report bbcbd503, hassio-config a820751bb, value.js b447e4304 (only bundled CSS under `bench/`), keyframes.js fae4b7c4, fourier-analysis 8fa4188, daraksha 2ae018b, gaggle 648b2b05), and no demo page does.
- **The loading Button with motion** (`mark/`): an uninterrupted press steps at most 1.9 to 2.1 px a frame in Chromium (share 0.08 to 0.09) and 3.7 to 3.9 px in WebKit (0.15 to 0.16), against 24 px (share 1) on the base. This confirms ROOT's figures. The stills (`film/cure-chromium.json/`) show the ring growing with its slot and, on the leave, the fused glow fading inside it, light and dark. No consumer composes `.button-mark`, `.glass-dot-ring` or `--_button-gap`, and none passes `asChild` with `loading`.
- **254**: `ci.yml` (line 77) and `release.yml` (line 70) run `npm run demo:dist:build` before `npm test`, and `package.json` has no `pretest`. The new message is true.
- **Semver**: no public name is added or removed; `--_button-gap` is private. Row ids: none in the added `src` lines. The record files and the patches' added lines pass `register-lint.pattern`.
- **Stacking** (`stack.txt`, a scratch index over the base). These are the lanes' `cure.patch` files as they stood at 07:24: reduced 5e8352d0 (06:30), controls 528fbe8a (07:23, newer than the 06:03 one LANDING read), surfaces c1deb5fb, menus 2305cac2, dock-linger 12642144, sheets 3f2edd4a and dock-1112 bc020aeb (07:24). This lane applies before and after all seven, and with each one in both orders. dock-1112 does not apply alone over the base, as it stacks on the dwell fold. Only controls shares files with this lane (`Button.vue`, `button/styles.css`), as LANDING says. On the stack built whole, the Button, dot-ring, check-served and boot-graph units pass 81 of 82 (`vitest-stack.txt`); the one failure is N12.

### Notes (not blocking)

- **N1.** `/:file.:ext` puts a 200 rewrite ahead of the asset lookup, so any file later placed at the root of `demo/public/` (a `robots.txt`, a social card) would answer 404 without warning. `demo/public/` is now the place a contributor would put one. One line in the deploy step, or a `check-served` case, that fails when `dist-demo`'s root holds a file other than `index.html`, `_headers` and `_redirects` would catch it.
- **N2.** `/404.html` answers a 308 to `/icons/404`, which answers the miss page with a 200. That is the same shape as the base's `/assets/404`, and harmless, but a miss page served as 200 names the folder.
- **N3.** A missing file deeper than one segment, outside `/assets/` and `/icons/` (`/dock/overview.png`, `/data/metric.json`, `/.well-known/security.txt`), still answers the app with a 200 on both trees. The commit message says this exactly, but LANDING's "404s for missing assets" reads wider than it.
- **N4.** `tools/r1/emulate.mjs` cannot yet replace `docs/release-infra/asset-miss/emulate.mjs`, as LANDING suggests. Its asset lookup is `existsSync` on a case-insensitive disk, so `/FAVICON.SVG` answers the SVG (Pages would answer 404). Its icon sizes are also read from `trees/cure/demo/public/icons` by a fixed path.
- **N5.** Whether Safari's tab draws the SVG is unread, and the owner's frame was Safari drawing its own compass. If Safari.app does not draw it, a PNG `rel="icon"` from the same art is the cure.
- **N6.** Under Reduce Motion, `useScrollChrome` snaps `--chrome-collapse-t` to 0 or 1, so the lift now appears in one frame from none to 0.24, where the base stepped from 0.06. With motion, the scroll-stop snap (`apply(settled)`) also writes t at once, which moves the shrink, the quiet and the shadow in one frame. Both are in the composable and existed before this row; nothing composes the recipe today. Route them to the reduced-motion lane or the recipe's next row.
- **N7.** An `asChild` Button that is loading now keeps its child's look but shows no in-flight mark, only `aria-busy`. That is better than the base, where the ring took the Button's attributes. It is still a loading state nobody can see. No consumer uses the pair; LANDING should name it for the owner or route it.
- **N8.** F3's token, `--muted-foreground: var(--neutral-5)` in `tokens/color-radius.css:91`, is unchanged on the base. Row 145's text covers Chip, LabeledField and Slider marks, and row 141's covers the light Dialog's words; neither names the token on cream. LANDING should confirm that the rings lane carries F3's token, or place it.
- **N9.** Row 254's witness is a reading of the message against `package.json`, not a test that is red on the base. That is proportionate for a message.
- **N10.** LANDING routes O-388 (f) to "the owner's read". The train's row 80 says "(f) is read with O-369 first", so measuring it here is right, but the row stays row 80's (surfaces) once read.
- **N11.** The build seat's `trees/base`, `trees/cure` and `trees/stack` are still on disk and not logged, as LANDING says.
- **N12, for the landing seat.** The 11.2.1 stack, built whole, fails `gate:boot-graph`'s eager-byte ceiling: 506,425 B against 503,808 (`vitest-stack.txt`; `eager-stack.txt`, a build after each lane in stack order). Lane by lane, starting from the base's 502,959 B:

  | Lane | Change | Total |
  |---|---|---|
  | reduced | +399 | |
  | controls | −5 | |
  | surfaces | −526 | |
  | menus | +848 | |
  | dock-linger | +1,315 | 504,990, over the ceiling |
  | sheets | +1,010 | |
  | dock-1112 | +407 | |
  | this lane | +18 | 506,425 |

  LANDING's stack reading (79 of 82) did not build the stack's demo, so the build arm failed early and could not show this.

### Not run

- Safari.app, an iPhone and Firefox.
- WebKit stills of the Button.
- The carve sketch in WebKit.
- A real Pages deploy.

### Left on disk

My trees could not be deleted: the session's safety check refused `rm -rf` of `trees/critic-r1/base` (33,676 KB), `trees/critic-r1/cure` (32,652 KB), `trees/critic-r1/stack` (34,552 KB) and `cache/critic-r1` (188 KB), and I did not retry. Each `node_modules` inside is a link to the main checkout's. Nothing is logged in `DELETED.tsv`. No preview server is left running.

## Round 2

Critic seat, `claude-opus-5-5`. Written from 08:28 EST on 2026-12-06 by this Mac's clock.

Base: release/11.2.0 at 24cb192d1 (11.2.0-rc.5), read with `git log` in `~/Programming/.glass-release-1120` at 08:04 and again at 08:28; v11.2.0 is not tagged. `cure.patch` and the four row patches match LANDING's sha256 values, and `cure.patch` applied in a scratch index gives the same tree as the four rows applied with `git am` (547d55ee). Rows 165, F2 and 254 are the bytes round 1 read. My trees were `git archive` copies of 24cb192d1 without `docs/` (`trees/critic-r2/{base,cure,stack}`), each its own git root, `node_modules` linked to the main checkout's. The stack is the seven live lanes' `cure.patch` applied in LANDING's order, then this lane's; each lane's hash is the one LANDING read at 07:53 (reduced 5e8352d0, controls 528fbe8a, surfaces bb92ccef, menus 2305cac2, dock-linger 12642144, sheets 3f2edd4a, dock-1112 03246fb4). rings-1121 has no `cure.patch` yet.

I read LANDING, ROOT's round 2, CHANGELOG-11.2.1, each row patch in full, round 1's critique, and the code the Button row leans on: `DotRing.vue`, `dot-ring.css`, `utilities/a11y-overrides.css`, the reduced-motion blocks in `dock/styles/run.css` and `scroll-progress-rim/styles.css`, the reduced lane's `a11y-overrides.css` hunk and its row 02, and P17's next-pass list (`build/P17-close-verify.md`). Tools are in `tools/critic-r2/`, readings in `readings/critic-r2/`. Engines: Playwright's Chromium headless shell and Playwright WebKit from the main checkout's `node_modules`. Every browser run went through the guard, WebKit's under `--exclusive webkit`, with one browser per run, a context per cell, both closed in `finally`, and the preview stopped by a trap. Safari.app was not read.

### Verdict by row

| Row | Verdict |
|---|---|
| 165, the icon set and the 404s | holds; unchanged since round 1, read again through Pages' handler |
| F2, the scroll chrome at rest | holds; unchanged since round 1 |
| O-390 (i), the loading Button | B1 and B2 are cured, in both engines, both schemes, with motion and under Reduce Motion, on the cure and the stack, and on eight schedules the build seat did not run. One fix: R2-1 |
| 254, the boot-graph hint | holds |

The lane holds once R2-1 is made. It is two sentences of the register's own text, with no code.

### Blocking

**R2-1. The dot-ring's contract now says something false about the Button.** `DotRing.vue`'s header says: "Presence is the state machine — a dot-ring exists exactly while work is in flight, so mounting IS the fission (`@starting-style`) and unmounting IS the re-fusion." The feedback charter (`_shared/feedback/README.md`) says the same: "no props: presence is the state machine". After this row the Button mounts its ring on the first press and keeps it after the first leave, hidden with `display: none`. On a later press the fission comes from showing the ring, not from mounting it. The mechanism works: `@starting-style` applies to an element shown from `display: none`, and on a second press after a full leave the extent climbs from 0.012 to 0.014 on its first frame in Chromium and from 0.048 in WebKit (`mark/*`, cell `second-press`). But the row changes neither text, so the next host reads a rule the Button no longer follows. The cure is to restate the contract in both places: a host may hide the ring under its `<Transition>` instead of removing it, and showing it again is the fission.

### What I read, and what held

- **B2 and B1 on schedules the build seat's six cells did not run** (`tools/critic-r2/mark.mjs`; `readings/critic-r2/mark/`). The demo's own loading Button on `/display/buttons`, light and dark. The demo's 2.4 s `setTimeout` is held so the probe ends the work on cue. Each cell is a list of events from the first press:
  - `second-press`: the work ends at 600 ms and starts again at 1,300, after the leave is done.
  - `triple`: the work ends at 90 (in the enter), starts at 200 (in that leave) and ends at 700.
  - `press-at-leave-end`: a press at 748, in the leave's last frames.
  - `sm-press-in-leave`: `data-size="sm"`, so the gap is 4 px.
  - `phone-press-in-leave`: viewport 390, so the md gap is 4 px.
  - The reduced cells: `second-press-reduced`, `triple-reduced` (60, 120, 600) and `sm-plain-reduced`.

  Largest one-frame step of the Button's width, as a share of the mark and its gap (24 px, or 20 where the gap is 4), light to dark. The label and the next Button step the same to within 0.01 px.

  | Cell | Base, both engines | Cure, Chromium | Cure, WebKit | Stack, Chromium | Stack, WebKit |
  |---|---|---|---|---|---|
  | second-press | 1 | 0.080 to 0.088 | 0.156 to 0.163 | 0.088 to 0.093 | 0.160 to 0.222 |
  | triple | 1 | 0.087 to 0.092 | 0.153 to 0.154 | 0.083 to 0.084 | 0.154 |
  | press-at-leave-end | 1 | 0.080 to 0.081 | 0.154 | 0.076 to 0.084 | 0.157 |
  | sm-press-in-leave | 1 | 0.076 to 0.092 | 0.157 to 0.164 | 0.083 to 0.089 | 0.155 to 0.164 |
  | phone-press-in-leave | 1 | 0.076 to 0.085 | 0.157 to 0.181 | 0.084 to 0.086 | 0.163 to 0.169 |
  | second-press-reduced | 1 | 0.080 to 0.090 | 0.162 to 0.163 | 0.090 to 0.093 | 0.170 to 0.172 |
  | triple-reduced | 1 | 0.080 to 0.087 | 0.175 to 0.180 | 0.083 to 0.093 | 0.156 to 0.166 |
  | sm-plain-reduced | 1 | 0.085 to 0.086 | 0.164 to 0.166 | 0.084 to 0.089 | 0.153 to 0.164 |

  - On the base every cell steps the whole mark, and every cell with a second press sees two ring elements. On the cure and the stack every cell sees one.
  - Every cell ends at its rest width to the pixel, the sm and 390 rungs included, so the end margin takes back the gap each rung has.
  - The stack's 0.222 (WebKit, dark, `second-press`, 1,420 ms) falls on a 29 ms frame. Per 16.7 ms it is about 0.13.
- **The clocks** (the held stills' log, `film/*-log.json`). The reduced legs run 126 ms in both engines: `min(var(--spring-dock-exit-duration), 150ms)` takes the exit clock, which is 126 ms here. With motion the enter runs 430 ms on the spring and the leave 126 ms. So the CHANGELOG's "within 150 ms" holds, and the leg starts one or two frames after the change, as every `<Transition>` does. The 150 ms cap has the form of the reduced lane's row 02 (`min(var(--reveal-exit-clock), 150ms)`).
- **Stills** (`tools/critic-r2/film.mjs`, `readings/critic-r2/film/`). Device scale 2, light and dark, both engines. Each leg is held at a third and two thirds of its own clock through the Web Animations API, with Vue's end timer held. With motion the ring grows from a fused glow as its slot opens, opens to the ring, then draws home to a dot as it fades, in both engines and schemes. Under Reduce Motion the ring holds its size and fades, and the slot clips it (N1).
- **Units.** Over the base source, the round-2 Button test file fails 5 of 28 (`vitest-button-r2-tests-over-base.txt`), as ROOT says. On the cure the Button, dot-ring, check-served and boot-graph files pass 84 of 84. On the stack they pass 83 of 84; the one failure is N12, at 506,425 B against 503,808, as before.
- **The whole suite on the cure** (`vitest-full-cure.txt`, guarded, two workers, no cache): 36 fail and 2,928 pass in 11 files. Its 39 FAIL lines are identical to round 1's base reading (`readings/critic-r1/fails-base.txt`).
- **165 through Pages' handler** (`edges.txt`, round 1's `edges.mjs` over my builds): the same answers as round 1. The icons answer their types; `/a.b.c`, `/sitemap.xml`, `/manifest.json`, `/browserconfig.xml`, `/apple-touch-icon-120x120.png` and `/icons/` answer the 85-byte page with 404 and `no-store`, where the base answers 200 with the app. `/index.html?x=1` keeps its 308. `/FAVICON.SVG` answers the SVG only because this disk ignores case (round 1's N4).
- **254**: `package.json`'s `test` is `vitest run` with no `pretest`, and `ci.yml` (lines 77 and 81) and `release.yml` (70 and 72) build the demo before `npm test`. The message is true.
- **Consumers** at origin/master: sci-report bbcbd503, hassio-config a820751bb, value.js b447e4304, keyframes.js fae4b7c4, fourier-analysis 8fa4188, daraksha 2ae018b and gaggle 648b2b05.
  - None composes `.glass-dot-ring`, `.button-mark`, `--_button-gap`, `.scroll-chrome` or `useScrollChrome` in source.
  - None passes `asChild` with `loading`.
  - After the first press the hidden slot stays the Button's first element child. No rule in `src/` or in a consumer reads a Button's children by position (`:first-child`, `:only-child`, `:has()`), so nothing restyles when it arrives.
- **Semver.** No public name is added or removed. `--_button-gap` is private. `.button-mark` now names the slot where it named the ring, and nothing outside the Button's own files reads it.
- **Layers.** `button/styles.css` reaches the cascade through `src/styles/index.css`, after its `@layer theme, base, components, utilities, reduced-motion, print;` statement. So the row's `@layer reduced-motion` block cannot reorder the layers. The reduced lane's new zero-weight control rule names no `.button-mark`.
- **Writing.** LANDING, ROOT, CHANGELOG-11.2.1 and the Button row's added lines pass `register-lint.pattern`. The added `src` lines carry no ids.

### Notes (not blocking)

- **N1, for the owner: under Reduce Motion the slot cuts the outer beads.** The ring stays at full size inside a slot that eases from no width, so for most of each 126 ms leg its outer beads show cut flat by the slot's edges. A third of the way into the enter, the mark is two columns of half-beads at opacity 0.31. Two thirds in, it is a squared-off ring at 0.68. Both engines and both schemes show it (`film/zoom-chromium-light-reduced.png`, `film/sheet-chromium-{light,dark}.png`, `film/sheet-webkit.png`). With motion the ring scales with its slot and no bead is cut. ROOT says the slot clips the ring, but no still was taken. The reduced layer keeps zoom at rest, so the ring cannot scale with the slot there. One way to keep both rules is to hold the ring transparent while the slot is narrower than the ring: fade in after the width and out before it, each leg within 150 ms. That is a look, so LANDING should put it to the owner with these stills, beside the Safari item.
- **N2.** A press during the leave keeps narrowing for two frames before it turns back. Vue puts `enter-from` (no width) back on for its two-frame hold, so ROOT's Chromium read runs 83.88, 82.05, 80.28, then 80.70 px. The steps stay within the table's; no change asked.
- **N3.** At the leave's end Vue's timer (the clock plus 1 ms) can run out a frame before the engine's transition does, so the slot is hidden while 0.05 to 1.5 px wide. The Button steps 0.06 to 1.18 px on that frame in Chromium and 0.12 to 2.26 px in WebKit (`mark/*`, `edge`), against 20 to 24 px on the base. That is less than a frame's step in the legs; no change asked.
- **N4.** Playwright WebKit paints the open ring as a closed flower, its beads overlapping round a small hole. Chromium shows seven beads round an open hole. Base and cure are alike (`film/zoom-open-base-webkit_cure-webkit_cure-chromium.png`), so it is the register's, not this row's. It belongs with the Safari read.
- **N5.** Two items of P17's next-pass list stay open: the code face on interaction-revealed mono, and Music Staff's glass inside the faded layer. LANDING sends them to "the next demo pass" and "the StageSwap chassis's next pass", and neither is a run. This is the lane's last round (B12: rounds 1 to 2), so the landing seat or the orchestrator should give each a run.
- **N12 stands** for the landing seat: 506,425 B against 503,808 on my stack, as on the build seat's.
- Round 1's trees (`trees/critic-r1`, `cache/critic-r1`) are still on disk, as LANDING says.

### Not run

- Safari.app, an iPhone and Firefox.
- A real Pages deploy.
- The stack in each pair order: the seven lanes' patches are the bytes the build seat paired at 07:53 (`readings/r2/stack.txt`). I built the one order LANDING names.
- F2 in a browser: unchanged since round 1's read.
- An icon-only Button that loads: the demo has none.

### Left on disk

My trees `trees/critic-r2/base` (32,536 KB), `cure` (32,656 KB) and `stack` (34,712 KB), and `cache/critic-r2`, were deleted at 08:27 once their readings were taken. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `readings/critic-r2/` (4.7 MB, of which 2.0 MB is stills) and `tools/critic-r2/` stay. No preview server is left running.
