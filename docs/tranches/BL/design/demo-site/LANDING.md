# The 11.2.1 demo lane, round 2: landing

Build seat, round 2, `claude-opus-5-5`. Written at 08:02 EST on 2026-12-06 by this Mac's clock.

Base: release/11.2.0 at 24cb192d1 (11.2.0-rc.5), unchanged at 07:34 and 08:01; v11.2.0 is not tagged. When it tags, the lane rebases onto it.

`cure.patch` holds every row below in this order, from the base (sha256 16bac576534befec472e7e5a05af1a34fe566cabca391385d2ae329c3117dddb). Each row patch is `git format-patch --binary` of its commit. "Alone" means it applies over the base by itself. Causes, cures and every reading are in ROOT.md: round 2 first, then round 1.

## Ready (for round 2's critic)

| Row | State | Stack | Patch | Files | sha256 |
|---|---|---|---|---|---|
| 165, the icon set and the 404s | held by round 1's critic; unchanged | alone | `rows/165-icons-and-404s.patch` | `index.html`, `vite.config.ts`, `demo/vite.demo-dist.config.ts`, `demo/public/` (new: `_redirects`, `icons/favicon.svg`, `icons/apple-touch-icon.png`, `icons/manifest.webmanifest`, `icons/404.html`), `demo/_headers` (a comment), `.gitignore`, `deploy-demo.yml`, `scripts/check-served.mjs`, its test | 501909fb8d47146046ffb9e81b76cefc7af8cbd56c9c4ea842a6a701a4e37e19 |
| F2, the scroll chrome at rest | held by round 1's critic; unchanged | alone | `rows/F2-scroll-chrome-rest.patch` | `src/styles/scroll-chrome.css` | 3df7ad97a0cc3c814ca436ee492a0f07bf0dbc20963d1bac391efe47348e6cd5 |
| O-390 (i), the loading Button | rebuilt for B1 and B2; both engines, both schemes, six cells, on the cure and the stack; four unit witnesses | alone; with controls in either order | `rows/O390i-button-mark-slot.patch` | `Button.vue`, `button/styles.css`, `Button.test.ts` | d6359f4c8c624da83e062b984eefae8abfeeced169fafd76564266967c214276 |
| 254, the boot-graph hint | held by round 1's critic; unchanged | alone | `rows/254-boot-graph-hint.patch` | `tests/gates/boot-graph.test.ts` | f75a8a74efaedaf844d177e9103b3b2eb8509dba8b294c4d7a1ba6efc557d62a |

Row 165 deploys with the next release's demo. F2 and the loading Button are library rows, with a CHANGELOG line each (`CHANGELOG-11.2.1.md`; the Button's line is rewritten). No row adds or removes a public name. The Button's slot reads a private `--_button-gap`.

## Round 1's blocking items

| Item | State | How |
|---|---|---|
| B1, the loading Button cut under Reduce Motion | cured | A `@layer reduced-motion` block in `button/styles.css` (the form `dock/styles/run.css` uses). The slot eases its width and fades on the ring's exit clock held to 150 ms, on `--exit-curve`, both ways. The ring keeps its size and stays open, clipped by the slot. On the cure and the stack the largest step is 0.075 to 0.093 of the 24 px in Chromium and 0.152 to 0.172 in WebKit, against 1 on the base. The press's reduced block stays transition-free, and the test that pinned it now finds two blocks. The CHANGELOG line is rewritten |
| B2, a press during the leave | cured | The slot is shown with `v-show` under the register's `<Transition>`, so a press during the leave cancels it and the same slot and ring turn back from where they are. Vue force-removes a leaving `v-if` child instead. One ring element is seen through each such cell, against two on the base; over round 1's cure the unit witness finds a new slot element after the press. On the cure and the stack the largest step is 0.076 to 0.086 in Chromium and 0.154 to 0.193 in WebKit, against 0.39 to 0.48 on round 1's cure (the critic's reading). ROOT says why the ring is not a `v-if` child inside a fixed slot, as the critic sketched |

## The critic's notes

