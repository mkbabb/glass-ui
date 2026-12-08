- **TextMark, an underline and a highlight from the type.** Three classes,
  `mark-underline`, `mark-highlight` and `mark-clear`, in `@mkbabb/glass-ui/styles`, and
  `TextMark` on `@mkbabb/glass-ui/text-mark`, which draws them in. The mark is the
  browser's own text decoration: it stops where the words stop, breaks around
  descenders, wraps line by line, reads from the right in an RTL run, prints, and needs
  no script. `TextMark` lays the ink once along the line, on the `present` spring, when
  any part of the run comes into view; under reduced motion, in print, under forced
  colours and with no script the mark is simply there. Props: `shape` (`underline` or
  `highlight`, which renders `<mark>`), `seat` (`skip`, or `clear` for one unbroken rule
  under the descenders of a phrase like "by program"), `draw`, `retrigger`; event
  `drawn`. Tokens: `--mark-ink` (default `var(--primary)`), `--mark-band`,
  `--mark-weight` (`max(0.07em, 2px)`) and `--mark-offset` (`0.08em`, `0.26em` under
  `mark-clear`). A selected highlight keeps its band and its words. `HandMark` is
  unchanged and is its predecessor: it leaves in 12.0.0 with its strike and ring.

- **Depth: text behind and in front of a figure, and one layer that trails the page.**
  `depth.css`, in `@mkbabb/glass-ui/styles`. A scene (`class="depth"`) is one picture:
  a run of text marked `data-depth="behind"` passes behind the one element marked
  `data-depth="figure"` (a Blob, a picture's frame, a Card, an instrument), and a run
  marked `data-depth="front"` stands on it. Each string is written once, in reading
  order, so it is read and selected once. `data-depth-scene` names one of three
  placements, each sized in the scene's own width so the picture is the same from 360
  to 1920 px: `title` (a heading's runs set to the end edge, the figure at their end,
  `--depth-figure` wide, a fifth of the scene unless set),
  `caption` (a frame at `--depth-aspect`, its caption's plate lapping its lower edge)
  and `stage` (a name behind the instrument, the value on it). `data-depth-lag` on the
  figure, or `data-depth-lag="within"` on the picture inside it, makes that one layer
  trail the page on a scroll timeline: `translate` alone, no script, no listener, and
  never the text. `--depth-lag` (the travel's share of half the viewport; an eighth,
  the route push's own `--route-parallax`) may be lowered on a scene. Under reduced
  motion, and on an engine without view timelines (Safari before 26), the travel stops
  and the picture is the one drawn. A caption over a photograph or a chart rides an
  opaque plate (`surface="opaque"`): a frosted one reads 2.5 to 2.9 to 1 there. The
  attributes mean something only inside a scene: an element outside one that carries
  `data-depth` for its own reasons (a tree's level, say) keeps its box. No component,
  no composable and no default changes; a page that writes no `depth` class sees
  nothing new.

- **The demo shows depth.** The front page opens on one title scene, "Glass" behind the
  Blob and "UI" in front of it, the Blob trailing the page as the catalog rises under
  it. A new composition, Depth, holds the three placements with the travel as set, at
  half, and still (the form reduced motion shows, as tall as the travel's form); each
  amount has its own address (`?travel=half`, `?travel=still`), and a switch between
  them cross-fades.

- **A scroller's own progress.** `useScrollProgress` (`@mkbabb/glass-ui/motion-core`)
  takes `scroller` in place of `target`: the number is then that element's own scroll, 0
  at its top and 1 at its end (`scrollTop` over `scrollHeight − clientHeight`), and 0
  while it does not overflow. It is read once per scroll frame on the scroller's own
  listener and again when the scroller or a child of it changes size or a child is added
  or removed, so it can feed `ScrollProgressRim` for a column that scrolls inside a
  page. `enabled` attaches it only while true. The viewport form is unchanged.

- **Aurora, Blob and FourierField take a new config over frames.** A prop change, a
  preset or a studio edit used to be drawn whole on the next frame. Now each number in
  the config eases from what the last frame drew toward the new value, 95% there in
  about half a second (120 ms under reduced motion), and a colour's hue turns the short
  way round. A change that makes a different picture fades the surface out, is taken at
  the bottom and fades back in: Aurora's medium, a mode, the octave or layer count, the
  pattern, the source or image, the number of stops or nuclei, and FourierField's
  figure. A Blob satellite past a new `satelliteCount` merges into the body before it
  goes, and one added emerges from it; under reduced motion or at `tempo` 0, where the
  satellites hold still, one fades out where it stands and one added fades in, each in
  120 ms. Each loop draws until the change lands, under reduced motion and while paused
  too, whether the pause came before the change or during it, then parks.
  `AuroraInstance`'s `settling` is true while a change is easing in, and
  `data-aurora-settled` waits for it.

- **Constellation takes a change with no remount, and pauses.** Every prop now reaches
  the running field. `warpOnClick`, `wander`, `gravityWell`, `pinned`, `pinnedDrift`,
  `warpAutoRelease` and `freeze` change the field in place, the nodes keeping their
  places; a gravity well turned off eases its pull away, and one turned back on during
  that ease stays. A new `link` or `opacityCeiling` eases to its value, 95% there in
  about a third of a second. A new `count` or `seed` replaces the field through a fade:
  out, replaced, in, about a second in all. Under reduced motion each of these is kept
  and shortened, each way about 150 ms. The exposed `pause()` holds the field where it
  is and `resume()` runs it on from there with no jump. A held field still repaints a
  change of colour or size, and draws a change of these props until it lands, whether
  the change came before the pause or during it; `resume()` does not thaw a `freeze`.
  Before, these props were read once at mount, so a change needed a remount, and the
  field had no pause. `useCanvas2D`'s `setup` may return `settling`: while it returns
  `true` the loop draws on, under reduced motion and while paused, and parks once the
  change lands.

- **A note for a site that flattens glass's floating plates.** Menus, popovers,
  tooltips, hover cards, selects, command palettes, dialogs and sheets sit on the
  floating rung, and read through its blur. Their fill is a thin veil, about a quarter
  opaque. A site that sets `--glass-blur-floating-radius` (or
  `--glass-blur-overlay-radius`) to `0` keeps that veil and loses the blur, so every one
  of those surfaces becomes see-through over the page. Flatten a plate with its fill:
  `surface="opaque"` on `DialogContent` or `SheetContent`, and `data-surface="opaque"`
  on the content of a menu, popover, tooltip or select, which takes the blur to zero and
  lays the solid `--card` ground in one step. A zeroed radius on its own is not a
  supported look.
