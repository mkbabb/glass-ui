# The specular row for 11.1.2: what each site sees

Read from each site's source, read-only, on 2026-11-29, at the heads named below. Where `origin/master` is not the site's live line, the live line is named too.

The witness page mounts atlas's and Home Assistant's card configurations as glass Cards (`harness/app/Page.vue`, `card-atlas` and `card-ha`), and reads them in Chromium and Playwright WebKit (`ROOT.md`). Neither site's own build was run against the cure: atlas's live line pins glass 10.1.0, and Home Assistant's pins 11.1.0.

## What every site gets

- **No light follows the pointer** on any control, card or pane: dock seats and triggers, the glass Button and icon button, the Slider thumb, Cards, panes, sheets, dialogs and popovers. A hovered card changes no pixel, in either engine; on 11.1.1, 20,000 to 39,000 pixels in its centre changed.
- **A selected, checked, on, pressed, expanded or current rung or dock control keeps its still light at rest**, unchanged: 0.16 in light, 0.12 in dark.
  - While it is hovered or pressed, the light fades out over 0.2 s, and it returns on leave.
  - When the selection moves, by pointer, key or route, the light fades out of the old seat and into the new one over 0.2 s. It never cuts and never flashes.
  - On a phone, the seat just tapped keeps its light.
- **The glass Button and icon button answer hover.** In light the plate deepens by the dock seat's tint; in dark it lifts 8% toward the foreground. The hover tweens on the Button's own 180 ms clock.
- **No longer cut, now tweened:**
  - the Slider fill's hover densify (0.2 s);
  - the Slider thumb's ring (0.2 s);
  - the Select trigger's and toggle tile's hover (180 ms, the glass Button's clock). Their plate-over-floor skin stays on through the hover instead of being swapped for a flat colour.
- **A site that arms `.glass-specular-track` by name keeps the moving light there.** This is the opt-in.
- **`--glass-specular-capsule-hover` is gone.** No site's source sets it.
- **The glass Button stays a positioned box**, as on 11.1.1, so a site's absolutely placed child inside one still anchors to it.

## atlas

- **Lines read:** the live line `~/Programming/.u-build/lv-atlas` (`u/lv-atlas`, `da0528f`, 2026-11-24, glass 10.1.0), and `sci-report`'s `origin/master` (`bbcbd503`, 2026-09-23), which predates atlas's adoption of glass 10 and sets none of the touched names in source.
- **Glass cards.** All are glass `Card`s or `Surface`s, and none arms the light:
  - the story card (`src/editorial/StoryCard.vue`, tier `quiet`, surface `opaque`);
  - the selection panes (`src/filter/ui/SelectionSetPane.vue`, `src/interaction/SelectionDrilldownPanel.vue`, tier `quiet`);
  - the hover card (`src/interaction/HoverCard.vue`, a `Surface`).

  On 11.1.1 the hovered story card's top half brightens 1.84% to 1.86% in dark and 0.68% in light, and its centre changes in about 34,500 pixels: the "radial artifact". On the cure, 0 pixels change, in Chromium and WebKit, on all four grounds.
- **The dock crest** (`src/platform/chrome/dock/components/DockCrest.vue:68`) carries `glass-specular-track` by name with no `v-specular`, so it keeps a centred hover glint on both trees. It is a 44 px control, under the 240 px the family rule names for an armed surface. If atlas wants it gone, it drops the class.
- **Dock seats** lose the smudge. A selected seat keeps its still light at rest, dims while hovered, and fades between seats when the selection moves.
- **The figure dock's selects and toggles** fade on hover instead of cutting.
- **When:** at atlas's adoption of 11.1.x. Nothing on its 10.1.0 line changes.

## Home Assistant

- **Line read:** `hassos/master` (`0185da0d7`, 2026-11-28, glass 11.1.0). Its `origin/master` (`a820751bb`, 2026-07-05) predates its glass adoption.
- **The plate** (`frontend/src/tiles/plate_card.ts:17`) is a glass `Card` at its default `resting` tier with `backdropMode: "static"`. On 11.1.1 the hovered plate's top half brightens 1.05% to 1.17% in dark and up to 0.37% in light, and its centre changes in about 34,500 pixels: the "light band". On the cure, 0 pixels change, in both engines.
- **`--glass-specular-intensity-rest: 0`** on `:host` (`frontend/src/styles/tokens.css:58`) pins glass's own default; with the cure it does nothing more than before, and it can go. Its two component tests that read the intensity tokens (`tests/frontend/cards/glass-space/r10_fix1.component.ts:100`, `tests/frontend/component/core/blur_block.component.ts:150`) read values the cure keeps.
- **`--glass-specular-intensity-active`** stays, and lights the selected dock seat at rest, as its round 14 asked. On its phones, a tapped seat now keeps that light.
- **Motion tokens.** Its bridge (`frontend/src/styles/motion/tokens.css`) re-points glass's `--duration-*`, `--ease-*` and springs on `:host`. The Select trigger's and toggle tile's fill now reads `--engage-control-engage-release`, which the bridge does not re-point; the glass Button already reads that token there, from glass's own sheet (`www/glass/glass-ha.*.js`).
- **A hashed chunk name.** `frontend/src/core/sheet.css:134` names `dist/vSpecular-DMJo8pfD.js` in an `@source`. No component imports the directive on the cure, and the critic's library build of round 1 emitted no `vSpecular-*` chunk; this round changes no import, so that line names a missing file at the adoption. The same sheet lists every hashed chunk, so the adoption redoes those lines anyway.
- **Toggles.** The `Switch` has no `::before` on either tree, so it is unchanged.

## value.js

- **Line read:** `origin/master` `ad3a4df63`, 2026-11-28, glass 11.1.0.
- **Its source sets none of the touched names:** the armed class and directive, the specular tokens, `--dock-control-specular-size`, `--liquid-fill-strength`, the control-surface tokens and the capsule fill. `demo/test/glass/color-mix-depth.test.ts:16` names `--control-surface-bg-hover` in a comment, as the colour-mix lane's.
- **The four-site sweep's three snaps read as tweens:** the channel Slider's fill, the thumb ring, the Select triggers and toggle tiles.
- **Its own thumb rule can be trimmed.** `ComponentSliders.vue` extends glass's thumb transition with `box-shadow` on `--duration-fast`; glass's list now carries that leg on the same clock, so that line of its rule is redundant but harmless.
- **Glass Buttons** get a hover, and dock seats lose the smudge.

## keyframes

- **Line read:** `origin/master` `9ede803f`, 2026-11-28, glass 11.1.0.
- **Its source sets none of the touched names.** `scripts/observe/demo/live-session.mjs:807` lists `.glass-specular-track` among the selectors an observing script samples; that is a read, and it still finds the class wherever a site arms it.
- **The stage pane's "strange circular specular item"** (13 November) was the hovered rung's centred light, and it is gone.
- **The transport and scene docks' seats** lose the smudge, and their selected seat fades between seats.
- **The glass Buttons** answer hover with their plate.

## fourier

- **Line read:** `origin/master` `8fa4188`, 2026-11-28, glass 11.1.0.
- **Readers of touched names.** `web/e2e/slider-scrub-contrast.spec.ts:17` names `--liquid-fill-strength` at 88% in a comment; the registration's initial value is 88%, so the fill at rest is unchanged. `web/src/components/paper/PaperTocTree.vue:191` already rides `--engage-control-engage-release` for a row's background, the clock the control surface's fill now uses.
- **The app dock's seats** lose the smudge.
- **The Sliders** densify on hover over 0.2 s.

## daraksha

- **Line read:** `origin/master` `c2d0bb8`, 2026-11-28, glass 11.0.2.
- **The head dock** sets `--dock-control-specular-size: 0%` (`src/scripture/HeadDock.vue:185`). The token is kept, so its selected head-dock seat paints no still light, as now.
- **The theme seat in the owner's frame** loses the grey smudge. The gold ring, the warm disc and the crescent stay; the ring and the disc are daraksha's.
- **Other docks.** A selected seat elsewhere keeps its still light at rest.

## gaggle

- **Line read:** `origin/master` `648b2b0`, 2026-05-03. It carries no glass.
- **Its glass work** is on `site-redesign`, which was not read, so nothing here changes for gaggle's `origin/master`.
