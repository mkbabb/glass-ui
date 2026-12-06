# The 11.2.1 demo lane: causes, cures, readings

## Round 2

Build seat, round 2, `claude-opus-5-5`. Written from 08:00 EST on 2026-12-06 by this Mac's clock.

Base: release/11.2.0 at 24cb192d1 (11.2.0-rc.5), read with `git log` in `~/Programming/.glass-release-1120` and `git ls-remote origin` at 07:34; v11.2.0 is not tagged. `trees/r2` is a `git archive` of 24cb192d1 without `docs/`, its own git root (base commit `cbcf598`), `node_modules` linked to the main checkout's. Rows 165, F2 and 254 were applied from `rows/` with `git am`, unchanged; the Button row was rebuilt. `trees/r2-stack` is the same archive with every live 11.2.1 lane's `cure.patch` applied in order, then this lane's (`readings/r2/stack.txt` names each hash). Both trees, and round 1's `trees/base`, `trees/cure` and `trees/stack`, were deleted at 08:01 once their readings were taken, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.

Round 1's critic held rows 165, F2 and 254 and blocked the Button row on two items, B1 and B2. Both are cured in the one row, `rows/O390i-button-mark-slot.patch`. Round 1's version of it is kept in `readings/r1/rows-r1/`.

### B2, work that starts again during the leave

**Cause.** Round 1 put the slot under `<Transition>` with `v-if`. When the same child enters while it is still leaving, Vue's `BaseTransition` removes the leaving element at once (`leavingVNode.el[leaveCbKey]()`, "force early removal") and mounts a new one. The new slot started from no width while the old one had closed only part of the way, so the Button, its label and its neighbour stepped back by what the old slot still held.

**Cure.** The slot is shown and hidden with `v-show` under the same `<Transition name="glass-dot-ring">`. For a `v-show` child Vue cancels the leave instead (`el[leaveCbKey](true)`): the same element stays, the leave classes come off, and the enter's run from wherever the slot stands. Every leg is a CSS transition (the slot's width, its end margin and its opacity, and the ring's `--dot-ring-extent`), so each turns back from its current value. The slot and its ring mount the first time `loading` turns on and stay, hidden, after that. A Button that never loads renders neither. A Button that mounts loading shows the mark at once: `appear` is set only when the slot mounts on a later press.

**Why not the critic's shape.** The critic proposed a slot that stays in the DOM, its width following `loading`, with only the ring under the register's `<Transition>`. In that shape the ring is still a `v-if` child. A press during the leave would force-remove the half-faded, half-fused ring and mount a new one at full opacity as one fused glow, so the mark would change in one frame where the width no longer did. With `v-show` the slot is the `<Transition>`'s root, as the register asks (`DotRing.vue`: the root carries the clock Vue measures), and nothing in the mark is remounted.

### B1, reduced motion

**Cause.** The reduced-motion layer runs every layered transition on a zero clock (`utilities/a11y-overrides.css`), and `dot-ring.css` silences the leave's clock there too. So under Reduce Motion the slot opened and closed in one frame, and the Button and its neighbour moved 24 px. Round 1's CHANGELOG line described that as intended.

**Cure.** `button/styles.css` adds a `@layer reduced-motion` block, the form `dock/styles/run.css` and `scroll-progress-rim/styles.css` already use. Its rules outweigh the layer's zero-specificity clock and lose to a site's own unlayered rule, as the layer promises:
- The slot transitions its opacity, width and end margin over `min(var(--spring-dock-exit-duration), 150ms)` on `--exit-curve`, both ways. That is the ring's own exit clock held to 150 ms, the form the reduced lane's rows 01 and 02 use for their fades.
- The slot enters from opacity 0.
- The ring keeps its full glyph size and stays open (`--dot-ring-extent: 1`), and the slot clips it (`overflow: clip`, centred). Nothing scales, travels or fuses; the ring fades while the slot's width eases.

