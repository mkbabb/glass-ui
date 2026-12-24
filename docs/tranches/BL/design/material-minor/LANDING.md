# LANDING · the material's values and the toggle tint (round 4 build)

Written 2026-12-24 01:18 EST by the build seat, `claude-opus-5-6`. Base: tag `v11.4.0`, commit 380ec2b57 (there is no v11.4.1 tag). `cure.patch` is the whole change over that tag; `rows/1`, `rows/2`, `rows/3` stack in that order to the same tree (`witness/rows-check.sh`: the three stacked, and `cure.patch` alone, each give the tree's own files, and row 1 passes its tests alone). No file under `src/components/dock/` is touched.

## On upkeep-minor, the one lane ahead

`cure.patch` was applied over upkeep-minor's patch (its file of 2026-12-24 00:58:17, `docs/` left out) in `trees/mm`, branch `with-upkeep`. Five files are shared: `package.json`, `README.md`, `toggle-group/styles.css`, `tokens/manifest.ts` and `tokens/scale-paper.css`. A plain `git apply` stops at `package.json:526`; `git apply --3way` takes all of it with no conflict. The tree builds and typechecks, and `verify:package` is clean. The witnesses there read as they do here: `measure.mjs`, `r3.mjs` and `r4.mjs` in Chromium, 0 fails, and `r4.mjs`'s section, dock, host and rung cells in WebKit 2311, 0 fails (`readings/*with-upkeep*`).

The landing has three things to settle, none of them paint:

1. **`npm run payload`** fails on `@mkbabb/glass-ui/dark`: 2,044 B against its bound of 1,792. The three new exports are the difference. Rebind by `node scripts/payload.mjs --bounds` on the merged build, as upkeep's LANDING says.
2. **`tests/entry-surface.spec.ts`** holds the names each entry exports to `scripts/data/surface.json`. Add `GLASS_POWER_ATTRIBUTE`, `confirmGlassPower` and `glassPowerSyncScript` to that file's `@mkbabb/glass-ui/dark`.
3. **`tests/gates/boot-graph.test.ts`**: the demo's eager graph is 566,149 B against a ceiling of 564,224. upkeep-minor alone is already over it, at 565,763 B; this lane adds 386 B and alone stays under, at 564,179 (11.4.0: 563,793; `readings/eager.txt`). It is upkeep's to settle.

With that lane landed the `.bundle-ratchet` file is gone, so the rebinding named under "Tests, types, bytes" falls away.

## What the third critic found, and the cure

Round 4 took these items and nothing else. It changes `tokens/glass.css`, `tokens/dark-arm.css`, `glass/veil.css`, one paragraph of the README and one test file; every other line of the patch is round 3's.

| finding | cause | cure | reading |
|---|---|---|---|
| B1, a dark shadow root painted nearly solid black | the section's rungs stood under `:root:not(.dark)`, and `:root` matches nothing in a shadow root | the rule is `:where(:root:not(.dark), :host) .dark`. A unit test holds the selector, and holds the section's 17 sums equal to the root's | `dark-section` in `r4.mjs`: a `.dark` section, one nested in another, one in a dark page, Home Assistant's own box (its sheet's transform, `.glass-root.dark`) and a box nested in it, eight plates each over tan, near-black and white: all 15 within 0.001 of the dark page on the patch, in Chromium and in WebKit 2311 and 2370; 11.4.0 is off on 12 of the 15. The letter says dark goes from `.14` to `.18`, and the dock from `.10` to `.14` |
| B2, a dock that carries `dark` took the ceiling | the dock's rule had no weight, and `.dark` is unlayered in `tokens/dark-arm.css`, so no layered rule could win on that element | both rules now stand together in `glass/veil.css`, in the components layer, one weight each, the dock's second. The root declares no ceiling, and the recipe reads 1 where none is set. The dock's files are not edited | `dock-dark`, a real GlassDock in six dark forms: alpha 0.14 at luminance 0 and 0.22 at 1 in each, as on a dark page (11.4.0: 0.10 and 0.18 below the root). `dark-floor`: a plate that is no dock still stops at OKLab L 0.34 over white, on a page, in a section and in a shadow root |
| B3, the low-power script does nothing in a shadow root | the mark's rules start at `:root` | Home Assistant's letter says so, and names its own `glass-solid` theme, which sets `--glass-level: 0`. The README and the CHANGELOG say it for everyone | `shadow-power`, a light shadow root: the mark changes no plate and the 16px blur stays; `--glass-level: 0` on the page paints every plate `#fef7f1`, the card, with a zero blur |
| note 1, a `--card` or a `--toggle-tint` that is a mix | WebKit is known to end a page on a mix whose two arms each hold a mix | named in the CHANGELOG with its reason and the way round it. Both cures the round allows were weighed. Registering the two colours (`--glass-veil-ink`, and a private one for the pressed item) was built and read: build 2311 stopped on the same pages (`readings/r4-webkit-2311-registered.log`), as `../mix-crash-1131/LANDING.md` had found for the dock's edge, so it was taken out. One mix level fewer is not to be had: the plate lerps from its own colour to the card by `--glass-level`, and both arms are the site's | `mix`, 46 cells on both builds in Chromium, which draws them all, and 35 of them in WebKit 2370, which draws all 35. In WebKit 2311, all 46, 11.4.0 stops on 3 and the patch on 23: every light scene whose `--card` is a mix, and a pressed item whose field fill and tint (or page ink) are both mixes. With a plain `--glass-veil-ink` beside such a card, 2311 draws all 11 scenes read (`readings/r4-webkit-2311-mix.log`) |
| note 2, a rung set at `:root` | a `.dark` section works its own rungs out | named in the CHANGELOG, with the line that reaches both | `root-rung`: `--glass-veil-dock: .5` at the root, the section's dock over white `#8b8680` on 11.4.0 and `#dedddb` here |

Ruled by the orchestrator on 2026-12-23, and so closed here: the dark content rungs over a bright ground with no luminance given stay for 12.0.0; the count budgets stay at 11.4.0's readings; `--primary` in a dark popover over white (3.84:1) goes to 12.0.0's material lane, and the CHANGELOG claims no bound for it.

## What the second critic found, and the cure (stands)

| finding | cause | cure | reading |
|---|---|---|---|
| B1, a command row's shortcut changed colour in one frame | the row re-pointed `--muted-foreground`, and a list of classes carried the tween | the row holds the ink in a registered private colour, `--_row-muted`, that tweens on the row's own clock, and what stands in the row reads it. The class list is gone, so a site's own word on a row tweens too | `row-tween`, a menu shortcut, a CommandItem's shortcut and a site's own word, light and dark, full and reduced motion: 7 to 19 colours in Chromium and 6 to 15 in WebKit wherever the ink changes (round 2's build: 2) |
| B2, two letters gave a line that did nothing | the rungs are computed at the root, so the base set on an element reaches none of them | Home Assistant's line is `--glass-veil-resting: 0.14` on `.plate`; slides' is `--glass-veil-quiet: 0.10` on `.slide.npig`, for its two Buttons, and its letter now lists what changes there. Every CSS line in the letters is painted by `letter-line`, on the site's own rule | Home Assistant `#fcfbfa` to `#a77d54`, slides `#f8ebd7` to `#b18555`, speedtest `#f3e7dd` to `#926436`: each the colour 11.4.0 paints, in both engines |
| B3, a Select and an Input parted on a host with its own field fill | `--control-surface-bg` was given its value at the root and in `.dark` | glass gives it no value; the trigger, the toggle item and the pill read `var(--control-surface-bg, var(--input-on-glass))` themselves. A site's `--control-surface-bg` still replaces it | `one-field`, scene `host`: 0 apart on four grounds, words equal; a set `--control-surface-bg` paints on both |
| B4, the value.js letter | it said the light part needs nothing | the letter opens with `PRODUCER_VEIL`, in the same commit as the version. I ran val-431's `ink.ts` with the three changes: over grounds at L 0.2, 0.45 and 0.8 it picks L 0.216, where the old copy picks 0.66, 0.88 and 0.216 | in the letter |
| B5, "over any ground" was not true of the red and the primary | the bound was solved for the muted ink alone | in dark, plates at the bound lift the error red, in its own hue, to L 0.80 and a highlighted row's to L 0.87; a pressed row under Reduce Motion takes the row's ink. README, the CHANGELOG and Gregg's letter name the inks the bound holds, and say `--primary` is not one | `overlay-red`, `row-red` below. `--primary` in a dark popover: 3.84 over white, 4.77 and up on the other grounds, in both engines |
| B6, a base of 1 gave see-through menus | the chrome rungs and the overlay plates stop at a fixed bound | the bound rises with the base: `max(0.892, 1 - 4 * (1 - base))` in light, `max(0.77, base)` in dark | `solid-base`: popover, Select, hint, menu, dialog and the rungs paint one colour over white and over black, the same as 11.4.0. The CHANGELOG now names the chassis rung, `--control-checked-bg` and `--dock-layer-switcher-active` |

The critic's notes. **1:** a `.dark` section in a light page is not hypothetical: slides puts `dark` on its dock over a dark slide (`src/deck/DeckView.vue:146`, npig), and that dock would have turned nearly solid black. The rungs and the plate colours are now worked out again on such a section, so it paints as the dark page does (`dark-section`, 0 apart). **2:** a press under Reduce Motion still takes the amber whatever a site gives `--menu-row-bg`, as 11.4.0 did; sci-report's value is opaque, so doubling it would show no press. Left. **3:** the CHANGELOG states the lightness bounds on an untinted item. **4:** the parkway letter is right now. **5:** both are ruled, above.

`--control-surface-bg` keeps its name and its meaning as the hook. Read bare, with no fallback, it now gives nothing; no site at the refs reads it (atlas, sci-report, the wedding site and speedtest set it), and the CHANGELOG gives the fallback.

## What the first critic found, and the cure (stands)

| finding | cause | cure | reading |
|---|---|---|---|
| B1, a tinted toggle's words under 4.5:1 | a lightness clamp alone: a saturated colour leaves sRGB near either end and reads off its OKLCH lightness | lightness and chroma are bounded together: at most L 0.36 and C 0.14 in light, at least L 0.90 and at most C 0.10 in dark, and L 0.94, C 0.08 seated in dark, where the fill is 15% (19% hovered). The rim takes a darker ink in light (L 0.27), so it reads 3:1. `material-bound.test.ts` solves the words over 216 tints on the hovered fill | `tint-any`: ten tints and none, at rest and hovered, on the page and seated over six grounds. Lowest words 4.95:1 in Chromium and 4.90:1 in WebKit, both on the item with no tint, seated in dark over white, hovered. Lowest rim 3.09:1 |
| B2, fourier's pressed chips lost their words in dark | the pressed fill had moved to the image layer, over a site's own colour | the fill is the background colour again, mixed over the field fill, and the hover steps that same colour, so a site's `background-color` replaces both | `site-pressed-fill`, fourier's rule verbatim, three hues: in dark 5.15, 5.37 and 5.03:1 at rest (11.4.0: 5.06, 5.32, 4.94) and 4.98, 5.19 and 4.85 hovered (4.95, 5.20, 4.84); in light 5.56:1 and up (3.29 and up) |
| B3, a wrapper's fill ignored in light, and one destructive Button | the tan sat in `--glass-capsule-fill`, the host's hook; the tone replaced the only difference between the two plates | the tan is `--_glass-capsule-own`, read inside `--glass-capsule-rest` after the hook. The primary destructive plate takes 1.8 times the tone in light | `host-fill`: `#2244cc` paints in both themes. `tones-apart`: `#ecb4a9` and `#f5d1c8`, 0.075 apart in OKLab (0.032 on 11.4.0); the neutral pair is 0.085 apart (0.035). Words on all four read 6.7:1 and up in light, pressed too |
| B4, quieter words on a highlighted row | the amber wash spends the margin the bound was solved for | a highlighted, open, focused, hovered or current row takes the strong rung for `--muted-foreground`, and the row's own ink while pressed under Reduce Motion. The firm plate (a Select's sheet on a phone) now stands at the bound too, which its pressed row needed | `row-quiet-words`: a shortcut and a described option, highlighted and pressed. Lowest 4.78:1 in Chromium, 4.76:1 in WebKit (dark, a Select over white, pressed) |
| B5, names | two tokens went public unnamed, and `--button-hover-veil` was gone | the two are private, `--_glass-plate-ceiling` and `--_glass-veil-floor`. `--button-hover-veil` is back and adds to a light plate's alpha on hover and on a Reduce Motion press, as before; dark ignores it, as before. Its default is `0` | `hover-veil` |

