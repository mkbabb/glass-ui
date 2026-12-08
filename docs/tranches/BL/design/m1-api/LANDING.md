# The 11.3.0 API lane, round 3: landing

Base: v11.2.1 (`fd26daf23`, the tag). It is merged to master (`d53270d89`), and master's tree equals it outside docs/ (checked at the cut, `readings/r3/cut.txt`). Round 2's stack (`release/11.2.1` at `63f2dc716`) was 25 commits and 69 files behind it.

The tree is `trees/r1`, reused. It holds:

- `v1121` (tag): a git archive of v11.2.1, docs/ left out (`3fed899`), 1,709 files, the same count as the tag's archive (`tools/r3/base3.sh`);
- `rows3` (branch): the 19 rows over `v1121`, head `c5fa84a`. Round 2's 18 rows were rebased onto `v1121` (`git rebase --onto`), which took row 03's import hunk beside 11.2.1's `useLayerEscape` by a 3-way merge; this round's cures were folded into their rows, and the boot-graph ceiling is a row of its own (19).

`cure.patch` is `git diff v1121 rows3`. Each row patch is `git format-patch` of its commit.

- `cure.patch`: sha256 624440c2f761ff1e41c9a7a8212f56ac25e7e01b5822918e39a9ee2994191373 (78 files, +3073 -287).
- Apply checks (`tools/r3/cut.sh`, on a scratch index over `v1121`): the 19 rows in order apply; `cure.patch` applies; rows 01, 03, 06, 07, 08, 12, 13, 15, 18 and 19 each apply alone, and the others apply on the rows named in the table's "Stack" column.

## The critic's seven items

