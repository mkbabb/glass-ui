# What each site sees

Hi all,

This is a note on a change 11.2.0 already made; nothing you see changes in 11.3.0.

A dock with `backdrop-mode="static"` has two end knobs, `--dock-plate-expanded-border` and
`--dock-plate-collapsed-border`. Since 11.2.0, a static dock that sets neither draws both ends
of its edge in the dock's own hairline, `--glass-border-dock`, the 8 % ring a live dock wears
when open. Before that it drew the fainter 5 % floating ring. An opaque static plate has no
blur to set it off from the page, so it needs the stronger edge. What 11.2.0's notes left out
is which token colours that edge. On such a dock your `--glass-border-dock` sets it, and your
`--glass-border-floating` no longer reaches it, though 11.0.2's notes said it did. 11.3.0's
notes will say so, and glass's own test of the edge now checks it that way.

One case 11.2.0 missed: a static dock that sets `--dock-plate-expanded-border` alone still
draws its folded end in `--glass-border-floating`, the 5 % ring, or in your own
`--glass-border-floating` if you set one. Set `--dock-plate-collapsed-border` beside it and you
choose both ends. No site below sets one knob without the other. I've noted that end for a
later release.

The rest is as it was:

- With neither knob set, `--glass-border-floating` still colours a live dock's folded edge, and
  the whole edge of a dock held under a pointer.
- Each knob still colours its own end of any dock, static or live, over both of glass's tokens.

If you ever want a static dock's edge in a colour of your own, set `--glass-border-dock` on the
dock or on `:root`, or set both end knobs for a different colour at each end.

## Site by site

I read each site's origin/master unless I say otherwise. No site sets one end knob without the
other, and no site's static or held dock takes `--glass-border-floating` from it, so none sees a
change.

- **atlas.** On your live branch (2 December), six docks are static: `Dock.vue:580` and `:672` in
  `src/platform/chrome/dock/`, `PlateDock.vue:358`, `PlateControls.vue:154` and
  `PlateReadingDock.vue:68` in `src/charts/frame/`, and `src/charts/scene/StickyScene.vue:181`.
  None sets either glass token, so their rim is glass's own dock hairline at 8 %. You asked for
  a static dock to keep the dock's own rim, and 11.2.0 brought it in. The paged rail sets both
  end knobs to transparent (`src/platform/chrome/dock/Dock.css:116-117`), and that still holds.
  Your branches from 7 and 8 December set `--glass-border-dock` to 18 % at `:root` and both end
  knobs to it (`src/design/tokens/elevation.css`, lines 144 and 162-163 on all but one), so
  every dock there, the static ones included, wears the 18 % rim at both ends, and the paged
  rail's transparent pair still wins on its disc. Your July master sets
  `--glass-border-floating` once, on the viz options popover
  (`src/charts/legend/VizOptions.vue:66`), which is not a dock and is not touched.
- **sci-report.** No static dock in its source, and no source file sets either glass token or
  either knob.
- **daraksha.** The head dock (`src/scripture/HeadDock.vue:86`) and the phrase tray
  (`src/scripture/PhraseTray.vue:235`) are static. Each sets both end knobs to transparent
  (`HeadDock.vue:182-183`, `PhraseTray.vue:381-382`), and the occasion's gilt ring on the site dock
  sets the same two knobs (`occasion/dress.css:122-123`). The knobs win over glass's ends on every
  dock, so all three look as they did.
- **value.js.** No static dock. The generate tray and its toolbar are static glass surfaces
  (`demo/workbenches/generate/GenerateControls.vue:238` and `:287`), which the dock's edge rule
  does not touch, and no file sets either glass token or either knob.
- **keyframes.** Its docks are live (`demo/app/dock/ChromeDock.vue` among them), and no file sets
  either glass token or either knob.
- **fourier.** No static dock, and no file sets either glass token or either knob.
- **gaggle.** No static dock, and no file sets either glass token or either knob.
- **Home Assistant.** On the config's master as it stands today (8 December), one dock, live
  (`frontend/src/tiles/shell_dock.ts:292`). The static pieces are cards and chips, not docks.
  No source file sets either glass token or either knob; the only hits are glass's own built
  sheets under `www/glass/`. The older origin/master on my machine (5 July) sets none of them
  either.
- **The invitation.** No file sets either glass token or either knob (read from master; it has
  no remote).

Thanks,
Mike
