# The material's values and the toggle tint: critique

## Round 1

Seat: independent critic, `claude-opus-5-6`, asserted from its own system identity. Read and run from 17:28 to 18:00 EST on 2026-12-23. Base: a fresh `git archive` of `v11.4.0` (380ec2b57), excluding `docs/`, in `trees/crit`.

**Verdict: holds after fixes.** Five items block. The design stands: light plates are warm, a Select and an Input are one field, and the seat's own Chromium gate reproduces on my build.

### Blocking

**B1. A tinted toggle's words fall under 4.5:1, for tints and for grounds the text promises.** README: the words take "a lightness that reads 4.5:1 on that fill". The keyframes.js letter: "Its words stay readable whatever colour you pick." The style comment: "any tint reads 4.5:1 on its own fill". The witness tried three muted hues on the page only. Painted in Chromium, words on the fill, at rest then hovered:

| tint | light page | dark page | dark popover over white | light popover over black |
|---|---|---|---|---|
| `#ff0000` | 4.09, 3.84 | 3.70, 3.58 | 3.15, 3.06 | 3.58, 3.35 |
| `#ff00ff` | 4.20, 3.98 | 3.74, 3.57 | 3.18, 3.05 | 3.69, 3.49 |
| `#0000ff` | 4.83, 4.43 | 5.06, 5.09 | 4.31, 4.35 | 4.21, 3.85 |
| `#bf4040` (fourier's red) | 5.26, 4.99 | 4.66, 4.51 | 3.94, 3.81 | 4.62, 4.38 |
| none | 9.88, 9.07 | 5.45, 4.88 | 4.62, 4.15 | 8.61, 7.88 |

A lightness clamp in OKLCH is not a luminance bound: at L 0.80 a saturated red clips to sRGB and reads darker than a yellow. Bound the chroma with the lightness, or mix the tint toward the page's ink, and solve it over the hovered fill. Then read saturated primaries, black, white and the seated case. If a seated plate over a hostile ground cannot hold it, say so in the README and the letters.

**B2. fourier's pressed chips lose their words in dark, and the letter says it has nothing to change.** The library's pressed fill moved from `background-color` to `--control-surface-fill`, which paints as an image over the background colour. A site that sets `background-color` on a pressed item now gets the library's 20% ink on top of its own colour. fourier does this at `web/src/style.css:394-400` (`.hue-chip[data-state="on"]`, f62g), on its basis, notation, preset and Auto choosers. Its rule, copied verbatim onto a Card in Chromium, red `#bf4040`:

| | 11.4.0 | with the patch |
|---|---|---|
| dark | fill `#25140d`, words 5.06:1 | fill `#4c3c37`, words **2.99:1** |
| light | fill `#bfafa7`, words 3.45:1 | fill `#cab7b1`, words 3.83:1 |

Either keep the pressed fill where a site's `background-color` replaces it, or give fourier its exact lines (remove the two rules, set `--toggle-tint`) and name the change in the CHANGELOG. The first is the root cure, since a minor should ask for no line. Re-read every site's pressed rule afterwards. The invitation sets `background-image: none` (`src/styles.css`, `.toggle-group__item`) and atlas uses the `background` shorthand, so neither is touched.

**B3. In light a primary Button no longer takes a fill from its wrapper, and the two destructive glass Buttons became one.** `.button[data-emphasis="primary"]:where(:not(.dark *))` declares `--glass-capsule-fill`, the documented hook for a host's fill (`glass-capsule.css`; CHANGELOG lines 1422 and 1528 of the tag).

- A value set on an ancestor used to inherit. Now the button's own declaration hides it. With `--glass-capsule-fill: #2244cc` on the wrapper, 11.4.0 paints `#2244cc` in light and in dark; the patch paints `#e4d5c1` in light and `#2244cc` in dark. A site rule of lower weight inside a layer loses the same way. No site at the refs I read sets it on a wrapper, so this is a break of the hook and not yet of a page. Compose the tan as the fallback inside `--glass-capsule-rest`, or through a private name, so the hook stays unset.
- The destructive tone replaces the tan, so in light primary and secondary destructive paint the same `#f5d1c8`. On 11.4.0 they were `#ab8e84` and `#b69790`. `captures/after/display-buttons-light-1440.jpg` shows it. The seat cured this for the neutral tone only; `primary-stands` should read both tones.

**B4. Muted words on a highlighted row miss the gate this lane is held to.** `row-words` reads only the row's own ink. A DropdownMenuShortcut or a muted Select description sits on the same amber wash. Chromium, highlighted:

| | menu | Select |
|---|---|---|
| dark over white | 3.86 | 3.81 |
| light over black | 4.17 | 4.12 |
| light over hot | 4.55 | 4.40 |

Held down they fall to 3.08 in dark. 11.4.0 was worse on every one of these grounds, so this is an unmet gate and not a loss. The CHANGELOG says "their words read over any ground". The bound was solved for the muted ink on a bare plate, and the 12% wash spends its margin. Give muted words on a highlighted row the stronger ink, and add the pair to the witness.

**B5. Names.** The brief allows `--glass-bound`, `--toggle-tint`, the script export and the attribute.

- `--glass-plate-ceiling` is a new public token at `:root` that neither the brief nor D3's list of added names holds, and the CHANGELOG's "New" list omits it. D3's list does hold `--glass-veil-floor`, but the CHANGELOG omits that too. Make both private (`--_`), or name both in the CHANGELOG with their use.
- `--button-hover-veil`, a public custom property on `.button` in 11.4.0, is removed, while the CHANGELOG opens with "Nothing is removed or renamed" and LANDING says no removal was needed. No site at the refs I read uses it. Keep it doing what it did, or send its removal to the 12.0.0 lane with a line in LANDING, as the brief orders for such a row.

### Notes

1. **A tinted item's rim is not tinted when seated.** In a Popover, a dock or any `data-seats` plate, the seated rule comes later at the same weight and draws the neutral perimeter. The rims I read there are grey with a slight cast. README and the fourier letter promise the rim at 55%. State the exception or cure it.
2. **More fills still read a plate colour that is now the card in light:** `.table-container`, a Metric cell, `.avatar__identity`, `ghost-slot` and `.input-bar`. LANDING presents its list as each such fill. I read these in source only. Home Assistant's `dock-faces` lays `--glass-plate-wash` over `--card` (`frontend/src/tiles/css/tabs.css:233`), which becomes card on card in light; its letter does not say so.
3. **The value.js letter offers a gain it cannot have yet.** The dark ceiling acts only where `--glass-backdrop-luma` is set, and nothing in val-431's code sets it. Say that first. The six seeds the row was raised for were not run, and LANDING says so.
4. **The dark content rungs still fail over bright grounds with no luminance given.** The gate asked for every pair in both themes on the producers' grounds. LANDING discloses the 84 unjudged cells and that no producer's page was loaded. The orchestrator should confirm that reading, since the dark ladder is 12.0.0's.
5. **Count budgets sit above the wave's own ceilings** (typography 4 against 2.00, the detented sheet 9 against 6.00). LANDING says so, and 11.4.0 reads the same. The gate is not in CI. Both need the orchestrator's yes.
6. **O-245 has no patch and its witness is green on the base.** That is a fair closing on two named commits. It was read on paper ground only.
7. `vitest-cure.log` holds 27 failures and the base was never run beside it. I ran 49 affected files on the patched tree: 604 passed and 2 failed, one for the missing `dist` and one for the missing `docs/`.

### What I ran, and what held

- `cure.patch` and `rows/1` to `rows/3` apply to a fresh archive of the tag. `cure.patch` gives the same files as the seat's tree. Nothing under `src/components/dock/` changes.
- The seat's witness page, rebuilt from my tree, has the seat's stylesheet byte for byte (sha1 `4d612596`). Its Chromium gate re-run on both builds gives LANDING's table: red on the base, 0 fails on the patch. `primary-stands`, which LANDING had not read on the base, passes there, so it guards this patch's own change and is no witness of a defect in 11.4.0.
- My own probe, with new scenes, in Chromium: light and dark, over white, black and the hot ground, under Reduce Motion, on both builds. **Not read in WebKit:** my run waited 25 minutes for the machine's one lock behind a queue of others, and I stopped it. The five blocking items follow from the cascade and the colour arithmetic, and the builder should read each in both engines.
- The low-power dock plate is solid with the GPU off, light and dark (`readings/power-cure.txt`).
- Home Assistant's generator resolves `var()` chains, so the new light veil ink does not make it throw, as its letter says. fourier's tier numerals, the value.js test lines and sci-report's one line match the sites' code at the refs I read.
- The register lint is clean on LANDING, CHANGELOG-SECTION and SITES.

### Unmeasured

Real Safari. The frame counts, first paint and low-power runs were read from the seat's records and not re-run. No site was built against the patch.

### Trees

The permission check refused `rm -rf` on the critic's trees, so they stay, 40 MB in all, and nothing was deleted or logged: `trees/crit` (the patched tree, its own git root), `trees/critw` (my scenes and probes: `adv.mjs`, `chip.mjs`, `adv-chromium.log`), `trees/critw2` (the seat's witness rebuilt) and `trees/readings`. To repeat B1, B3 and B4: `guarded -- node trees/critw/adv.mjs cure chromium`; B2: `guarded -- node trees/critw/chip.mjs`.

