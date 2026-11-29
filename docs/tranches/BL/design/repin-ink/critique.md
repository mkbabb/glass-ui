# repin-ink: critique

## Round 1 (2026-11-29, independent critic)

**Verdict: holds after fixes, one blocking.** The Select's ink, the reduced-motion fades, the chevrons and the Configurator layer read RED on v11.1.1 and GREEN on the cure, in Chromium and Playwright WebKit, light and dark. My figures reproduce the seat's to the hundredth. The tooltip claim and the budget claim hold. The block is on the firm plate's other surface. The dock's menu at 390 wears `data-plate="firm"` too, and two of its inks read under 4.5:1 on the cure: the muted label in dark, and the shortcut in both schemes. Item 1 asks for every ink on the firm plate. The record measured only the Select.

### How it was read

- **Trees.** Each is a `git archive` of `v11.1.1` without `docs/`, made its own git root, with `node_modules` linked to the main checkout:
  - `trees/critic-r1`: the cure alone, for the unit suite;
  - `trees/critic-r1-base`: colormix;
  - `trees/critic-r1-cure`: colormix and the cure;
  - `trees/critic-r1-apply`: the apply checks, re-seeded for each case.
  WebKit aborts on v11.1.1 without colormix, as ROOT says. My `src` in base and cure matches the seat's `base-wk` and `cure-wk` file for file.
- **Witness.** I wrote my own page and probe: `record/critic-r1/app/Page.vue`, `probe.mjs` and `build-tree.sh`. Each tree's demo was built through the guard. Each probe serves the dist from inside its guarded call, launches one browser per run and opens one context per cell, and closes all of them in `finally`. WebKit ran under `--exclusive webkit`. The cells:
  - the seat's Select at 390;
  - a dock's DropdownMenu at 390, which is the other firm surface: a label, four rows, a shortcut on each row;
  - tw-animate: keyframes' exact timeline-host classes (`animate-in fade-in slide-in-from-right-2 duration-fast`), a zoom, a spin, a reka-style `data-[state]` pair, and a spinner that also carries a state variant;
  - the three chevrons, each with an interrupt (reversed 50 ms in);
  - a Configurator layer with a line under it, opened, closed and interrupted from each end, and again with overflow's `minmax(0, 1fr)` / `minmax(0, 0fr)` rows;
  - a tooltip on hover with a 700 ms delay, and on focus.
- **Pages.** Ink ran over colour's two pages, the two spec pages, black, white, `#00f` and `#ff0`, and under `prefers-contrast: more` (WebKit: dark, light, black, white and `#ff0`). Readings are in `record/critic-r1/*.jsonl`.
- **Also read.**
  - The full unit suite on the cure.
  - The `tsconfig.test.json` half of the typecheck, on base and cure.
  - The apply checks, beside every sibling and on release/11.1.2's head.
  - The seat's budget attribution files and the built glass dist they came from.
  - The consumers, each from its origin/master. For colour I also read origin/c62g, its 11.1.1 repin branch.

### Blocking

**B1. The dock's menu on the firm plate holds two inks under 4.5:1.** `DropdownMenuContent` wears `data-plate="firm"` below 30rem in a dock (the attribute was read on every cell). On the cure:

| Ink | Chromium | WebKit | v11.1.1 |
|---|---|---|---|
| `.menu__label` (`--muted-foreground`), dark, white page | **4.35** | **4.34** | 3.28 / 3.27 |
| the same, dark, `#ff0` page | 4.53 | 4.51 | 3.42 / 3.40 |
| `.menu__shortcut` (opacity 0.6), light, every page | **3.17 to 4.29** | **3.17 to 4.29** | the same |
| the same, dark, light / white / spec-dark / `#ff0` | **3.17 / 2.94 / 3.22 / 3.00** | **3.16 / 2.93 / n.r. / 2.99** | the same |
| the same, light, `prefers-contrast: more` | 4.14 to 4.42 | n.r. | the same |
| menu row names | 5.10 or more | 5.09 or more | the same |

(n.r.: not run in that engine.)