A first cut used `--duration-control` (120 ms) on `--ease-standard`. It cured the cut, but its largest step was 0.18 to 0.21 of the 24 px in Chromium and 0.32 to 0.36 in WebKit, against 0.08 to 0.09 and 0.16 to 0.17 for the kept clock. That run's files were replaced by the final run's; its figures are from its log.

**The test.** "The surface cross-fade survives reduced motion" pinned exactly one reduced-motion block, with no `transition` in it. It now finds two: the press's block, still without a transition, and the mark's. A new case reads the mark's block in the reduced-motion layer.

**The CHANGELOG line** is rewritten (`CHANGELOG-11.2.1.md`): a second `loading` before the slot has closed turns the same mark back, and under reduced motion the slot eases its width and the ring fades within 150 ms.

### Witnesses

**Per frame, in a browser** (`tools/r2/mark.mjs`, from the critic's `mark.mjs`; `readings/r2/mark/`, summarised in `readings/r2/summary.md`). The demo's own loading Button on `/display/buttons` at 1440, light and dark. The demo's 2.4 s `setTimeout` is held so the probe ends the work on cue. Six cells:
- `plain`: the work ends at 2.4 s.
- `end-in-enter`: the work ends 90 ms into the enter.
- `press-in-leave`: the work ends at 600 ms and starts again at 690 ms.
- `plain-reduced`, `end-in-enter-reduced` (60 ms), `press-in-leave-reduced` (600 and 660 ms): the same under Reduce Motion.

Each frame reads the Button's width, the label's and the next Button's left edges, the slot's shown opacity, the ring's width and extent, and which ring element is present. Playwright's Chromium headless shell paints at about 120 frames a second here and Playwright WebKit at about 60. Each run was guarded, WebKit's under `--exclusive webkit`, with one browser per run and a context per cell, and the preview stopped by a trap.

Largest one-frame step of the width, as a share of the md mark and its gap (24 px), light and dark. The label and the next Button step the same to within 0.01 px.

| Cell | Base, Chromium | Base, WebKit | Cure, Chromium | Cure, WebKit | Stack, Chromium | Stack, WebKit |
|---|---|---|---|---|---|---|
| plain | 1 | 1 | 0.087 to 0.088 | 0.174 to 0.196 | 0.076 to 0.078 | 0.154 to 0.169 |
| end-in-enter | 1 | 1 | 0.077 to 0.091 | 0.147 to 0.162 | 0.075 to 0.091 | 0.146 to 0.154 |
| press-in-leave | 1 | 1 | 0.076 to 0.086 | 0.156 to 0.160 | 0.076 | 0.154 to 0.193 |
| plain-reduced | 1 | 1 | 0.090 | 0.160 to 0.162 | 0.076 to 0.089 | 0.154 to 0.172 |
| end-in-enter-reduced | 1 | 1 | 0.077 to 0.082 | 0.160 to 0.166 | 0.075 to 0.083 | 0.152 to 0.153 |
| press-in-leave-reduced | 1 | 1 | 0.076 to 0.093 | 0.162 to 0.170 | 0.077 to 0.088 | 0.164 to 0.172 |

- **B2:** on the cure one ring element is seen through each `press-in-leave` cell, where the base mounted two (round 1's cure was not read this way; its unit witness below finds a new slot element after the press). The slot's shown opacity steps no more than its width does (Chromium 0.083 at most, WebKit 0.157). In Chromium light the width reads 83.88 px at 692 ms, then 82.05, 80.28 and 80.70, and is back at 89.69 by 767 ms. Round 1's cure read 82.16 then 72.66 at the same press (the critic's `mark/cure-chromium.json`).
- **B1:** under Reduce Motion the ring's width holds at 16 px and its extent at 1 on every frame it shows. The slot reaches its full width 158 ms after the press in Chromium and 169 to 171 ms in WebKit, and closes 150 ms after the work ends in Chromium and 169 to 170 in WebKit. The 150 ms leg starts at Vue's second frame after the change, as every `<Transition>` does.
- The WebKit shares are what a 170 to 300 ms leg gives at 60 frames a second; round 1's uninterrupted press read the same (0.15 to 0.16).
- The stack is all seven live lanes' `cure.patch` and this lane's, built whole (below). Its WebKit `press-in-leave` dark cell steps 0.193 once, at 795 ms on a 33 ms frame.

**Unit** (`readings/r2/vitest-button-r2-tests-over-{base,cure}.txt`). The round-2 Button test file was run over the base source and over round 1's cure, then the files were restored with `git -C`:
- Over the base, 5 of 28 fail: the leave, the press during the leave, the asChild case and both reduced-motion cases.
- Over round 1's cure, 4 of 28 fail: the leave (the slot is now hidden, not removed), the press during the leave (a different slot element after the press, the B2 witness) and both reduced-motion cases (the B1 witness).
- On the cure, 28 of 28 pass.

**The whole suite** (`readings/r2/vitest-full-r2.txt`, guarded, two workers, no cache): 36 fail and 2,928 pass, in 11 files. The 39 FAIL lines are the base's to the line (`readings/r2/fails-r2.txt` against the critic's `fails-base.txt`). The cure adds six passing tests. The src type-check (`vue-tsc --noEmit --project tsconfig.src.json`) is clean. The test type-check reports only the two `fourier-math` imports that the archive's missing `dist/` leaves unresolved.