## Round 2

Seat: independent critic, `claude-opus-5-6`, asserted from its own system identity. Read and run from 19:17 to 20:03 EST on 2026-12-23. Base: the tag `v11.4.0` in `trees/crit`; `cure.patch` and the three rows stacked each give the seat's own tree (`5a0836ea`). Nothing under `src/components/dock/` changes.

**Verdict: holds after fixes.** Round 1's five items are cured as far as they went, and the seat's Chromium gate gives LANDING's table on my own build. Six items block. None asks for a new design.

### Blocking

**B1. A command row's shortcut changes colour in one frame.** The cure for quieter words re-points `--muted-foreground` on every `.glass-menu-row`, and a CommandItem is one. The tween beside it names `.menu__shortcut` and `.text-muted-foreground` only (`_shared/menu/menu.css`), and `.command__shortcut` (`command/styles.css:265`) has none. Distinct colours over the hover, Chromium:

| | 11.4.0 | with the patch |
|---|---|---|
| menu shortcut | 1 (no change) | 16 to 18 |
| command shortcut, light and dark, full and reduced motion | 1 (no change) | **2**, `rgb(112 89 66)` to `rgb(91 70 51)` |

The owner's law is that nothing changes instantly, and 11.4.0 did not move here. Give the shortcut the same clock, and add a CommandItem and a frame count to the witness: `row-quiet-words` reads settled frames only.

