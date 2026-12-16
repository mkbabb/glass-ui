# The spring steps, from glass-ui 11.4.0: what each site sees

Each site was read on 2026-12-15 at the ref it ships from, with `git show` and `git grep` only
(`tools/sites.sh`, `tools/site-moves.sh`; the readings are in `readings/sites/`). No ref was
fetched. Round 2 added the version ranges in each manifest, the sites' view-transition code,
and any reader of `useSpringMount` or of a Dialog's `origin` (none). Round 3 read each site's
reduced-motion view-transition code again for a fade of one picture (keyframes.js's demo is
the one), and read keyframes.js's swap on both trees (`proof/site-fade.mjs`,
`readings/w3/site-fade-*.json`).

| Site | Ref read | glass | keyframes.js |
|---|---|---|---|
| atlas | `~/Programming/atlas` `u/lv-atlas` `d581ebb` (2026-12-02) | 10.1.0 | `^6.1.0`, and 6.1.0 exactly in its dev dependencies; value.js 4.2.0 |
| sci-report | `origin/master` `bbcbd503` (2026-09-23) | 7.0.0 (`dashboards/`) | 6.0.0 |
| value.js | `origin/master` `b447e4304` (2026-11-29) | 11.1.0 | 6.0.0 (`^6.0.0`) |
| keyframes.js | `origin/master` `fae4b7c4` (2026-12-04) | 11.1.0 | its own |
| fourier | `origin/master` `8fa4188` (2026-11-28) | 11.1.0 (`web/`) | 6.3.0; value.js 4.2.0 |
| daraksha | `origin/master` `33b37e7` (2026-12-14) | 11.1.4 | 6.6.0 |
| gaggle | `site-r-w6` `3d65f12b` (2026-12-14); `origin/master` `648b2b05` names no glass | 11.2.2 | 6.5.0 |
| Home Assistant | `master` `f2a1bf5fd` (2026-12-15; its `origin` is the box, at July) | 11.2.1 | 6.5.0 |
| the invitation | `r-1209` `b0ed834` (2026-12-09); `master` `5f77d43` names no glass | 11.2.2 | 6.4.0 |

What reaches every site that loads glass's tokens:

- **The keyframes.js floor.** glass 11.4.0 lists `@mkbabb/keyframes.js` `^6.6.1` as its peer.
  A site that pins an earlier version exactly (atlas's dev dependency, fourier, daraksha,
  gaggle, Home Assistant, the invitation) gets a refusal from `npm install` until the pin
  moves. value.js asks for `^6.0.0`, a range that already takes 6.6.1, so npm can move its
  lock. keyframes.js 6.6.1 depends on value.js 4.3.0 exactly, so atlas and fourier, on 4.2.0,
  carry a second value.js under keyframes.js unless they move to 4.3.0 in the same change.
  Every `@mkbabb/glass-ui/motion` import links keyframes.js's sampler, so a site that forces
  an older keyframes.js past the refusal fails at build for any `/motion` composable, not
  only `playSpring`. This is the owner's question 2 (LANDING.md).
- **The curves and clocks.** Each `--spring-*` is a `cubic-bezier()`, and each `-duration`
  returns to its band settle (press 0.12 s, present 0.20 s, dock 0.21 s, panel 0.45 s, bloom
  0.37 s, world 0.57 s), the lengths every site's code was written against before 11.1.2.
  The exit clocks are unchanged, apart from the overlay's, which moves from 250 ms to 222 ms.