**The stack** (`readings/r2/stack.txt`). These lanes' `cure.patch` files were read at 07:53: reduced `5e8352d0`, controls `528fbe8a`, surfaces `bb92ccef` (07:34, newer than the critic's), menus `2305cac2`, dock-linger `12642144`, sheets `3f2edd4a` and dock-1112 `03246fb4` (07:30). Results:
- This lane's `cure.patch` applies before and after all seven, and with each one in both orders. dock-1112 does not apply alone, as it stacks on the dwell fold.
- The Button row applies alone, and before and after controls, the one lane that shares its files.
- `trees/r2-stack` builds. Its Button, dot-ring, check-served and boot-graph units pass 83 of 84 (`readings/r2/vitest-stack.txt`). The one failure is the eager-byte ceiling the critic named (N12): 506,425 B against 503,808, the same total as the critic's stack. This lane adds 18 B of it (`readings/r2/eager.txt`: base 502,959, cure 502,977).

## Round 1

Build seat, round 1, `claude-opus-5-5`. Written from 06:50 EST on 2026-12-06 by this Mac's clock.

Base: release/11.2.0 at 24cb192d1 (11.2.0-rc.5), unchanged at 06:49; v11.2.0 is not tagged, locally or on origin. `trees/base` and `trees/cure` were `git archive` copies of 24cb192d1 without `docs/`, each its own git root (base commit `824f302`), with `node_modules` linked to the main checkout's. The cure carries one commit per row, and `rows/` is `git format-patch --binary` of each. The base archive and `rows/` rebuild the trees. Their deletion at the end of the round was refused by the session's safety check, so they remain (LANDING.md, "Left on disk").

## How the readings were taken

