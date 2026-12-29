# Letters

One a site, for the material in glass 12.0.0. Every file and line below was read at the commit named, and nothing was written in a site's own repository.

---

## atlas

Hi,

glass 12.0.0 is the release your blur block was waiting for, so most of this is deleting. I read `u/r13-m-atlas`.

Glass now blurs by 4, 6 and 8px on its three resting rungs, not at all on a floating one, and saturates by nothing. Those are the numbers on your root today. In `src/design/tokens/elevation.css`:

- (134) to (142), delete: from `--glass-blur-wash-radius: 4px;` through `--liquid-fill-blur: none;`. They are glass's own now, and `--control-surface-blur` no longer exists.
- (143) `--glass-veil-base: 0.18;` and (193) `--glass-veil-base: 0.22;`, delete. The token is gone, and so is the dark ink under it. Every plate is your `--card` at 89% or more, in light and dark. If you miss the thin plates, set `--glass-veil-wash: 0.1; --glass-veil-quiet: 0.14; --glass-veil-resting: 0.18;` in their place, but look at the new ones first.
- (154) `:is(.glass-floating, .glass-overlay):not([data-plate="firm"])`, the paper under your lists, menus, tooltips and dialogs, delete. You put it there because an unblurred list let the page through at 22 to 26%. A menu is 89% card now, a sheet 93% and a Dialog solid, and glass's own words read 4.5:1 on them over black or white. If you'd still like them solid, `--glass-veil-floating: 1; --glass-veil-overlay: 1;` on the root does it in one line. The hover card at (169) has its own plate and frost, so it stays as it is.
- (39) `--glass-veil-ink: var(--dock-paper);`, delete with its rule. The paper is `--card`, and so is the plate.
- (144) `--glass-border-dock: rgb(from var(--foreground) r g b / 18%);`, (187) `--dock-plate-expanded-border: var(--glass-border-dock);` and (188) `--dock-plate-collapsed-border: var(--glass-border-dock);`, keep all three. Your file has them down to go with the rest, but they're the rim and not the blur, and glass's own edge is still 8% open and 5% folded. They work unchanged.

Three more places:

- `src/design/tokens/color.css` (427) `--glass-veil-ink: var(--card);`, delete with its rule. A firm plate on White is the card already.
- `src/design/recipes/containers.css` (138) and (143) `--control-surface-blur: none;`, delete. On `u/o95-r13-latch-atlas`, your newest branch, they're at 139 and 144, and every other line here is the same.
- `src/contract/theme.ts` (211) `"--control-surface-blur",`, delete, and the same name in `tests/unit/contract/theme-facility.spec.ts` (128).

`tests/unit/design/tokens/rc1-blur-register.spec.ts` reads the block, so it shrinks with it. Its first five cases go, from (20) to (51): the rungs, the zeroed ones, the overlay's blur, the paper at (43) and the dark base at (50). The last, at (52), reads the dock's rim and stays, though it finds the block by its `§BLUR-REGISTER` heading, so leave that word over the rim. `rc1-dock-rim.spec.ts` and `dp6-dock-paper.spec.ts` read the three rim lines and pass as they are.

Your note says the firm plate leans on the overlay blur to hide the page. It doesn't need to any more. The plate is about 98% card there and hides it alone.

Thanks,
Mike

---

## sci-report

Hi,

One line in school-grades stops reaching its target on glass 12.0.0, and it fails without a word, so I'd do it first. I read `u/school-grades-p3`; on `u/school-grades-sci` and on your newest branch, `u/o95-r13-latch-sci`, the line is 231 and its test is at 261, and the others are the same.

- `dashboards/school-grades/styles/grades-tokens.css` (234) `--glass-blur-quiet: none;` sits on an ancestor. Glass now works a surface's blur out on the surface itself, so that a level set on one card reaches it. Your value needs to be there too. Add `.glass-quiet { --glass-blur-quiet: none; }` inside the page's scope. If you leave it, a quiet plate gets a 6px blur, over a plate that is 93% card.

You can leave the line where it is, and then `tests/unit/school-grades/tokens.spec.ts` (298) still passes.

