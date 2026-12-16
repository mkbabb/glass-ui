# BM-1: what each site sees, and the letters

Every site read only, at the ref named, with `git -C … grep` and `git -C … show` (the greps
are `tools/sites-grep.sh`; their output is under `work/sites/`). Read 2026-12-15, again for
round 2, whose turn captures the old page alone (no named element is captured, no site's rule
replaces the fade, and the page keeps the pointer), and again on 2026-12-16 for round 3, which
gives a press made in the frame or so the engine takes the picture to its control whole. That
press arrives from script (`isTrusted` false), so each site was searched for `isTrusted`: atlas
reads it in three places (below); gaggle, value.js, keyframes, fourier, daraksha, sci-report and
Home Assistant's own source do not at the refs read. Nor does any site's own source hold a
native `<select>` or range, the two controls whose press action a press from script does not
start (fourier's sliders and every site's selects are glass's or reka's). No site is asked to
scope anything, and a
named box and two boxes of one name cross frame for frame with the page in both engines, with
and without Reduce Motion (LANDING, the witnesses). No site was built on this lane's patch.

The rows reach a site when it moves to the dock-redesign minor; none is on it today.

| Site | Ref read (glass it pins) | What it sees | Asked |
|---|---|---|---|
| atlas | `~/Programming/atlas` `u/lv-atlas` `d581ebb` (`^10.1.0`) | glass's toggle in the rail, the phone bar and the foot (`DockThemeToggle.vue`). The page crosses with `disableTransitions` on; its named dock (`Dock.css:325`) crosses with it, and its unscoped route rules (`SiteShell.vue:194-210`) do not reach the fade. Charts' `onFlipSettled` (`useEChart.ts:859`) a frame later; its guard, set by a `sync` watcher on `isDark` (`:800-810`), still comes first. atlas took a page-wide view transition off its theme change once (`useThemeKey.ts:28-50`): it held a frozen frame for about 1.5 s on `/sci` while the new page rendered. A press glass gives on in a turn's first frame is untrusted, and atlas reads `isTrusted` in three places, none of which it changes: `readerOnly` (`DataDialog.vue:146-148`, `GlossaryDialog.vue:118-120`) is bound to reka's `pointer-down-outside`, whose event is reka's own `CustomEvent` and never trusted (`reka-ui` 2.10.1 `DismissableLayer/utils.js:35-37`, `Toast/utils.js:8-17`), so an outside press keeps those dialogs open on 11.3.0 too; `onReaderClose` (`reader-act.ts:39-43`) has no caller; the reader-act latch (`reader-act.ts:20-35`) listens on `window` before glass's listener is added, so it arms on the real press. Its route hand-on (`site-transition.ts:16-21`) acts only while its own transition runs | set `--toggle-tone` and drop the `:aria-label` on the toggle (its answer of 2026-11-27 says it will); time a turn on `/sci` when it moves |
| sci-report | `origin/master` `bbcbd503` (dashboards on `7.0.0`) | nothing until it moves off 7.0.0; the gallery mounts the toggle (`dashboards/home/gallery/GalleryView.vue:140`) and names its crests (`GalleryCard.vue:76`) | none now; atlas's letter carries its line |
| gaggle | `origin/master` `648b2b05` (2026-05-03): no glass toggle. The live lines: `origin/tranche-c` `7183cdee` (`11.0.0`), `origin/site-redesign` `15780887` (`11.1.0`) | the new face in `App.vue:152`, `KitDock.vue:91`, `PageDock.vue:117` and `:138`; the page crosses, its named hero (`Hero.vue:40`) with it | nothing |
| value.js | `origin/master` `b447e4304` (`11.1.0`) | no glass toggle mounted; its menu rows (`ProfileSection.vue:251`, `MobileMenuDropdown.vue:160`) turn the page in the crossfade. The embed's own transition still carries a host's flip (`demo/app/embed/EmbedApp.vue:55-62`) and its seed from the hash lands at once (`:30`). Under Reduce Motion the embed writes `isDark` with no transition of its own (`:63-65`), so glass crosses it and the embed's answer goes to the host a frame before the theme lands | acknowledge from `onFlipSettled` if the host should hear it after the theme lands |
| fourier | `origin/master` `8fa4188` (`11.1.0`) | its own toggle (`web/src/components/layout/DarkModeToggle.vue`) turns the page with its morph showing through; its named header (`AppDock.vue:917`) and stage (`VisualizationView.vue:903`) cross with the page. The resting drawing reads its inks a frame after `isDark` turns (`RestDrawing.vue:711-719`) and the picture's ground 450 ms after (`useImageOverlay.ts:175`): `isDark` turns after the class, so both read the new theme's. `onFlipSettled` (`App.vue:65`) a frame later | `data-glyph-mark` on the toggle's `DockControl` |
| keyframes | `origin/master` `fae4b7c4` (`11.1.0`) | the new face in `ChromeDock.vue:645`; the menu row (`MbabbMenu.vue:110`); its names stand only in its `kf-page` transitions (`App.vue:522-553`, `ChromeDock.vue:727-740`). The editor and the Amiga scene re-theme on `onFlipSettled` (`CSSCodeEditor.vue:623`, `useAmigaThree.ts:596`), a frame later. Its embed is as value.js's (`demo/app/embed/EmbedApp.vue:46-66`) | the same as value.js's, for the embed |
| daraksha | `origin/master` `33b37e7` (`11.1.4`) | `ThemeControl` (`src/shell/ThemeControl.vue`) awaits its framed slices before `toggleDark()` (`:27-30`), so a second press turns a running turn back only if the slices answer within it, and otherwise starts a new turn; a second press in the turn's first frame, before `isDark` turns, tells the slices the first press's theme again while the page turns back. Its named dock (`SiteDock.vue:758`) and grounds (`HerGround.vue:38`, `ColourPage.vue:296`) cross with the page, and its rules for them (`src/App.vue:97-119`, `src/styles.css:203-216`) match nothing during a turn. A slice told by `watch(isDark)` (`EmbedSlice.vue:106`) hears as the page turns | `data-glyph-mark` on `ThemeControl`'s `DockControl`; whether the slices should still turn first |
| Home Assistant | `origin/master` `a820751bb` (2026-07-05): glass only in docs. The live line: local `master` `bb4dbe8a6` (`frontend`, `11.2.1`) | nothing. `frontend/src/tiles/shell_dock.ts:156-162` writes `isDark` from Home Assistant's own mode. Glass's sheet is adopted by its shadow roots alone (`frontend/src/core/sheet.ts:10`, `:72-84`), so the page is not glass's to cross and the theme lands at once, as now. No glass toggle is mounted | nothing |
| the invitation | `~/Programming/wedding` `refine` `b170528` (`11.2.2`; no remote) | its own crossing wraps `toggleDark()` (`src/theme.ts:173-188`), so its day and night are unchanged, its presses handed on as now. A change of the device's scheme under `auto`, which cut, now crosses in glass's 200 ms, with every box it names in the page's one picture. Its tone's `sync` watcher (`src/parts/tone.ts:51`) repaints in the same step. It draws its own sky toggle, so the new face does not reach it | nothing |