- `tools/r1/build.sh <tree>` builds the demo into the tree's `dist-demo` through the guard, with the tree's own `demo/vite.demo-dist.config.ts` and a private Vite cache (`tools/r1/demo-dist.config.ts`). Logs: `readings/r1/build-{base,cure}.log`.
- `tools/r1/emulate.mjs <dist> <tree>` runs Cloudflare Pages' asset handler over a built `dist-demo`: the logic of workers-sdk `pages-shared/asset-server/handler.ts` at 5f05841d, with the real `_headers` and `_redirects` parsers. Redirects run before the asset lookup, static rules before dynamic ones; a 200 rewrite replaces the pathname; a miss walks up from that pathname to the nearest `404.html` and serves the SPA `/index.html` only when it finds none; a 404 carries `no-store`. Cases: every client route (81), three asset hits, the icon paths, nine misses, `/index.html` and two info reads. Readings: `emulate-{base,cure}.txt`.
- `tools/r1/preview-types.sh <tree> <port>`: a guarded `vite preview` (sirv, which reads no `_redirects`), `curl` of the icon paths, then `scripts/check-served.mjs --tries 1`. Readings: `preview-{base,cure}.txt`.
- `tools/r1/probe.sh <tree> <port> <engine> <script> <tag>`: a guarded `vite preview` of the built demo, one probe run through the guard (WebKit under `--exclusive webkit`), the preview stopped by a trap on exit. Each probe launches one browser, opens a context per cell, and closes both in `finally`. Probes: `tile.mjs` (the Substrates tile's corners), `reads.mjs` (row 166's reads, F2, F5), `p17.mjs` (P17's owed reads), `mark-trace.mjs` (the loading Button's mark, per frame).
- Engines: Playwright's Chromium headless shell and Playwright WebKit, the builds in the main checkout's `node_modules`. Safari.app and an iPhone were not read.
- Units: guarded vitest, `--maxWorkers=2`.
  - The full suite on the cure (`vitest-cure-full.txt`), taken before the Button row's asChild case and its last comment change, which the Button files then ran again: 2,925 pass and 36 fail in 11 files. Every failure reads a `docs/` or `dist/` path the archive leaves out, or a package export that resolves to `dist/` (`gate-register` 22, `public-surface` 7, `consumer-prose` 2, and one each in `easing.contract`, `dissolve`, `backdrop-prefix-normalization`, `no-orphan-lightningcss-polyfill`, `ci-sparse-checkout`, plus three files that fail to load for the same reason). None reads a file the cure changes.
  - The stack of all six lanes' cures ran the Button, motion, check-served and boot-graph units (`vitest-stack.txt`): 79 of 82 pass. The three that fail are the boot-graph build arm, because the stack has no built demo, and they fail with row 254's message.

## Rows built

**165, the demo's icon set and its 404s.** Cause: `index.html` carried `<link rel="icon" href="data:,">`, the demo had no public directory, and the site's only `404.html` sat under `/assets/`. Pages answers a miss with the nearest `404.html` above the path and otherwise with the SPA index, so every root path that names a file (`/favicon.ico`, `/apple-touch-icon.png`, `/site.webmanifest`, `/robots.txt`), each of which a browser or iOS asks for unprompted, answered 200 `text/html` with the 10,003-byte index.

Cure:
- `demo/public/icons/` holds `favicon.svg` (944 B, 64 px: the warm gradient tile and the glass disc), `apple-touch-icon.png` (180 px, opaque, 16,273 B, drawn from the same SVG by `tools/r1/render-icon.mjs`), `manifest.webmanifest` and a `404.html` (the 85-byte page `assets/404.html` already is).
- `demo/public/_redirects` sends a one-segment path that names a file (`/:file.:ext`) to `/icons/` with a 200 rewrite. `/favicon.svg` and `/apple-touch-icon.png` answer at the root, and any other root name falls to `icons/404.html` with a 404. `/index.html` matches that pattern too, so a static rule ahead of it answers it with a 308 to `/`.
- `index.html` links the three. `vite.config.ts` sets `publicDir: "demo/public"` and `build.copyPublicDir: false`, so the library build copies nothing (`resolve-config.txt`); `demo/vite.demo-dist.config.ts` sets the same `publicDir`. `.gitignore` excepts `demo/public/icons/*.png` from its `*.png`.
- `scripts/check-served.mjs` adds the icon files to its census and, under `--headers`, a root path that names no file, which must answer 404 with `no-store`. Three unit cases. `deploy-demo.yml` also tests that `dist-demo/_redirects` and `dist-demo/icons/404.html` exist.