In eddiediff, `--control-surface-blur` no longer exists, and no control blurs, so both of its lines go:

- `dashboards/eddiediff/styles/eddiediff-controls.css` (54) `--control-surface-blur: none;`
- `dashboards/eddiediff/tool/row/PlaceField.vue` (753) `--control-surface-blur: none;`

Two more you can clear when you like:

- `dashboards/school-grades/styles/grades-controls.css` (148) `--liquid-fill-blur: none;` is glass's default now.
- `tests/unit/h-theme-critical-css.spec.ts` (28) copies atlas's White rule, `--glass-veil-ink:var(--card)`. That token is gone, and atlas's rule goes with it.

Your plates get lighter in light and more solid in dark: they're all `--card` now, with no brown under them.

Thanks,
Mike

---

## value.js

Hi,

You asked for the pane's blur to stop smearing at its edge, so here's where that stands, and then the renames. Lines are at `origin/master`, and `val-431` has the same ones.

Chrome doesn't need the carrier any more. I couldn't read the blur in Safari, so please look at a pane there without it, and delete it if the edge is clean. It's in `demo/styles/shell.css`, from (748) `.pane-wrapper:has(> .glass-resting)::before,` to the `@supports` block's end, with the rule that turns the card's own filter off. On 12.0.0 a resting plate is 97% card over an 8px blur. I laid a white line just inside the edge of one on black, and read it in Chrome 6, 10 and 16px in against the same plate sampled 64px past every side. They're within 0.02 of lightness of each other, on all five rungs, light and dark. A thin plate still shows it (I got 0.04 at 14% alpha, 6px in), so keep the carrier if you make those panes thin again.

The renames:

- `demo/styles/shell.css` (367) `--input-on-glass: var(--well-bg);` becomes `--glass-well: var(--well-bg);`
- `demo/workbenches/generate/GenerateControls.vue` (449) `--input-on-glass: transparent;` becomes `--glass-well: transparent;`

Your ink model reads glass's numbers, and they changed. There's no veil ink and no base. A plate is `--card`, floating at 0.892, quiet at 0.932 and resting at 0.972, the same in both themes, and nothing is saturated behind it. In `demo/color-session/ink.ts`:

- (57) `ink: { light: "oklch(0.28 0.035 70)", dark: "oklch(0.17 0.03 70)" },` becomes `ink: { light: "hsl(30 85% 97%)", dark: "hsl(26 22% 17%)" },`
- (58) `base: { light: 0.14, dark: 0.18 },` becomes `base: { light: 0.892, dark: 0.892 },`
- (63) `quiet: -1,`, (64) `resting: 0,` and (65) `floating: 1,` become 1, 2 and 0
- (425) `export const PRODUCER_BACKDROP_SATURATE = 1.5;` becomes 1

Three test files hold the old plate, and they move further than that. I've put the whole change in a patch, `valuejs-ink.patch`, which applies to `val-431` and to `origin/master`. With it, `test/ink.test.ts`, `test/ink-real-composite.test.ts` and `demo/test/about/ss8-b09-ink.test.ts` pass on 12.0.0, 79 of 79. What it does to them:

- The eight recorded pixels in `ink-real-composite.test.ts` are new ones, read in Chrome off glass's own plates over your eight greys.
- The headroom an ink couldn't reach is reachable on every plate now. The two cases that needed an unreachable one read the bare ground instead, so the crash they guard is still covered.
- The five tests in `producer-held.json` that were waiting on glass pass, so their rows go, and they run as plain tests.
- No light plate turns its ink to cream any more, over any ground. The cases that expected one now say so.
- The dark field was held under 0.55 so its words would read. They read at 0.98 now, over your whole grid. The patch leaves `DARK_FIELD_CEILING` where it is, since lifting it changes how the site looks. That's yours to try.

Your two `--shadow-card` lines are fine as they are.

Thanks,
Mike

---

## keyframes.js

Hi,

Nothing breaks for you on glass 12.0.0's material. One rule stops doing anything: `demo/styles/page-swap.css` (50) `backdrop-filter: var(--glass-blur-floating);` puts the sheet's frost on its images during a page swap, and a floating plate has no frost now, so it reads `none`. You can delete that line and the group's `backdrop-filter: none;` at (45). If you'd like the frost back on that sheet, set `--glass-blur-floating: blur(20px)` on it and keep both.