- **Reduce Motion.** Every spring clock is 0 s, so a fade a site times on a spring clock lands
  at once. glass's own fades and colour changes run 150 ms or less. A view transition, glass's
  `startViewTransition` and its route changes included, cross-fades in place over 150 ms,
  where glass's helper swapped the page in one frame; a route change names no window there,
  so the whole page crosses. glass fades both pictures of every view transition and adds
  them, so a site that fades one picture itself sees the shared page brighten for a moment
  (keyframes.js's demo, below). glass no longer zeroes a site's own transitions, so a
  Tailwind utility that moves something keeps its own clock (owner's question 3).
- **Overlays and entrances.** Dialog, Sheet, Popover, Toast, the route zoom, chart bars and a
  staff's notes enter on bloom and land still. A Dialog grown from its opener grows on bloom
  too, and `useSpringMount` rides bloom when no row is named. No site reads either.
- **Plates and fields.** A glass plate's fill and shadow, a field's channels, a sortable
  list's fills and a Dialog's plate fade over 200 ms (280 ms on 11.3.0), off the press spring.

sci-report's `origin/master` is on glass 7.0.0 and meets none of this until it moves; it gets
no letter. Its live line is atlas's (below).

## atlas

Hi atlas,

glass 11.4.0 moves its springs onto curves Safari can run off the main thread, and it
changes a few things your pages will notice. You're on 10.1.0 today, so these land when you
move.

The first is a dependency. glass now needs `@mkbabb/keyframes.js` 6.6.1 or later. Your
`package.json` asks for `^6.1.0`, which is fine, but your dev dependencies pin 6.1.0
exactly, so npm will refuse glass 11.4.0 until that pin moves. keyframes.js 6.6.1 brings
value.js 4.3.0 with it, and you're on 4.2.0, so moving value.js to 4.3.0 in the same change
keeps one copy of it. Could you take both together?

Each `--spring-*` token is now a single `cubic-bezier()`. Safari hands that curve to its
compositor in every version we support, so a press or a glide keeps moving while a chart is
busy. Each `--spring-*-duration` is the length you already know: your dock spec's 210 ms
for the dock row is right again.

Two of your lines ride `--spring-panel`, which still overshoots by about 4 %:

- `src/editorial/AnimatedRule.vue:185`, the rule's seam drawing in. That's an entrance, and
  glass's own entrances no longer pass their rest. If you'd like the seam to land still,
  `--spring-bloom` on `--spring-bloom-duration` (370 ms) does it.
- `src/platform/chrome/dock/Dock.css:360`, the phone bar's deploy. A deploy is what panel is
  for, so I'd keep it.

The comment at `src/design/tokens/motion.css:17-18` says the popover's bloom rides the panel
row. From 11.4.0 it rides `bloom`. The words are all that's stale there. Your Selects'
carets turn on the present spring and stop at their rest, as glass's carets do.

`src/platform/chrome/dock/site-transition.ts:169-171` says glass's reduced-motion rule sets
every view-transition animation to none, so your route change takes its own 120 ms outlet
fade there. From 11.4.0 glass's rule cross-fades a view transition in place over 150 ms
instead. Your fade still works as it is; if you'd rather let the transition run under
Reduce Motion too, that branch can go.

Under Reduce Motion every spring clock is now 0 s, so a move on a spring lands at once.
That's what we want, but these fades and colour changes are also timed on a spring clock,
so they'll land at once too:
`src/charts/frame/VizPlate.css:88`, `src/charts/geo/GeoChoropleth.css:22-23`,
`src/charts/glyph/EntityIcon.vue:366`, `src/charts/glyph/Glyph.vue:394`,
`src/charts/legend/VizTextOverlay.vue:248-249`, `src/charts/scene/ChapterStage.vue:347-348`,
`src/charts/scene/ScrollTimeline.vue:384-385`, `src/editorial/StoryGround.vue:179`,
`src/platform/chrome/background/AuroraVeilStage.vue:120`,
`src/platform/chrome/dock/components/DockProgressRim.vue:27`,
`src/platform/chrome/dock/components/DockRoster.vue:76`, `:90`,
`DockSavedViews.vue:70` and `DockSearch.vue:161`. Some of them sit in your own
no-preference blocks and never run under Reduce Motion anyway. For the rest, timing the fade
on `--duration-normal`, or on the row's `-exit-duration`, keeps a short fade there: glass
holds both to 150 ms or less under Reduce Motion.

Thanks,
Mike

## value.js

Hi value.js,

glass 11.4.0 puts its springs on curves Safari runs off the main thread, and four things in
your app will feel it.

glass now needs `@mkbabb/keyframes.js` 6.6.1 or later. Your manifest asks for `^6.0.0`,
which already takes 6.6.1, and your lock holds 6.0.0, so the lock moves when you install
glass 11.4.0. If npm keeps 6.0.0, `npm install @mkbabb/keyframes.js@6.6.1` does it.

The plates' landing in `demo/app/composables/boot/overture.css` (`:14-18`, `:97`, `:129`)
rides `--spring-panel`, which still overshoots by about 4 %. glass's own entrances now land
still, on `--spring-bloom` (370 ms). If the overture should land still too, bloom is there.
If the small bounce is the point, panel keeps it. Either works; I'd only ask that it's a
choice. `demo/shell/flipRegions.ts:47` reads `--spring-panel-settle`, which becomes 0.45 s
(0.67 s on 11.3.0) and 0 s under Reduce Motion.

`demo/palettes/inspector/PaletteInspector.vue:531` reads `--ease-cartoon-punch`. glass no
longer reads it anywhere, and 12.0.0 removes it. `--spring-present` on its own clock is
the closest landing that doesn't pass its rest.

A canvas's first appearance is now a fade alone. The brightness and saturation lift at its
peak is gone, so a field never shows lighter than its own colours. I know you asked for
that lift, and the fade without it is what our motion rules allow, since a motion leaves a
field's light alone. If you miss it, tell me and we'll look at it together.

Under Reduce Motion glass no longer zeroes every transition, so a utility of yours that
moves something keeps its own clock there. Three lines do that:
`demo/palettes/admin/panels/AdminTagsPanel.vue:185`, `demo/shell/dock/ColorInput.vue:70` and
`demo/workbenches/extract/ImageEyedropper/ImageEyedropper.vue:73`. A
`motion-reduce:transition-colors` beside each keeps the colour fade and stops the move. The
two in `MixSourceSelector.vue` sit on glass Buttons, whose own reduced-motion list still
keeps them still.

Thanks,
Mike

## keyframes

Hi keyframes,

Thank you for `springKeyframes`. glass 11.4.0 builds its settle player on it: a body
released with a speed plays its row's spring from where it is and how fast it moves, on
`element.animate()`, and a retarget samples again from where the body is drawn. 6.6.1's
near-critical rounding fix means glass carries no guard of its own, so glass now lists
`^6.6.1` as its peer. Your demo pins glass 11.1.0, so all of this reaches you when you move.

One thing will need a change on your side: the scene swap under Reduce Motion will flash.
The swap fades the new page in itself. `fadeInPage` in
`demo/app/transition/useSceneTransition.ts` (`:179`, started at `:137`) runs 160 ms on
`--ease-out`, and the `opacity: 0` rule at `demo/app/App.vue:552` holds the new page back
until it starts. The comment at `useSceneTransition.ts:55-63` says glass sets every
view-transition animation to none under Reduce Motion, which holds up to 11.3.0. From
11.4.0 glass fades both pictures of every view transition over 150 ms and adds them, so with
your fade on top, what the two pages share brightens by about a third for a moment: a page's
grey 128 draws as 170 at 55 ms, in Chromium and WebKit alike. Dropping `fadeInPage` and that
rule leaves the swap to glass's fade, and the shared page then holds its own colour all the
way through. If you'd rather keep your 160 ms fade, set the old picture's `animation: none`
and both pictures' `mix-blend-mode: normal` in the same reduced block, and it draws as it
does today.

Two of your demo's lines read tokens that change:

- `demo/scenes/sequence/SequenceTarget.css:192` plays `--spring-panel` on
  `--duration-fast`. Panel still overshoots by about 4 %, and its curve on another clock
  plays a different spring. If the lane drop should land still, `--spring-bloom` on
  `--spring-bloom-duration` does that.
- `demo/scenes/spring/SpringPhysicsFacet.vue:532` reads `--ease-cartoon-punch`. glass no
  longer reads it, and 12.0.0 removes it.

Under Reduce Motion glass no longer zeroes your own transitions, so
`demo/components/playback/PlaybackRibbon.vue:135` (`transition-transform duration-fast`)
will turn over 150 ms there. A `motion-reduce:transition-none` beside it keeps it still.

Thanks,
Mike

## fourier

Hi fourier,

glass 11.4.0 moves its springs onto curves Safari runs off the main thread. Your web app is
on 11.1.0, so this reaches you when you move.

glass now needs `@mkbabb/keyframes.js` 6.6.1 or later, and `web/` pins 6.3.0, so npm will
refuse glass 11.4.0 until that moves. keyframes.js 6.6.1 brings value.js 4.3.0 with it, and
`web/` is on 4.2.0, so moving value.js to 4.3.0 in the same change keeps one copy of it.

`web/src/components/visualization/VisualizationView.vue` rides `--spring-panel` in three
places: the configurator's columns and gap (`:1337-1338`), its fade (`:1354`) and the
sidebar's entrance (`:1363-1364`). Panel still overshoots by about 4 %, and glass's own
entrances now land still on `--spring-bloom` (370 ms). The sidebar is an entrance, so bloom
would suit it. The columns are a layout change, and either row works there. The panel clock
itself drops from 670 ms on 11.3.0 back to 450 ms, the length you wrote these against.

Under Reduce Motion every spring clock is 0 s, so the fades timed on one land at once:
`VisualizationView.vue:1354`, `:1363`, and `web/src/components/shared/CoefficientsSpectrum.vue:248`.
`--duration-normal` keeps a fade of 150 ms there.

Your route changes run through glass's route transition (`web/src/router/index.ts`). Under
Reduce Motion they used to swap in one frame, as that file's comment says (`:17-18`). From
11.4.0 they cross-fade in place over 150 ms, with nothing sliding, so only the comment
needs a word changed.

Thanks,
Mike

## daraksha

Hi daraksha,

glass 11.4.0 moves its springs onto curves Safari runs off the main thread, which suits a
reader on a phone.

glass now needs `@mkbabb/keyframes.js` 6.6.1 or later. You're on 6.6.0, so a patch bump
does it, and npm will refuse glass 11.4.0 until then.

The folio's spine and turns glide on `--spring-panel` (`src/scripture/Folio.vue:688`,
`:705`). That's a glide between two spreads, which is what panel's small overshoot is for,
so I'd keep them. The panel clock goes back to 450 ms. `src/scripture/correspond.ts:177`
reads `--spring-panel-exit-duration`, which stays 250 ms.

Under Reduce Motion every spring clock is 0 s, so the portrait's fade at
`src/pages/PortraitsPage.vue:970` lands at once if it runs there. `--duration-normal` keeps
a 150 ms fade.

glass now offers the reduced crossing your veil waits for. Its `startViewTransition` runs the
transition under Reduce Motion too, and its sheet makes every view transition a cross-fade in
place over 150 ms, with no `!important`. So the reduced branch in
`src/veil/film/Layer.vue:544-548` and the `!important` block at `src/veil/film/film.css:81-93`
can both go. Your unlayered dress rules still win over glass's, so the crossing keeps its
377 ms there; if you'd like it nearer 150 ms under Reduce Motion, a reduced block of your own
sets it.

The settle player that glass adds is about 1.2 KB gzipped on a route that already loads
keyframes.js's spring code, and about 3.4 KB with keyframes.js's sampler on one that loads none.
If the reader route is at its cap when a part of yours uses it, load it on the first
`pointerdown`, and it will be in place before the release.

Thanks,
Mike

## gaggle

Hi gaggle,

glass 11.4.0 moves its springs onto curves Safari runs off the main thread. The dashboard on
`site-r-w6` is on 11.2.2.

glass now needs `@mkbabb/keyframes.js` 6.6.1 or later, and the dashboard pins 6.5.0, so npm
will refuse glass 11.4.0 until that moves.

The present clock goes from 330 ms back to 200 ms. Your marks and tracks
(`dashboard/src/components/Mark.vue:38-39`, `SendTrack.vue:129-130`) fade and scale on it,
so they'll quicken from 330 ms to 200 ms. Under Reduce Motion every
spring clock is 0 s, so those fades land at once. `--duration-normal` keeps a 150 ms fade
there.

`dashboard/src/report/motion/present.ts:2` says glass zeroes every CSS transition under
reduced motion. From 11.4.0 it doesn't: your own transitions keep their clocks, and glass's
spring clocks are the ones that go to zero.

Thanks,
Mike

## Home Assistant

Hi Home Assistant,

glass 11.4.0 makes every `--spring-*` token a single `cubic-bezier()`, so a glide keeps
moving while a card is busy in an iOS 26 web view, which never hands a `linear()` curve to
its compositor. Your theme defines its own curves and clocks
(`themes/glass/glass.yaml`, three times, from `:10`, `:294` and `:578`), copied from glass's
`linear()` tokens and their 0.1 % clocks, so the house keeps those until the theme takes the
new ones. Here they are, for each of the three blocks:

```yaml
l-motion-spring-press: "cubic-bezier(0.247, 0, 0.355, 0.803)"
l-motion-spring-present: "cubic-bezier(0.163, 0, 0.228, 0.905)"
l-motion-spring-dock: "cubic-bezier(0.211, 0, 0.304, 0.856)"
l-motion-spring-panel: "cubic-bezier(0.215, 0, 0.058, 1.288)"
l-motion-spring-bloom: "cubic-bezier(0.184, 0, 0.237, 1)"
l-motion-spring-world: "cubic-bezier(0.177, 0, 0.065, 1)"
l-motion-spring-press-settle: "0.12s"
l-motion-spring-present-settle: "0.2s"
l-motion-spring-dock-settle: "0.21s"
l-motion-spring-panel-settle: "0.45s"
l-motion-spring-bloom-settle: "0.37s"
l-motion-spring-world-settle: "0.57s"
```

Each curve is fitted to its spring over that clock, so the pairs go together. Your
`--l-motion-shake` keeps its 0.45 s.

glass now needs `@mkbabb/keyframes.js` 6.6.1 or later, and `frontend/` pins 6.5.0, so npm
will refuse glass 11.4.0 until that moves.

Dialogs, sheets, popovers and toasts now enter on the bloom spring and land without passing
their rest. Your motion bridge already
sets every spring clock to 0 s under Reduce Motion, so glass's matching change does nothing
new in your cards.

Thanks,
Mike

## the invitation

Hi invitation,

glass 11.4.0 moves its springs onto curves Safari runs off the main thread. You're on 11.2.2.

glass now needs `@mkbabb/keyframes.js` 6.6.1 or later, and you pin 6.4.0, so npm will refuse
glass 11.4.0 until that moves.

The admin's list rise (`admin/style.css:308-309`) moves on `--spring-panel`, which still
overshoots by about 4 %. glass's own entrances now land still on `--spring-bloom`. If the
rows should settle without the bounce, bloom does it. The panel clock itself goes from
670 ms to 450 ms, nearer your 520 ms fallback.

Nothing else of yours reads what changes.

Thanks,
Mike