Witnesses:
- Emulator: on the base, 12 of 102 requests fail. The six icon paths answer 200 `text/html` at 10,003 B, and six paths owed a 404 answer 200 HTML: `/favicon.ico`, `/apple-touch-icon-precomposed.png`, `/site.webmanifest`, `/robots.txt`, `/served-check-miss.png` and `/icons/nope.png`. On the cure all 102 hold. The icons answer `image/svg+xml`, `image/png` and `application/manifest+json` at the built bytes, the misses answer 404 `no-store`, `/index.html` answers a 308 to `/`, and all 81 client routes answer 200 HTML with the CSP.
- Unit: the cure's `check-served` tests over the base script fail 2 of 20 (a root miss answered by the SPA index; a cacheable root miss), and pass 20 of 20 on the cure (`vitest-check-served-{base,cure}.txt`).
- Preview: on the base `/icons/*` answers `text/html`; on the cure the three files answer their types, and `check-served` passes with "the 3 icon files".
- Cold first paint, cure against base (Chromium, 400 ms RTT, 1.6 Mbps down, cache off; `p17-{base,cure}-cold`): `/` FCP 5,796 to 5,804 ms against 5,772 to 5,816; `/data/metric` 8,684 to 8,716 against 8,684 to 8,708. The icon links cost no first paint.

**F2, the scroll chrome at rest.** Cause: `.scroll-chrome`'s separation shadow rested at `0 2px 8px` and 6 % of the shadow colour (`calc(2px + t * 6px)`, `calc(8px + t * 12px)`, `calc(6% + t * lift)`), so a bar that had not collapsed showed a band under it. The recipe paints no plate and sets no corner, so on a square box with no plate that band was square. Cure: each term is now a product of `t`, so the shadow is none at rest and is `0 8px 20px` at 24 %, as before, at fully collapsed. The comment says the recipe brings no plate or radius and the chrome that composes it does. Witness (`reads-base`, `reads-cure`, `reads-cure-webkit-f2`; a scroll chrome mounted at rest, half and fully collapsed), base then cure:
- At rest: `rgba(28 25 23 / 0.06) 0 2px 8px` in Chromium and WebKit on the base; `0 0 0` at alpha 0 in both on the cure.
- Half collapsed: 0.12 at `0 4px 10px` on the cure.
- Fully collapsed: 0.24 at `0 8px 20px` on both trees, in both schemes.

No consumer, at origin/master, and no demo page composes `.scroll-chrome`.