- **N1** (a file later put at `demo/public/`'s root would answer 404): not built. The rule is stated in `demo/public/_redirects`, beside where such a file would go. A deploy-step line would be a new gate for a case nobody has; it is the landing seat's call.
- **N2** (`/404.html` answers 308, then 200 at `/icons/404`): left as is. It has the base's shape (`/assets/404`).
- **N3**: right. Row 165 makes a missing file at the root or under `/icons/` answer 404. A missing file deeper than one segment, outside `/assets/` and `/icons/`, still answers the app, as the commit message says.
- **N4**: right, and round 1's suggestion is withdrawn. `tools/r1/emulate.mjs` looks assets up case-insensitively and reads icon sizes from a fixed tree path. It cannot replace `docs/release-infra/asset-miss/emulate.mjs` as it stands.
- **N5** (Safari's tab icon): the owner's read, below.
- **N6** (`useScrollChrome`'s two snaps): routed, below.
- **N7** (an asChild Button that is loading shows no mark): named for the owner, below.
- **N8** (F3's token): placed with a request, below.
- **N9**: agreed.
- **N10**: O-388 (f) is row 80's once read (Routed).
- **N11**: done. The round's trees were deleted at 08:01 and logged (Left on disk).
- **N12**: for the landing seat, below. This lane adds 18 B of the stack's 506,425.

## Against the other lanes

Checked at 07:53 against each lane's `cure.patch` as it stood (`readings/r2/stack.txt`): reduced `5e8352d0` (06:30), controls `528fbe8a` (07:23), surfaces `bb92ccef` (07:34), menus `2305cac2`, dock-linger `12642144`, sheets `3f2edd4a` and dock-1112 `03246fb4` (07:30).
- This lane's `cure.patch` applies before and after all seven, and with each in both orders; dock-1112 does not apply alone, as it stacks on the dwell fold.
- Only controls shares files with this lane (`Button.vue`, `button/styles.css`). The Button row applies before and after it. The hunks do not meet: controls changes the press call, a `data-pressing` attribute, a `[data-pressing]` transition list and a hover rule. This row changes the imports, a latch above the material comment, the template's mark, the gap, the mark's rules, the two small size arms and a new reduced-motion block at the end.
- reduced-1121's `--_transition-reduced` list names no Button part. The mark's reduced rules sit in the same layer by their own selectors, so the two lanes land in either order.
- On the stack built whole, the Button, dot-ring, check-served and boot-graph units pass 83 of 84. The one failure is N12.

## Met on the base (no patch; witnesses in ROOT.md)

- 165 (2), the Substrates tile's corners: Chromium and WebKit, 1440 and 390, both schemes, at rest, hovered and running (`readings/r1/tile-base/`).
- F5's demo half (the Configurator's aside holds 356×295 at 390 and 400×611 at 1440), F10's demo half (the ground stamp), F11's demo half (the cards on `--radius-3xl`). F2's demo half too: no demo page composes `.scroll-chrome`.
- O-390 (d) Command's height, (f) Command's corners, (g) the toggle, (h) the timeline hover: both engines.
- P17's next-pass items already done: the enter curve and the leave hold (de5c40be2), the Code-press wait (f23b4f583), the code face (51c4051c9, 8eefeb6dc), Command's snap.
- P17's next pass, the shared hold: met. Only StageSwap holds now (`afterPaint`). StoryCode's `held` flag went with the Code-press change (f23b4f583), so there is nothing left to share.

## P17's next pass, read against the base and still open

- **The code face on Typography's Mono register and on the shell's key glyphs.** The face is now `display: optional` and added from script (`code-face.ts`), so it never swaps inside a tween. On a cold cache, though, the Mono register's three `fira-code` lines, the shortcuts dialog's keys (`AppShell.vue:318`) and the dock tooltips' key hints (`BottomDock.vue:156-205`) start the load when they first show. In the face's block period (up to 100 ms) their glyphs are hidden, then show at once, inside the stage swap's or the reveal's fade. This is unmeasured; reading it needs a per-frame paint read on a cold, throttled load. One cure is for the Typography page to start `loadCodeFace()` when it mounts. The key glyphs could take the system monospace stack instead, which needs no load. Both are demo changes, for the next demo pass.
- **Music Staff's and Paper & Glass's glass inside the faded layer** (6/255 in Chromium at the fade's end). This is the engine: an ancestor below opacity 1 is a backdrop root in Chromium, and StageSwap's comment says so. A cure fades the glass element itself, or moves the fade off the glass's ancestor. That is the StageSwap chassis's next pass, not a library row.
- **Safari.app**: the owner's.

## Routed (not built here)

| Item | Goes to | Why |
|---|---|---|
| Row 164 (the floating Configurator's radius; O-428 (3)) | moved out of this lane by the brief; the next minor, T-47 | its own row |
| F1, the dock's cut end corner (O-369's "some docks are not rounded") | T-7, 11.3.0 (B19) | the dock redesign owns the cap |
| F2's `--chrome-radius` | the minor (B16) | a radius the recipe owns is a new public name; this patch removes the rest band and the comment says the chrome brings its plate and radius |
| `useScrollChrome`'s two snaps (the critic's N6): under Reduce Motion it writes `--chrome-collapse-t` as 0 or 1, so the lift appears in one frame, and with motion the scroll-stop `apply(settled)` writes `t` at once | the recipe's next row, with F2's `--chrome-radius` (B16), or the next reduced-motion lane | both are the composable's and predate F2; no demo page or consumer composes the recipe |
| F3, F4a, F4b, the ink contrast (O-369's two unreadable pages) | rows 145 and 141, the rings lane | F4a and F4b are there. F3's token, `--muted-foreground: var(--neutral-5)` (`tokens/color-radius.css:91`), is unchanged on the base, and neither row's text names it (the critic's N8). I ask the orchestrator to name it in row 145 (muted ink) for the rings lane, which is building now, or to place it |
| F5's library half (the aside's floor and the gallery's cap) | the minor (B16) | new tokens; surfaces' O-213 holds the inline floor |
| F6, the dock's thin plate (O-369's transparency) | T-4 (BM-2) | the dock's default plate is decided with its redesign |
| F7, `GlassDock`'s `shape` prop | the dock release's deletions (Z-15, D11) | removing it removes a public name; the demo passes none |
| F8, the collapse and the hover dwell | T-7 and the dock lanes | the dwell fold and the collapse rows hold it |
| F9, `useDockSearch` | Z-15, Q-20 | still exported; the demo page is cut |
| F10's library half (O-369's black flash) | the minor (B16) | a head-script ground option is new API |
| F11's library half, `--radius-card` | the owner's question 4 | undecided |
| O-375 L1 and L3, O-382 (b), O-388 (e) | T-17 | new API |
| O-375 L2 | row 126 | done (c6a73a157) |
| O-376 (a), (b), (c) | T-4, T-14, row 100 | placed |
| O-379 (a); (b), (c), (e); (d) | row 79 (surfaces, round 2); row 145; row 109 | placed |
| O-381 (a); (b); (c) | M-20; row 119 (menus); done in 11.1.1 (row 9) | placed |
| O-382 (a), (c); O-388 (d) | row 143 | placed |
| O-383; O-384; O-386; O-387 | T-9; row 32 and T-15; row 42 and T-10; T-11 | placed |
| O-385 (a); (b); (c) to (g) | row 24; M-6; row 158 (controls) | placed |
| O-388 (a); (b); (c) | row 80 (surfaces); row 159 (controls); row 47 | placed |
| O-388 (f), the Toast's close mark | row 80 (surfaces), with the owner's read | measured here, as the train's row 80 asks ("read with O-369 first"): 24×24, 68 % outside the plate, straddling the corner by design. The row stays row 80's |
| O-390 (a), (b); (c); (e); (j) | closed (row 1); M-21; B4 (surfaces); not a fault, a look | placed or closed |
| O-428 (1), the rail's seat | row 36 (dock-frames) | its demo half, the icon set and the tile, is row 165 here |
| O-428 (4) | T-3 | placed |

## For the landing seat

- **N12, the eager-byte ceiling.** The 11.2.1 stack built whole fails `gate:boot-graph`'s byte ceiling: 506,425 B against 503,808 (`readings/r2/eager.txt`; the critic's lane-by-lane table is in `critique.md`). This lane adds 18 B. The ceiling needs a rebind at landing, or the dwell fold's and the sheets lane's bytes need to be read first.
- `docs/release-infra/asset-miss.md` (it says there is no `_redirects`) and `docs/release-infra/deploy-demo.md` (line 92, the same) describe the site before row 165. They sit under `docs/`, outside the trees. `docs/release-infra/asset-miss/emulate.mjs` reads no `_redirects`; `tools/r1/emulate.mjs` follows it but cannot replace it as it stands (N4).
- Row 165 deploys with the next release's demo, `deploy-demo.yml` from the release tag.
- The bundle ratchet takes its rebind at landing, as rc.5's did; this lane did not measure the packed size.