**B2. Two letters hand a site a line that does nothing.** Home Assistant is told to set `--glass-veil-base: 0.14` on `.plate`, and slides to set it on `.slide.npig`. The rungs are computed at `:root` and inherited, which the comment above `--glass-veil-base` in `tokens/glass.css` says itself. A white-inked Card over `#8a6a4a`, light, Chromium:

| | fill |
|---|---|
| 11.4.0 | `#a77d54` |
| patch, no line | `#fcfbfa` |
| patch, the letter's line | `#fcfbfa` |
| patch, `--glass-veil-resting: 0.14` | `#a77d54` |

So Home Assistant would take the line and still get nearly solid white tiles. Name the rung each surface reads, and paint each letter's line before it goes out. The slides letter is also wrong about what changes: `src/styles/deck.css` (npig, the unlayered `:where(.glass-floating)` block near line 905) paints the wash, quiet, resting, card and floating plates from the deck's own `--glass-bg-*`. Those plates turn neither solid nor to warm paper. Re-read that site and say what does change (the dock, controls, menus).

**B3. A Select and an Input are two fields wherever a site seats `--input-on-glass` on a host.** `--control-surface-bg: var(--input-on-glass)` is computed at `:root` and at `.dark`; the Input reads its fill at the element (`field/control.css:84`). value.js seats the fill on `.pane-wrapper`, `.glass-floating` and `.glass-dock` (`demo/styles/shell.css`), and its panes hold Select triggers. That rule copied onto a dark plate, Chromium:

| ground, pane ink | 11.4.0: Input, trigger, apart | patch: Input, trigger, apart |
|---|---|---|
| `oklch(0.55 0.12 70)`, cream | `#723b01`, `#6a3904`, 0.017 | `#723b01`, `#3f3731`, **0.109** |
| `#b8a080`, dark | `#796041`, `#70583a`, 0.029 | `#796041`, `#3f3731`, **0.168**; the trigger's words 2.96 to **1.69:1** |