Thanks,
Mike

---

## fourier-analysis

Hi,

There's one thing to change in fourier for glass 12.0.0, and it's the words on a pressed hue chip in dark. I read `f62g`.

A Card in dark is now a real card, where it was mostly the black page showing through. Your chip's words were mixed for the black. On the new card I read them at 3.5 to 3.8:1.

The rules are in `web/src/style.css`, at (394) `.hue-chip[data-state="on"] {` and (398) for the hover. Glass has a token that does this job, so you can replace both rules with one:

`.hue-chip { --toggle-tint: var(--chip-hue); }`

It fills at 20%, rims at 55%, and keeps the words in the same hue at 4.5:1 or more, hovered too, whatever the colour.

`MorphShapePreview.vue` (379) has the same 75% mix in `web/src/components/morph/`. If that sits on a card in dark, have a look at it.

And your `glass-opaque` cards draw no blur at all now, so the frames you lost on /equation shouldn't come back.

Thanks,
Mike

---

## daraksha

Hi,

Please do this one before you take glass 12.0.0, because without it your dock loses its plate. I read `origin/master`.

Two places raise the dock's veil with `--glass-veil-base`, and that token is gone, so the value comes out empty:

- `src/shell/SiteDock.vue` (380) `--glass-veil-dock: var(--glass-veil-base);`
- `src/shell/ControlsSeat.vue` (203), the same line

Delete both. You wrote them to make the dock a bit less see-through, and glass's own dock is now 89% card, which goes further than you did. If that's too solid, set a number instead, `--glass-veil-dock: 0.6;` say, and check the words over your pictures.

The test follows: `e2e/dock.spec.ts` (295) reads `--glass-veil-base`, which becomes `--glass-bound`, and (300) `expect(veil.rung, "still a veil").toBeLessThan(0.5);` only holds if you set a thin number.

A Card the size of the page, which you wrote to us about: its blur is half what it was. I timed one over moving colour, not your page itself. On a GPU both kinds hold 120 frames a second. With no GPU, a live one draws about 48 and `backdrop-mode="static"` draws 120. Over a still ground they look the same, so keep `static` on yours.

`src/pages/PortraitsPage.vue` (909) `--glass-blur-floating: none;` is glass's default now, and can go.

Thanks,
Mike

---

## gaggle

Hi,

Two things for gaggle in glass 12.0.0. Your palette check reads glass's token files, and it will throw, because two of the tokens it looks for are gone. And your dock in dark would come out white. I read `site-r-w6`.

The dock first. `dashboard/src/report/styles/dock.css` (55) `--glass-veil-ink: oklch(0.96 0.006 220);` made a pale frost at a low alpha. There is no veil ink now, and a plate is your `--card` at 89% or more, so delete that rule. Don't move the colour to `--card`, or you'd have a white dock on a dark page.

The popup keeps its grey: `dashboard/src/report/styles/popup.css` (38) `--glass-veil-ink: oklch(0.2 0.006 255);` becomes `--card: oklch(0.2 0.006 255);`. Its (24) `--glass-blur-floating: none;` is glass's default now, but two of your tests look for the line, so leave it.

The palette check is `dashboard/scripts/check/palette.mjs`. A Dialog's plate is now simply the solid card, which makes the check shorter:

- (215) to (219), the `ink` helper that looks for `--glass-veil-ink`, goes.
- (220) and (221), the `--glass-veil-dialog` pattern and its throw, go. The token is `1`.
- (224) and (225): the `ink` is your own `--card` for that theme, and `rung` is `1`.
- (243) and (244) read `"--glass-veil-ink"` out of popup.css, and become `"--card"`.

In the prototypes, `dashboard/proto/kit/tokens.css` (39) `--glass-veil-ink: var(--paper);` can go, since your card is the paper already, and (40) and (56) `--glass-veil-base: 1;` become `--glass-bound: 1;`. `dashboard/proto/R/kit/tokens.css` has the same three at (30), (31) and (43). `dashboard/proto/F5/style.css` (254) `background: var(--glass-veil-ink);` becomes `background: var(--card);`

