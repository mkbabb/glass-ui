# The 11.3.0 API lane: critique

## Round 1 (2026-12-06 10:26, critic seat, claude-opus-5-5)

**Verdict: does not hold.** Ten items block. Six are regressions the cure adds, or motion the owner's law forbids. They show at phone widths, at list sizes and on keyboard paths the lane's probe never took. The rest are naming and record items.

### What I ran

- Tree: `trees/c1`, made by `git archive` of release/11.2.0 at 24cb192d1. On top of it are the lane's stack inputs, as one commit tagged `stack`, then `rows/01` to `rows/18` as branch `rows`. My stack matches the lane's stack except for two tests and docs files its archive left out.
- Builds: `w-stack`, `w-rows`, and `w-ch1` (the stack plus row 16 alone), from the lane's own `tools/w` harness plus my four mounts in `readings/critic-r1/mounts/`.
- Probe: `readings/critic-r1/probe.mjs`.
  - It runs one browser per run and one context per cell, closing both in `finally`, and is served through `ctx.route` with no server.
  - It ran in Chromium 149 and Playwright WebKit 26.5 (each WebKit run under `guarded --exclusive webkit`), in light and dark, with Reduce Motion in Chromium.
  - Sizes were 390×844 with a coarse pointer and 1440×900.
- Readings: `readings/critic-r1/*.json`.
- Unit witnesses: I reran the 19 runtime files from `readings/witness-files.txt` on the cure with vitest `--maxWorkers=2`.
  - 18 pass.
  - `tests/public-surface.spec.ts` needs `dist/`. After a library build of the cure it passes 110 of 110.
  - The library build emits the new `dot-ring`, `alert`, `skeleton` and `accordion` entries, plus `bg-overlay-scrim-subtle` and `bg-overlay-scrim-strong`.
  - `vue-tsc --noEmit` exits 0 on both src and tests.
- Stacking: in sequence over the cure, rings-1121's 12 rows, controls-1121's 22 rows and dock-1112's 11 rows (less row 05, which the stack carries) all apply.
  - dock-1112 row 09 and controls-1121 row 0020 (both touch PagerDots) apply in either order with the cure.
  - dock-1112 row 05 was rewritten at 10:01, after the cut. Its patch-id is unchanged (`4433c7e4`).
- Guard: no run was refused or stopped. The zone warning was ARMED only.

### Blocking

1. **M-19: on a phone, the close disc covers the title's first letter, and a press on that letter closes the dialog.**
   - Reading: `chip` cell at 390×844 with a coarse pointer, in `chromium-light.json`, `webkit-chip-light.json` and `webkit-dark.json`.
   - The disc covers the first glyph on the Dialog, the bottom Sheet and the right Sheet. On the bottom and right Sheets, a press on that glyph hits the close.
   - Dialog example: disc at x 16 to 40, first glyph at x 33 to 47.9. Bottom Sheet: disc at 1 to 25, glyph at 13 to 24.4.
   - Both engines and both schemes agree.
   - The stack has none of this, and neither size has it at 1440.
   - The lane's `close` reading was taken at 1440 only (`readings/SUMMARY.txt`), so it could not see this.
   - Cause:
     - `--space-family` is 0.75rem (12 px) at 768 px and below. The chip's seat, `calc(var(--radius-3xl) * 0.2929 - var(--_close-chip) / 2)`, puts the disc about 19 px into the plate.
     - The row also removed the header's end gutter, so nothing holds the title clear of the disc.
     - The coarse `::after` grows the hit area to the 44 px touch target over the title.
   - The design question:
     - O-341 asks for "a proper round close control ... with a hover plate". It does not ask to move the close from the end corner to a disc perched on the start corner.
     - That move changes every dialog and sheet on every site; value.js's `VersionHistoryDrawer` is a right Sheet with a drawn title. It needs a design pass and the owner's look before a minor carries it.
   - Cure: split the row.
     - `ariaLabel` (the screen-reader title) can land now.
     - The chip's place either stays at the end corner with the gutter kept, or reserves its seat in the header at every width. Either way, re-read it at 390 in both engines.
2. **O-336: the new `.pager-track` breaks the rail's shrink.**
   - Reading: `pagerShrink`, 18 dots in a 200 px box.
   - On the stack the dots shrink to 6.45 px and the last dot ends 8 px inside the box.
   - On the cure the dots stay 24 px and the last dot ends 150 px past the box and past the rail, in both engines.
   - Cause: the wrapper is `display: inline-flex` with the default `min-inline-size: auto`, so it will not shrink below its content. This breaks the shrink contract ports-1112 row 54 set.
   - Cure: `.pager-track { min-inline-size: 0; min-block-size: 0; }`, then re-read the shrink.
   - daraksha sets `window-fit` when cramped, so it probably never takes the shrink path. Hosts without it do.
3. **O-336: the `#count` slot widens the rail in one frame.**
   - Reading: `pagerCount`.
   - At 9/18 the rail is 557.39 px wide. At 10/18 it is 565.8 px from the first frame. In both engines no frame falls between the two widths.
   - The owner's law: nothing changes instantly.
   - Cure: reserve the count's width from its largest value, for example a `min-inline-size` of the total's digit count in `ch` (the slot already uses `tabular-nums`). The rail then never moves when the count changes.
4. **M-20: a live scrim change jumps in one frame.**
   - Reading: `scrimLive`, an open Dialog moved from `subtle` to `strong`. Alpha goes 0.4 to 0.8 at the first frame and holds there in both engines.
   - The row adds three fills and no transition.
   - Cure: add `transition: background-color` on the scrim fill, using the scrim's existing duration and ease. Reduce Motion keeps the cross-fade.