The gate's own limit is 0.01. This row exists to join the two, and on this site it parts them. The letter offers a line "if you want the same fill", but a minor should need none. Resolve the fill at the control, as the Input does, and keep a site's `--control-surface-bg` winning (atlas and sci-report set it). Add a host that seats `--input-on-glass` to `one-field`.

**B4. The value.js letter says the light part "needs nothing from you", and the site's words depend on a line it lists later.** value.js certifies its pane ink against its own copy of the plate (`demo/color-session/ink.ts`, `PRODUCER_VEIL`: light base 0.14 of a dark ink). Over a dark colour in light that model picks a cream ink, as `shell.css` records for the owner's brick. On this patch the plate there is paper: a pane with that ink reads 1.05:1 in its Input, where 11.4.0 read 10.28:1. I read the ink's choice from the site's code and comments and painted the pane; I did not run the site. Say first that `PRODUCER_VEIL` must change in the same commit as the version, and why.

**B5. "Words read 4.5:1 over any ground" is not true of glass's own red, nor of the primary ink.** README ("the least alpha at which words on a plate read 4.5:1 over any ground") and the CHANGELOG say it without a limit. A dark PopoverContent, Chromium:

| words | over white | over black | over the hot ground |
|---|---|---|---|
| `--destructive` (an error line) | **3.27** | 6.83 | 5.20 |
| a quiet destructive Button | **3.27** | 6.83 | 5.20 |
| `--primary` | **3.84** | 8.02 | 6.11 |

11.4.0 was worse (1.50 to 1.76 over white), so this is an unmet gate and not a loss. Light holds, 5.30:1 and up. The bound is solved for the muted ink alone. Seat a lighter red on the dark bound plates, as `surface-axis.css` seats a darker one on the light firm plate, and read both inks in `overlay-ink`; or limit the sentence to the inks it was solved for in README, CHANGELOG and Gregg's letter.

**B6. A site that raises `--glass-veil-base` to make its glass solid now gets see-through menus, and nothing says so.** The chrome rungs are capped at the bound, and an overlay plate reads the bound and never the base. With base 1 and the site's own paper as the ink:

| | 11.4.0 | with the patch |
|---|---|---|
| dark popover and hint over white | `#21262b` | `#54585c` |
| light popover and hint over black | `#fafcfe` | `#dfe0e2` |

gaggle's redesign kit is written this way in both themes (`dashboard/proto/R/kit/tokens.css:31,43`, site-r-w6: "the card, the sheet, the popover and the dock paint as paper"). It is a prototype, so no served page breaks. LANDING tests a thin base only. Let a base past the bound carry the chrome and the overlay plates with it (`max()` of the bound and the rung for an overlay plate in dark is one way), or name the change in the CHANGELOG and gaggle's letter.

With B6, finish the CHANGELOG: the brief wants each changed look with its old and new value. The chassis rung (`.06` to `.892`, the one speedtest stands on), `--control-checked-bg` and `--dock-layer-switcher-active` are in LANDING's table and not there.

### Notes