**Every site's pressed rule, re-read for B2** at the newest refs on 2026-12-23. fourier `web/src/style.css:394-400` (f62g): background colour, pressed and hovered, replaces the fill. The wedding site `src/styles.css:2630-2660` and `RsvpForm.vue:295-311` (notes-1223, refine): background colour, replaces the fill, as on 11.4.0. slides `CodedTurnBank.vue:161-175` (npig), atlas `containers.css:127` (u/o95-r12-atlas) and keyframes.js `EasingCatalogue.vue:1344` (kf662): the `background` shorthand, which clears both layers. value.js, sci-report, gaggle, speedtest, parkway and the Parkway lab deck set no fill on a pressed item. Home Assistant and daraksha use no ToggleGroupItem.

## What changed, by row

**F-19 / W-0.1 (`rows/1-material-values.patch`).**

| part | 11.4.0 | here |
|---|---|---|
| the light veil recut | painted a dark ink | paints the card; the least alpha is a new token, `--glass-bound` |
| Select and Input on one field surface | two composites | one background colour and one edge; states are an ink wash over it |
| the menu's selected row | the quiet plate's colour | an amber tint, both themes |
| the light rungs and their bound | `base ± n·step` | content rungs the same sums; chrome rungs capped at the bound. A site that sets only a thin base keeps today's five rungs (tested) |
| the dark resting rung's plate floor | +2 steps, then stops | the alpha that keeps the plate's tone under a private ceiling where `--glass-backdrop-luma` is given. A dock keeps the old clamp |
| the seam flip | the field capped near L 0.55 | follows from the floor: words and L hold over white. value.js runs its own seeds |
| SelectContent's alpha, `.glass-overlay-plate` | overlay `.22`/`.26`, floating `.18`/`.22` | the bound, `.892`/`.77` |
| text floors, fourier's pairs | failed over mid-tone and saturated grounds | hold; `GAB-1[--tier-featured value]` 1.38 to 5.06, `GAB-1[--tier-saved value]` 2.45 to 5.02 |
| the login and `@user` pill plates | the squared plate was already met by 55c5dc48d (11.1.0) | their hover, active and press fills are ink in light. The dock's own files are unchanged |
| the under-shadow's key direction | already met: `--glass-key-direction` is `-0.375` and the cartoon casts are `-3px 3px`, one light from the upper right | no change |

