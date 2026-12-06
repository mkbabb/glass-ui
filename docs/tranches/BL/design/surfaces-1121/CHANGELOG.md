# 11.2.1: the surface lines

One entry a row, in the house format, for the 11.2.1 entry, in the order the rows land (LANDING).

- **An open Dialog or Sheet renders on a server.** The keyboard shortcut registry read `window`
  to add its listeners and threw `ReferenceError: window is not defined` on a server, where an
  open Dialog creates it while it renders. It now adds them to the window only where there is
  one, and an open overlay raises no shortcut barrier on a server, where nothing would release
  it.

- **A non-modal Dialog or Sheet leaves focus where the person put it.** When one closes because
  focus moved to a field outside it, focus stays on that field instead of going back to the
  trigger as the plate leaves. A close by Escape, by the close button or from inside the plate
  still returns focus to the trigger.

- **A CardHeader reads scroll only while it shrinks, and only its host's.** A header without
  `shrink` used to read the page's scroll position at mount and listen to the document's
  scroll for nothing. A header given `shrink` after it mounts now starts reading its host, and
  one that loses it stops.

- **A condensing CardHeader glides its title from where it stood.** The title used to jump to
  its new place and ease only its size. The header now measures how far the title moves when
  it condenses or releases, for a title on one line or several and for either card size, and
  the title travels that distance. Under Reduce Motion the title changes at once with no
  animation, where the glide's first frame could paint.

- **`card-scroll-host` keeps the scroll where the person left it.** The browser's scroll anchoring
  is off inside it, so a shrinking header that condenses or releases no longer moves the scroll
  position back across its own threshold.

- **A detached Configurator fits a column narrower than its floor plus its margins.** The
  shell's 20rem floor is now its intrinsic size, capped at its column's width: a block or flex
  column lays it out in the room its margins leave (313 px in a 345 px column with 16 px
  margins, where it ran past at 320), a flex row narrower than 20rem gives it the row, and it
  keeps 20rem beside a wide sibling in a flex row or in an `auto` grid track beside a `1fr`
  one, where it used to collapse to nothing. A grid track that sizes from content (`auto`,
  `1fr`) and is narrower than 20rem holds the studio at 20rem; `minmax(0, 1fr)` gives it the
  track.

- **A bottom Toaster position sits at the bottom on a phone.** Below `sm`, `bottom-right`,
  `bottom-left` and `bottom-center` used to stack at the top of the screen. They now sit on the
  bottom edge at every width; `bottom-center` is full width below `sm` as before.

- **A heading that wears `truncate` stays on one line.** The heading and body type utilities set
  balanced or pretty wrapping with `text-wrap-style`, which leaves `truncate`'s `nowrap` in place,
  where the `text-wrap` shorthand reset it. A heading or body line inside a parent that sets
  `white-space: nowrap` now keeps that `nowrap` too, where the shorthand made it wrap.

- **A glass surface at level 0 samples no backdrop.** A `glass-opaque` plate (the detached
  Configurator's stage and side cards included), and a glass rung inside it or inside Card's
  opaque tier, now computes `backdrop-filter: none`, where it kept blurring the page behind an
  opaque fill. The search bar (`input-bar`) and SegmentedTabs' capsule track inside one stop
  sampling too, so over an image or a plot inside an opaque plate they keep their tint without
  the frost. A deep rung, a Select trigger, a toggle item, the command input and a dock inside
  one keep their own blur.

- **A Card no longer lifts when something inside it takes keyboard focus.** The lift ran the
  Card's shadow and edge transition when a field or a button inside a resting Card took focus.
  A selectable Card keeps its own focus ring and its hover and press answers. A Card whose whole
  face is one button stretched over it can keep the lift with a rule of its own, such as
  `.my-card:has(.my-open:focus-visible) { --card-cast-rung: var(--glass-shadow-floating); }`.

- **A Configurator section's header, a row's labels and the easing literal show in full.** The
  ConfiguratorLayer header's label and sub-label, a ConfiguratorRow's label, sub-label and token
  name, and the EasingPicker's copyable literal used to end in an ellipsis when they did not
  fit. They now wrap: a header sits on one line when it fits and puts the sub-label on a second
  line when it does not, with its actions and chevron kept on the first; the literal's copy
  button grows to hold it, its glyph on the first line.