1. A `.dark` section inside a light page paints near-solid black plates: the resting rung goes from `#bb9151` to `#1d1205` over tan, since it inherits the light rungs with the dark ink. No site at the refs I read sets `.dark` below the root. The patch re-declares the field fill for that case and not the rungs, so say which it supports.
2. Under Reduce Motion a pressed row takes `--section-color-5` at 24% whatever a site gave `--menu-row-bg`. fourier (a tool's hue) and sci-report (a neutral) both set it, so their row turns amber while held. 11.4.0 ignored their colour too. Deriving the press from `--menu-row-bg` would cure it.
3. With no tint, a pressed item's words are still clamped (L 0.36 at most in light, 0.90 at least in dark), so "the page's ink" is not exact for a site whose ink stands outside that.
4. The parkway letter says its menus and hints get denser. Its `src/style.css` gives `.glass-overlay-plate` a level of 0, so they are solid already.
5. Round 1's notes 4 and 5 still need the orchestrator's yes: the dark content rungs with no luminance given, and the count budgets above the wave's ceilings.

### What I ran, and what held

- The seat's witness rebuilt from my tree, whole, in Chromium on the patch: 0 fails, the same counts as LANDING. The tint claims match its rows: lowest words 4.95:1 in Chromium and 4.90 in WebKit, lowest rim 3.09.
- My probe on both builds in Chromium, light and dark. A toggle's pick tweens its fill, words and rim in 16 to 27 steps under full and reduced motion.
- 49 test files (styles, Button, ToggleGroup, dark): 607 passed, 2 failed, one for the missing `dist` and one for the missing `docs/`. The base run LANDING now cites fails the same 27.
- The built demo's three inline scripts are all hashed in `_headers`, the low-power mark included. The captures in `after` were retaken at 18:48, on this build.
- The register lint is clean on LANDING, CHANGELOG-SECTION, SITES and the patches.

### Unmeasured

WebKit: my run waited 41 minutes for the machine's one lock and I stopped it, so every reading above is Chromium. The six items follow from the cascade and the colour arithmetic; the builder reads each in both engines. Real Safari. Counts, first paint and low power were read from the seat's records. No site was built against the patch.

### Trees

No new tree was made and nothing was deleted. `trees/crit` now holds round 2 on its branch `r2`. `trees/critw2` holds the seat's witness with my scenes, both builds, `r2.mjs`, `r2host.mjs`, `island.mjs` and `r2-chromium.log`. To repeat, from `trees/critw2`: `guarded -- node r2.mjs chromium` (B1, B2, B3, B5, B6; B4's pane, cream ink over `#201018` in light, is in `r2-chromium.log`, read before I changed the grounds), `guarded -- node r2host.mjs chromium` (B2, B3), `guarded -- node island.mjs chromium` (note 1).

## Round 3

Seat: independent critic, `claude-opus-5-6`, asserted from its own system identity. Read and run from 21:32 to 22:26 EST on 2026-12-23. Base: the tag `v11.4.0` in `trees/crit`; `cure.patch` and the three rows stacked give the same tree (`fd665c73`), which is the seat's own. Nothing under `src/components/dock/` changes.

**Verdict: holds after fixes.** Round 2's six items are cured, and the seat's round 3 gate gives LANDING's table on my own build. Three items block. Two of them are one selector.

### Blocking

**B1. Home Assistant's dark mode turns nearly solid black.** The cure for a `.dark` section is the rule `:where(:root:not(.dark)) .dark` (`tokens/glass.css:306`). In a shadow root `:root` matches nothing, so the rule never applies there. Home Assistant draws all its glass in shadow roots: its sheet adopts glass's CSS with each bare `:root` also naming `:host` (`frontend/src/core/sheet.ts`, `apx/arrive`), and its dark mode is a `.glass-root.dark` box inside (`core/define.ts:110`). glass's own CHANGELOG describes that way of mounting ("In a shadow root"). The rungs are worked out on the host with the light base, `.972`, and the box paints the dark ink at them. That transform and that box, over `oklch(0.8 0.1 70)`, Chromium:

| in a dark shadow root | 11.4.0 | with the patch | a dark page |
|---|---|---|---|
| Card, resting | `#dd9947` | **`#1e1204`** | `#d49244` |
| floating | `#d49244` | **`#311f0b`** | `#cb8c41` |
| dock rung | `#e69f4b` | **`#311f0b`** | |

The resting alpha there goes from `.14` to `.972`. The letter says "Dark keeps its `0.18`". 11.4.0 paints `.14` there, and the patch paints `.972`. With `:where(:root:not(.dark), :host) .dark` the six rungs paint as the dark page does. Add a shadow-root scene to `dark-section`, and correct the letter: dark goes from `.14` to `.18`.

**B2. A dock that carries `dark` itself takes the plate's ceiling.** The veil's comment says "A dock keeps the clamp alone", by `:where(.glass-dock) { --_glass-plate-ceiling: 1 }`. That selector has no weight, and `.dark` sets `0.215` on the same element and wins. slides puts `dark` on the dock (`src/deck/DeckView.vue:146`). Dock rung, luminance 1, Chromium:

| | 11.4.0 | with the patch |
|---|---|---|
| `.glass-dock.dark` in a light page | alpha 0.18 | **0.83** |
| `.glass-dock` inside `.dark` | 0.18 | 0.22 |

The dock writes its own luminance, so over a bright picture that dock goes nearly solid, where the slides letter says it "stays dark and thin". Give the dock's rule the weight to win on its own element, and read both forms.