- The label lifts, but the dark mix (25 %) was set against the Select's ground. The menu's plate composites brighter over a white page, so the label falls short by 0.15.
- The shortcut does not move: it is the row's ink at opacity 0.6, which no muted seat reaches. keyframes' dock menu carries one (the `?` hint).
- The new comment in `surface-axis.css` says the plate holds "its rows and their muted lines at 4.5:1". These two lines read under it.
- **Fix, at the root.**
  - The shortcut takes the muted ink at full opacity, not an alpha over the row's ink. Colour retired the same alpha for its captions.
  - The dark arm is set against the brighter of the two firm grounds, with the same margin the light arm keeps.
  - The witness reads the menu's label and shortcut beside the Select's description.

### Should fix (not blocking)

1. **A third shared hunk: specular, `DockTrigger.vue`.** Specular is an 11.1.2 lane (release train rows 41 to 43). Its patch deletes `import { vSpecular } …` at the line where this patch adds the `DisclosureChevron` import. `git apply -3` leaves a two-line conflict either way. It resolves by keeping the `DisclosureChevron` import and dropping `vSpecular`. Both patches' `btn.css` hunks merge clean. ROOT's table should name it.
2. **On release/11.1.2's head (`5269259a0`) the patch fails at shared hunk 1.** Overflow has already landed there. The hand merge ROOT gives is right. I filmed the merged form: in both engines the overflow rows were rewritten on each write, and the reduced rule holds. The body fades over 115 to 126 ms. Closing, the row holds 455 px until the fade ends, with no frame where a visible body jumps. That closes ROOT's "a film of the overflow-merged Configurator layer".
3. **The `[class*=":animate-in"]` and `[class*=":animate-out"]` arms reach animations that are not tw-animate's.** They match on the class text whether the variant is active or not. An element that runs `animate-spin` and also carries `data-[state=open]:animate-in` turns once in 150 ms under reduced motion on the cure, in both engines (sampled 20° to -123° in Chromium, 22° to 0° in WebKit). v11.1.1 holds it still (0.01 ms). No consumer pairs the two today (origin/master of value.js, keyframes, fourier, daraksha and atlas). Keying the arms on the active state would close it: `[data-state="open"][class*="open]:animate-in"]` and `[data-state="closed"][class*="closed]:animate-out"]`, the reka pattern.
4. **The firm plate's mix takes two host-settable tokens as its arms.** `color-mix(in oklab, var(--foreground) 45%, var(--on-glass-muted-strong))`. Release train row 2 books the rule "no glass mix takes two host-settable tokens as both arms" for 11.1.2. Colour sets `--on-glass-muted-strong` to a mix on `.pane-wrapper`, `.glass-floating` and its modal. If a host also set `--foreground` to a mix above a firm plate, Playwright WebKit 26.5 would abort the page. No path reaches it today: the firm plates portal to `body`, and colour's c62g skips the firm plate. The colour-mix gate passes because it reads glass's own producers. B1 retunes this seat anyway. A seated pair of plain values, light and dark, as `on-glass-fg.css` writes its rungs, would meet the rule and drop the mix.
5. **SITES, fourier: S8 is not mentioned.** The brief named fourier S8. On the cure, ContourSettings' Advanced chevron (`transition-transform rotate-90`) still flips in one frame under reduced motion, because glass's layer still zeroes a utility's transition. CoefficientsSpectrum still swaps its glyph at every setting. `DisclosureChevron` is not exported, and exporting it is API for the minor. The note should say what S8 sees on 11.1.2, and that the site's own pair, as in its S1 repair, is the way for now.
6. **SITES, small corrections.**
   - Colour: "The lowest reading anywhere is 4.64:1 … In dark over a white page it is 4.53:1." The lowest is 4.53.
   - Colour: "Your floating ink pair already skips the firm plate" holds on c62g (`.glass-floating:not([data-plate="firm"])`). On master the rule is `:not([data-surface="opaque"])`, and it would cover the firm plate and outrank glass's layered seat. The note should name the branch.
   - daraksha: the 11.1.1 column (129,769 and 493,608) differs from daraksha's own reading (129,753 and 493,456) by 16 and 152 bytes. The cause is glass built from the tag rather than the npm tarball. The note should say so, or daraksha will see two figures for one version.