**O-390 (i), the loading Button** (round 1's cure; round 2 rebuilt it, above). Cause: `<DotRing v-if="loading" class="button-mark" />` put a 16 px mark and the 8 px gap after it into the Button's flex row in one frame, and took them out in one frame when the work ended. The Button and its neighbours jumped 24 px at md. Cure:
- The mark sits in its own slot, a `<span class="button-mark">` under `<Transition name="glass-dot-ring">`, the register's name.
- The slot opens from no width, with the gap taken back by a negative end margin, on the fission's clock (`--spring-dock-duration`, `--spring-dock`). It closes on the re-fusion's (`--spring-dock-exit-duration`, `--exit-curve`) through Vue's `enter-from` and `leave-to` classes.
- The ring fills the slot, so it grows and shrinks with it. On the leave the register's own descendant arms fade it and draw its mass home.
- The gap reads a private `--_button-gap`, which the size arms set, so the margin takes back the gap each size has. An asChild Button renders no mark: a `<Transition>` there would be the slot's first child and take the child's place. On the base, an asChild Button that was loading put the ring first.

Why a slot apart from the ring: the first cure put the transitions on the ring itself. In Playwright WebKit the element that runs the ring's keyframes did not transition its width or margin on the leave. `mark-trace` shows both landing in one frame. With `animation: none` injected (`mark-trace-v2`) the same leave eased. A physical `width` variant failed the same way (`mark-trace-v1`). `@starting-style` never opened the width in WebKit either, so the slot uses Vue's classes. The ring's own custom-property transition did run while its keyframes ran (`mark-trace-v3`: `--dot-ring-extent` 1 → 0.06 over the leave), so the gap is in sizing, not in transitions as a whole. Safari.app may differ.

Witness (`reads-base-i`, `reads-cure-i-final`): a press on `/display/buttons`' loading Button at 1440, the width per frame for 3.3 s (the work ends at 2.4 s); the largest one-frame step in each leg as a share of the 24 px.
- Base: 72.66 → 96.66 → 72.66, step 24 both ways (share 1) in both engines.
- Cure, the final commit: Chromium in 0.069, out 0.078; WebKit in 0.13, out 0.161. The build before the last comment change read the same within a hundredth (`reads-cure-i`).
- Reduced motion: share 1 on both trees in both engines. The reduced-motion layer runs every transition on a zero clock, and this row keeps that.

Unit:
- The loading test now reads the leave class and then the mark's removal.
- A new case mounts an asChild Button that is loading: the link carries `data-slot="button"` and `aria-busy`, and there is no mark. On the base the ring took the Button's classes and attributes and the link rendered bare beside it.
- The gap-pairing test excepts `gap: var(--_button-gap)` and still reads the rungs.
- Over the base source the cure's test file fails those two cases (`vitest-button-over-base.txt`, 2 of 26). On the cure it passes with the motion and comment-ratio files (`vitest-cure-button.txt`, 62 green, 1 expected fail).

**254, the boot-graph test's missing-build hint.** Cause: the build arm's failure message read "run `npm run demo:dist:build` (npm test runs it first)". `npm test` is `vitest run` with no pretest; only `ci.yml` and `release.yml` build the dist before the tests, as the test's own header says. Cure: the message names the command and says `npm test` does not build it and CI does. Witness: on the base the message's claim contradicts `package.json` (`"test": "vitest run"`, no pretest); on the cure, with `dist-demo` moved aside, the three build-arm tests fail with the new message (`vitest-boot-graph-absent-cure.txt`). The test does not build the dist itself: its header rules out coupling the test run to the demo build.

## Met on the base (no patch)

- **165 (2), the Substrates tile.** The tile clips its own corners (c083b052e and 70cbef528, 11-15). Diagonal departure 7 px at the 24 px radius in Chromium and WebKit, at 1440 and 390, light and dark, at rest, 60 ms into the hover and after 1.5 s running (`tile-base/`, 48 captures). Safari.app is the owner's read.
- **F5, the Configurator's aside (demo half).** 356×295 at 390 and 400×611 at 1440 on `/containers/configurator` and `/substrates/aurora`, both engines.
- **F10 (demo half).** The demo stamps the ground before first paint (`vite.dark-stamp.ts`).
- **F11 (demo half).** The demo's cards are on `--radius-3xl`.
- **O-390 (d), Command.** Its height holds at 320 on a focus move to a link, a press outside and the page's "In a dialog" switch, and the palette unmounts at the fade's end, both engines (`reads-base-d`).
- **O-390 (f), Command's corners.** Radii 16, diagonal 3 to 4, both engines.
- **O-390 (g), the toggle.** No neighbour moves (largest dx 0 at 1440 and 390), both engines.
- **O-390 (h), the timeline hover.** The detail holds at 48 and the element below it does not move, both engines.

## P17's owed reads (Chromium, base; `p17-base`, `p17-base-cold`)

- Cold first paint: `/` FCP 5,772 to 5,816 ms; `/data/metric` 8,684 to 8,708 ms. Load ends near 6.2 s on `/data/metric`, so its FCP comes about 2.5 s after load: an input for row 244.
- A cold Code press at 390 on `/display/card` and `/forms/slider`: the chevron moves 82 to 88 ms and the panel grows 88 to 95 ms after sampling starts (the press near 50 ms). The largest one-frame step is 0.086 to 0.088 of the travel.
- Dialog arrival at 390, two captures per scheme: both show the Rename trigger faintly behind the scrim, P16's state rather than P17's blurred one. The pair differs by a mean of 0.33 in dark and 1.6 in light; the scrim reads 0.83 to 0.91 opacity at 3 s.

## Measured and left as it is

- **O-388 (f), the Toast's close mark.** 24×24 and 68 % outside the plate, by design: it straddles the corner (IOS27-ARCHIVE §3). Owner's read.
- **O-390 (e).** At 390 the page's rows show through the Dialog's plate in both schemes; that is the surfaces lane's (B4).