**B3. The Home Assistant letter offers a script that does nothing there.** It says `glassPowerSyncScript()` "paints solid cards there". The mark sits on `<html>`, and every rule that reads it starts at `:root`. In a light shadow root with no glass sheet in the document, as Home Assistant mounts it, all seven surfaces paint the same with `data-glass-power="low"` as without it, and the 16px blur stays. Take the paragraph out, or name a line that works: their theme already carries `--glass-level` (`theme_arms.ts:39`), and `0` is the solid card. The README should say the mark does not reach a shadow root.

### Notes

1. **A theme whose `--card` is a `color-mix()` needs a WebKit reading.** The light veil is now `var(--card)`, so `--glass-veil` and each `--glass-plate-*` read it in both arms of one mix. value.js records that WebKit 26.5 aborts the page on a mix whose two arms each hold a mix (`demo/test/glass/color-mix-depth.test.ts`). On 11.4.0 the light ink was a literal, so such a theme was safe. `--toggle-tint` as a mix over a `--control-surface-bg` that is a mix has the same shape. I ran that test's detector over 13 sites' sheets against both builds. The patch adds no hit on value.js. The new ones are all on speedtest, through a `--card` set inside one component, which the root's veil never reads. So no site is broken, but the seat should paint both shapes in WebKit and, if they abort, name it in the CHANGELOG.
2. **A rung a site sets at `:root` no longer reaches a `.dark` section.** With `--glass-veil-dock: .5` at the root, the section's dock painted `#8b8680` on 11.4.0 and paints `#dedddb` here. No site at the refs does this. Name it beside the CHANGELOG's line on `.dark` sections.
3. Round 1's notes 4 and 5 still need the orchestrator's yes: the dark content rungs with no luminance given, and the count budgets above the wave's ceilings.

### What I ran, and what held

- The seat's `r3.mjs` on my build of both trees, Chromium: 0 fails on the patch, and red on the base where LANDING says. I did not run `measure.mjs` again; its cells were read from the seat's records.
- A phone, 390x844, dark, over white and over the hot ground: the error red, a quiet destructive Button, a red menu row and a shortcut read 4.76:1 and up (11.4.0: 1.18 to 2.86). `--primary` reads 3.84 over white, as disclosed.
- 49 test files (styles, Button, ToggleGroup, dark): 610 passed, 2 failed, one for the missing `dist` and one for the missing `docs/`.
- `--control-surface-bg` is set and never read bare at the refs I searched. atlas's route list names it and sets it on `<html>`, which works.
- The count record, the captures' times and the register lint agree with LANDING.

### Unmeasured

WebKit: my run waited 46 minutes for the machine's one lock, with other runs queued beside it, and I stopped it. Every reading above is Chromium. B1, B2 and B3 follow from selector matching and weight; the builder reads each in both engines. Note 1 can only be settled in WebKit. Real Safari. First paint and low power were read from the seat's records. No site was built against the patch.

### Trees

No new tree was made and nothing was deleted. `trees/crit` holds round 3 on its branch `r3`. To repeat, from `trees/critw2`: `guarded -- node adv3.mjs chromium` (B1, notes 1 and 2, the phone), `guarded -- node adv3fix.mjs chromium shadow` (B1 with the selector changed), `guarded -- node dockdark.mjs` (B2), `guarded -- node adv3power.mjs chromium power` (B3). `adv3.mjs webkit` runs the same cells in WebKit.

## Round 4

Seat: independent critic, `claude-opus-5-6`, asserted from its own system identity. Read and run from 01:19 to 02:55 EST on 2026-12-24. Base: the tag `v11.4.0` in `trees/crit`. `cure.patch` and the three rows stacked give one tree (`833b1678`), the seat's own. Over upkeep-minor's patch, `docs/` left out, `--3way` gives the seat's `with-upkeep` tree (`6bf29cc1`). Nothing under `src/components/dock/` changes. Scope: round 3's three items, its notes on names, and what they caused.

**Verdict: holds after fixes.** B1 and B2 are cured in both engines, and the mix is named truly. One item blocks. It is text, and no paint changes.

### Blocking