7. **ROOT: name the jump below the Configurator layer.** Under reduced motion the line under the layer moves 455 px in one frame on open and on close, in both engines. That is the brief's model and S2's open question, but ROOT names only the row.
8. **The new class `.disclosure-chevron` is unprefixed and already a keyframes class.** keyframes' own idiom (`demo/styles/design-idioms.css`, SpringHeatmap, StartingStyleTarget) uses the same name on lucide glyphs. Glass's reduced rule `rotate: none` now reaches them. It is harmless today, because keyframes turns them with `transform`. A glass-owned hook such as `data-slot="disclosure-chevron"` would keep the two apart.
9. **The turned face is hidden only by a stylesheet rule** (`btn.css`, `components`). A page without glass's sheet draws both faces at once. An `opacity="0"` presentation attribute on the turned path holds the rest state without the sheet, and the reduced rule still overrides it.
10. **A comment line in `surface-axis.css` was not rewrapped** (line 95, 106 characters).

### What held

- **Ink on the Select.**
  - v11.1.1: 2.44 (Chromium) and 2.42 (WebKit) in light over black; 3.47 and 3.42 in dark over white.
  - Cure, Chromium: 4.68 and 4.60, with `#00f` at 4.91 in light and `#ff0` at 4.75 in dark.
  - Cure, WebKit: 4.64 and 4.53, with `#ff0` at 4.68 in dark.
  - `prefers-contrast: more` reads 7.32 or more on the cure.
  - Row names do not move.
- **Under reduced motion**, v11.1.1 cuts every cell in one frame, and its tw-animate boxes jump 4 to 40 px. On the cure, in both schemes:
  - **tw-animate** fades in 147 to 150 ms over 18 frames in Chromium and 147 to 152 ms over 9 frames in WebKit, and moves 0 px. keyframes' host takes the 150 ms cap from `duration-fast` (200 ms).
  - **The three chevrons** hold `rotate` at 0 and cross-fade their faces: 109 to 125 ms in Chromium, 114 to 132 ms in WebKit. An interrupt turns back from where the faces stand, over 125 to 215 ms, with no single frame carrying the whole change.
  - **The Configurator layer** fades its body over 114 to 126 ms, and no frame shows a visible body jumping. A close from open, reopened 50 ms later, keeps the row and turns the body back from 0.10 (Chromium) and 0.14 (WebKit).
  - With motion on, both builds read alike, and the turned face stays at opacity 0 through every turn.
- **Tooltip.** No RED on v11.1.1.
  - The source keys the open rule and its `@starting-style` on `[data-state$="open"]`.
  - Chromium: hover (`delayed-open`) and focus (`instant-open`) paint their first frame at 0 and fade over 194 to 209 ms in 24 or 25 frames, on both builds.
  - WebKit hover: the first frame reads 0 with motion and 0.04 to 0.05 under reduced motion, then fades over 190 to 209 ms.
  - My WebKit focus cell did not open, because WebKit's Tab passes over buttons. WebKit focus stands on the seat's reading and the source.