Thanks,
Mike

---

## Home Assistant

Hi,

glass 12.0.0 takes out most of what the kit had to switch off by hand. I read `apx/regain-restore`, and these lines are the same on `master` unless I say so.

Two tokens you generate are gone. In `frontend/scripts/codegen-theme.ts`:

- (111) `["input-on-glass", "input-on-glass"],`, delete. Glass's field fill is `--glass-well` now, and it follows your `--card` by itself, so there's nothing to bridge.
- (118) `["veil", "glass-veil-ink"],`, delete. A plate is `--card` now, with nothing under it.

`frontend/scripts/theme_ha.ts` (171) `{ "glass-veil-ink": "plate-veil" }` becomes `{ "card": "plate-veil" }`

I made those changes and ran the generator on the 12.0.0 package. It writes the whole theme, and an HA card comes out as your plate-veil at 97%. Run it before you commit, since the theme file is checked against it.

In `frontend/src/styles/tokens.css`:

- (27) `--input-on-glass: var(--l-color-input-on-glass);`, delete
- (33) `--glass-veil-ink: var(--l-color-veil);`, delete
- (56) and (57), `--control-surface-blur: none;` and `--liquid-fill-blur: none;`, delete. The first is gone and the second is the default.
- (80) to (85), the whole rule for `.glass-capsule`, fields and control surfaces, delete. None of them blurs.
- (97) to (100), the rule on `.slider-range > .glass-grasp-carrier`, delete. The carriers draw nothing now.

`frontend/src/tiles/css/plate.css` (22) `--glass-veil-ink: var(--l-color-plate-veil);` becomes `--card: var(--l-color-plate-veil);`. Your dark plate-veil is glass's old brown, `oklch(0.17 0.03 70)`, so that's one to choose again by eye.

`frontend/scripts/gates/library_reach_rows.ts` loses the two rows for the rules you deleted, at (143) and (185).

Then the blur counts, which drop. A sheet on a computer drew two, its plate and the veil behind it. The plate draws none now. The veil draws none in light, and in dark it dims with `contrast(1.03) brightness(0.8)`.

- `tests/frontend/e2e/gates/inspect_types.ts` (20) `DOCK_PLATES + 2` becomes `DOCK_PLATES + 1`, and in light it's `DOCK_PLATES`
- `tests/frontend/component/core/blur_block.component.ts` (242) looks for `glass-focus-veil blur\(20px\)`, which is `glass-focus-veil contrast` in dark
- `tests/frontend/component/core/people_blur.component.ts` (137) expects one veil in both themes, and light has none

Thanks,
Mike

---

## slides

Hi,

This one is for the parkway deck on glass 12.0.0, both lines in `src/decks/parkway-lab/theme.css` at `npig`. The veil's own colour is gone, and a plate is `--card`.

- (61) `--glass-veil-ink: light-dark(oklch(0.985 0.012 88), oklch(0.255 0.024 212));`, delete. The slide sets its card a few lines above, and the plates take that.
- (41) `--glass-veil-ink: light-dark(var(--pk-stock), var(--pk-night-plate));` becomes `--card: light-dark(var(--pk-stock), var(--pk-night-plate));`. The two thickened ends under it, 0.86 and 0.9, can go as well. Glass's dock is 89% by itself.

`src/styles/deck-theme.css` reads `--glass-blur-resting` at (178) and (194). That still works, at 8px where it was 16.

Thanks,
Mike

---

## the invitation

Hi,

The guest pages need two deletions for glass 12.0.0, and the admin page has a choice to make. I read `refine`.

In `src/styles.css`, (2640) and (2684) `--control-surface-blur: none;`, delete. The token is gone and those controls have no blur. Your `--glass-blur-floating: none;` lines are the default now, and harmless.

In `admin/style.css`:

