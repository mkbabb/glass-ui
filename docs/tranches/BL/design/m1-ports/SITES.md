# What each site sees from the 11.2.0 ports

Hi all,

Six pieces that atlas built on its own line are coming into glass-ui for 11.2.0, each a bit smaller than atlas wrote it. Here is what changes on your pages, and what I'd like from each of you once the release candidate is out.

## atlas

- **Still constellations.** `StillConstellation` and the type `StillPoint` come from `@mkbabb/glass-ui/constellation`, with the props your story grounds and the brand field pass today: `nodes`, `aspect`, `link`, `degree` and `fit`. It draws one SVG with no canvas, no frame loop and no listeners.
  - It inks the field the way your line does. Edges take `--constellation-edge`, and your text colour when that isn't set; nodes take `--constellation-node`, which glass sets at the root to the live lattice's node tone. So the story grounds, which set only `color` (the foreground at 14%, 18% in dark), draw their hairlines in that colour at the same three weights, and the brand field, which sets both tokens, draws exactly as it does now.
  - `maxNodes` and `sampleEvenly` aren't in it, since you already sample your own points.
  - Once you're on the candidate, could you point `StoryGround.vue` and `still-field.ts` at the package, drop the line's copy, and tell me if a ground draws differently?
- **Figure docks.**
  - `run="plain"` lays the run out as a row that never scrolls: no layer of the dock is a scroll container, the plate keeps its resting corner, and a swipe that starts on the dock moves the page. Seats wider than the dock are cut at its edge, as on your line, and nothing scrolls a cut seat into view when it takes focus, so keep those docks to seats that fit.
  - `hover-intent` takes your 120 ms as written.
- **The enlarged figure.**
  - `origin`, `@settle("open" | "closed")` and `data-phase` (`collapsed`, `opening`, `open`, `closing`) keep the names your frame and your spec use.
  - The figure grows out of its frame on the dock's spring, about 430 ms. It goes back on the exit every glass overlay has used since 11.1.1: about 130 ms on the exit curve, quicker than your line's return. It fades in as it grows and out as it returns, each fade on its move's own curve. In the full-screen layer the chart is laid out at the screen's size, so on its frame it is that layout scaled down; the fade keeps that squashed copy out of sight and lets the figure read as it nears its own size. A Dialog given an `origin` travels by the same rule.
  - Under Reduce Motion it fades in place, and that's checked again when it closes, so turning Reduce Motion on while a figure is open fades it out where it stands.
  - The separate spring travel and the `inset` prop from your line aren't coming in; you don't pass `inset` today.
  - **Your VizPlate spec needs one change.** P2A-04 asks the close for at least 10 sizes, gone in 150 to 450 ms (the comment at the top of the file says 12 sizes and 200 to 350 ms). On the candidate the close is gone in 125 to 144 ms, through 15 or 16 sizes in Chromium and 8 in WebKit, so the spec fails on its lower bounds in both engines. Could you lower them to something like 6 sizes and 100 ms, and keep the 450 ms ceiling? If you'd rather the figure came back more slowly than the other overlays leave, tell me and I'll take that up on its own; it isn't in this release.
  - Once the spec is moved, could you run it against the candidate? I'd also like to know whether the hold you drop on the closed settle still lands on the right frame.
- **The palette.** The dock's search palette hangs from 18% of the screen's height, so its field stays put while the results change, and its search row is the palette's header. On a short screen, such as a phone held sideways, the palette stops 1rem above the bottom edge and the list scrolls in the room left to it, so the plate's foot never runs off the screen.

## sci

- **The hero rail.** Each dot now names its slide from the `slideLabel` you already pass. The name shows on hover and on a keyboard focus, and on a phone when a finger rests on a dot for half a second; lifting that finger doesn't change the slide. A quick tap still selects and leaves no name behind, and Enter or Space on a dot always selects, even right after a long press. A screen reader hears the slide's name and its place, such as "Trends, 2 of 5", where it used to hear "Go to slide 2". Could you try it on a phone and tell me if half a second feels right?
  - Your rail runs across the page, so the name sits above the dots. A rail that runs down the page puts the name beside the dots, on the left, or on the right where the left has no room, so a name never covers the dot above or below it.
- **The filter finders.** The district and school search rows become fields that match the Select beside them: the same paper, rim, height, rounded ends and focus ring. "No PSU by that name." is now a quiet caption lined up with the text you typed, so a wrong letter no longer pushes the drawer down. If a finder sits in a column that sets its own height, I'd like to hear how it looks.

## Home Assistant

- **Tooltips.** Your tile tips use glass's Tooltip, so they now keep 16 px from the screen's edge, as menus and popovers already do. A tip near the edge sits a little further in.
- **The sheet.** Your sheets use glass's `DialogContent`. Its centring now lives in glass's stylesheet rather than in utility classes. Your own rule for a pinned sheet (its top and its translate) should still win, since glass's rule sits in its components layer and yours sits outside it. I've read that from the source rather than on your panels, so if a pinned sheet sits anywhere new, please tell me.

## value.js and keyframes

- **Docks.** Your docks don't pass the new props, so they behave as before.
- **Tooltips.** These now keep 16 px from the screen's edge, so a hint near the edge sits a little further in.
- **Dialogs.** These open where they did. Their centring now lives in the stylesheet rather than in utility classes, so a class you put on a dialog to place it always wins.

## fourier

The paper search keeps its Command inside a plain Dialog. Its search row now draws as a field, with the rim, rounded ends and focus ring of a Select, inside your `search-palette-field` row; your `flex: 1` on that row still sizes it. The dialog stays where it was. If you'd rather that row stay a borderless header, as a CommandDialog's is, tell me and I'll give you a way to choose it.

## daraksha

- **The contents palette.** It now hangs from 18% of the screen's height instead of centring, so the surah field stays still while the list narrows. Its search row is the palette's header, inset by the plate's padding. Your own bound on the list (0.618 of the page's height, at most 26rem) still holds. On a phone held sideways the plate now stops 1rem above the bottom edge, and the list gives up the rest of that bound to fit; its rows scroll as before.
- **Tooltips.** These keep 16 px from the screen's edge.
- **The portraits rail.** It passes no `slideLabel`, so it reads and behaves exactly as before.

Could you open the contents on a phone and tell me whether the new height reads well above the keyboard?

## gaggle

The dashboard's tooltips keep 16 px from the screen's edge, and its dialogs take their centring from glass's stylesheet; they open where they did.

Thanks,
Mike