- **Budget (read from the seat's records and the built dist, not rebuilt).**
  - The entry chunk's 29 glass modules render to identical byte counts on base and cure.
  - `dock.js` does not import `leave-finished`. `tooltip` does, and its hook uses the whole module (3,968 bytes of source).
  - The eager modules carry no `console` call and no `import.meta.env` or `NODE_ENV` branch.
  - Nothing sheds without API. The figures stand as ROOT gives them.
- **Patch compatibility.**
  - The patch applies alone, and beside colormix, phone-scroll's cure and scrim, carousel and atlas-rows in both orders.
  - Overflow (shared hunk 1) and dock-frames (shared hunk 2) behave as ROOT says. Dock-frames, then this patch with `-3`, keeps both.
  - The stack ROOT names (phone-scroll cure, colormix, dock-frames, carousel, atlas-rows, then this patch with `-3`) is clean.
  - Repin-leave has no patch at its path. Its scratch draft applies beside this one in both orders, but it does not stack after phone-scroll and carousel (`Popover.vue`), which is sibling to sibling.
- **Unit suite on the cure.** 2,436 passed and 39 failed, in 12 files.
  - Every failure names a missing `docs/` file, a missing `dist/` or `dist-demo/`, or the `@mkbabb/glass-ui/fourier-math` self-import.
  - None names a file this patch touches.
  - The base run was queued behind the heavy pool, and I stopped it before it began. So the base comparison rests on the failure messages, not on a second run.
  - The `tsconfig.test.json` typecheck reads the same two errors (the self-import) on base and cure.
- **Consumers (origin/master).**
  - fourier's glyph-size specs read `.dock-trigger > svg`. They see the same box through the new `<svg>`.
  - value.js's c40 glyph spec filters chevrons out of `svg.lucide`. The new chevron is not `.lucide`, so it drops out of that set, as before.
  - No consumer targets `lucide-chevron-down`, `.disclosure-icon` or `.configurator-layer-region` in a way the patch changes.
  - atlas sets no muted ink on a floating plate.
  - Home Assistant's frontend is not on its origin/master, and gaggle does not consume glass there.

### Not run

- daraksha's build and `check-budget.mjs`.
- A base unit run.
- WebKit focus on the tooltip.
- WebKit over the spec pages and `#00f`.
- Lint: prettier is not installed in the shared `node_modules`.
- Colour's `space-sheet.spec.ts` on colour's build.
- glass's Playwright suites.

### Trees

The permission check refused my deletion of `trees/critic-r1-apply`, so no line was written to the deletion log. I did not retry. Four trees are left for the owner to remove, about 96 MB together, all with readings taken:

- `trees/critic-r1` (27 MB)
- `trees/critic-r1-base` (20 MB)
- `trees/critic-r1-cure` (20 MB)
- `trees/critic-r1-apply` (28 MB)

## Round 2 (2026-11-29, independent critic)

**Verdict: holds after fixes, none blocking.** Every claim I could test on the patch itself reads RED on v11.1.1 and GREEN on the cure, in Chromium and Playwright WebKit, light and dark:

- the firm plate's ink;
- the tw-animate fades;
- the three chevrons;
- the Configurator layer.

The tooltip and budget claims hold as the seat states them. Round 1's block is cured: the dock menu's label and shortcut read 5.01:1 or more. The fixes I ask for are in ROOT and SITES. The shortcut change also reaches menus off the firm plate, and there it lowers three readings that the record understates or leaves out. One reduced-motion clock over 150 ms has no lane in 11.1.2.

### How it was read

- **Tree.** `trees/critic-r2`, a `git archive` of `v11.1.1` without `docs/`, was made its own git root, with `node_modules` linked to the main checkout.
  - It held two commits: v11.1.1, and the cure.
  - The cure commit's diff equals `cure.patch` byte for byte.
- **Builds.** Four demo builds ran through the guard (`record/critic-r2/build-all.sh`):
  - v11.1.1;
  - v11.1.1 with colormix, for WebKit;
  - the cure with colormix;
  - the cure alone.

  In the built cure sheet the firm plate has `--glass-level:.25`, the seat `:where([data-plate=firm]){--muted-foreground:#46372a;…}`, and the seat `:where(.dark [data-plate=firm]){--muted-foreground:var(--on-glass-muted-strong)}`. Its `.menu__shortcut` rule has no opacity. v11.1.1 has 0.35 and neither seat.
- **Witness.** I wrote my own page and probes, kept in `record/critic-r2/` (`app/Page.vue`, `ink.mjs`, `motion.mjs`, `film.py`, `table.py`).
  - Each probe serves the dist in-process, launches one browser per run, opens one context per cell, and closes them all in `finally`.
  - WebKit ran once, under `--exclusive webkit`. The lock was held by other seats for about 40 minutes first.
- **Ink.** The method is colour's: the computed ink, through its alpha and opacity chain, against the median of its row with every text transparent.
  - **Cells:**
    - the narrow Select, with a group label and a disabled row;
    - a dock's menu at 390, with a label, four shortcuts and a checkbox row;
    - the same menu outside a dock at 390;
    - the dock's menu at 1024.

    The highlighted row is read in every cell.
  - **Pages:** colour's two, black, white and glass's default, plus four the seat did not read:
    - a 12 px black-and-white checker;
    - a white-to-black ramp and its reverse, so the sheet sits over each end;
    - `#d00`.
- **Motion,** at 1280, in light and dark, under reduced and normal motion. One film per cell, sampled on every animation frame:
  - keyframes' tw-animate host classes;
  - a slide with no fade;
  - a spinner whose `data-[state=open]:animate-in` variant is active;
  - the dock select trigger's, the Accordion's and the Select trigger's chevrons;
  - a Configurator layer with a line under it;
  - a tooltip on hover (delay 400) and on focus;
  - a Dialog's scrim.
- **Also run through the guard:**
  - glass's own 11.1.1 reduced-motion suite (`release-11-1-1-reduce.spec.ts`) on the cure, in `chromium-phone` and `chromium-desktop`;
  - 30 unit files that read the changed sources, one light run each;
  - both typecheck projects;
  - the library build, and `public-surface.spec.ts` against it;
  - the apply checks, in a scratch index (`record/critic-r2/apply-check.sh`), and release/11.1.2's head the same way.
- **Read, not run:**
  - the consumers, each on its origin/master, and colour's c62g;
  - the seat's daraksha records;
  - the seat's built glass dist, for the eager graph.

### Blocking

None.

### Should fix

1. **Off the firm plate, the shortcut change lowers three readings, and the record understates them.** `.menu__shortcut` now takes the muted ink everywhere, not only on the firm plate. On a menu outside a dock at 390 and on the dock's menu at 1024, the two engines read alike to the hundredth:

   | Scheme, page | Plain rows, v11.1.1 → cure | Highlighted row, v11.1.1 → cure | Row names |
   |---|---|---|---|
   | light, colour's light page | 3.71 → 3.73 | **3.44 → 3.15** | 8.37 |
   | light, white | 4.07 → 4.62 | 3.78 → 3.86 | 10.28 |
   | dark, colour's light page | **1.35 → 1.05** | **1.61 → 1.37** | 1.63 |
   | dark, white | 1.18 → 1.18 | **1.41 → 1.12** | 1.31 |
   | dark, dark and black | 5.63 / 6.08 → 8.86 / 10.53 | | 13.78 / 16.38 |

   - ROOT says "In dark it rises by 3 to 4.5 points". That holds over dark and black pages only. Over light and white pages in dark it falls.
   - Nothing legible is lost there, since the row names read 1.31 to 1.63 on both builds. But the sentence should say where the shortcut rises.
   - ROOT gives the 3.15 without saying it is the highlighted row. The plain rows do not fall.
   - SITES tells keyframes that "the timeline's undo and redo shortcuts take the same muted ink". That menu is the desktop floating plate. In light over a cream page, its highlighted row reads 3.15 where it read 3.44. Over white it rises. The note should say both.
2. **The reveal's reduced fade has no lane.** On both builds the tooltip fades in over 191 to 200 ms (Chromium) and 183 to 200 ms (WebKit) under reduced motion. The Accordion content's reduced fade runs on `--duration-fast` (200 ms).
   - Both exceed the 150 ms the brief quotes from P6. Both predate this patch, and neither is one of the brief's three motion items.
   - ROOT names the reveal and leaves it because dock-frames edits `reveal.css`. But dock-frames' `reveal.css` hunks re-clock the fade only with motion on (`--reveal-fade-clock`), not its reduced clock, so no 11.1.2 patch carries it.
   - ROOT's Open should route both by name, to a lane or to the owner, rather than leave them open.
3. **The `sheet-animate` arm reaches no surface that was read.**
   - Dialog and Sheet pass `scrimAlpha` to `ModalOverlay` while live, so their scrims never wear `sheet-animate`. My probe found none in either build or either motion setting.
   - The seat's scrim readings (263 to 490 ms on both builds) are the spring's opacity, not this rule.
   - No consumer on origin/master uses the class.
   - The utility is exported, so keeping the arm is fine. But the new comment states a 150 ms clock that no reading backs. Either witness a `ModalOverlay` without an opacity, or say in ROOT that nothing exercised the arm.
4. **The space-sheet case assumes colour's ambient.** The spec composites over colour's published `--ink-ambient-l`. The probe takes it as the colour's own lightness: 0.35 for the light case and 0.90 for the dark. ROOT should say the figure is assumed, not read from colour's page. The run SITES asks of colour is the reading that counts.
5. **The scope line on S8.** The scope section says "S8's utility-driven chevrons follow from the layer rule".
   - They do not, and the seat is right that no layer rule can fade the turn of a single glyph.
   - ROOT and SITES say so. The scope line should be corrected, so that the 11.1.2 notes do not promise it.
6. **SITES, daraksha.** "If that menu sits on the firm plate": the clasp's menu is a `DropdownMenuContent` in a one-seat `GlassDock`, which is a dock's menu, so at 390 it is on the firm plate. Say that it is.
7. **Small corrections.**
   - The surface-axis comment and ROOT say the light arm is the strong rung "darkened from 28 % to 22 % lightness". Its saturation also moved, from 28 % to 25 %.
   - The light arm is a literal, while the dark arm reads `--on-glass-muted-strong`. A host that re-seats that rung steers the plate in dark but not in light. No host does so on the firm plate today, since colour's c62g skips it. The comment should say so, or seat both arms the same way.
   - Under reduced motion the Accordion's content pushes the line under it 40 px in one frame, on both builds and in both engines. That is the same model as the Configurator's line, which ROOT names; ROOT should name this one too.
   - A dock menu's submenu at 390 is not on the firm plate: only `DropdownMenuContent` and `SelectContent` write it. No consumer opens one. Name it for the minor.
   - A tw-animate entrance with no fade class (`animate-in slide-in-from-top-4`) appears in one frame under reduced motion on both builds, as it does with motion on. No consumer writes one. Name it for the owner's P6 ruling.

### What held

**Ink on the firm plate at 390.** The lowest muted line per scheme, with all nine of my pages included:

| | v11.1.1 Chromium | v11.1.1 WebKit | Cure Chromium | Cure WebKit |
|---|---|---|---|---|
| light, Select description | 2.44 (black) | 2.42 (black) | 5.23 (black) | 5.23 (black) |
| light, menu label | 2.60 (black) | 2.60 (black) | 5.93 (black) | 5.94 (black) |
| light, menu shortcut | 2.92 (black) | 2.92 (black) | 5.01 (black, highlighted) | 5.02 (black, highlighted) |
| dark, Select description | 3.48 (white) | 3.42 (white) | 5.22 (white) | 5.27 (white) |
| dark, menu label | 3.28 (white) | 3.27 (white) | 5.13 (white) | 5.20 (white) |
| dark, menu shortcut | 2.95 (white, checker) | 2.94 (white, checker) | 5.13 (white, checker) | 5.20 (white, checker) |
| lowest row name | 5.10 (dark, checker) | 5.09 | 6.33 (dark, checker) | 6.42 |

- **My four extra pages.** On the cure, the lowest reading over them is 5.58 in light (`#d00`, the menu's shortcut) and 5.13 in dark (the checker). Over the checker, each row's median lands on the white or the black ground, so a busy page reaches the flat extremes row by row. The cure holds there too.
- **My figures and the seat's.** I compared 120 shared cells. Mine are within 0.02 of the seat's in all but two, and those two differ by 0.06, at 7.8:1 and 8.7:1.
- **Other lines on the plate.**
  - The Select's group label is set in the row's ink and reads 9.48 or more.
  - The disabled row's description reads 2.26. WCAG exempts disabled controls.

**Under reduced motion,** v11.1.1 cuts every cell in one frame in both engines, and the tw-animate host jumps 8 px. On the cure, in both schemes:

- **tw-animate.** keyframes' host and the spinner whose variant is active fade over 140 to 142 ms in 18 frames (Chromium) and 131 to 133 ms in 9 frames (WebKit). The box does not move, and WebKit reads no translate.
- **The three chevrons** hold `rotate` at rest, and their faces cross-fade over 107 to 119 ms (Chromium) and 98 to 117 ms (WebKit).
- **The Configurator layer.**
  - Opening, the row takes its height at 29 to 36 ms (Chromium) or 60 to 61 ms (WebKit), with the body at 0. The body then fades in over 109 to 118 ms (Chromium) and 98 to 118 ms (WebKit).
  - Closing, the body reaches 0 first, and the row drops at 152 to 158 ms (Chromium) and 169 to 174 ms (WebKit), with the body at 0.
  - The line under the layer moves 380 px in one frame each way. That is the brief's model, and S2 is still open.
- **With motion on,** the cure reads as v11.1.1 does. In all 40 WebKit legs and every Chromium leg, the turned face stays at 0 while the glyph turns.

**Tooltip.** There is nothing to cure.

- v11.1.0 keys the reveal on `[data-state="open"]`, and v11.1.1 keys it on `[data-state$="open"]`. keyframes' report reads production.
- On hover and on focus, both builds paint the first frame at 0 in Chromium and at 0.03 or less in WebKit, then fade.

**Budget.** These were read, not rebuilt.

- daraksha imports none of the changed components. `DockTrigger` has its own subpath, which daraksha does not import.
- In the seat's built dist, the dock entry's closure (27 modules) and motion-core's (19 modules) do not reach `leave-finished`. The tooltip's (10 modules) does, through the tooltip, which emits it.
- The rendered module total of daraksha's entry is 670,857 bytes on both builds.
- The 955 bytes of stylesheet growth is read from the built dist, not the commented source, so the figure the orchestrator gave keyframes stands.

**Patch compatibility.** In a scratch index, every case reads as ROOT's table does:

- the patch applies alone;
- it applies clean beside colormix, phone-scroll's cure and scrim, dock-frames, carousel, atlas-rows and repin-leave, in both orders;
- overflow conflicts only in `ConfiguratorLayer.vue`, in both orders;
- specular conflicts only in `DockTrigger.vue`;
- the five-sibling stack is clean, and the six-sibling stack with overflow leaves only that hunk.

On release/11.1.2's head (`5269259a0`) the patch fails only at `ConfiguratorLayer.vue`.

**Tests on the cure.**

- glass's 11.1.1 reduced-motion suite passes in `chromium-phone` and `chromium-desktop`: 35 passed, 1 skipped.
- 28 of the 30 unit files pass. The two failures:
  - `dissolve.test.ts` fails one case, which reads a `docs/` file the archive leaves out;
  - `public-surface.spec.ts` fails 7 cases, each for want of a `dist/`. With the cure's library built, it passes 100 of 100, including the style closure, the shipped sheets and the published roster.
- Both typecheck projects exit 0 with the dist built.

**Consumers (origin/master).**

- **colour** sizes the Select caret through `.space-trigger :deep(svg)`, which still matches. Its captions read `var(--muted-foreground)`, so on c62g they take the plate's seat.
- **keyframes'** `lucide-chevron-left` assertions are its own glyphs.
- **fourier's** specs read the layer's region class, which is unchanged. No consumer spec asserts a cut under reduced motion.
- **The others.** No consumer uses a tw-animate state variant, or `sheet-animate`. No consumer turns glass's own chevrons with a rule of its own.
- **atlas's** live line pins glass 10.1.0. Home Assistant and gaggle do not depend on glass.

### Not run

- daraksha's build: the budget stands on the seat's records and the graph above.
- colour's `space-sheet.spec.ts` and plate-ink tool on colour's build.
- colour's GPU lane: colour's tool runs Chromium on Metal, and mine ran the headless shell's software lane, as the seat's did.
- glass's reduced-motion suite in WebKit.
- The full unit suite.
- Reversals mid-fade, for the chevrons and the layer. Round 1 read them on its patch. This round changed only the chevron's hook and the turned face's default, and I did not re-read them.
- `prefers-contrast: more`, reduced transparency and forced colours (the seat read more contrast).

### Trees

Mine are deleted, and each deletion is logged in the deletion log:

- `trees/critic-r2` (35 MB);
- `trees/critic-r2-out` (13 MB);
- an empty first attempt.

The seat's eight trees and round 1's four are still in `trees/`. They are not mine to remove.

An empty folder, `record/critic-r2/out`, is also left. The permission check refused its removal, and I did not retry.