## Letters

### atlas

Hi,

A note on the theme toggle and the theme change in the dock redesign, the minor release after
11.3.0.

The toggle gets its new face: an amber sun with eight round rays in light, and in dark the
rays draw in as a night slides across and carves an indigo crescent, all in 200 ms. It no
longer fills or shrinks when pressed; a hover or focus brings up a soft round fill behind it.
You said you'd set `--toggle-tone` to your ink on the rail and the phone bar, and drop the
`:aria-label="name"` in `DockThemeToggle.vue`. That label still overrides glass's fixed
"Dark mode", and with `aria-pressed` a screen reader hears "Switch to dark theme, pressed".
Both are one line each.

The whole page now turns in one crossfade: a picture of the page as it was fades over the page
as it is, in 200 ms, so the ground, the words, your dock and the glass change together.
`disableTransitions` still keeps your own transitions still while it runs. There's nothing to
scope: your route transition's rules and the dock's name in `SiteShell.vue` and `Dock.css` stay
as they are, and the theme's turn meets neither.

The page keeps the pointer through the fade, with one short exception you already know from
your routes. For the frame or so in which Chromium takes the picture, it sends a tap to
`<html>`, as your `site-transition.ts` notes. Glass holds that tap and gives the whole of it to
the control under it once the page is live, a frame or so late: the press, the focus it moves,
the release and the click. So a menu that opens on its press still opens, and a field still
takes focus. Those events come from script, so `isTrusted` is false on them. I checked the
three places you read that, and none of them changes: `readerOnly` already meets reka's own
outside-press event, which is never trusted, `onReaderClose` has no caller yet, and your
reader-act latch listens on the window before glass does, so it still counts the tap. A
press from script can't open a native `<select>`'s list or drag a native range, and your pages
have neither.

I read your note in `useThemeKey.ts` on why you took a page transition off the theme change:
it captured the new page as well as the old, and on `/sci` the charts' redraw held a frozen
frame for a second and a half. This one captures only the old page and shows the new one live,
so it has no second capture to wait for. I haven't timed it on your pages, though. When you
move, could you take a reading of a turn on `/sci` and send me what you see? If it stalls
there, I'd like to fix it before you ship.

Two smaller timing notes: where the page crosses, `isDark` reads the new theme a frame after
the write, and your charts' `onFlipSettled` callback runs a frame later than it does now. sci-report's dashboards
are on glass 7 and see none of this until they move.