**B1. "`--glass-level: 0` on the page" does not reach a shadow root in WebKit 2370.** Round 3's B3 asked for the line that works there. The README ("on the host, or on the page round it"), the CHANGELOG ("on the page or the host does") and Home Assistant's letter ("your `glass-solid` theme already gives you solid ones") all rest on the page form. That theme sets the level on `<html>`. Build 2370 is the one Home Assistant pins (Playwright 1.64.1). Home Assistant's sheet transform, the patch, a resting plate over `#c9a070`:

| level 0 set on | Chromium | WebKit 2311 | WebKit 2370 |
|---|---|---|---|
| the page, light box | `#fef7f1`, blur 0 | `#fef7f1`, blur 0 | **`#fdf4ed`, blur 16px** |
| the page, dark box | `#352a22`, blur 0 | `#352a22`, blur 0 | **`#a9855c`, blur 16px** |
| the host, either box | solid | solid | solid |

Inline before the mount, inline after it, and as a rule in the document all read the same.

- **Cause.** The compiled sheet carries Tailwind's fallback for `@property`: `@layer properties { @supports (… not (margin-trim: inline) …) { :root, :host { --glass-level: 1 } } }`. Build 2370 no longer supports `margin-trim: inline`, so the fallback applies and the host gets its own 1. With that block switched off, the page's 0 arrives. 11.4.0 does the same, so the behaviour is not this lane's. The three sentences are.
- **The seat had the reading.** `readings/r4-webkit-2370.log` shows the plates unchanged and the 16px blur kept at level 0. The cell is marked "read", so nothing went red, and LANDING says that `--glass-level: 0` on the page paints every plate the card with a zero blur, with no engine named.
- **Cure.** Say "on the host" in the README and the CHANGELOG. Give Home Assistant one line for its shadow sheet, after glass's CSS: `@layer properties { :host { --glass-level: inherit } }`. I read it in Chromium, 2311 and 2370, light and dark: solid with the page at 0, glass with the page at 1. It stands in the lowest layer, so by the cascade glass's own Reduce Transparency rule should still win; I did not read that. Correct LANDING, and make `shadow-power`'s level cell pass or fail, on the host and with the line.

### Notes

1. The mix is named rightly. I tried 20 shapes the seat had not, in WebKit 2311: the capsule fill, its warm, the page ink, the primary, the popover, the amber, the muted and the red as mixes, with controls hovered. The patch ends no page that 11.4.0 draws, and it draws two that 11.4.0 ends (`--primary` a mix, light and dark). Both builds end on a mixed `--foreground` under a dock, a mixed `--glass-capsule-warm`, and a mixed capsule fill with a mixed ink. Build 2370 draws all 20.
2. daraksha (1.61.0) and gaggle (1.61.1) pin the build that stops. I found neither declaring a mix in these colours at its four newest refs. Only parkway does at its root, on 11.4.0 too.
3. The unit test bites: with `:host` taken out of the selector it fails.

### What I ran, and what held

- The seat's `r4.mjs` on my own build of both trees. Chromium: all scenes, 0 fails on the patch. WebKit 2311: section, dock, host and rung, 0 fails. Red on the base where LANDING says.
- B1 of round 3: `.glass-root.dark` in a shadow root, in a light page and in a dark one, paints the dark page's two plates to the digit, in Chromium, 2311 and 2370.
- B2 of round 3: 0.14 at luminance 0 and 0.22 at 1 in all six dark forms. A plate inside such a dock reads 0.18 and 0.26, as on 11.4.0's dark page.
- Home Assistant's `.plate` line gives 11.4.0's colour back in Chromium and 2311, and its letter's figures (0.14 to 0.18, 0.10 to 0.14) are right.
- 49 of 49 in the three style test files. The built package keeps both rules in order.

### Unmeasured

WebKit 2388, and real Safari. Reduce Transparency with the line above. I did not re-run the seat's 46 mix cells in WebKit; its logs agree with LANDING. No site was built against the patch.

### Trees

No new tree was made and nothing was deleted. `trees/crit` holds round 4 on its branch `r4`. To repeat, from `trees/critw2`: `guarded -- node adv4.mjs chromium`, and under `guarded --exclusive webkit -- bash`, `wk-r4.sh` (the dark box, the dock, the mixes), `lvl.sh` (the level, by where it is set) and `lvl2.sh` (the cause and the line). Logs: `r4-*.log` beside them.
