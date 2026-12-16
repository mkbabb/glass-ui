# CHANGELOG lines for the dock-redesign minor (BM-1)

The lines this lane gives the dock-redesign minor's section of `CHANGELOG.md`, in glass's
CHANGELOG voice, by what a site sees. One entry per row; the opening list names the defaults
that change.

---

These defaults change how a page looks or answers without you doing anything:

- `DarkModeToggle` draws a new glyph: an amber sun in light and an indigo crescent in dark,
  where it drew a heavy black sun, and it no longer shrinks or fills when pressed;
- the theme turns in one 200 ms crossfade of the whole page, 150 ms under Reduce Motion,
  where the page's ground and words changed in one frame and glass's surfaces followed on
  their own clocks;
- where the theme turns in a view transition, `isDark` turns together with the class on
  `<html>`, a frame after you write it or after the system scheme changes, and
  `onFlipSettled` runs a frame later than before;
- under More Contrast and forced colours the toggle draws no selection border in dark.

### Dark mode

- **`DarkModeToggle` has a new face.** A sun of the palette's amber, a disc with eight round
  rays, in light; in dark its rays draw in under the disc as a night slides across and
  carves an indigo crescent. The rays, the night and the colour start together and land
  together in 200 ms, the colour a little behind the shapes. Under Reduce Motion the shapes
  change at once, inside the page's crossfade. The amber and the indigo are
  `--section-color-5` and `--section-color-2`; set `--toggle-tone` on an ancestor to draw
  both faces in one ink, your text colour say. A hover or keyboard focus brings up a round
  fill behind the glyph that grows from four fifths as it fades in; under Reduce Motion it
  only fades. The glyph is the toggle's state, so the button takes no fill when dark is on
  and no shrink or tint when pressed. The name stays "Dark mode" with `aria-pressed`. Under
  forced colours the glyph draws in the system's button ink and the night still carves the
  crescent. The 80 % rest opacity is gone, so the glyph shows at full strength. If two Vue
  apps on one page each mount the toggle, give each its own `app.config.idPrefix`, so their
  masks do not share ids.
- **The theme turns in one crossfade.** Every change of the theme after the page's first
  frame crosses: a toggle, a write to `isDark`, the system scheme while the mode is `auto`,
  and another tab's stored change. A picture of the page as it was fades over the page as it
  is, in 200 ms on `--ease-standard` (150 ms under Reduce Motion), through a view transition of
  type `theme`, so the ground, the words and every glass surface change together. Only the old
  page is a picture; the page under it is live, so a hover holds, a press reaches the control
  under it, and a second press on the toggle turns the theme back from where it stands. The
  toggle's glyph moves under the fading picture, which still holds its old face for the first
  half of the fade. `disableTransitions` still keeps the page's own transitions still while
  the picture fades.
- **A press as the turn starts.** For the frame or so in which the browser takes the picture
  (longer on a slow device, or while your own code in the same task runs), Chromium sends
  every press to `<html>`. Glass holds such a press and gives it to the control under it as
  the page goes live, a frame or so late: its `pointerdown` and `mousedown`, the focus a press
  moves (with the caret under the pointer in a text field, and a focus ring only where a press
  shows one), its `pointerup`, `mouseup` and `click`. So a menu or tab that opens on its down
  opens, and a field takes focus and typing. These events are dispatched by script, so
  `isTrusted` is false on them, and the browser's own action on a down does not run for them:
  a native `<select>` does not open its list, a native range input does not follow the
  pointer, and a drag does not select text. A click's action does run: a link, a checkbox, a
  button. Where a browser sends the press to its control itself, as WebKit did in every test,
  nothing is held.
- **Where the turn lands at once, or as a colour turn.** A write made inside a view
  transition of your own, as a site that wraps `toggleDark()` in `startViewTransition` does,
  lands in that transition at once, as before. If your transition has already taken its
  pictures, the page under them cuts to the new theme, as on 11.3.0. A view transition of yours
  that starts during a turn (a link pressed in its 200 ms, say) ends glass's: the rest of the
  fade cuts, and the theme last asked for lands. A write before the page's first frame lands
  at once. On a page that does not load glass's stylesheet, the theme lands at once, as before.
  Where the browser has no view transitions, or cannot say whether one is running
  (`:active-view-transition`), `<html>` and `<body>` turn their ground and text colour over the
  same clock instead; there `disableTransitions` does not hold the page still, since the
  page's colour is what turns, and a part that sets its own colour from a token changes at
  once.
- **`isDark` turns with the page.** The flag, the class on `<html>` and its `color-scheme`
  change together, the flag last, however the theme changed. So a watcher on `isDark` that
  reads a token, `installDarkModeSync`'s callback and a part such as `FourierField` read the
  new theme's colours. Where the theme turns in a view transition, this happens in the
  transition, a frame after a write to `isDark`, a call to `toggleDark()` or a change of the
  system scheme; in the colour turn, inside a view transition of your own and before the
  page's first frame, it happens at once. `onFlipSettled` still drains once per flip, a frame
  after the class lands, so after a view-transition turn it runs a frame later than it did.
- **Your own view-transition names and rules stay out of it.** During the turn no element keeps
  its `view-transition-name`, so a dock, a header or a hero you name crosses with the page and
  comes back to its name when the turn ends, and an animation you set on
  `::view-transition-old(root)` for your own transitions does not replace the fade. You have
  nothing to scope.

### Accessibility

- **A control whose glyph shows its state takes no second mark.** Under More Contrast and
  forced colours glass draws a 2 px border on every pressed, current, selected or checked
  control. A control with `data-glyph-mark` now takes none, so the toggle in dark keeps its
  size and shows its state by its crescent alone. Put `data-glyph-mark` on a toggle of your
  own whose icon already shows its state.
