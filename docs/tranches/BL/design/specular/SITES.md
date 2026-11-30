# The specular row for 11.1.2: what each site sees

Read from each site's source, read-only, on 2026-11-29, at the heads named below. Where `origin/master` is not the site's live line, the live line is named too. Round 3 re-read every site for glass Buttons that hold a state (a glass Button is any `Button` whose emphasis is primary or secondary, the default), and for detented Sheets. Round 4 checked every head again: each is where round 3 read it, except Home Assistant's deploy line, which moved with no change under `frontend/`.

The witness pages mount atlas's and Home Assistant's card configurations as glass Cards (`harness/app/Page.vue`, `card-atlas` and `card-ha`), and glass Buttons that hold a state the way atlas, fourier and value.js hold one (`harness/r3/app/Page3.vue`). Both are read in Chromium and Playwright WebKit (`ROOT.md`). Round 3's own records of those reads went in the 16:00 wipe; the critic's round-3 records (`record/critic-r3/`) reproduce them, and round 4's built page is byte for byte round 3's. No site's own build was run against the cure: atlas's live line pins glass 10.1.0, and Home Assistant, value.js, keyframes and fourier pin 11.1.0.

## What every site gets

- **No light follows the pointer** on any control, card or pane: dock seats and triggers, the glass Button and icon button, the Slider thumb, Cards, panes, sheets, dialogs and popovers. A hovered card changes no pixel, in either engine; on 11.1.1, 20,000 to 39,000 pixels in its centre changed.
- **A selected, checked, on, pressed, expanded or current rung, dock control or glass Button keeps its still light at rest**, unchanged: 0.16 in light, 0.12 in dark.
  - For a glass Button this is a toggle that carries `aria-pressed="true"`, and a menu or popover trigger while its menu is open (reka writes `aria-expanded="true"`). At rest it is pixel for pixel what 11.1.1 shows.
  - While it is hovered or pressed, the light fades out over 0.2 s, and it returns on leave. On 11.1.1 it stayed lit under the pointer, and on a glass Button it followed the pointer.
  - When the state changes, by pointer, key or route, the light fades out of the old seat or Button and into the new one over 0.2 s. It never cuts and never flashes. On 11.1.1 a glass Button's light faded over 0.3 s, and a rung's cut.
  - On a phone, the seat or Button just tapped keeps its light.