- (114) `--glass-veil-ink: oklch(99% 0.006 84);` and (168) `--glass-veil-ink: oklch(23% 0.05 356);` go. You set them because glass's veil was a dark ink that muddied the cream. It's your `--card` now, in both themes.
- (115) `--glass-veil-base: 0.5;` and (169) `--glass-veil-base: 0.55;` go too. The plates come out at 89% and up. If you want the half-clear look back, `--glass-veil-wash: 0.42; --glass-veil-quiet: 0.46; --glass-veil-resting: 0.5;` is what you had.

Thanks,
Mike

---

## the wedding tracker, by way of the wedding desk

Hi wedding desk,

The tracker's source is closed to me and its page asks for a sign-in, so I haven't read it. Would you search it for these before it takes glass 12.0.0? They're gone, or they mean something else now, and none of them fails with an error.

- `--glass-veil-ink`: a plate is your `--card` now. Set on the root to your card, delete the line. Set on one surface, set that surface's `--card` to the same colour.
- `--glass-veil-base`: delete it, and every plate is 89% card or more. To keep thin ones, set `--glass-veil-wash`, `--glass-veil-quiet` and `--glass-veil-resting` to numbers of your own, and check the words on them.
- `--input-on-glass`: it's `--glass-well` now, set or read.
- `--control-surface-blur` and `--glass-focus-veil-blur`: delete. Fields and buttons draw no blur, and neither does the veil behind a Dialog.
- `--glass-blur-quiet`, `-wash` or `-resting` set on a parent: move the line onto the glass surface itself, or it no longer reaches it.
- White words on a fill of `--primary`, `--destructive` or `--info` in dark: use `--primary-foreground` and its kin. The fills are lighter inside a menu, a popover or a sheet, and white reads about 2:1 there.

If a line turns up that this doesn't cover, send it to me with its file and I'll answer for it.

Thanks,
Mike

---

## speedtest

Hi,

speedtest needs nothing changed to build on glass 12.0.0's material. Three small things while you're in there, at `glass-10.1`.

`src/components/survey/SurveyStep.vue` (46) and (167) have been waiting for a field rung from glass, under the name `--input-on-glass`. It's here as `--glass-well`: your card a tone deeper, a little see-through, no blur. You can point the survey's local colour at it.

`--glass-backdrop` is read by nothing in glass any more. You set it in `src/design/register.css` (161) and (236), and in `src/design/tokens.css` (1179). Delete all three.

Your instrument chassis takes the new plate by itself, 89% of your card where it was 10%, so look at how the phase colour sits on it. It reads `--glass-blur-quiet` at `src/design/instrument-chassis.css` (64), and that's 6px now.

Thanks,
Mike

---

## parkway

Hi,

Three lines in `src/style.css` for glass 12.0.0, at `npig/v3`:

- (108) `--glass-veil-ink: color-mix(in oklab, var(--paper) 35%, white);` becomes `--card: color-mix(in oklab, var(--paper) 35%, white);`. A plate is the card now, with no ink under it.
- (109) `--glass-veil-base: 0.5;` and (135) `--glass-veil-base: 0.08;`, delete. The token is gone.

That makes your plates solid enough for text over the map, 89% and up. By night they were 8%, so that's where you'll notice it. If you'd rather keep them thin, set `--glass-veil-wash`, `--glass-veil-quiet` and `--glass-veil-resting` to 0.42, 0.46 and 0.5 by day and 0, 0.04 and 0.08 by night, and check the words over the water.

Thanks,
Mike

---

## gregg

Hi,

Three lines in `src/style.css` for glass 12.0.0. I read your working tree.

- (149) `--glass-veil-ink: oklch(0.985 0.012 85);` becomes `--card: oklch(0.985 0.012 85);` if your card isn't that already. Glass has no veil ink now, and a plate is the card.
- (150) `--glass-veil-base: 0.5;` and (155) `--glass-veil-base: 0.08;`, delete. The token is gone.

Your light plates were half clear, and by night almost all clear. They're 89% and up now. To keep the old ones, set `--glass-veil-wash`, `--glass-veil-quiet` and `--glass-veil-resting` to 0.42, 0.46 and 0.5 by day and 0, 0.04 and 0.08 by night.

The figures' `backdrop-mode="static"` stays as it is, and it's still the right call: it costs nothing to draw.

Thanks,
Mike