## For the owner

- The new icon: `readings/r1/icons/` (the SVG, the 180 px PNG, the manifest). It is the warm gradient tile with a glass disc and its upper rim. Whether Safari's tab draws the SVG is unread; if it does not, a PNG icon from the same art is the cure.
- The Substrates tile in Safari.app: the clip holds in Chromium and Playwright WebKit.
- The loading Button in Safari.app: the slot opening and closing, a second press while it closes, and the same under Reduce Motion. Playwright WebKit needed the slot as its own box (ROOT, round 1), so Safari may differ.
- An `asChild` Button that is loading keeps its child's look and shows no mark, only `aria-busy` and the progress cursor. On the base the ring took the Button's attributes and the child rendered bare beside it. No consumer passes both. Say if such a Button should show the mark, which would need the child to give it a place.
- The Toast's close mark sits 68 % outside the plate, straddling its corner, as designed. Say if that should change.

## Next

- Rows 243 (the demo remainder, item by item against the rebuilt demo and the owner's rule) and 244 (the boot shell) are not built. P17's cold first paint (round 1, Chromium) is 244's input: `/data/metric` paints about 2.5 s after load.
- P17's cold reads in WebKit: not run. Playwright WebKit has no network throttling, so its cold paint would not compare with round 1's Chromium reads.

## Not run

- Safari.app, an iPhone and Firefox.
- A real Pages deploy.
- The Button's stills (the critic's film) on the round-2 cure. The per-frame reads cover width, opacity, ring size and extent, but no pixels.