5. **G-CH-2: a keystroke freezes the page for half a second at 400 rows.**
   - Reading: `listPerf`, which measures time to the next frame after one keystroke. The `ch1` build is the stack plus row 16 alone.

     | Rows, engine | Stack | Row 16 alone | Cure |
     |---|---|---|---|
     | 400, Chromium | 11.7 to 13.5 ms | 35.7 to 38.7 ms | 498 to 605 ms |
     | 100, Chromium | about 10 ms | 12 to 14 ms | 92 to 106 ms |
     | 400, WebKit | 28 to 31 ms | not measured | 491 to 556 ms |
     | 400, Chromium, Reduce Motion | 13 to 14 ms | not measured | 533 to 712 ms |

   - Sources: `chromium-listperf-400.json`, `chromium-listperf-100.json`, `chromium-light.json`, `webkit-light.json` and `chromium-rm.json`.
   - The cost grows faster than the row count, and Reduce Motion costs as much as full motion. So the cost is in the measuring, not in the animations.
   - Likely cause, read from the source but not profiled:
     - `motion.ts`'s `lift()` writes styles and then reads `cb.getBoundingClientRect()`, once per leaving row.
     - Each pass also calls `getComputedStyle` per row.
     - Each read after a write forces a fresh layout.
   - Cure:
     - Take every read (each row's box, the list's box, the container's box) in one pass before any write. Then write.
     - Re-read at 100 and 400 rows in both engines and under Reduce Motion.
6. **G-CH-2: keys pressed mid-glide follow where rows are drawn, not their rank.**
   - Reading: `midGlide`, in `chromium-midglide.json` and `webkit-midglide.json`. Settle "wak", type "e", then press End or ArrowUp at once.
   - End highlights Wake County Public School System (rank 2) instead of Wakefield Elementary (rank 3).
   - ArrowUp from rank 1 lands on Wakefield Elementary.
   - The wrong row stays highlighted after the glide ends.
   - Both engines agree. The stack is right, and the cure under Reduce Motion is right (`chromium-rm.json`).
   - Cause: `step()` and `drawn()` order rows by `getBoundingClientRect()`, and during a glide that box is the transformed one.
   - Cure: walk by rank (the `order` the ranker writes) within groups taken in DOM order. Never use a box read for this.
7. **G-CH-2: the empty row fades in and is cut out.**
   - Reading: `emptyLeave`. From "zzzz", clearing the query sends the empty row to `display: none` in the first frame, in both engines.
   - The stack cuts it too, because reka unmounts it. But this row now owns the list's motion: it fades the empty row in (`motion.ts`, the `!hadEmpty` arm) and leaves the leave cut.
   - Cure: lift and fade the empty row on its leave the way the row lifts leaving rows, or hold it until its fade ends.
8. **Sweep 5: the floor is checked on the best alignment only, so a query can fail where a worse alignment would pass.**
   - `fuzzyMatch("ab", "xa-b azb")` returns null, while `fuzzyMatch("ab", "azb")` matches. Likewise `"abcd"` against `"xa-b-c-d azzbzzczzd"`.
   - The best-scoring alignment fails the `held` floor, and the alignment that would hold is never tried.
   - Because the prefix cache narrows on earlier results, the miss can carry forward to longer queries.
   - Cure: drop the alignments that fail `held`, then take the best of the rest. Add both strings above as witnesses.
   - Cost is fine: a 3,000-entry index answers in 14 to 18 ms per query in node.
9. **G-CH-1: the marks skip any row with a `textValue` that differs from its drawn text, and glass's own demo now shows two sets of marks.**
   - `CommandItem.vue` line 80 marks a row only when `textValue` is unset or equals `el.textContent`. So a row with a `CommandShortcut` and a `textValue` gets no marks. Without `textValue`, the shortcut text ("⌘K") is part of the text matched.
   - Reading: `chromium-demo.json` mounts `demo/stories/containers/_parts/CommandRows.vue` inline and types "se".
     - The demo still ranks and marks with its own `<mark>`, on all four rows.
     - On the cure, glass adds two more marked letters, on "General settings" only, which is the one row of the four without a shortcut.
   - The SITES text says "The letters that matched are marked where they are drawn, without any change to your row markup". That holds only for rows without a shortcut.
   - Cure:
     - Match and mark the row's text with any `[data-slot="command-shortcut"]` subtree left out of both. `textValue` is then needed only where the label differs from what is drawn.
     - Drop the demo's own ranking and marks from `CommandRows.vue`, since Command now does both.
10. **M-17: the name `floating` collides with `tier="floating"`.**
    - Card already takes `tier="floating"`: glass's demo has it, and so does fourier's `EquationPanel.vue`. The new boolean `floating` means a different thing on the same component, so `<Card floating>` and `<Card tier="floating">` read as the same and are not.
    - The README now says "The `floating` and `overlay` plates do not clip" next to the new line "the plate's clip follows it".
    - The rule sets `border-radius: var(--radius-3xl)` directly and skips the `--radius-ctx` relay (`styles/glass/ladder.css`, relay law 1 in `theme/radius.css`). So nested concentric corners keep the old radius.
    - A public name is permanent once 11.3.0 ships.
    - Cure: pick a name that does not reuse a tier value (for example `corner="room"`). Set the radius through `--radius-ctx` so children follow. Fix the README.

### Notes

- Row 16 alone adds 24 to 27 ms per keystroke at 400 rows in Chromium (stack 12 ms). This is within reach after item 5, but measure it again once item 5 lands.
- T-29 puts `--type-card-title: calc(var(--type-body) * 1.272)` on `:root`, so a subtree that sets its own `--type-body` keeps `:root`'s title size.
  - No consumer does that today, checked at origin/master: value.js, keyframes.js, fourier-analysis, daraksha, gaggle, hassio-config and sci-report. The demo doesn't either.
  - Putting the calc on `.card-title` itself would follow a local `--type-body`.
- M-23's rule joins `[data-dock-reserve]` and `[data-reserve]:has(.glass-dock)` in one selector list. An engine without `:has()` drops the whole rule, `[data-dock-reserve]` included. Every engine glass supports has `:has()`. Two rules, or `:is()`, would remove the risk.
- In `hidden-title.test.ts`, "renders no title of its own without it" fails on the base only through the previous test's teardown (`TypeError: Cannot read properties of null (reading 'nextSibling')`). It is a control that passes on both, not a witness that bites.
- Row 01's new test sits under another test's doc comment, inherited from the menus lane's patch.
- M-20: the earlier retired graded overlay brightened the page. This `weight` selects among the three existing dim tokens, and `ModalOverlay`'s doc comment says so. I found no ruling it reverses.
- M-21: `rendererStatus` has three phases (`initializing`, `ready`, `error`). `unpainted` on `error` covers every way the field fails to paint.
- The chip's hover plate tweens in both engines: `chipHover` shows 10 frames in Chromium and 19 in WebKit. WebKit did not crash.
- The pager tokens (`--pager-text-ink` and its siblings) are on no roster, so the new token follows its siblings' practice.
- Consumers, read at origin/master:
  - Only fourier uses Command, and it passes `ignore-filter`.
  - fourier's `collision-padding="8"` still types and works under the widened union.
  - No consumer builds a `SearchResult`.
  - daraksha's PagerDots has no `#count` slot, and it uses `window-fit` when narrow.
  - value.js's and daraksha's sheets and dialogs use `DialogTitle`. Where the title is drawn (value.js's right-side `VersionHistoryDrawer`), item 1 applies at phone widths.
- Record gaps: the menus lane routed four items here: 120, 64/b, PagerDots' restyle (O-336's other half in TOTALITY) and row 190. LANDING records only 120, as "left for its owner", and nobody owns it. The other three are not recorded. LANDING should place all four.
- The lane's own readings (39 witnesses fail on the base and pass on the cure, `regen-exports` reproduces exactly, `vue-tsc` exits 0) match what I reran.

### Trees

- I meant to delete my tree once the readings were taken. The deletion (`rm -rf trees/c1`) was refused by the permission check, and I did not retry it.
- What remains: `trees/c1`, 40 MB. It holds `dist/`, `w-stack/`, `w-rows/`, `w-ch1/` and `w-src/`; `node_modules` is a symlink.
- It is safe to delete whole. The probe and mounts that made the readings are kept in `readings/critic-r1/`.
- Nothing was deleted, so `~/.dev-logs/disk-reclaim/DELETED.tsv` has no line for it.

## Round 2 (2026-12-07 18:24, critic seat, claude-opus-5-5)

**Verdict: does not hold.** Seven items block. Five are faults the cure adds, read in a gate or a browser:
- a CI gate it fails;
- a scrim weight that drops a light Dialog's muted line below the text floor;
- a reorder under Reduce Motion that jumps;
- a highlight fade it cuts;
- a ranking that misreads any row whose label follows another element's text.

The other two are record items: a consumer the notes leave out, and a patch that no longer applies to the base. Every round-1 cure I re-read still holds on the new base. M-17, M-18, M-21, M-23, T-29 to T-33, G-RC1-4 and G-RC1-5 hold as rows.

### The base

- 11.2.1 tagged at `fd26daf23` after the lane's cut, and merged to master (`d53270d89`). Outside docs/, `release/11.2.1` moved 25 commits and 69 files past the lane's stack (`63f2dc716`). Among them are `CommandList.vue`, `command/styles.css`, `dialog/styles.css`, `card/styles.css`, `PagerDots.vue` and `TooltipContent.vue`. The 11.3.0 base is now v11.2.1.
- My tree is `trees/c1`, reused from round 1. It holds:
  - tag `v1121`, a git archive of v11.2.1 with docs/ left out (`readings/critic-r2/stack.sh`);
  - branch `c2-rows`, the 18 row patches applied in order with `git am --3way`.
- My `stack63` tag equals the lane's stack: both differ from v11.2.1 in the same 69 files.
- Applying the rows over v11.2.1:
  - 17 rows apply as they are.
  - Row 03 (M-18) needs the 3-way merge, at `TooltipContent.vue`'s imports, beside 11.2.1's `useLayerEscape`.
  - `cure.patch` fails `git apply --check` over v11.2.1 at `TooltipContent.vue:10`.

### What I ran

Unit tests (vitest `--maxWorkers=2`; readings in `readings/critic-r2/unit/`):
- The lane's 17 runtime witness files, with src at v11.2.1: 43 tests fail in 16 files. On the cure all 101 pass.
- The full suite on the cure: 30 failures in 8 files. They are the same 30 as with src at v11.2.1.
- Seven of the eight files read docs files. I added from v11.2.1 the eight docs files CI checks out (`ci.yml`'s sparse list). With them, the seven pass on the cure: 93 passed, 1 skipped.
- The eighth file, `boot-graph`, reads `dist-demo`; see item 1.

Other checks on the cure:
- `vue-tsc --noEmit` exits 0 on src and on tests.
- The library build emits the four new doors, and `public-surface` passes 110 of 110.
- `regen-exports` reproduces exactly.
- The register lint finds nothing in SITES, LANDING, ROOT or `CHANGELOG-11.3.0.md`.
- No internal id appears in the cure's added src lines.

Browser:
- The probe is `readings/critic-r2/probe.mjs`: the lane's critic cells pointed at my tree, plus eight cells of mine (`rmReorder`, `hlSnap`, `hlFrames`, `daraPalette`, `plate`, `fourierPlain`, `pagerBare`, `countInk`).
- My mounts are in `readings/critic-r2/mounts/`, built with the lane's `tools/w` into a page over v11.2.1 (`w-v1121`) and one over the cure (`w-c2`).
- A route serves the pages; no server runs. Each run starts one browser and opens a context per cell, closing both in `finally`.
- Chromium 149 headless shell: light, dark and Reduce Motion.
- Playwright WebKit 26.5, under `guarded --exclusive webkit`: light, plus Reduce Motion for `rmReorder`, `scrimLive` and `emptyLeave`. I did not run dark in WebKit.
- Readings: `readings/critic-r2/*.json`.

### Blocking

1. **The cure fails `boot-graph`.**
   - I built `dist-demo` from the cure and ran `tests/gates/boot-graph.test.ts`. It fails with "58 files / 508304 B: expected 508304 to be less than or equal to 507904". The ceiling is 496 KiB.
   - 11.2.1's own build measured 507,706 B, 198 B under the ceiling, according to the note it added to that test. So the cure adds about 600 B of eager JS.
   - CI builds `dist-demo` before it runs the tests, so the release's CI fails.
   - LANDING counts `boot-graph` among the files that fail because the archive lacks docs/ or dist-demo. Of those eight files, it is the only one that fails for a real reason.
   - Cure:
     - Measure which rows add the bytes and trim what can go.
     - Rebind the ceiling, with the measured note in the test as 11.2.1 did three times.
     - Ship the rebind in the patch.

2. **M-20: `scrim="strong"` drops a light Dialog's muted line below 4.5:1.**
   - 11.2.1 frosts the light glass plate halfway toward the card ("THE LIGHT PLATE" in `dialog/styles.css`). Its note says the words then read 8:1 and the muted line 5.3:1, measured over the one scrim there was.
   - Cell `plate`: a light Dialog with a title, a body line and a muted line (`text-muted-foreground`). The mean pixel of a blank stretch of plate is read against the darkest pixel of each line, from a headless screenshot decoded in the page.
   - Ratios on a white page, with the page's own ground in brackets:

     | scrim | title and body | muted line |
     |---|---|---|
     | subtle | 9.13 (8.88) | 5.96 (5.80) |
     | default | 8.33 (8.09) | 5.44 (5.28) |
     | strong | 6.22 (6.10) | **4.06 (3.98)** |

   - WebKit, over the page's own ground: subtle 8.95 and 5.84, default 8.19 and 5.34, strong 6.21 and **4.05**.
   - Dark holds at every weight over its own ground: titles 13.9 to 14.2, muted 8.9 to 9.1.
   - Cure: firm the light plate under a strong scrim, as a request for more contrast does (`--glass-level: 0.3`), or set the plate's frost by the weight. Then re-read in both engines.

3. **G-CH-2: under Reduce Motion, a row whose rank changes jumps.**
   - Cell `rmReorder`: settle on "wak", then type "e". Wakefield goes from rank 1 to rank 3.
   - Chromium under Reduce Motion: its top is 134 px before the key and 222 px in the first frame after, at opacity 1 in every frame. WebKit under Reduce Motion reads the same: 134 px to 222 px in the first frame.
   - The README ("Under Reduce Motion the rows cross-fade and nothing travels"), the CHANGELOG and the atlas note all say the rows cross-fade.
   - The cause is `motion.ts`. Under Reduce Motion `travel` is false (line 170), so a kept row gets no glide. It also gets no fade unless it was already mid-fade (`seen`, line 255).
   - On v11.2.1 nothing reorders, because reka's filter keeps the host's order. So this jump is new.
   - Cure: under Reduce Motion, a kept row that changes place fades out where it was and in where it lands (or the rows cross-fade as a whole). Then re-read.

4. **G-CH-2 cancels CSS transitions it does not own.**
   - `motion.ts` cancels every animation that `el.getAnimations()` returns on each row (line 185). That includes the row's own `background-color` transition from `interactive-item`, which then jumps to its end value.
   - Cell `hlSnap`: a query typed right after ArrowDown cancels the two running `CSSTransition`s on `background-color`.
   - Cell `hlFrames`, Chromium dark:
     - The row ArrowDown reached goes from 0.019 to 0.139 alpha in one frame. The row it left goes from 0.138 to 0.008. Then both fade back.
     - Under Reduce Motion the reached row goes from 0.005 to 0.098 the same way.
     - On v11.2.1 the same keys move either alpha by 0.006 or less.
   - WebKit, light: the reached row goes from 0.001 to 0.098 alpha in one frame, and the row it left from 0.1 to 0.028. On v11.2.1 neither moves by more than 0.005.
   - This happens whenever a key lands inside a highlight's fade. A query that changes the first row starts one such fade.
   - Cure: cancel only what the motion started, for example by keeping its own animations in a WeakSet, or by passing over `CSSTransition` and `CSSAnimation`.

5. **G-CH-1: a row's drawn text joins its elements' text with nothing between them.**
   - `drawnText` concatenates the row's text nodes (`rank.ts:260`). A row drawn as `<span>4</span><span>An-Nisaa</span>` is matched as "4An-Nisaa". The name never starts a word, and "4" is never a whole word.
   - Cell `daraPalette` uses a copy of daraksha's contents palette (`src/scripture/Contents.vue` at origin/master `2ae018b`). It is a CommandDialog with no `ignore-filter`, a number span and a name span per row, and a verse row matched on the typed term. Chromium readings:
     - "an": An-Nisaa is the sixth row, after Luqman, whose only "an" is at its end.
     - "5": the verse row leads, then 50 Qaaf, 52 At-Tur and 53 An-Najm. Only then comes 5 Al-Maaida.
     - WebKit draws the same rows for every query.
   - The CHANGELOG, the README and the atlas note say that a word typed from its start comes first. That is false for any row whose label follows a number, a kbd or another span.
   - Cure: count an element boundary as a separator in the drawn text and in the mark offsets. Then re-read daraksha's rows.

6. **daraksha's palette changes, and no note tells daraksha.**
   - At origin/master two consumers import Command. fourier passes `ignore-filter`. daraksha's contents palette does not, so today it relies on reka's filter, which keeps the host's order.
   - Round 1's consumer line ("Only fourier uses Command") was mine, and it was wrong. Neither LANDING nor SITES names daraksha's palette.
   - On the cure, the 114 surahs reorder on every query. "al" starts at 96 Al-Alaq, 87 Al-A'laa and 15 Al-Hijr; v11.2.1 starts at 1, 2, 3, 5 and 6.
   - The cure also finds names that reka's `contains` missed: "fatiha", "imran" and "baqarah" now find one row each, where v11.2.1 found none.
   - A host can no longer get the old behaviour. `Command.vue` now always sets reka's `ignoreFilter` (line 67), so `ignore-filter` switches filtering off rather than handing it to reka.
   - Cure:
     - daraksha's note says what its contents palette now does, and what to set to keep its order.
     - LANDING records the consumer.
     - The lane says whether a host that wants filtering in its own order still has a way. That is a choice for the owner.

7. **The cure does not apply to the base.**
   - 11.2.1 is tagged and merged to master. `cure.patch` fails `git apply --check` over v11.2.1, and the rows apply only with `--3way`. LANDING's apply checks name `release/11.2.1` at `63f2dc716`.
   - Cure: re-cut the rows and `cure.patch` over v11.2.1, take the sha256 values and the apply checks again, and re-run the witnesses there.

### Held on the new base

Each round-1 cure I re-read over v11.2.1 holds (Chromium; and WebKit in light, with Reduce Motion for `scrimLive` and `emptyLeave`):
- `pagerShrink`:
  - the cure: dots 6.45 px wide, the last one 8 px inside the box, and the pip on its dot;
  - v11.2.1: the pip 7.55 px off its dot.
- `pagerCount`: 565.8 px in all 24 frames.
- `scrimLive`:
  - Chromium: 0.4 to 0.8 over about 14 frames;
  - WebKit: 0.4 to 0.79 over 16 frames;
  - both the same under Reduce Motion.
- `emptyLeave`:
  - the cure, Chromium: 1 to 0.74 over 12 frames (0.71 under Reduce Motion);
  - the cure, WebKit: 1 to 0.35 (0.31 under Reduce Motion);
  - v11.2.1: cut in the first frame.
- `midGlide` and `highlight`: the keys walk by rank, as on v11.2.1.
- `demoRows`: no `<mark>`, and two highlight ranges a row.

The rows' own edges I added:
- M-21:
  - In a secure context where `navigator.gpu` exists and `requestAdapter()` returns null (the Chromium headless shell on localhost), the field carries `data-unpainted` and sends one `unpainted` with phase `error`.
  - On the insecure host, where there is no `navigator.gpu`, it does the same, in both engines.
  - WebKit's localhost page did not load on either build (port 9 is probably on WebKit's blocked-port list), so the secure case is read in Chromium only.
  - v11.2.1 does neither.
- O-336:
  - A bare rail (no `#count`) has the same box, dots, pips and worm as on v11.2.1, at rest and after a step. I read it at 1440 with 7 dots, with 18 dots and `windowFit` 5, vertical, and at 390 with a coarse pointer.
  - The count's ink reads 5.46:1 in light and 7.37:1 in dark. The daraksha note says about 7.5.
- T-32: MIGRATION's "see there" pointers resolve, to 4.1.0 for `solid` and to 5.0.0 for `tone`.

### Notes

- **The cost of a keystroke at 400 rows.**
  - Chromium: 10.5 to 12.9 ms on v11.2.1, 52.5 to 53.5 ms on the cure.
  - WebKit: 28 to 32 ms on v11.2.1, 135 to 138 ms on the cure.
  - The lane leaves the ranking's cost open, because dropped rows stay mounted. It is a choice to make before the release, with a reading on a phone.
- **Two witnesses leave a live tree when they fail on the base.**
  - Row 01's CommandDialog test: the next test, "opens uncontrolled", then fails through it.
  - Row 05's ModalOverlay tests: a `nextSibling` TypeError.
  - Round 1 found the same pattern in `hidden-title.test.ts`. The fix is to unmount in `afterEach`.
- **The dock's ghost text completes a word the query already holds** (a scratch test in my tree, `unit/ghost.json`). For "the t", with "The Ingress" on top, the ghost is "he", so the field reads "the the".
- **A stale comment.** `src/composables/search/index.ts` still says the matcher is internal, and that publishing it would be a door onto nothing. The cure publishes `fuzzyMatch` from `/command` and the root, so the comment should change with it.
- **The CHANGELOG names `SearchResult`.** No door exports it; hosts meet it only through the dock.
- **lightningcss warns** on `::highlight(glass-command-match)`, in both the library build and the demo build. The rule survives the minifier as written.
- **The scrim weight brings back a knob an earlier cut removed** for having no passers (the old comment in `ModalOverlay.test.ts`). The brief books it, and the demo site and atlas are its passers.
- **Not read:** a Sheet's plate under `scrim="strong"`.

### Machine and trees

- No run was refused or stopped. The zone stood near 517,000 elements and the disk at 50 GB free. Every unit run, typecheck and page build went through `guarded`: the light runs with `--light`, the full suite and the builds as heavy runs, and every browser run as a heavy run. WebKit ran under `--exclusive webkit`: queued at 17:56:53, it waited for another session's batch, took the lock at 18:20:06 and finished at 18:22:26 (`readings/critic-r2/webkit.log`).
- My tree `trees/c1` (50 MB, including round 1's builds) was deleted once the readings were taken, and the deletion is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The scripts that rebuild it (`stack.sh`, `witness.sh`, `build.sh`), the probe and the mounts are kept in `readings/critic-r2/`. `trees/r1` is the build seat's.

## Round 3 (2026-12-07 19:31, critic seat, claude-opus-5-5)

**Verdict: does not hold.** Two items block. Both are motion the lane's own record says fades, and both change in one frame instead:
- a scrim weight changed on an open light glass Dialog or Sheet snaps the plate (and the Sheet's muted ink), while the scrim cross-fades;
- under Reduce Motion, a query that shortens the list cuts the rows it drops wherever the list's new height no longer covers them.

Everything else I read holds: the re-cut applies to v11.2.1, the round-2 items' cures hold where I re-read them, and the gates pass. The notes list what I found that does not block.

### The base and the tree

- v11.2.1 is tagged at `fd26daf23` and merged to master (`d53270d89`); master equals it outside docs/. No 11.3.0 branch exists, so the base is v11.2.1, as the lane says.
- My tree is `trees/c3`: a git archive of v11.2.1 with docs/ left out (1,709 files), tagged `v1121`, and branch `c3-rows`, the 19 row patches applied with plain `git am` (no 3-way). Script: `readings/critic-r3/setup.sh`.
- All 19 rows apply in order. `git diff v1121 c3-rows` equals `cure.patch` byte for byte. The sha256 sums in `rows/SHA256SUMS` and LANDING match the files.

### What I ran

Unit (vitest `--maxWorkers=2`, each a guarded light run; `readings/critic-r3/witness.sh`):
- The lane's 18 runtime witness files with src/ and demo/ at v11.2.1: 49 of 106 tests fail, in 17 of the 18 files; `command.contract.test.ts` is the passing control. On the cure: 18 files, 109 tests pass. Same as LANDING.
- My own probes (`readings/critic-r3/unit/`), each run on both: see the notes.

Gates (`readings/critic-r3/gates.sh`, one guarded heavy run each, in turn): the library build, the demo build and its boot graph, the full suite with the eight docs files CI checks out, `vue-tsc` on src and tests, and `regen-exports`. The results are under Held.

Browser (`readings/critic-r3/probe.mjs`, my mounts in `readings/critic-r3/mounts/`, pages built by `readings/critic-r3/build.sh` from the lane's `tools/w` over v11.2.1 (`w-base`) and the cure (`w-cure`)):
- Served by a Playwright route, no server. One browser per run, a context per cell, each closed in `finally`.
- Chromium 149 headless shell, light and Reduce Motion. Playwright WebKit 26.5 under `guarded --exclusive webkit`, one run, light then Reduce Motion (`readings/critic-r3/webkit.sh`).
- Cells: `plateLive` (an open light Dialog and right Sheet moved between `default` and `strong`, per frame), `shrink` (eight rows, "durham" leaves one, per frame), `card` (the room corner on small and medium Cards, floating and resting, at 1440 and 390), `tipRef` (a hint with no trigger at a point), `daraPerf` (daraksha's contents palette, each keystroke of "al-k" and back).
- I read light only. The plate rules are scoped `:not(.dark *)`, so in dark a weight changes only the scrim, which cross-fades; `shrink` and `card` read geometry and opacity, which dark does not change. The lane's own probes carry dark (`readings/probe-*-dark.json`).

### Blocking

1. **M-20: a weight changed on an open light glass plate snaps the plate.**
   - Cell `plateLive`: an open light glass Dialog, and a light glass right Sheet, on a white page, moved from `default` to `strong` and back while open. Per frame: the plate's `--glass-level` and background, the muted line's ink, and the scrim's fill.
   - Chromium, the cure, `default` to `strong`:
     - Dialog: `--glass-level` 0.5 to 0.3 and the plate from `color(srgb 0.872 0.837 0.797 / 0.59)` to `color(srgb 0.936 0.903 0.865 / 0.754)`, both in the first frame and settled there. The scrim takes 14 frames.
     - right Sheet: `--glass-level` 1 to 0.3, the plate from a dark wash at alpha 0.18 to a light plate at alpha 0.754, and the muted ink from `rgb(112, 89, 66)` to `rgb(70, 55, 42)`, all in the first frame. The scrim takes 27 frames.
     - `strong` to `default` snaps back the same way. Under Reduce Motion it reads the same (`chromium-rm.json`).
   - Playwright WebKit reads the same, light and Reduce Motion: `--glass-level`, the plate and the Sheet's muted ink change in the first frame and settle there, both ways; the scrim takes 21 to 22 frames (`webkit-light.json`, `webkit-rm.json`).
   - v11.2.1 has no weight, so nothing changes there (the control).
   - The Dialog README, the CHANGELOG, and the atlas and demo-site notes say a weight changed on an open modal cross-fades. The scrim does. The plate and the Sheet's muted ink, which this round added, change in one frame. The owner's law: nothing changes instantly.
   - Cure: put the plate's change on the scrim's clock. `--glass-level` is registered as a `<number>` (`tokens/property-regs.css`), so the content can transition it on the scrim's duration and easing (added to the content's existing transition list, not a second shorthand). The muted ink needs a transitioned carrier too (a `color` transition on the muted text, or the ink as a registered colour). Keep both under Reduce Motion with the same carve the scrim has. Then re-read `plateLive` in both engines and under Reduce Motion.

2. **G-CH-2: under Reduce Motion, the rows a query drops are cut wherever the list's new height no longer covers them.**
   - Cell `shrink`: an inline Command with eight rows in one group, its list sized by its rows; "durham" leaves one row. Per frame: each row's opacity and the share of its height inside the list's box, and the list's height.
   - Chromium, the cure, Reduce Motion: the list goes from 384 px to 106 px in the first frame. Six of the seven rows that leave have none of their height inside the list in that frame, at opacity 1; the seventh (Wake Forest) keeps 36 %. Their fades then run where nothing shows them (0.97 at frame 2, 0.75 at frame 11). The list is the scroll port and the fade port (`fading-scroll--y`, a mask), so nothing a lifted row paints outside its box is drawn.
   - Chromium, the cure, full motion: the list eases 384 to 108 px over 18 frames, and the list's edge wipes the leaving rows as it closes (at most 58 % of one row's height in a single frame, Johnston County); that is eased, not cut.
   - Playwright WebKit, Reduce Motion, reads the same: 384 to 106 px in the first frame, the same six rows wholly outside at opacity 1, Wake Forest at 36 %, the fades at 0.94 in frame 2 (`webkit-rm.json`).
   - At full motion the README's sentence ("a row that leaves fades out where it stood while the rows that stay close up under it") holds only in part in either engine: the list's edge passes over the leaving rows while they are still at 0.74 to 0.92 opacity, so they are wiped more than faded. In WebKit the edge moves up to 58 px a frame (384, 360, 313, 255, 212 ...), and four rows go from mostly inside to all or nearly all outside in one frame: Johnston County 100 % to 9 % (frame 3), Chapel Hill 100 % to 0 (frame 4), Orange County 76 % to 0 (frame 5), Wakefield Elementary 79 % to 0 (frame 6) (`webkit-light.json`). That wipe is eased, so it does not block on its own; the cure below covers it too.
   - v11.2.1 cuts all seven rows in the first frame, in both modes, since reka unmounts them.
   - The README ("Under Reduce Motion ... a row that arrives or leaves fades"), the CHANGELOG ("a row or the empty row that arrives or leaves fades") and the atlas note ("rows that arrive or leave fade where they stand") say otherwise. A palette's list shrinks on almost every query that narrows it, so under Reduce Motion most leaving rows are cut, as on v11.2.1.
   - Cause: `motion.ts` eases the list's block size only when `travel` is true; under Reduce Motion the list takes its new height at once, and the lifted rows sit inside its clip.
   - Cure: hold the list's block size at its old height until the leaving fades end, then let it close (nothing is drawn by then in the space it gives up), or keep the leaving rows outside the list's clip. Under Reduce Motion this is the blocking half; at full motion the same hold lets the leaving rows fade before the edge reaches them. Add a unit witness for the held height, and re-read `shrink` in both engines, light and Reduce Motion.

Both cures make the README, CHANGELOG and SITES lines true as written. If the lane narrows a claim instead, the README, `CHANGELOG-11.3.0.md`, the CHANGELOG row and the SITES notes change with it.

### Held

- The re-cut: 19 rows apply to v11.2.1 with plain `git am`; `cure.patch` is their diff.
- The gates on the cure (`readings/critic-r3/gates.sh`, one heavy run each): the library build emits `dot-ring.js`, `alert.js`, `skeleton.js` and `accordion.js`; a fresh `dist-demo/` measures 58 eager files and 508,372 B, 556 B under the new 497 KiB ceiling, as LANDING says (`boot-cure.txt`); the full suite with the eight docs files CI checks out passes 375 files, 3,236 tests, 5 expected fail, 1 skipped (`vitest-full-cure.txt`); `vue-tsc` exits 0 on src and, after the library build, on tests (`typecheck-cure.txt`); `regen-exports` reproduces exactly (`regen-exports.txt`).
- M-17 (`card`): `corner="room"` paints 24 px on small and medium Cards, floating and resting, at 1440 and 390, and a box inside that reads the relay takes `--radius-ctx` less the Card's pad (12 and 16 px at 1440, 16 and 20 px at 390). v11.2.1: 16 px. Playwright WebKit reads the same numbers (`webkit-light.json`).
- The round-2 items: the lane's own readings in `readings/r3/` show no opaque jump in `rmReorder`, no `CSSTransition` cancelled in `hlSnap`, and daraksha's rows ranked on their element seams in both engines; the witnesses for each fail on round 2's code and pass on the cure, and I re-ran them on the cure. My `plateLive` shows the scrim's own cross-fade still holds (13 to 27 frames in Chromium, 21 to 22 in WebKit, Reduce Motion too).
- Semver: every new public name is one the brief or the routed items book (the scrim weight and `DialogScrim`, `data-scrim`, `ariaLabel`, `collisionPadding`, `reference`, `unpainted` and `data-unpainted`, `data-dock-reserve`, `--type-card-title`, `corner` and `CardCorner`, `DotRing` and the four doors, `#count` and `--pager-text-ink`, `leave-finished` on CommandDialog with its two types, `fuzzyMatch` with `textIndices` and `typeIndices`, and `::highlight(glass-command-match)`). Nothing is removed; `data-reserve` is deprecated to 12.0.0.
- Consumers at origin/master: no site passes `aria-label` or `scrim` on a DialogContent, SheetContent or CommandDialog; only fourier (`ignore-filter`) and daraksha's contents palette use Command; no listed site uses the dock's search. daraksha's change is in its note.
- The register lint finds nothing in SITES, LANDING, ROOT or `CHANGELOG-11.3.0.md`, and no internal id appears in the cure's added src lines.
- Stacking (`lanes.txt`, a scratch index over v11.2.1 and over the cure): run-centre-1121 applies over both. t17-1130 applies over neither (it is cut on round 2's stack), as LANDING says.

### Notes

- **T-30's browser cell cannot bite.** On v11.2.1 a `reference` passed to TooltipContent already reaches reka's Popper as an attribute, and `tipRef` reads the same box on both builds, in both engines (246 to 354 by 359 to 396, centred on x 300). The row declares and documents the prop, and its unit witness bites on the declaration. That is the whole change, and the CHANGELOG line reads as if the placement were new.
- **`aria-label` beside a `DialogTitle`.** On v11.2.1 a DialogContent with both carries the attribute and renders one title. On the cure the attribute becomes `ariaLabel`, and the content renders two `h2` elements with reka's one title id, the screen-reader one first (`unit/title.test.ts`). No consumer does this at origin/master, and the README says to render one or the other. A dev warning would make the misuse loud.
- **A row whose label changes in place is matched on its first label** (`unit/adversarial.test.ts`): typed "zeta", a row whose label then changes from "Alpha" to "Zeta" stays hidden. v11.2.1 does the same (reka's filter keeps the text it registered), so it is not new. The cure keeps every row mounted, so it could re-read: `CommandItem` reads its text in `onUpdated`, which does not run when only the slot's text changes. A theme row whose label flips with the theme is the plain case.
- **`fuzzyMatch` and a letter whose lower case is longer.** `fuzzyMatch("bul", "İstanbul")` is null on the cure; v11.2.1's matcher returns [5, 6, 7]. The matcher lowercases the text, "İ" lowercases to two code units, and the start loop's bound uses the original length. Rare (Turkish names), but the function is now public.
- **daraksha's 115-row palette, per keystroke** (`daraPerf`, time to the next frame over "a", "al", "al-", "al-k" and back): Chromium 7.2 to 18.2 ms on the cure, 3.1 to 8.2 ms on v11.2.1; Playwright WebKit 33 to 62 ms on the cure, 10 to 33 ms on v11.2.1. About twice v11.2.1's cost a keystroke in both engines. The 400-row cost stands as LANDING records it.
- **`scrim="strong"` on a non-modal Dialog** firms the light plate though no scrim sits behind it; the README says a non-modal surface has no scrim.
- **DotRing wrapped directly, under Reduce Motion,** leaves in one frame (`transition: none`), as the wrapped-row arm already did on v11.2.1. Not new, but a public door now carries it.
- **The boot ceiling when t17-1130 lands.** This cure leaves 556 B under 497 KiB. If t17-1130's rows add eager bytes past that, the release cut rebinds once more; LANDING already gives the cut that job.

### Machine events

- No run was refused. Zone about 518,000 elements; free disk 53 GB at the start, 42 GB at 19:29.
- WebKit: queued at 19:17:05; I stopped that wait at 19:23:13, still waiting for the lock, so it would not overlap the gates (one heavy run at a time); requeued at 19:26:19; lock taken at 19:29:15; exit 0 at 19:30:21 (`webkit.log`).
- My tree `trees/c3` (42 MB: the archive, its builds and the two witness pages) is deleted, logged in DELETED.tsv. `setup.sh` and `build.sh` rebuild it.

## Round 4 (2026-12-07 20:59, critic seat, claude-opus-5-5)

**Verdict: does not hold.** Round 3's two items are cured, in both engines, light and dark, with and without Reduce Motion, and the gates pass. Two items this round's cures add block:
- a scheme flipped from dark to light under an open light glass Sheet takes the Sheet's muted lines to fully transparent in the first frame, and they fade back in over 9 to 24 frames; v11.2.1 switches them to the light ink in the first frame;
- the Dialog README, the CHANGELOG and value.js's note say a dev build warns when `aria-label` sits beside a `DialogTitle`, but the library build every site installs drops the warning, so no site's dev build can show it.

### The base and the tree

- v11.2.1 is `fd26daf23`; master and release/11.2.1 equal it outside docs/. No 11.3.0 branch exists, so the base is v11.2.1, as LANDING says.
- My tree was `trees/c4`: a git archive of v11.2.1 with docs/ left out (1,709 files), tagged `v1121`; branch `c4-rows`, the 19 row patches applied with plain `git am`; branch `c3-rows`, round 3's 19 rows read from the record at `76f8d099e`, for the round's delta. Script: `readings/critic-r4/setup.sh`.
- All 19 rows apply in order. `git diff v1121 c4-rows` equals `cure.patch` byte for byte. Every sum in `rows/SHA256SUMS` and LANDING matches its file.
- The rows whose content changed since round 3 are 05, 14, 15, 17 and 18, as LANDING says.
- On a scratch index over v11.2.1: the ten rows LANDING calls alone apply alone; 05 on 01 and 02, 14 on 01, 02 and 05, 17 on 01, 02, 05 and 16, and 11 on its stack all apply. run-centre-1121's patch applies over v11.2.1 and over the cure.

### What I ran

Unit (vitest `--maxWorkers=2`, each a guarded light run; `readings/critic-r4/witness.sh`):
- The four test files this round changes, with src/ and demo/ at round 3's rows: 8 of 42 tests fail, the eight LANDING names. On the cure: 42 of 42 pass.
- `unit/fold.test.ts`, my reads of case folding, on v11.2.1 and the cure (`fold-base.txt`, `fold-cure.txt`).

Browser (`readings/critic-r4/probe.mjs`; my mounts in `readings/critic-r4/mounts/`; pages built by `readings/critic-r4/build.sh` from the lane's `tools/w` over v11.2.1 (`w-base`), round 3's rows (`w-r3`) and the cure (`w-cure`)):
- Served by a Playwright route, no server. One browser per run, a context per cell, each closed in `finally`.
- Chromium 149 headless shell: the four modes (light, dark, each with and without Reduce Motion) in one guarded run, then one guarded run for the plate's series and the flip cell. Playwright WebKit: the four modes in one guarded run under `guarded --exclusive webkit` (`runs.sh`). 60 frames a case, 75 for the typed runs, 40 for the flip.
- Cells:
  - `plate`: an open light glass plate moved between `default` and `strong`, both ways, per frame: `--glass-level`, the fill, the muted line's ink and the scrim's fill. Five plates: the round-3 critic's live Dialog and right Sheet (`ylive`), the lane's motion-off pair (`zlive`), and a detented bottom Sheet (`qdet`), which LANDING lists as not run in a browser.
  - `shrink`: eight rows, "durham" leaves one. `fast`: "w", then "wakef" 120 ms later, a second narrowing key inside the hold. `back`: "durham", then the query cleared 120 ms later. Per frame: each row's opacity and the share of it inside the list, and the list's height; a row is cut when it goes from seen to unseen in one frame, and clipped in a frame where it is drawn with less of it inside the list than before the first key.
  - `flip`: the scheme flipped under an open plate (the `dark` class and `color-scheme`, as glass's `toggleDark` does by default, with no `no-transition` class), per frame: the muted line's ink, the fill and the level. Light glass right Sheet at `default` and `strong`, dark to light and light to dark; light glass Dialog, dark to light; the detented `qdet`; and `qnon`, a non-modal detented bottom Sheet, the shape of keyframes.js's phone controls pane.

Gates (`readings/critic-r4/gates.sh`, one guarded heavy run at a time): the library build and a read of the dev warning in it, the demo build and its eager graph, the full suite with the eight docs files CI checks out, `vue-tsc` on tests, then `regen-exports` read-only.

### Round 3's items

1. **M-20, the plate under a live weight: cured.**
   - On the cure, in all 40 light cases (five plates, both ways, Chromium and WebKit, with and without Reduce Motion) no leg lands in frame 1, and the level's largest one-frame step falls in the scrim's frame at the same share of its change. On round 3, all 40 cases land a leg in frame 1.
   - Chromium, the cure, at full motion: the Dialog's level runs f2 or f3 to f13 or f14; the right Sheet's level f2 to f23 or f25, its muted ink f4 to f20 or f22; the detented Sheet's level f2 to f9, its muted ink f3 to f8 or f9; the scrim over the same frames. Under Reduce Motion the same within a frame or two.
   - WebKit, the cure: every plate's level and fill over f1 or f2 to f20 to f22, the Sheet's muted ink f3 to f17 to f19, the scrim over the same frames, with and without Reduce Motion.
   - Dark, both engines, with and without Reduce Motion: the plate holds still at every weight (its rules are light only) and the scrim cross-fades over 11 to 26 frames.
   - The plate's `transition-property` reads as LANDING says: the plate's three legs while a spring drives it; the floating rung's three and the plate's three with motion off and on a detented Sheet; under Reduce Motion the plate's three on every path.
   - The motion-off Dialog's fill shows a large one-frame step in my summary at its last frame on round 3 and the cure alike. The raw series show the computed colour switching from `oklab()` while it moves to `color(srgb)` at rest; the values tween with the level and land with the scrim.

2. **G-CH-2, the list's size while rows leave: cured.**
   - `shrink`, the cure: Chromium holds 384 px until it first moves at f39 (light) or f40 (dark) and glides on, or takes 106 px at f39 under Reduce Motion; WebKit first moves at f20 (light) or f19 (dark) and is at rest by f39 or f38, or takes 106 px at f20 or f19 under Reduce Motion. No row is cut and no frame is clipped, in any of the eight engine and mode pairs.
   - Round 3, the same cell in my count (a clipped frame per row per frame): 211 to 259 clipped frames in Chromium and 105 to 133 in WebKit, and 6 cut rows in each engine under Reduce Motion. v11.2.1: 106 px in frame 1 and 7 cut rows in every mode.
   - `fast`, the cure: the second key's leaves extend the hold (Chromium first moves at f40 to f42, WebKit at f20 or f21), then the list goes to 194 px. No row is cut and no frame is clipped in any pair; at full motion no one-frame step is larger than the glide's own (23 to 39 px), and under Reduce Motion the list takes its size in one step at the hold's end. Round 3: up to 4 cut rows and 21 to 93 clipped frames.
   - `back`, the cure: the list holds 384 px and never moves, and no row is cut or clipped. Round 3: 3 to 6 cut rows and 49 to 123 clipped frames. So a query typed inside the hold reads the held size, as LANDING says.

### Blocking

1. **M-20's ink carriers: a scheme flipped to light under an open light glass Sheet blanks its muted lines.**
   - Cell `flip`. Chromium, the cure, dark to light: the right Sheet's muted line goes from `rgb(195, 185, 172)` to `rgba(0, 0, 0, 0)` in frame 1, is under half its alpha for 9 or 10 frames and settles at f23 or f24 (`chromium-light-2.json`, `chromium-flip-rm-2.json`). The detented Sheet and the non-modal detented Sheet: alpha 0 in frame 1, under half for 5 frames, settled at f9 or f10. The same at `strong`, and under Reduce Motion.
   - Playwright WebKit, the cure: alpha 0 in frame 1, under half for 7 or 8 frames, settled at f19 to f21, on all four Sheets, with and without Reduce Motion (`webkit-light.json`, `webkit-light-rm.json`).
   - v11.2.1 and round 3, the same scene in both engines: the muted line takes `rgb(112, 89, 66)` in frame 1, and its alpha never leaves 1. Light to dark reads the same on all three builds (the dark ink in frame 1), and so does the Dialog, whose muted ink is not carried.
   - Cause: `--_plate-muted` and `--_plate-muted-strong` are registered `<color>` with `initial-value: transparent`, and the only rules that give them a value are scoped `:not(.dark *)`. In dark they rest at `transparent`. On the flip they become the light inks, and the plate's transition list (inline `PLATE_FADE`, the detented and motion-off rule, the Reduce Motion carve) tweens them from `transparent`, so the muted lines vanish and fade back.
   - The scene is on a site today: keyframes.js's phone controls pane is a non-modal, detented, glass `SheetContent`, and its dock's `DarkModeToggle` stays live beside it. `toggleDark` adds no `no-transition` class unless a site asks for it.
   - Cure: give the carriers a value in every scheme, for example by setting `--_plate-muted` and `--_plate-muted-strong` to the on-glass inks on `:where([data-slot="sheet-content"][data-surface="glass"])` with no scheme scope, and keeping the light-only rules that point `--muted-foreground` at them and that seat `strong`. A flip to light then tweens from the dark ink to the light one. Witness: the `flip` cell in both engines, with and without Reduce Motion, with no frame where the muted line's alpha falls under its resting alpha; and a unit witness that the carriers' declaration is not scoped to light.

2. **M-19's dev warning never reaches a site.**
   - `warnTitleBeside` runs inside `if (import.meta.env.DEV)`. A Vite library build replaces `import.meta.env.*` statically, so glass-ui's own `vite build` drops the branch.
   - My library build of the cure: the warning's text is in `src/components/_shared/overlay/title.ts` and in no file of `dist/` (`dist-warning.txt`). The lane's own build (`trees/r1/dist`) reads the same.
   - Every site installs that `dist/`: the package's exports name `./dist/*.js` only, with no `development` condition, and value.js's `vite.config.ts` says it resolves glass-ui from its published `dist/` in every mode.
   - So these claims do not hold for any site: the Dialog README ("given both, the surface has two titles under one id, and the dev build warns"), the CHANGELOG ("Given beside a `DialogTitle`, the dev build warns"), and value.js's note in SITES ("a dev build says so in the console"). The unit witness passes because vitest runs the source with `DEV` true.
   - Cure: either a gate that survives the library build, so a site's own bundler decides (for example `process.env.NODE_ENV !== "production"`, which Vite's library mode leaves in place), read in `dist/` after the build; or no claim of a warning in the README, the CHANGELOG, value.js's note and LANDING.

### Held

- The unit witnesses: 8 of 42 fail on round 3's code, the 8 LANDING names, and all 42 pass on the cure.
- `foldCase`: "İstanbul İzmir" queried "izmir" marks 9 to 13 on the cure, the letters of "İzmir"; v11.2.1 marks 12 to 15 and 0, one place off. "istanbul" marks 0 to 7 on the cure, 0 and 2 to 8 on v11.2.1.
- `PLATE_FADE` is on no public door (`sheet/index.ts` names the four motion exports it named before), and `regen-exports` reproduces exactly (`regen-exports.txt`). This round adds no public name.
- The non-modal content carries no `data-scrim`, so `strong` does not firm a plate with no scrim behind it, as the README and CHANGELOG now say.
- The hidden title is reka's own `DialogTitle` with no `data-slot`, so `ariaLabel` alone draws no warning, as the witness reads.
- The gates on the cure: the library build emits `dot-ring.js`, `alert.js`, `skeleton.js` and `accordion.js`; a fresh `dist-demo/` measures 58 eager files and 508,444 B, as LANDING says (`boot-cure.txt`); the full suite with the eight docs files CI checks out passes 375 files, 3,243 tests, 5 expected fail, 1 skipped (`vitest-full-cure.txt`); `vue-tsc` on tests exits 0 (`typecheck-cure.txt`).
- The register lint finds nothing in this round's SITES, LANDING, ROOT and `CHANGELOG-11.3.0.md`, and no row id appears in any line `cure.patch` adds.

### Notes

- **The list's comment under Reduce Motion.** `motion.ts` says of the list's size "One that grows eases at once". Under Reduce Motion a list that grows takes its new size at once, as the README says. A word for the cure that follows.
- **Under Reduce Motion a shrinking list's last step is one frame**, after the hold, where nothing is drawn; a CommandDialog's plate follows it. v11.2.1 takes the whole change in frame 1, so this is a note for 11.3.0's cut.
- **v11.2.1's Button warning has the same gate.** `<Button> was given ...` sits in `if (import.meta.env.DEV)` and is in no file of the published `dist/` (value.js's installed 10.1.3 and this build). Its comment calls it loud for a site pinned two majors back. A note for 11.3.0's cut, with the cure above if the lane takes the first form.
- **Final sigma beside a dotted capital I.** `foldCase` lowers such a text one character at a time, so "ΟΔΟΣ" in "İ ΟΔΟΣ" folds to "οδοσ" and the query "οδος" does not find it. v11.2.1's matcher finds neither "İ ΟΔΟΣ" nor "ΟΔΟΣ", and the cure finds "ΟΔΟΣ", so it is not a regression.

### Machine events

- No run was refused. The zone stood near 519,000 elements; free disk 78 GB at the start, 83 GB at 20:42.
- Chromium: the first try at 20:26:33 did not start (an empty array under `set -u` in bash 3.2); the script was fixed and the four modes ran 20:26:37 to 20:30:39. Its exit line was lost to `grep -v`'s status under `pipefail`; fixed. The flip run 20:33:38 to 20:34:36 and the plate and flip run 20:36:14 to 20:38:28, each exit 0.
- WebKit: queued at 20:30:53; I stopped that wait at 20:33:03, still waiting for the lock, to add cells and keep one heavy run at a time; requeued at 20:38:48; lock taken at 20:48:42; exit 0 at 20:55:19 (`runs.log`).
- The gates ran 20:55:29 to 20:58:17, exit 0.
- My tree `trees/c4` (44 MB: the archive, its builds and the three witness pages) is deleted, logged in DELETED.tsv. `setup.sh` and `build.sh` rebuild it. No process from this seat remains.
