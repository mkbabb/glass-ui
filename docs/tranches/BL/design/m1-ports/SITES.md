# What each site sees from the 11.2.0 ports

Hi all,

Six pieces that atlas built on its own line are coming into glass-ui for 11.2.0, each a bit smaller than atlas wrote it. Here is what changes on your pages, and what I'd like from each of you once the release candidate is out.

## atlas

- **Still constellations.** `StillConstellation` and the type `StillPoint` come from `@mkbabb/glass-ui/constellation`, with the props your story grounds and the brand field pass today: `nodes`, `aspect`, `link`, `degree` and `fit`. It draws one SVG with no canvas, no frame loop and no listeners. Edges take `--constellation-edge`, falling back to the live lattice's hairline ink, and nodes take `--constellation-node`, so the inks you set in the atmosphere carry over.
  - `maxNodes` and `sampleEvenly` aren't in it, since you already sample your own points.
  - Once you're on the candidate, could you point `StoryGround.vue` and `still-field.ts` at the package, drop the line's copy, and tell me if a ground draws differently?
- **Figure docks.**
  - `run="plain"` lays the run out as a row that never scrolls: no layer of the dock is a scroll container, the plate keeps its resting corner, and a swipe that starts on the dock moves the page. Seats wider than the dock are cut at its edge, as on your line.
  - `hover-intent` takes your 120 ms as written.
- **The enlarged figure.**
  - `origin`, `@settle("open" | "closed")` and `data-phase` (`collapsed`, `opening`, `open`, `closing`) keep the names your frame and your spec use.
  - The motion is the container's own: the figure leaves its frame and returns to it on the dock's spring, at full opacity. A Dialog given an `origin` travels by the same rule.
  - Under Reduce Motion it fades in place.
  - The separate spring travel and the `inset` prop from your line aren't coming in; you don't pass `inset` today.
  - Could you run the VizPlate spec against the candidate? I'd also like to know whether the hold you drop on the closed settle still lands on the right frame.
- **The palette.** The dock's search palette hangs from 18% of the screen's height, so its field stays put while the results change, and its search row is the palette's header.

## sci

- **The hero rail.** Each dot now names its slide from the `slideLabel` you already pass. The name shows on hover and on a keyboard focus, and on a phone when a finger rests on a dot for half a second; lifting that finger doesn't change the slide. A quick tap still selects and leaves no name behind. A screen reader hears the slide's name and its place, such as "Trends, 2 of 5", where it used to hear "Go to slide 2". Could you try it on a phone and tell me if half a second feels right?
- **The filter finders.** The district and school search rows become fields that match the Select beside them: the same paper, rim, height and rounded ends. "No PSU by that name." is now a quiet caption lined up with the text you typed, so a wrong letter no longer pushes the drawer down. If a finder sits in a column that sets its own height, I'd like to hear how it looks.

## Home Assistant

Nothing changes on your panels: none of them uses these components.

## value.js and keyframes

- **Docks.** Your docks don't pass the new props, so they behave as before.
- **Tooltips.** These now keep 16 px from the screen's edge, as your menus and popovers already do, so a hint near the edge sits a little further in.
- **Dialogs.** These open where they did. Their centring now lives in the stylesheet rather than in utility classes, so a class you put on a dialog to place it always wins.

## fourier

The paper search keeps its Command inside a plain Dialog. Its search row now draws as a field, with the rim and rounded ends of a Select, inside your `search-palette-field` row; your `flex: 1` on that row still sizes it. The dialog stays where it was. If you'd rather that row stay a borderless header, as a CommandDialog's is, tell me and I'll give you a way to choose it.

## daraksha

- **The contents palette.** It now hangs from 18% of the screen's height instead of centring, so the surah field stays still while the list narrows. Its search row is the palette's header, inset by the plate's padding.
- **Tooltips.** These keep 16 px from the screen's edge.
- **The portraits rail.** It passes no `slideLabel`, so it reads and behaves exactly as before.

Could you open the contents on a phone and tell me whether the new height reads well above the keyboard?

## gaggle

Nothing here touches gaggle.

Thanks,
Mike
