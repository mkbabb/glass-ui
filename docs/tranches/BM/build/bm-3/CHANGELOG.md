# 11.4.0: the spring steps, a line per row

These lines go into 11.4.0's section of `CHANGELOG.md`, under a `### Motion` heading, in the
rows' order. Each says what a site sees.

### Motion

- **Springs keep gliding on a busy page in every Safari.** Each `--spring-*` token is now a
  single `cubic-bezier()`. Safari hands that curve to its compositor in every version glass
  supports. A `linear()` curve reached it only from Safari 27.3, and an iOS 26 web view never
  hands it over. Each curve stays within a few percent of its spring, and `--spring-panel`
  keeps its 4 % overshoot. Each `--spring-*-duration` is again the time the spring is seen to
  settle, as it was before 11.1.2: press 120 ms, present 200 ms, dock 210 ms, panel 450 ms,
  bloom 370 ms, world 570 ms. The exit clocks are unchanged, and each `-arrival-duration`
  follows its curve. A glass plate's fill and shadow, a field's fill, edge and ring, a
  sortable list's fills, and a Dialog's plate and close button no longer ride the press
  spring: they fade over 200 ms, where they took 280 ms.

- **Dialogs, sheets, popovers and toasts enter and land still.** So do the route zoom, the
  chart bars and a music staff's notes. Each rode the panel spring and overshot it by about
  4 %. Each now rides `bloom` over 370 ms. A Dialog grown from the control that opened it
  also grows on bloom, at every size, and never draws larger than its own box, where a plate
  under half the window grew 4 % past it. Each leaves on bloom's exit clock, 222 ms (it was
  250 ms), with the same exit curve. An overlay's fade now runs 300 ms, inside its 370 ms
  move. `useSpringMount` rides `bloom` when no row is named (it rode `panel`).
  `--spring-panel` stays for a spatial morph of your own; for an entrance, read
  `--spring-bloom`.

- **The cartoon cast follows its press without passing its rest.** Its travel and spread
  ride the present spring over 200 ms. They rode `--ease-cartoon-punch` before. Glass no
  longer reads `--ease-cartoon-punch` anywhere. It stays declared for your own lines, and
  12.0.0 removes it.

- **A canvas's first appearance is a fade alone.** A Blob, or a field that opts into the
  first-appearance reveal, fades in from transparent over 1.1 s. The brightness and
  saturation lift at the fade's peak is gone, so a field never shows lighter than its own
  colours.

- **`playSpring` plays a settle that carries a speed** (`@mkbabb/glass-ui/motion`). A release,
  or a retarget in the middle of a glide, plays its row's spring as keyframes. keyframes.js
  samples them from where the body is and how fast it moves, and `element.animate()` plays
  them, so the settle stays on the compositor in every Safari. A `translate` lands within
  half a pixel of its rest. `clamp` keeps a control from passing its rest. `retarget` keeps
  the body's speed through the turn. Once a settle has landed, or `stop()` has held it, the
  handle reads where it left the body, still, so a later `retarget` sets out from there.
  Under Reduce Motion a move fades out where it is, lands hidden and fades back in, 100 ms
  each way, and an opacity change fades over 150 ms. The dip never writes the node's own
  opacity. Glass now needs `@mkbabb/keyframes.js` 6.6.1 or later.

- **Under Reduce Motion glass's fades and colour changes run on 150 ms or less, and a move
  on a spring lands at once.** Every spring clock is 0 s there. The fast, normal, slow and
  panel clocks, and each control's release, run 150 ms. A view transition, glass's own route
  changes included, crosses its two pictures in place over 150 ms, where it swapped in one
  frame. `routeTransition` names no window there, so the tapped card is not carried to the
  page's box and the whole page crosses at once. glass fades both pictures and adds them,
  so a site that fades one picture itself, such as a new page fading in over the old, sees
  what the two pages share brighten for a moment: leave the fade to glass, or keep yours and
  set the other picture's `animation: none` and both pictures' `mix-blend-mode: normal` in
  your own rule. The dock's grasp lets go on a fade, where it held. Glass no longer sets every
  transition to zero under Reduce Motion. A transition your own stylesheet sets keeps its
  own clock there, in a cascade layer as well, so a move you want stopped under Reduce
  Motion needs a `motion-reduce:` rule of your own. A fade you time on a
  `--spring-*-duration` now lands at once under Reduce Motion; on `--duration-normal` or a
  `--spring-*-exit-duration` it runs. Three parts keep their present reduced form until
  their own changes land: the Slider holds still, the segmented tabs' indicator moves at
  once, and the dock keeps its own reduced clocks, its sizes easing over 140 ms and a few of
  its controls' fades landing at once.