Fills that read a plate's colour would have vanished when the light plate became the card, so each is drawn in ink in light: the capsule track, the dock control tokens in `tokens/sizing.css`, the configurator's preset, the Sheet's seams and halo, the focus veil's dim, the checked bit, the folio. Five more are plates that stand on the page, and are warm paper in light with their own edge: `.table-container`, a Metric cell, `.avatar__identity`, `ghost-slot` and `.input-bar`. The glass Button's hover moved from veil alpha to an ink step, and its light primary got a tan plate, because primary and secondary came out alike in the first captures.

**F-20 / W-0.2 (`rows/2-toggle-tint.patch`).** `--toggle-tint`: fill 20% (24% hovered; 15% and 19% seated in dark), rim 55%, words at the tint's hue with bounded lightness and chroma (above). The formation prototype's 60% mix read 3.6 to 3.7:1 in dark. The bounds and the fill stand in row 1 in the page's ink; row 2 lets the tint stand in for it.

**W-H.4 (`rows/3-count-boot-power.patch`).** `scripts/perf/count.mjs` with `budget.json` and `npm run perf:count`; the boot shell in `index.html`; `glassPowerSyncScript()`, `confirmGlassPower()` and `GLASS_POWER_ATTRIBUTE` on `./dark`. The low-power mark uses the opaque switch's own nine rules. The built demo's stylesheet now follows the boot shell, and `demo/main.ts` moves it back to the head before the router adds a route's stylesheet. Without that move the cascade order flipped; the count run showed it.

The wave's old ceilings were for 10.1.0's routes, and `/dock/overview` no longer exists. The budget is this build's own counts, which equal 11.4.0's on all 13 cells. On 11.4.0 and here alike, `/foundations/typography` reads 4 passes against the wave's 2.00, the open sheet 7 and the detented one 9 against 6.00. This lane neither raised nor lowered them.