| Item | Cause | Cure | Reading |
|---|---|---|---|
| 1. The cure fails `boot-graph` (508,304 B against 507,904) | Four rows add eager bytes, each a declared prop or attribute on an overlay in the demo's boot chunks: `collisionPadding` +46, `reference` +35, the scrim weight +235 (now +303 with item 2's attribute), the screen-reader title +282. The other rows add 0. | One trim was measured and not kept: the screen-reader title as a plain heading on reka's title id came to 41 B more than reka's `DialogTitle`. Nothing else in the four rows is separable from its behaviour, so the ceiling is rebound, 496 to 497 KiB (508,928 B), with the measured note in the test, as 11.2.1 did three times. It is its own row, 19. | v11.2.1 507,706 B; the cure 508,372 B, 58 files, 556 B under the new ceiling. The gate passes 14 of 14 on a fresh `dist-demo/` of the cure (`readings/r3/boot-graph-cure.txt`); per row in `readings/r3/boot-r3-row*.txt` |
| 2. `scrim="strong"` takes a light Dialog's muted line to 4.06:1 | The light glass Dialog frosts halfway toward the card, which holds over the 50 % scrim only. A Sheet was not read: a light glass Sheet shows the scrim through it, and under `strong` its words read 1.69:1. | The content carries its weight (`data-scrim`). In light, under `strong`, a glass Dialog's and a glass Sheet's plate firm to `--glass-level: 0.3`, the level a request for more contrast gives; the Sheet also seats the light Dialog's muted ink (one `:where()` list in `glass/surface-axis.css`). Reduced transparency still lays either down solid. | Strong, title and muted, light: Dialog 9.52 and 6.21 on a white page, 9.44 and 6.16 on the page's own ground (Chromium); 9.60 and 6.26, 9.50 and 6.20 (WebKit). Sheets 9.52 and 6.21 (Chromium), 9.60 and 6.26 (WebKit). Dark over its own ground holds at every weight (13.9 to 14.3, muted 8.9 to 9.2) |
| 3. Under Reduce Motion a re-ranked row jumps | `motion.ts`: with travel off, a kept row got no glide and no fade unless it was already fading. | A kept row whose place changes under Reduce Motion takes one animation: it fades out where it was, steps to its new place at the fade's floor, and fades in there. Nothing is drawn while it moves. | `rmReorder`: Wakefield holds at 134 px and fades 1 to 0.04 (Chromium) or 0.03 (WebKit), is first drawn at 222 px at 0.02 or 0.09, and fades in. No opaque jump in either engine. v11.2.1 does not reorder |
| 4. The motion cancels the rows' own CSS transitions | `motion.ts` cancelled everything `getAnimations()` returned. | The motion keeps its own animations in a `WeakSet` and stops only those; a mid-fade opacity is read only from them. | `hlSnap`: a query typed after ArrowDown cancels no `CSSTransition` in either engine (only the list's finished height ease). `hlFrames`, largest one-frame change of a row's highlight: Chromium dark 0.009 (v11.2.1 0.009), Reduce Motion 0.005 light and 0.008 dark; WebKit light 0.016, a fade back from 0.024 (v11.2.1 0.007), dark 0.022 (v11.2.1 0.022), Reduce Motion 0.003 |
| 5. The drawn text joins elements with nothing between them | `drawnText` concatenated the row's text nodes. | Where the text passes from one element's text into another's, with no space at the seam, the drawn text reads a space, in the match and in the mark offsets (one walk feeds both). Markup inside a word splits it the same way; the README says so. | daraksha's palette, both engines: "an" puts 4 An-Nisaa first; "5" gives the verse row, 5 Al-Maaida, then 50, 52 and 53. Unit witness `element-words.test.ts` (two of its three fail on round 2's rank) |
| 6. daraksha's palette changes and no note names it | Command ranks every palette that does not pass `ignore-filter`, and `Command.vue` always sets reka's `ignoreFilter`. | daraksha's note (SITES). The consumer and the owner's question are below. | On the cure the contents palette ranks: "al" starts 15 Al-Hijr, 18 Al-Kahf, 22 Al-Hajj (v11.2.1: 1, 2, 3, 5, 6); "fatiha", "imran" and "baqarah" each find their surah (v11.2.1: none) |
| 7. The cure does not apply to the base | The rows sat on `63f2dc716`. | Re-cut over v11.2.1 (above); the witnesses and readings below are re-run there. | `readings/r3/cut.txt` |

The critic's notes this round also took:

- Row 01's leave test unmounts in a `finally`, and row 05's ModalOverlay tests unmount in `afterEach`, so a failure on the base no longer fails the next test.
- The dock's ghost text passes words the query already holds: "the t" over "The Ingress" offers nothing, "the i" offers "ngress" (unit witness in `engine.test.ts`).
- `composables/search/index.ts`'s comment says `fuzzyMatch` is published from `/command` and the root.
- The CHANGELOG names `useDockSearch`'s results instead of `SearchResult`, which no door exports.

Not taken: lightningcss's warning on `::highlight(glass-command-match)` (the rule survives the minifier as written), and the scrim weight's return of an earlier knob (the brief books it).

## Rows

"Alone" means the row applies over v11.2.1 by itself. "On" names the earlier rows whose files it shares.

| Row | State | What it adds | Stack | Patch | sha256 |
|---|---|---|---|---|---|
| G-RC1-4 | ready | `CommandDialog` re-emits and declares `leave-finished`; the Command README | alone | `rows/01-G-RC1-4.patch` | 338ec535ef78a69a890eb0fd39cd18c086ba6c9a4a495196edcbd0b1da4abebb |
| G-RC1-5 | ready | `LeaveFinishedDetail` and `LeaveKind` on the package root (types) | on G-RC1-4 | `rows/02-G-RC1-5.patch` | d016248bfc486f1be87110b55c9be97168186b209523453ac1b1776e6cbf9ef3 |
| M-18 | ready | `TooltipContent`'s `collisionPadding`, default 16; the Tooltip README | alone | `rows/03-M-18.patch` | e00a5fde6df6feaf1671314cdf3fc50e6c8ec5c94770c5714e06436894a8f212 |
| T-30 | ready | `TooltipContent`'s `reference` | on M-18 | `rows/04-T-30.patch` | 6f9036ed173e454883e16bb0d6a5afd6b09f2172565db7c5d6da14d96ac156af |
| M-20 | ready (cured) | `scrim` on `DialogContent`, `SheetContent` and `CommandDialog`; `DialogScrim`; the fill cross-fades; `data-scrim` on the content; the light glass plate firms under `strong` | on G-RC1-4, G-RC1-5 | `rows/05-M-20.patch` | 39526b6624ba533e0f10972a56e90a64e68edc3b6378bcd708274ac2d47b2b06 |
| M-21 | ready | `FourierField`'s `data-unpainted` and `unpainted` | alone | `rows/06-M-21.patch` | dba1f83994c0d10e0560c53d88624e5d0e51bacae62815bf96a370f79ece3d0d |
| M-23 | ready | `data-dock-reserve`, in its own rule; `data-reserve` kept until 12.0.0 | alone | `rows/07-M-23.patch` | 48973d1913b140d77facf3c2f2820d6dc59871df346c72d71f4a2a8d7876226b |
| T-29 | ready | `--type-card-title`, read by `CardTitle`, in the token manifest | alone | `rows/08-T-29.patch` | 1b1849e13c5d72110824b46d51673ca9d32783766a3f7a9a0d5f220dce156afc |
| M-17 | ready | `Card`'s `corner` (`"card"`, `"room"`) and `CardCorner`; the room's corner on the relay | on T-29, G-RC1-5, M-20 | `rows/09-M-17.patch` | b03100e1cdfb2160f9e3cc3902bc5bc9b4fff63ea110dcf0cef46aeba3bd13b9 |
| T-31 | ready | `DotRing` on `./dot-ring` and the root; the direct-wrap leave arm | on G-RC1-5, M-20, M-17 (`src/index.ts`) | `rows/10-T-31.patch` | 52eba4eff3d6ad85fa2819b5e48d3d5b01801fd508379917d9b427e41ee142e3 |
| T-33 | ready | `./alert`, `./skeleton`, `./accordion`; a README each | on T-31 | `rows/11-T-33.patch` | c48057f368e654ebabdad158d7640bfa6c7cdf5dacee3d3aff45834d6fd3ea30 |
| T-32 | ready | MIGRATION's 7.0.0 rows | alone | `rows/12-T-32.patch` | 551222fd14999aeedb3bd89b85ad71b9777cde38815ab196465e7600dfb8c8c5 |
| O-336 | ready | `PagerDots`' `#count` slot, its width held from the start; `--pager-text-ink`; the track shrinks | alone | `rows/13-O-336.patch` | 9952897a573b475ad3dba4c4bc6091ae1b6664731f47fa3060aef9b8aa3a192d |
| M-19 | ready (split) | `ariaLabel` on `DialogContent` and `SheetContent` only | on M-20 | `rows/14-M-19.patch` | dce19d2b4ae78c4ba6a84391953723ce6976a9f0973ceaf516e4720a3cb251fe |
| Sweep 5 | ready (cured) | the search engine, its floor per alignment; the ghost passes words the query holds | alone | `rows/15-Sweep-5.patch` | abd22002b8908c917172b6c50b3deba6d438f909882334ac9373474f4cfd74f8 |
| G-CH-1 | ready (cured) | `Command` ranks its rows on their drawn text, shortcut left out, a space between elements; marks; the walk by rank | on G-RC1-4, G-RC1-5, M-20 | `rows/16-G-CH-1.patch` | 92ef7c043c44a38daa2606f09c49cba6a5f5d46b8dea5b2800b69abb7ac636bc |
| G-CH-2 | ready (cured) | the rows' motion, read then written, bounded to the list's view, its own animations only; under Reduce Motion a moved row fades out and in | on G-CH-1 | `rows/17-G-CH-2.patch` | 73ff61f28a9f1218f5376b33af39a427ead0e2808cc591a83fbf8574d5ad9dfa |
| CHANGELOG | ready | the 11.3.0 section above 11.2.1's | alone | `rows/18-CHANGELOG.patch` | 0b03566bb50c60009bc7dc787a7e99d0b9834b442c4ade4e4ff84d39e1be3e57 |
| boot-graph | ready (new) | the eager byte ceiling, 496 to 497 KiB, with the measured note | alone | `rows/19-boot-graph.patch` | f402263ff797549a5e7aa91d2fbff82dd8d4d4f12e251ed77a32fa248dfc46ca |
| M-19's chip | held: a design pass and the owner's look | the close as a chip on the corner | not in the cure | `held/M-19-chip-round1.patch` (round 1's whole M-19 row, over round 1's stack) | 53b4ecad1d3d0310a4831473f54445e10773cc66d4b49181e2288a47eae4336e |

The same 11.3.0 text is in `CHANGELOG-11.3.0.md`, so the release cut can take it without row 18 if other lanes also edit the top of `CHANGELOG.md`.

The record of each new name:
- The roster the gates read: the subpath policy and `package.json` regenerate exactly (`scripts/regen-exports.mjs`: "exportKeys 74/74 … EXACT REPRODUCTION: YES", `readings/r3/regen-exports.txt`); `tests/public-surface.spec.ts` pins `DotRing`, `fuzzyMatch`, the three new doors and their exports; the token manifest holds `--type-card-title`. `CardCorner` and `DialogScrim` are types, so no runtime pin reads them; the type tests do. `data-scrim` is an attribute the content carries, named in the CHANGELOG.
- CHANGELOG: the 11.3.0 section (`CHANGELOG-11.3.0.md`, row 18).
- READMEs: Command (search, the shortcut, a space between elements, the walk, the motion and its Reduce Motion fade, `ignore-filter` as the way to keep one's own order, `CommandDialog`'s `scrim` and `leave-finished`, the two types); Tooltip; Dialog and Sheet (`ariaLabel`, the scrim, its cross-fade, `data-scrim` and the strong scrim's firmer light plate, `leave-finished`); Card; FourierField; Dock; PagerDots; feedback (DotRing); Alert, Skeleton, Accordion.

## The consumer: daraksha's contents palette, and the owner's question

daraksha's `src/scripture/Contents.vue` (origin/master `2ae018b`) is a `CommandDialog` with no `ignore-filter`. On v11.2.1 reka's filter keeps its 114 surahs in book order; on the cure Command ranks them. Read in both engines on a copy of it (`readings/critic-r2/mounts/xdara.vue`, cell `daraPalette`):

| Query | v11.2.1 | The cure |
|---|---|---|
| "an" | 3, 4, 6, 8, 16, 21 | 4 An-Nisaa, 16, 24, 27, 53, 78 |
| "5" | the verse row, 5, 15, 25, 35, 45 | the verse row, 5 Al-Maaida, 50, 52, 53, 54 |
| "al" | 1, 2, 3, 5, 6, 7 | 15 Al-Hijr, 18 Al-Kahf, 22 Al-Hajj, 48, 67 |
| "ya" | 19, 21, 36, 45, 51, 75 | 36 Yaseen, 19, 21, 75, 45 |
| "fatiha", "imran", "baqarah" | no row | one row each |

daraksha's note (SITES) says what the palette now does and how to keep book order: `ignore-filter` on the CommandDialog, and its own filter. As built, that is the only way a host keeps its own order while a query filters: `Command.vue` always sets reka's `ignoreFilter`, so `ignore-filter` turns glass's filtering off rather than handing it back to reka.

**For the owner:** should Command keep an in-order filter (match with the library's matcher, keep the host's order, no ranking)? It would be a new public name in 11.3.0, for example `rank="off"` on `Command`, and its cost is one branch in `rank.ts`'s order. Without it, a host that wants its own order filters for itself. The note asks daraksha which it would rather have. Nothing is built for it.

fourier passes `ignore-filter` and is unchanged. No other consumer at origin/master imports Command (atlas, Home Assistant, value.js, keyframes, gaggle).

## Witnesses

Unit (vitest, happy-dom, `--maxWorkers=2`; `tools/r3/witness.sh`):
- The rows change 24 test files (`readings/r3/witness-files.txt`). The 18 runtime ones, run with src/ and demo/ at v11.2.1, fail 49 tests in 17 files (`readings/r3/vitest-witness-on-v1121.txt`); the one that passes is `command.contract.test.ts`, a control.
- This round's witnesses bite on round 2's code: with src/ at round 2's rows over v11.2.1 (`6b875a6`), 10 tests fail (`readings/r3/vitest-new-witnesses-on-round2.txt`): the content's `data-scrim` under each weight (3), the strong scrim's Dialog and Sheet plates (2), the element seam (2 of 3; the marks test is a control), Reduce Motion's fade and the own-animations stop (2), and the ghost's held word (1).
- On the cure all 18 pass, 109 tests (`readings/r3/vitest-witness-on-cure.txt`).
- The full suite on the cure, with the eight docs files CI checks out (from v11.2.1), the library built and a fresh `dist-demo/`: 375 files pass, 3,236 tests passed, 5 expected fail, 1 skipped (`readings/r3/vitest-cure-full.txt`). `boot-graph` and `public-surface` are among them.
- `vue-tsc --noEmit` on src and on tests: both exit 0 (`readings/r3/typecheck-cure.txt`). The library build emits the new doors (`readings/r3/build-lib-cure.txt`).

Browser (`tools/r3/probe.mjs`, the round-2 critic's cells pointed at this tree, plus `plate3`, a Dialog and a right and a bottom Sheet under each weight): pages built from v11.2.1 (`w-stack`) and the cure (`w-cure`) by `tools/r3/build.sh`, served by a Playwright route with no server; one browser per run, a context per cell, each closed in `finally`. Chromium 149 headless shell (light, dark, Reduce Motion, light and dark over the page's own ground); Playwright WebKit 26.5 under `guarded --exclusive webkit`, in one run (`tools/r3/webkit.sh`; light, light over the page's own ground, Reduce Motion, dark, and the 400-row key). Readings in `readings/r3/*.json`.

The plate (`plate3`), title and muted ratios, light, on a white page (the page's own ground in brackets):

| Surface, weight | v11.2.1, Chromium | The cure, Chromium | The cure, WebKit |
|---|---|---|---|
| Dialog, subtle | 8.33, 5.44 (8.09, 5.28) | 9.13, 5.96 (8.88, 5.80) | 9.21, 6.01 (8.95, 5.84) |
| Dialog, default | 8.33, 5.44 (8.09, 5.28) | 8.33, 5.44 (8.09, 5.28) | 8.42, 5.49 (8.19, 5.34) |
| Dialog, strong | 8.33, 5.44 (8.09, 5.28) | 9.52, 6.21 (9.44, 6.16) | 9.60, 6.26 (9.50, 6.20) |
| right Sheet, subtle | 3.78, 1.42 (3.56, 1.34) | 4.83, 1.82 (4.53, 1.70) | 4.89, 1.84 (4.56, 1.71) |
| right Sheet, default | 3.78, 1.42 (3.56, 1.34) | 3.78, 1.42 (3.56, 1.34) | 3.82, 1.43 (3.59, 1.35) |
| right Sheet, strong | 3.78, 1.42 (3.56, 1.34) | 9.52, 6.21 (9.47, 6.18) | 9.60, 6.26 (9.52, 6.21) |
| bottom Sheet, strong | 3.72, 1.40 (3.51, 1.33) | 9.52, 6.21 (9.46, 6.17) | 9.60, 6.26 (9.52, 6.21) |

v11.2.1 has no weight, so its three rows read the same. Dark, over its own ground, in Chromium: every surface and weight reads 13.9 to 14.3, muted 8.9 to 9.2, the cure as v11.2.1.

The round-2 cells, re-read on the new base (both engines, light, with Reduce Motion where named):

| Cell | v11.2.1 | The cure |
|---|---|---|
| `scrimLive` | 0.5 throughout | 0.4 to 0.8 over 14 to 16 frames, under Reduce Motion too |
| `emptyLeave` | cut in the first frame | Chromium 1 to 0.67, WebKit 1 to 0.36 (0.35 under Reduce Motion) |
| `midGlide`, `highlight` | by rank | by rank |
| `demoRows` | 4 rows with the demo's own `<mark>` | no `<mark>`; 2 highlight ranges a row |
| `pagerShrink`, `pagerCount` (Chromium) | pip 7.55 px off its dot; no count | pip on its dot, dots 6.45 px; 565.8 px in all 24 frames |

## Edges and choices a critic should read

- **The light glass Sheet reads under the text floor on v11.2.1 itself.** At the default weight its words read 3.78:1 and its muted line 1.42:1 over a blank white page (Chromium; WebKit 3.82 and 1.43). The light Dialog was frosted in 11.2.1; the Sheet was not, and it has no more-contrast path. This lane does not change the default (it would change every site's light Sheet); it firms the plate only under `strong`, where the darker scrim made it 1.69:1. `subtle` lifts it to 4.83 and 1.82. The readings at other levels on the right Sheet, default weight: 0.5 gives 8.53 and 3.20, 0.3 gives 11.25 and 4.22, 0.25 gives 11.96 and 4.49 (one-off, Chromium). It is for the owner and the sheets work: the Dialog's 11.2.1 cure (half frost and the firm plate's muted ink) would carry over.
- **The 400-row keystroke** is unchanged by this round: 58 ms to the next frame on the cure in Chromium, 12 ms on v11.2.1; in WebKit 138 to 147 ms, 27 to 33 ms on v11.2.1 (`readings/r3/*-listperf-400.json`). Round 2's split stands: the rest is the ranking's, which keeps dropped rows mounted; whether it should unmount them is G-CH-1's design choice, for a phone reading before the release.
- **The step under Reduce Motion** happens at the fade's floor, in one animation per moved row. The rows that trade places both dip to nothing at the middle of the fade, so a re-rank reads as a fade through, not a cross-fade with both places drawn at once. A clone at the old place would give the overlap; it is not built.
- **Markup inside a word splits it.** `<b>Wa</b>ke` is matched as "Wa ke". A row that needs the word whole sets `text-value`; it then marks only where its text appears in the drawn text. The README says so.
- **The count renders its slot twice**, as round 2 recorded: the second copy is unseen inside the `aria-hidden` count.
- **The bundle ratchet** is not touched. The datum is rebound at the release cut from a committed-tree build.

## The running lanes

Checked with `git apply --cached` on a scratch index over v11.2.1 and over the cure (`readings/r3/lanes.txt`):
- run-centre-1121 (on v11.2.1): applies over both. It shares `dock/README.md` with this cure.
- t17-1130 is on round 2's stack (`63f2dc716`), so it fails over v11.2.1 itself, at `boot-graph.test.ts`. It shares `CHANGELOG.md`, `package.json`, `subpath-policy.mjs`, `fourier-field/README.md` and `boot-graph.test.ts` with this cure. Both lanes rebind the eager byte ceiling to 497 KiB, each on its own bytes, so when both land the release cut builds `dist-demo/` once with both and writes one note. Its own LANDING already records how the two CHANGELOG sections merge.
- rings-1121, dock-1112, sci70-1121, chip-flood-1121 and capsule-fission fail over v11.2.1 itself (they landed in 11.2.1 or are built on another base), so this cure changes nothing for them.

## Placed, not built here

As round 2 placed them, unchanged:
- **M-19's chip**: held for a design pass and the owner's look; round 1's whole row is in `held/`.
- **menus-1121's 120** (the grasp's subject rule, `.glass-grasp-host`): its patch no longer applies; it needs a re-cut and an owner for `GlassDock.vue` in 11.3.0.
- **menus-1121's 64/b** (the hover note's links by keyboard): no patch; it changes every site's Tab order and needs its own brief.
- **PagerDots' restyle** (a short pill, ends that shrink): needs a design pass first; the `#count` slot and its token are built without it.
- **menus-1121's 190** (the firm plate): to 11.3.0 for the owner's look, with a note to value.js first.
- B17 (AvatarStack, M-16) runs its own design loop. M-22 is dropped.

## Not run

- No live check on a deployed site, and no consumer rebuilt against the cure. Consumers were read from origin/master only.
- No engine profile of the ranking's cost at 400 rows.
- WebKit dark over the page's own ground. Dark over a white page was read in both engines (`readings/r3/*-dark.json`): `strong` reads 9.4 to 9.8, the default as v11.2.1 (4.33 to 4.64, muted 2.78 to 2.99), and `subtle` lower (3.42 to 3.67, muted 2.20 to 2.36). A dark scheme over a white page is not a site's case; over its own ground every weight holds (Chromium).
- The `.bundle-ratchet` rebind and `npm pack`'s install arm.