- **The glass Button and icon button answer hover.** In light the plate deepens by the dock seat's tint; in dark it lifts 8% toward the foreground. The hover tweens on the Button's own 180 ms clock.
- **Under reduced motion a press steps past the hover,** as a dock seat's press steps past its hover: in light the plate takes one rung more of its veil than it shows hovered; in dark it lifts further toward the foreground, to 11%, the seat's dark press. On 11.1.1 a press there read 2 to 8 levels in light and at most 1.3 in dark.
- **No longer cut, now tweened:**
  - the Slider fill's hover densify (0.2 s);
  - the Slider thumb's ring (0.2 s);
  - the Select trigger's and toggle tile's hover (180 ms, the glass Button's clock). Their plate-over-floor skin stays on through the hover instead of being swapped for a flat colour.
- **A dragged glass surface holds no light.** On 11.1.1 a detented Sheet lit a centred disc while it was dragged (0.12 in dark, 0.16 in light), since `[data-dragging]` was in the state list. The pointer is on a dragged surface, so it now reads as every other surface under the pointer: unlit.
- **A site that arms `.glass-specular-track` by name keeps the moving light there.** This is the opt-in.
- **`--glass-specular-capsule-hover` is gone.** No site's source sets it.
- **Two names stay until 12.0.0 and are deprecated.** `.glass-capsule-hover` changes nothing outside a dock. The Button's `--glass-btn-press-t` write drives only the moving light of a Button a site also arms with `.glass-specular-track`. The library still puts the class on its glass Buttons, chips, Select triggers, toggle items and Configurator's preset chips, and Home Assistant's chips carry it too. Outside a dock no rule reads it.
- **The glass Button stays a positioned box**, as on 11.1.1, so a site's absolutely placed child inside one still anchors to it.

## atlas

- **Lines read:** the live line `~/Programming/.u-build/lv-atlas` (`u/lv-atlas`, `0adfdff`, 2026-11-29, glass 10.1.0), and `sci-report`'s `origin/master` (`bbcbd503`, 2026-09-23), whose dashboards pin glass 7.0.0.
- **Glass cards.** All are glass `Card`s or `Surface`s, and none arms the light:
  - the story card (`src/editorial/StoryCard.vue`, tier `quiet` by default, surface `opaque`);
  - the selection panes (`src/filter/ui/SelectionSetPane.vue`, `src/interaction/SelectionDrilldownPanel.vue`, tier `quiet`);
  - the hover card (`src/interaction/HoverCard.vue`, a `Surface`).

  On 11.1.1 the hovered story card's top half brightens 1.84% to 1.86% in dark and 0.68% in light, and its centre changes in about 34,500 pixels: the "radial artifact". On the cure, 0 pixels change, in Chromium and WebKit, on all four grounds.
- **The readout drill's three toggles** (`src/interaction/ReadoutDrill.vue:98`, `:111`, `:123`): pin, compare and focus are secondary glass Buttons with `aria-pressed`. Each keeps its still light while on, as on 11.1.1, and loses it under the pointer instead of having it follow the pointer. Pin and focus also take atlas's own `--on` fill; compare shows its state by glass's light alone, so this is the toggle that would have looked idle without it.
  - **Pin and focus, while on, answer hover only by their light fading.** atlas paints the on fill as an unlayered `background` (`ReadoutDrill.vue:174-185`), which glass's layered hover cannot reach, so their plate does not step.
  - On a copy of the held secondary Button wearing that fill, in Chromium, hover changes the face by +0.02 levels in light and −0.89 in dark on the cure (`record/critic-r3/forced-chromium.json`, `atlasOn`). In dark the face dims a little. On 11.1.1 it changed by 0, with the light staying lit and following the pointer.
  - **A way through, in part.** If atlas puts its on fill into `--glass-capsule-fill` instead, the capsule's rest fill reads that token first (`glass-capsule.css:52-53`).
    - In dark, glass's hover and press mix from the rest fill, so they ride on atlas's fill.
    - In light they step the veil (`--glass-veil`, `veil.css:75-77`). A set `--glass-capsule-fill` replaces the veil in the plate, so the light hover rides on atlas's fill only if that fill is mixed from `var(--glass-veil)`.

    atlas should hear this with the adoption.
- **The dock crest** (`src/platform/chrome/dock/components/DockCrest.vue:68`) carries `glass-specular-track` by name with no `v-specular`, so it keeps a centred hover glint on both trees. It is a 44 px control, under the 240 px the family rule names for an armed surface. If atlas wants it gone, it drops the class.
- **Dock seats** lose the smudge. A selected seat keeps its still light at rest, dims while hovered, and fades between seats when the selection moves.
- **The phone sheets** (`FilterPanel.vue:474`, `DataDialog.vue:162`, `EntityDetail.vue:409`, `GlossaryDialog.vue:134`) are detented, and hold no light while dragged.
- **The figure dock's selects and toggles** fade on hover instead of cutting.
- **sci-report's herbarium cell** (`dashboards/vft-germination/story/points/02-the-design/Point.vue:169`) is a secondary Button with `aria-pressed`. Nothing changes on its 7.0.0 pin.
- **When:** at atlas's adoption of 11.1.x. Nothing on its 10.1.0 line changes.

## Home Assistant

- **Line read:** `hassos/master` (`e98bc82f8`, 2026-11-29, glass 11.1.0). Since `06d4dc40c`, which round 3 read, nothing under `frontend/` changed; since `0185da0d7`, which round 2 read, only `frontend/src/generated/contract.*`. Its `origin/master` (`a820751bb`, 2026-07-05) predates its glass adoption.
- **The plate** (`frontend/src/tiles/plate_card.ts:17`) is a glass `Card` at its default `resting` tier with `backdropMode: "static"`. On 11.1.1 the hovered plate's top half brightens 1.05% to 1.17% in dark and up to 0.37% in light, and its centre changes in about 34,500 pixels: the "light band". On the cure, 0 pixels change, in both engines.
- **Its chips are not lit.** The capsule, tile and car chips (`frontend/src/tiles/chip.ts:34`, `capsule.ts:71`, `tile.ts:188`, `:208`, `car.ts:138`) carry `aria-pressed` and `.glass-capsule`, but they are glass chips, not glass Buttons. The state light names `.button.glass-capsule`, so a chip stays unlit on the cure as it is on 11.1.1. Its cards and tiles mount glass Buttons (`h(Button, …)`, 29 calls), and none of them sets `aria-pressed` or `aria-expanded`.
- **One Button sits under a reka trigger, and it is quiet.** The floor row's Button in the automatic card (`frontend/src/cards/glass-automatic/devices.ts:78`) is a `CollapsibleTrigger`'s child, so reka writes `aria-expanded` on it. It is `emphasis: "quiet"`, which carries no `.glass-capsule` and no `::before`, so it is unlit open or closed on both trees. The other reka triggers Home Assistant mounts (`tiles/choice_list.ts:50`, `tiles/tip.ts:36`, `tiles/dock_menu.ts:38`) hold no glass Button that can take a state: the choice list's trigger is its own element; a tooltip's trigger writes `aria-describedby` and a `data-state` (`closed`, `delayed-open`, `instant-open`) the state list does not name; and the dock menu's trigger is glass's `DockTrigger`, a dock control. It carries `.is-active` as the current page's seat, so it keeps its still light at rest and loses it under hover and press, as the selected dock seat does.
- **Its hover witness's comment is wrong on both trees.** `tests/frontend/e2e/witness/r13_u6_hover.witness.ts:4-6` says glass's `.glass-capsule-hover:hover` raises the capsule's catch-light under a lit capsule's words. A chip carries no light on 11.1.1 or on the cure, so whatever moves that band is not glass's light. The witness records and does not gate, so nothing fails; the comment can be corrected at the adoption.
- **`--glass-specular-intensity-rest: 0`** on `:host` (`frontend/src/styles/tokens.css:58`) pins glass's own default; with the cure it does nothing more than before, and it can go. Its two component tests that read the intensity tokens (`tests/frontend/cards/glass-space/r10_fix1.component.ts:100`, `tests/frontend/component/core/blur_block.component.ts:150`) read values the cure keeps.
- **`--glass-specular-intensity-active`** stays, and lights the selected dock seat at rest, as its round 14 asked. On its phones, a tapped seat now keeps that light.
- **The phone sheet** (`frontend/src/tiles/sheet.ts`) rides glass's detents; where its plate is a glass rung, it holds no light while dragged.
- **Motion tokens.** Its bridge (`frontend/src/styles/motion/tokens.css`) re-points glass's `--duration-*`, `--ease-*` and springs on `:host`. The Select trigger's and toggle tile's fill now reads `--engage-control-engage-release`, which the bridge does not re-point; the glass Button already reads that token there, from glass's own sheet (`www/glass/glass-ha.*.js`).
- **A hashed chunk name.** `frontend/src/core/sheet.css:134` names `dist/vSpecular-DMJo8pfD.js` in an `@source`. No component imports the directive on the cure, and the critic's library build of round 1 emitted no `vSpecular-*` chunk; rounds 2 to 4 change no import, so that line names a missing file at the adoption. The same sheet lists every hashed chunk, so the adoption redoes those lines anyway.
- **Toggles.** The `Switch` has no `::before` on either tree, so it is unchanged.

## value.js

- **Line read:** `origin/master` `ad3a4df63`, 2026-11-28, glass 11.1.0.
- **Its source sets none of the touched names:** the armed class and directive, the specular tokens, `--dock-control-specular-size`, `--liquid-fill-strength`, the control-surface tokens and the capsule fill. `demo/test/glass/color-mix-depth.test.ts:16` names `--control-surface-bg-hover` in a comment, as the colour-mix lane's.
- **The featured-palette toggle** (`demo/palettes/admin/panels/AdminUsersPanel.vue:230`), a secondary glass Button with `aria-pressed`, keeps its still light while a palette is featured, and loses it under the pointer.
- **The four-site sweep's three snaps read as tweens:** the channel Slider's fill, the thumb ring, the Select triggers and toggle tiles.
- **Its own thumb rule can be trimmed.** `ComponentSliders.vue` extends glass's thumb transition with `box-shadow` on `--duration-fast`; glass's list now carries that leg on the same clock, so that line of its rule is redundant but harmless.
- **Glass Buttons** get a hover, and dock seats lose the smudge.

## keyframes

- **Line read:** `origin/master` `9ede803f`, 2026-11-28, glass 11.1.0.
- **Its source sets none of the touched names.** `scripts/observe/demo/live-session.mjs:807` lists `.glass-specular-track` among the selectors an observing script samples; that is a read, and it still finds the class wherever a site arms it.
- **The stage pane's "strange circular specular item"** (13 November) was the hovered rung's centred light, and it is gone.
- **The spring scene's Reveal toggle** (`demo/scenes/spring/StartingStyleTarget.vue:61`), a glass Button with `aria-expanded` and `data-state="on"` while its card shows, keeps its still light then.
- **The controls pane's sheet** (`demo/components/instrument/pane/ControlsPaneWrapper.vue:254`) is detented, and holds no light while dragged.
- **The transport and scene docks' seats** lose the smudge, and their selected seat fades between seats.
- **The glass Buttons** answer hover with their plate.

## fourier

- **Line read:** `origin/master` `8fa4188`, 2026-11-28, glass 11.1.0.
- **Readers of touched names.** `web/e2e/slider-scrub-contrast.spec.ts:17` names `--liquid-fill-strength` at 88% in a comment; the registration's initial value is 88%, so the fill at rest is unchanged. `web/src/components/paper/PaperTocTree.vue:191` already rides `--engage-control-engage-release` for a row's background, the clock the control surface's fill now uses.
- **The convergence play toggle** (`web/src/components/equation/convergence/ConvergenceTimeline.vue:79`), a secondary icon Button with `aria-pressed`, keeps its still light while the sweep plays.
- **The audit log's Filters button** (`web/src/components/admin/AdminAuditLog.vue:443`), a secondary glass Button under a `PopoverTrigger`, keeps its still light while the popover is open.
- **The app dock's seats** lose the smudge.
- **The Sliders** densify on hover over 0.2 s.

## daraksha

- **Line read:** `origin/master` `c2d0bb8`, 2026-11-28, glass 11.0.2.
- **The head dock** sets `--dock-control-specular-size: 0%` (`src/scripture/HeadDock.vue:185`). The token is kept, so its selected head-dock seat paints no still light, as now.
- **The theme seat in the owner's frame** loses the grey smudge. The gold ring, the warm disc and the crescent stay; the ring and the disc are daraksha's.
- **Other docks.** A selected seat elsewhere keeps its still light at rest. No glass Button in its source holds a state.

## gaggle

- **Line read:** `origin/master` `648b2b0`, 2026-05-03. It carries no glass.
- **Its glass work** is on `site-redesign`, which was not read, so nothing here changes for gaggle's `origin/master`.