**O-245.** Already met on 11.4.0, by 9aaf0a79c (the dark shadow's light halo, 10.1.5) and 697e7b750 (the light that followed the pointer, 11.1.2). No patch. The witness is therefore green on the base too: no red was shown for this row.

## Values, old and new

| token or rule | light, old | light, new | dark, old | dark, new |
|---|---|---|---|---|
| `--glass-veil-ink` | `oklch(0.28 0.035 70)` | `var(--card)` | `oklch(0.17 0.03 70)` | same |
| `--glass-veil-base` | `0.14` | `0.972` | `0.18` | same |
| `--glass-bound` | none | `0.892`, rising to 1 as the base does | none | `0.77`, or the base if higher |
| `--_glass-veil-floor`, private (a held plate) | none | the bound | none | `0` |
| `--_glass-plate-ceiling`, private | none | unset, read as `1` | none | `0.215`; `1` on a dock |
| the firm plate's rung | `.22` | `.932` | `.26` | `.77` |
| wash, quiet, resting | `.06`, `.10`, `.14` | `.892`, `.932`, `.972` | `.10`, `.14`, `.18` | same |
| floating, overlay | `.18`, `.22` | `.892`, `.932` | `.22`, `.26` | same |
| chassis, dock, crown | `.06`, `.10`, `.18` | `.892`, `.892`, `.892` | `.10`, `.14`, `.22` | same |
| dialog, sheet | `.18`, `.22` | solid, `.932` | `.22`, `.26` | same |
| menu, popover, hint | `.18` | `.892` | `.22` | `.77` |
| SelectContent | `.22` | `.892` | `.26` | `.77` |
| `--card`, `--popover` | `hsl(30 85% 96%)` | `hsl(30 85% 97%)` | `hsl(26 22% 17%)` | same |
| the fill of a Select trigger, a toggle item and the pill, where `--control-surface-bg` is unset | `--glass-plate-quiet` | `--input-on-glass`, read at the control | `--glass-plate-quiet` | `--input-on-glass`, read at the control |
| `--control-surface-bg` at the root | `var(--glass-plate-quiet)` | unset | the same | unset |
| `--destructive` on a menu, popover, hint or Select's list | the page's | same | `oklch(0.702 0.184 27.5)` | L 0.80 at least, C 0.12 at most, its own hue; L 0.87, C 0.08 on a highlighted row |
| `--destructive-foreground` there | the page's | same | the page's | L 0.22 at most |
| the rungs of a `.dark` section in a light page, or of a dark box in a shadow root | | | the light page's alphas, `.06` to `.22` | the dark page's, `.10` to `.26` |
| `--control-surface-bg-hover` | a veil-ink mix | foreground 8% | a veil-ink mix | foreground 8% |
| `--ink-perimeter` | `0.48` | `0.55` | `0.48` | `0.55` |
| `--menu-row-bg` | `--glass-plate-quiet` | `--section-color-5` at 12% | `--glass-plate-quiet` | `--section-color-5` at 12% |
| `--glass-focus-veil-dim` | plate-overlay 50% | scrim ink 10% | plate-overlay 40% | same |
| `--dock-control-hover-bg` | plate-resting | foreground 12% | foreground 8% | same |
| `--dock-control-active-bg` | plate-floating | foreground 16% | foreground 14% | same |
| `--dock-control-press-bg` | plate-resting with foreground 7% | foreground 18% | foreground 11% | same |
| `--dock-layer-switcher-active` | plate-floating | foreground 16% | plate-floating | same |
| `--control-checked-bg` | primary 88% on plate-floating | primary at 90% | the same mix | primary at 90% |
| capsule track | plate-quiet | foreground 8% | plate-quiet | same |
| primary Button's fill | the floating plate with its warm floor | the plate with 24% of the capsule warm at 0.63 of its lightness | the plate with its warm floor | same |
| glass Button hover, reduced-motion press | veil alpha steps | foreground 12%, 24% | foreground 8%, 16% | same |
| `--button-hover-veil` | `calc(var(--glass-veil-resting) * 1.1)` | `0` | the same, not read | `0`, not read |
| primary destructive Button's red | 18% | 32.4% | 18% | same |
| pressed ToggleGroupItem, hovered | 20%, 24% | same | 20%, 24% | same; seated 15%, 19% |
| quieter words on a highlighted row | `--muted-foreground` | `--muted-foreground-strong` | `--muted-foreground` | `--muted-foreground-strong` |
| `--tier-featured` | `oklch(0.841 0.173 84.2)` | `oklch(0.500 0.103 84.2)` | `oklch(0.867 0.165 88.7)` | same |
| `--tier-saved` | `oklch(0.676 0.176 252.3)` | `oklch(0.500 0.150 252.3)` | `oklch(0.748 0.135 250.1)` | same |

The new public names are the ones the brief lists and no more: `--glass-bound`, `--toggle-tint`, the script exports and the attribute.

## Witnesses, commands and cells

Every command runs from the repo's `docs/tranches/BL/design/material-minor`, through `guarded` (WebKit through `guarded --exclusive webkit`).

1. **Paint.** `node witness/build.mjs trees/mm <label>`, then `node witness/measure.mjs <label> <chromium|webkit>`. Colours are read off screenshot pixels. Cells: light and dark, 1440 and 390, on paper, black, white, tan and three saturated grounds (`hot`, `blue`, `green`). The producers' own page grounds were not loaded: fourier's stack was, in item 2.
   Round 3's cells: `node witness/r3.mjs <chromium|webkit>`, both builds in one browser: `row-tween`, `one-field` on a host, `overlay-red`, `row-red`, `solid-base`, `dark-section`, `letter-line`, light and dark at 1000x760 (a plate's alpha does not move with the width).
   Round 4's cells: `node witness/r4.mjs <chromium|webkit> [section,dock,host,rung,mix]`, both builds in one browser, at 1000x760. `PW=<another repo's node_modules>` reads the WebKit build that Playwright pins. `witness/wk4.sh` runs WebKit 2311 and then 2370, with the Playwright in gregg's `node_modules`.
2. **fourier's pairs.** `node witness/pairs.mjs <dist> <label> <engine>`: page, amber at 10%, numeral; light and dark, 1440 and 390.
3. **Counts.** `npm run perf:count`, then `npm run perf:count -- --plant`, in the tree with `dist-demo` built. 13 cells at 1440x900. Exit 0, then exit 1 on every route (`readings/count-gate.txt`, round 1). **The gate is not steady.** It ran five times this round: three passed, the last of them on this build, and two failed on one route by a hundredth (`/containers/sheet` open 7.01 against 7, whose log a later run replaced, and `/substrates/fourier-field` 8.01 against 8; `readings/count-gate-r4*.txt`). The counts per frame are whole numbers; the hundredth is two or three passes in about 250 frames, most likely a frame cut at the edge of the trace. The counts themselves have not moved. This round's scope left the script as it was: before the gate is wired to anything, `count.mjs` should compare the passes rounded to a tenth.
4. **First paint.** `BOOT=1 node witness/power.mjs <dist> <label>`: 390x844, 150 ms, 1.6 Mbps, 4x CPU. 11.4.0: 6,688 and 6,636 ms. Here: 356 and 340 ms (`readings/boot-cure.txt`). The load event is as late as it was, 6.2 s: the shell paints early and the app does not arrive sooner.
5. **Low power.** `node witness/power.mjs <dist> <label>` with GPU compositing off, and on the GPU (renderer recorded: ANGLE Metal, Apple M5 Max). `/dock/nav`, `/forms/select`, `/containers/dialog`, light and dark, 1440 and 390. Here 12 of 12 solid with the mark, and 12 of 12 blurred with no mark on the GPU. 11.4.0: 12 of 12 still blurred with the GPU off.

Rounds 1 to 3's cells. Chromium's column for the patch was read again whole on this build; WebKit's was read on round 3's, and round 4's change is read there by the second table.

| gate | base-chromium | cure-chromium | base-webkit | cure-webkit |
|---|---|---|---|---|
| `warm-over-paper` | 0 pass, 16 fail | 16 pass, 0 fail | 0 pass, 16 fail | 16 pass, 0 fail |
| `plate-ink` | 34 pass, 106 fail, 84 read | 140 pass, 0 fail, 84 read | 34 pass, 106 fail, 84 read | 140 pass, 0 fail, 84 read |
| `plate-edge` | 13 pass, 127 fail, 84 read | 140 pass, 0 fail, 84 read | 16 pass, 124 fail, 84 read | 140 pass, 0 fail, 84 read |
| `one-field` | 5 pass, 19 fail | 24 pass, 0 fail | 5 pass, 19 fail | 24 pass, 0 fail |
| `overlay-ink` | 18 pass, 66 fail | 84 pass, 0 fail | 18 pass, 66 fail | 84 pass, 0 fail |
| `row-words` | 30 pass, 26 fail | 56 pass, 0 fail | 34 pass, 22 fail | 56 pass, 0 fail |
| `row-quiet-words` | 20 pass, 36 fail | 56 pass, 0 fail | 23 pass, 33 fail | 56 pass, 0 fail |
| `menu-row` | 3 pass, 5 fail | 8 pass, 0 fail | 2 pass, 6 fail | 8 pass, 0 fail |
| `toggle-tint` | 0 pass, 12 fail | 12 pass, 0 fail | 0 pass, 12 fail | 12 pass, 0 fail |
| `toggle-neutral` | 4 pass, 0 fail | 4 pass, 0 fail | 4 pass, 0 fail | 4 pass, 0 fail |
| `tint-any` | 132 pass, 176 fail | 308 pass, 0 fail | not in this run | 154 pass, 0 fail |
| `site-pressed-fill` | 6 pass, 6 fail | 12 pass, 0 fail | 6 pass, 6 fail | 12 pass, 0 fail |
| `host-fill` | 4 pass, 0 fail | 4 pass, 0 fail | 4 pass, 0 fail | 4 pass, 0 fail |
| `tones-apart` | 2 pass, 0 fail, 2 read | 2 pass, 0 fail, 2 read | 2 pass, 0 fail, 2 read | 2 pass, 0 fail, 2 read |
| `button-words` | 4 pass, 0 fail | 4 pass, 0 fail | 4 pass, 0 fail | 4 pass, 0 fail |
| `hover-veil` | 4 pass, 0 fail | 4 pass, 0 fail | 4 pass, 0 fail | 4 pass, 0 fail |
| `tier-ink` | 4 pass, 4 fail | 8 pass, 0 fail | 4 pass, 4 fail | 8 pass, 0 fail |
| `primary-stands` | 2 pass, 0 fail, 2 read | 2 pass, 0 fail, 2 read | not in this run | 2 pass, 0 fail, 2 read |
| `button-hover` | 4 pass, 0 fail | 4 pass, 0 fail | 4 pass, 0 fail | 4 pass, 0 fail |
| `dialog` | 2 pass, 2 fail | 4 pass, 0 fail | 2 pass, 2 fail | 4 pass, 0 fail |
| `solid-opaque` | 36 pass, 0 fail | 36 pass, 0 fail | 36 pass, 0 fail | 36 pass, 0 fail |
| `solid-power-low` | 0 pass, 36 fail | 36 pass, 0 fail | 0 pass, 36 fail | 36 pass, 0 fail |
| `solid-reduced-transparency` | 36 pass, 0 fail | 36 pass, 0 fail | not in this run | not in this run |
| `dark-floor` | 4 pass, 16 fail | 20 pass, 0 fail | 4 pass, 16 fail | 20 pass, 0 fail |
| `no-glow` | 2 pass, 0 fail | 2 pass, 0 fail | 2 pass, 0 fail | 2 pass, 0 fail |
| `row-tween` | 20 pass, 0 fail | 20 pass, 0 fail | 20 pass, 0 fail | 20 pass, 0 fail |
| `overlay-red` | 4 pass, 10 fail | 14 pass, 0 fail | 4 pass, 10 fail | 14 pass, 0 fail |
| `overlay-primary` | 0 pass, 0 fail, 14 read | 0 pass, 0 fail, 14 read | 0 pass, 0 fail, 14 read | 0 pass, 0 fail, 14 read |
| `row-red` | 2 pass, 12 fail | 14 pass, 0 fail | 0 pass, 14 fail | 14 pass, 0 fail |
| `solid-base` | 18 pass, 0 fail | 18 pass, 0 fail | 18 pass, 0 fail | 18 pass, 0 fail |
| `dark-section` | 0 pass, 7 fail | 7 pass, 0 fail | 0 pass, 7 fail | 7 pass, 0 fail |
| `letter-line` | 0 pass, 0 fail, 9 read | 0 pass, 0 fail, 9 read | 0 pass, 0 fail, 9 read | 0 pass, 0 fail, 9 read |

Round 4's cells:

| gate | 11.4.0, Chromium | patch, Chromium | 11.4.0, WebKit 2311 | patch, WebKit 2311 | 11.4.0, WebKit 2370 | patch, WebKit 2370 |
|---|---|---|---|---|---|---|
| `dark-section` | 3 pass, 12 fail | 15 pass, 0 fail | 3 pass, 12 fail | 15 pass, 0 fail | 3 pass, 12 fail | 15 pass, 0 fail |
| `light-box` | 3 pass, 0 fail | 3 pass, 0 fail | 3 pass, 0 fail | 3 pass, 0 fail | 3 pass, 0 fail | 3 pass, 0 fail |
| `dock-dark` | 1 pass, 5 fail, 1 read | 6 pass, 0 fail, 1 read | 1 pass, 5 fail, 1 read | 6 pass, 0 fail, 1 read | 1 pass, 5 fail, 1 read | 6 pass, 0 fail, 1 read |
| `dark-floor` | 0 pass, 3 fail | 3 pass, 0 fail | 0 pass, 3 fail | 3 pass, 0 fail | 0 pass, 3 fail | 3 pass, 0 fail |
| `shadow-power` | 0 pass, 0 fail, 3 read | 0 pass, 0 fail, 3 read | 0 pass, 0 fail, 3 read | 0 pass, 0 fail, 3 read | 0 pass, 0 fail, 3 read | 0 pass, 0 fail, 3 read |
| `letter-line` | 0 pass, 0 fail, 4 read | 0 pass, 0 fail, 4 read | 0 pass, 0 fail, 4 read | 0 pass, 0 fail, 4 read | 0 pass, 0 fail, 4 read | 0 pass, 0 fail, 4 read |
| `root-rung` | 0 pass, 0 fail, 1 read | 0 pass, 0 fail, 1 read | 0 pass, 0 fail, 1 read | 0 pass, 0 fail, 1 read | 0 pass, 0 fail, 1 read | 0 pass, 0 fail, 1 read |
| `mix` | 46 pass, 0 fail | 46 pass, 0 fail | 32 pass, 0 fail | 12 pass, 0 fail | 35 pass, 0 fail | 35 pass, 0 fail |
| `errors` | not in this run | not in this run | 0 pass, 3 fail | 0 pass, 23 fail | not in this run | not in this run |

In WebKit the `mix` row holds the first 35 cells; the other 11 are in `readings/r4-webkit-2311-mix.log`. `errors` counts the pages that ended. `dock-dark`'s "read" cell is the light page, where 11.4.0 paints 0.10 and 0.18 and the patch 0.892 and 0.972. The three passes of `dark-section` on 11.4.0 are the section inside a dark page, which was never wrong.

"read" cells are dark rungs over grounds nothing measures for them; they are recorded and not judged, as is the dark primary Button. The dark transmissive rungs still fail 4.5:1 over a bright ground when no luminance is given. That is today's dark material and stays for 12.0.0.

In round 3 the witness gained `row-tween`, `overlay-red`, `overlay-primary`, `row-red`, `solid-base`, `dark-section`, `letter-line` and a host scene for `one-field`. `row-tween` and `solid-base` are green on the base, since 11.4.0 did neither wrong: round 2's build failed both.

In round 2 it gained `tint-any`, `site-pressed-fill`, `host-fill`, `tones-apart`, `button-words`, `hover-veil` and `row-quiet-words`. Row fills are sampled mid-row now, clear of the shortcut's letters. WebKit read the tints at 1440 only, to hold the shared lock for less time. `tint-any` finds no property on the base, so the passes there are the plain pressed item's; `host-fill`, `tones-apart`, `button-words` and `hover-veil` are green there, since each guards what 11.4.0 already did.

In round 1, two gate lines changed while building. `one-field` gained the edge test, and `primary-stands` was added, both after the captures showed the defect. WebKit's base was read before those two, so its `one-field` red is on the fill alone; Chromium's was read again in round 2 with both. WebKit's base took round 2's new cells in the menu, Select, chip and Button scenes, and not the tints. The dark-floor gate was not moved: two higher ceilings (0.27, 0.245) failed on the hot ground at L 0.46 and 0.42, and 0.215 passes.

## Tests, types, bytes

- `vue-tsc --noEmit` and the test project: clean once `dist` is built.
- `vitest run --maxWorkers=2`: 3,476 passed, 27 failed, in 7 files that read `docs/` or a path in it, which the tree leaves out. The same 27 fail on the tag in the same tree (`readings/vitest-base.log`; `witness/base-units.sh`). In round 1, with the repo's `docs/` linked in, only four were left, all in `tests/gates/gate-register.test.ts`, whose roster in today's `docs/` is not the one the tag pins.
- Browser unit suite: 545 passed of 545, Chromium (`readings/vitest-browser-cure.log`).
- Tests changed because the law they stated changed: the light veil is the card and no longer dims; light alphas are no longer capped at 0.20; the perimeter is no longer six times the seam, and the "2px at 0.24 equals the perimeter" identity is deleted with it; contrast figures in comments follow the new card. `token-graph.test.ts` leaves out four private colours a plate or a row hands to its children, since each is written on one element and read on another. New: `tests/styles/material-bound.test.ts` solves both bounds from the inks, the lifted red at rest and on a highlighted row, the dark section's selector and sums, and the dock's ceiling rule, and `glassPowerSyncScript.test.ts`.
- Package: `verify:package` is clean except the size ratchet. The unpacked package is 3,437,664 B against the datum 3,427,117, +10,547 B, README included; round 4 added 171 of it. **The landing rebinds `.bundle-ratchet` by its own `npm pack` reading.** It is not in the patch.
- The demo's eager graph stays under its ceiling because the check after mount loads only on a marked page.

## Captures

`captures/before` and `captures/after`: 20 demo pages, light and dark, 1440 and 390, 80 each; `after` was retaken on this build. `captures/boot-shell-*`: the boot shell alone. `readings/*/`: the open menu, Select, popover, hint, dialog and toggles in the witness page.

For the owner's eye: the five light rungs now read close to each other (`foundations-paper-glass`), since all of them hold words over anything; depth in light comes from the shadow and the blur.

## Not built, and why

- No row went to 12.0.0: nothing in this lane removes or renames a public name. Whether 12.0.0 drops `--button-hover-veil`, whose default is now nothing, is for its names lane.
- D3's `isolation: isolate` on every plate: it can move a site's stacking order, and no gate here needs it.
- One Lighthouse record: optional in the brief, not run.
- `perf:count` is not wired into CI: it needs a GPU runner.

## UNMEASURED

- WebKit 2388: this lane's Playwright (1.61.1) could not drive it, and the repos that once pinned it now ask for 2391, which is not installed. 2370 is the later build read.
- No site at the refs read on 2026-12-24 newly meets the mix fault. Parkway's light `--card` and `--glass-veil-ink` are both mixes, so 2311 stops on it on 11.4.0 too; it tests with Playwright 1.64.1. speedtest's `ThankYou.vue` mixes a `--card` on one element, which the root's veil never reads. Sheets only were searched, for a mix in the declaration itself.
- This lane held the machine's WebKit lock about 13 minutes longer than its run needed on 2026-12-23 (23:39 to 23:52): the first try at 2388 hung and did not end on the first signal. It was ended by hand, and `wk4.sh` now ends each run after five minutes.

- Items 4 and 5 (first paint, low power with the GPU off) and Chromium's `pairs` were read on round 1's build and not again: nothing since changes row 3 or the tier colours. The `solid-power-low` cells were read again.
- One thing in WebKit, on both builds and not traced: 350 ms after a press on one red row is released outside the menu, the row beside it reads as if its plate were part way to another fill (11.4.0 7.17 to 3.65 in dark over black, here 9.94 to 8.59). The next reading is as it should be, and every such cell here is 5.9:1 or better.
- Real Safari, every cell.
- A browser that draws WebGL in software reads as capable, so the low-power mark does not reach it.
- Reduced transparency in WebKit: Playwright cannot emulate it there. Chromium read it on every surface; WebKit read the opaque switch and the low-power mark, which run the same rules.
- The sites themselves: their lines were read at the refs in the brief, and none was built against this change.


In both engines the built demo mounts, keeps its stylesheet order and raises no page error (WebKit: `witness/wk-demo.mjs`, `readings/webkit-demo.log`, light and dark, 1440, two routes).

## What remains in ROOT

`trees/mm` (one tree, with `dist` and `dist-demo`; its git root holds the tag as `base` and round 1 as `r1`; its head is round 4, and its branch `with-upkeep` holds this patch over upkeep-minor's), the critic's `trees/crit`, `trees/critw`, `trees/critw2` and `trees/readings`, and `witness/builds` (`base`, `cure`, `with-upkeep`, `demo-base`). Both can be rebuilt from the tag and `cure.patch`. The permission check refuses `rm -rf` on lane trees, so they are listed and left.

## Files

| file | time | bytes |
|---|---|---|
| `cure.patch` | 2026-12-24 00:57:59 | 156296 |
| `rows/1-material-values.patch` | 2026-12-24 00:57:59 | 116642 |
| `rows/2-toggle-tint.patch` | 2026-12-24 00:57:59 | 12344 |
| `rows/3-count-boot-power.patch` | 2026-12-24 00:57:59 | 37311 |
| `CHANGELOG-SECTION.md` | 2026-12-24 00:33:04 | 7962 |
| `SITES.md` | 2026-12-23 22:30:06 | 13286 |
| `readings/base-chromium.log` | 2026-12-23 18:35:41 | 105218 |
| `readings/base-webkit-r2.log` | 2026-12-23 21:26:35 | 16194 |
| `readings/base-webkit.log` | 2026-12-23 16:06:56 | 64855 |
| `readings/boot-cure.txt` | 2026-12-23 16:36:40 | 256 |
| `readings/build-cure.log` | 2026-12-24 01:15:36 | 74295 |
| `readings/capture-after.log` | 2026-12-24 00:57:07 | 252 |
| `readings/count-base.txt` | 2026-12-23 15:49:08 | 836 |
| `readings/count-cure.txt` | 2026-12-23 15:47:55 | 836 |
| `readings/count-gate-r2.txt` | 2026-12-23 18:47:12 | 1918 |
| `readings/count-gate-r3.txt` | 2026-12-23 20:42:39 | 1925 |
| `readings/count-gate-r4-again1.txt` | 2026-12-23 23:09:15 | 1918 |
| `readings/count-gate-r4-again2.txt` | 2026-12-23 23:10:28 | 1960 |
| `readings/count-gate-r4.txt` | 2026-12-24 00:54:41 | 1918 |
| `readings/count-gate.txt` | 2026-12-23 16:34:57 | 3583 |
| `readings/cure-chromium-field.log` | 2026-12-23 20:32:57 | 653 |
| `readings/cure-chromium.log` | 2026-12-24 00:46:46 | 2328 |
| `readings/cure-webkit-r2.log` | 2026-12-23 19:13:37 | 1998 |
| `readings/cure-webkit-r3.log` | 2026-12-23 21:23:53 | 1998 |
| `readings/cure-webkit.log` | 2026-12-23 17:26:56 | 1573 |
| `readings/eager.txt` | 2026-12-24 01:15:42 | 225 |
| `readings/final.log` | 2026-12-24 00:57:13 | 21 |
| `readings/package-cure.log` | 2026-12-24 00:53:30 | 1431 |
| `readings/pairs-base-chromium.json` | 2026-12-23 16:32:09 | 1276 |
| `readings/pairs-base-webkit.json` | 2026-12-23 21:24:01 | 1260 |
| `readings/pairs-cure-chromium.json` | 2026-12-23 16:32:20 | 1272 |
| `readings/pairs-cure-webkit.json` | 2026-12-23 21:24:08 | 1256 |
| `readings/power-base.txt` | 2026-12-23 15:54:18 | 11252 |
| `readings/power-cure.txt` | 2026-12-23 16:36:00 | 9444 |
| `readings/r3-chromium.log` | 2026-12-24 00:39:15 | 33441 |
| `readings/r3-danger-base-chromium-paper.png` | 2026-12-24 00:36:17 | 14175 |
| `readings/r3-danger-base-chromium-white.png` | 2026-12-24 00:36:21 | 14135 |
| `readings/r3-danger-base-webkit-paper.png` | 2026-12-23 21:28:06 | 27612 |
| `readings/r3-danger-base-webkit-white.png` | 2026-12-23 21:28:10 | 28032 |
| `readings/r3-danger-cure-chromium-paper.png` | 2026-12-24 00:38:12 | 14337 |
| `readings/r3-danger-cure-chromium-white.png` | 2026-12-24 00:38:15 | 14909 |
| `readings/r3-danger-cure-webkit-paper.png` | 2026-12-23 21:30:10 | 27792 |
| `readings/r3-danger-cure-webkit-white.png` | 2026-12-23 21:30:13 | 28848 |
| `readings/r3-danger-with-upkeep-chromium-paper.png` | 2026-12-24 01:04:29 | 14337 |
| `readings/r3-danger-with-upkeep-chromium-white.png` | 2026-12-24 01:04:33 | 14909 |
| `readings/r3-webkit.log` | 2026-12-23 21:31:20 | 33479 |
| `readings/r3-with-upkeep-chromium.log` | 2026-12-24 01:05:19 | 17541 |
| `readings/r4-chromium.log` | 2026-12-24 01:18:16 | 26926 |
| `readings/r4-webkit-2311-first.log` | 2026-12-23 23:39:38 | 21154 |
| `readings/r4-webkit-2311-mix.log` | 2026-12-24 00:55:53 | 11322 |
| `readings/r4-webkit-2311-registered.log` | 2026-12-24 00:31:34 | 24895 |
| `readings/r4-webkit-2311.log` | 2026-12-24 00:38:51 | 24895 |
| `readings/r4-webkit-2370.log` | 2026-12-24 00:41:28 | 24169 |
| `readings/r4-with-upkeep-chromium.log` | 2026-12-24 01:07:17 | 14218 |
| `readings/r4-with-upkeep-webkit.log` | 2026-12-24 01:04:10 | 9079 |
| `readings/r4-wk-guard.log` | 2026-12-24 00:32:35 | 280 |
| `readings/v1.log` | 2026-12-23 16:04:57 | 512 |
| `readings/vitest-base.log` | 2026-12-23 18:38:12 | 24964 |
| `readings/vitest-browser-cure.log` | 2026-12-24 00:53:23 | 1220 |
| `readings/vitest-cure.log` | 2026-12-24 00:49:54 | 25919 |
| `readings/vitest-docs.log` | 2026-12-23 16:28:58 | 4919 |
| `readings/webkit-demo.log` | 2026-12-23 21:24:20 | 3660 |
| `readings/with-upkeep-build.log` | 2026-12-24 00:59:24 | 74519 |
| `readings/with-upkeep-chromium.log` | 2026-12-24 01:14:47 | 2335 |
| `readings/with-upkeep-package.log` | 2026-12-24 00:59:58 | 70837 |
| `readings/with-upkeep-payload.log` | 2026-12-24 00:59:28 | 6899 |
| `readings/with-upkeep-vitest.log` | 2026-12-24 01:02:51 | 27729 |
| `captures/before` | 2026-12-23 16:12:21 | folder |
| `captures/after` | 2026-12-23 16:14:46 | folder |