## Left on disk

- This seat's trees were deleted at 08:01 once their readings were taken: `trees/base` (32,388 KB), `trees/cure` (32,744 KB) and `trees/stack` (29,160 KB) from round 1, and `trees/r2` (33,964 KB) and `trees/r2-stack` (34,592 KB) from round 2. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Their empty Vite caches went with them. `rows/` and the lanes' `cure.patch` files rebuild them.
- `cache/cf` (140 KB, the Pages handler source `tools/r1/emulate.mjs` reads) is kept.
- `trees/critic-r1` and `cache/critic-r1` are the round-1 critic's, left for that seat.
- No preview server is left running.

## The orchestrator's ruling at the close (2026-12-06 08:29)

The lane closed after two rounds. Round 2 holds after fixes.
- **All four rows land in 11.2.1:** 165, F2, 254 and the loading Button. The landing commit adds R2-1's two sentences, with no code, to DotRing.vue's header and to `_shared/feedback/README.md`: a host may hide the ring under its `<Transition>` instead of removing it, and showing it again is the fission.
- **For the owner (N1):** under Reduce Motion the Button's slot clips a full-size ring for its 126 ms leg.
- **For the 11.2.1 close (N12):** the whole 11.2.1 stack's demo builds 506,425 B eager against the boot-graph ceiling of 503,808. The dwell fold alone crosses it. The close slims or rebinds it with the reason.
- **To the next demo run (N5):** P17's two open items, the code face and Music Staff's glass inside the faded layer.