Thanks,
Mike

### gaggle

Hi,

Two changes reach your docks in the dock redesign, the minor release after 11.3.0.

The theme toggle gets a new face: an amber sun in light, an indigo crescent in dark, turning
in 200 ms, with no fill or shrink when pressed. Your toggles in the site dock, the kit dock
and both on the report page take it with nothing to change. `--toggle-tone` on an ancestor
draws both faces in one colour if you'd like that.

The theme itself now turns as one crossfade of the whole page, 200 ms, so the paper, the ink,
the glass and your named hero change together. The page stays live under it, so a press during
the turn reaches what it was aimed at. A press in the frame or so as the turn starts, which
Chromium sends to the page's root, is held by glass and handed whole to the control under it a
frame or so later: a menu that opens on its press opens, and a field takes focus and typing.
A press from script can't open a native `<select>`'s list or drag a native range, and your
pages have neither.

Thanks,
Mike

### value.js

Hi,

The dock redesign, the minor release after 11.3.0, turns the theme in one crossfade: when
your menu's "Dark mode" row flips it, the whole page fades from the old theme into the new
over 200 ms, so the ground, the words and the glass change together.

Your pages have nothing to change. `isDark` now turns together with the class on the page, a
frame after a write when the page crosses, so anything that reads a colour when it changes
reads the new one.

In the embed, your own crossfade still carries a host's flip, and the theme you seed from the
hash still lands before the first paint. With reduced motion on, where the embed sets `isDark`
without a transition of its own, glass now gives it a short fade, and the embed's answer to the
host goes out a frame before the theme lands. If the host should hear it afterwards, send it
from `onFlipSettled` instead.

Thanks,
Mike

### fourier

Hi,

In the dock redesign, the minor release after 11.3.0, the whole page turns its theme in one
200 ms crossfade. Your toggle's morph shows through it as it runs, and your header and the
visualisation's stage cross with the page, named or not, so there's nothing to scope.

`isDark` now turns together with the class on the page, just after it. Your resting drawing,
which reads its inks a frame after `isDark` changes, reads the new theme's each time.

One small ask: put `data-glyph-mark` on the toggle's `DockControl`. Glass draws a 2 px border
on any pressed control under More Contrast and forced colours, and with the attribute your
toggle in dark shows its state by its glyph alone, at its own size.

Your `onFlipSettled` callback in `App.vue` runs a frame later than it does now, since the
theme lands inside the crossfade.

Thanks,
Mike

### keyframes

Hi,

The dock redesign, the minor release after 11.3.0, gives the theme toggle in your chrome dock
its new face: an amber sun in light and an indigo crescent in dark, turning in 200 ms, with no
fill or shrink when pressed. The whole page turns its theme in one 200 ms crossfade, and your
page-change names and rules stay out of it as they are.

The editor and the Amiga scene re-theme from `onFlipSettled`, which now runs a frame later.

One thing in the embed: with reduced motion on, it sets `isDark` without a transition of its
own, so glass now gives it a short fade and the embed's answer to the host goes out a frame
before the theme lands. If the host should hear it afterwards, send it from `onFlipSettled`
instead.

Thanks,
Mike

### daraksha

Hi,

In the dock redesign, the minor release after 11.3.0, the whole page turns its theme in one
200 ms crossfade. Your dock, her ground and its tint cross with the page. Your rules for them
in `src/App.vue` and `src/styles.css` can stay as they are: during a theme turn nothing on the
page is named, so they apply to your page changes alone.

The page also stays live through the turn, and a second press on glass's own toggle turns it
back from where it stands. Yours goes through the slices first: `ThemeControl` waits for them
before it calls `toggleDark()`. So a second press turns the running turn back only if the
slices answer within its 200 ms; if they answer later, it starts a fresh turn from wherever the
first one landed. A second press in the very first frame, before `isDark` has turned, tells the
slices the first press's theme again while the page turns back.

Two things for your side.

- Put `data-glyph-mark` on `ThemeControl`'s `DockControl`. Under More Contrast and forced
  colours glass draws a 2 px border on a pressed control; with the attribute the khatam alone
  shows the state.
- `ThemeControl` turns the framed slices first and then the page. Now that the page crosses
  over 200 ms, and a second press depends on the slices answering in time, would you like to
  keep that order, or turn the page first and tell the slices after?

Thanks,
Mike

### The invitation

Hi,

One note for the dock redesign, the minor release after 11.3.0. Your day-and-night crossing is
unchanged: glass sees it runs inside your own view transition and lets yours carry it. When
the device's own scheme changes and the guest hasn't chosen one, the page now crosses in
glass's 200 ms, where it switched at once. If you'd rather that one took your longer crossing
too, tell me and we'll find a way. Nothing to change.

Thanks,
Mike

Home Assistant sees nothing from these rows, so it has no letter.
