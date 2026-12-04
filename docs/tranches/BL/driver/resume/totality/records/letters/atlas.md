Notes from glass that should have reached atlas with 11.1.2 and 11.2.0's first candidates, with the checks and answers I'd still like from you.

Hi,

These notes should have reached you as each piece shipped, with 11.1.2 and with 11.2.0's first three candidates, and they didn't go. Your production runs rc.3 now, so most of this is already on your pages. I've left out what you've answered since (the carousel cure, the figure close's floors, the toggle's name) and corrected what 11.2.0 changed after the notes were written. Where you've already acted on something, skip it.

**The home deck (11.1.2).**
- Presses use the browser's smooth scroll, about 0.5 s at 1440, where your spring turn took 0.22 to 0.28 s. If you'd like the spring back for presses only, tell me and I'll weigh it; a swipe would never run it.
- Live figures in the slides: run a figure only on the slide on show and only while the strip is still. The strip tells you when it moves, from its first `scroll` event to its `scrollend`, which glass sends itself where Safari 26.0 and 26.1 have none, so `<CarouselContent @scroll="moving = true" @scrollend="moving = false">` is enough. Don't read "still" from the deck's position being a whole number: when a slide's width isn't a whole number of pixels, the resting position sits a few thousandths off (7.0035 for the eighth slide at an 808.4 px pitch). A `moving` flag on the Carousel and on each slide's slot is planned for 11.4.0, the parts release (about December 22 to January 5). Also pause a figure when the deck is off screen or the tab is hidden, and put `contain: paint` on the figure's box.
- The slide on show rests at 99.9 % opacity, which cured WebKit's jumps. It also makes that slide a stacking context: in Chromium a `backdrop-filter` inside it samples the slide rather than the page behind the strip, and a video or canvas inside it is drawn as one group with the slide. I found no `backdrop-filter` in your slides, but a live figure would sit there.
- Decode the neighbours ahead. On the first swipe at 390, slide 2's preview was on screen and empty for 9 frames (lazy loading). Load the slides either side of the shown one eagerly, or decode them ahead.
- Your caption swaps at once under reduced motion, which matches the strip. When the strip gains its fade in a later release, the caption could keep a short fade there too, so the two change together.
- Two things are still open on glass's side. Your previews are links: in Chromium the first arrow key turns the slide, then focus falls out of the strip because the slide it was in becomes inert, so further presses do nothing. And in Playwright's WebKit, with motion allowed, one trackpad snap-back of 8 to 28 px remains early in a wheel gesture; its cause is still being traced.
- I'd like to film the deck on your rc.3 production before I count the jitter fixed. If another build is the better one to film, tell me which.

**The pointer light (11.1.2).** No light follows the pointer on any control, card or pane, so the story card's and hover card's "radial artifact" is gone (0 pixels change on hover, in Chromium and WebKit). A selected seat or a pressed toggle keeps its still light at rest and loses it under the pointer.
- The readout drill's pin and focus, while on, answer hover only by their light fading, because your on fill is an unlayered `background` (`ReadoutDrill.vue:174-185`) that glass's layered hover can't reach. In dark the face dims a little under the pointer. If you'd rather the plate step, put the on fill into `--glass-capsule-fill`: in dark, glass's hover and press mix from it; in light they step the veil, so the hover rides on your fill only if that fill is mixed from `var(--glass-veil)`.
- `DockCrest.vue:68` carries `glass-specular-track` by name, so the crest keeps a centred hover glint. Drop the class if you'd like it gone.

**Your table and dialog rows (11.1.2).**
- Print: glass hides the dock, popovers, hover cards, tooltips, toasts and any open list, and prints every surface as a solid card. An open Dialog prints flat with the article, but it keeps its fixed place, so it prints again at that place on every page. If you'd rather a Dialog left open printed once, in the page's flow, tell me. In dark mode the print keeps the dark card and light text; if your readers print from dark mode, I can make print always take the light scheme.
- A popover trigger names its panel in `aria-controls` only while the panel is open. On a phone that reaches your term, figure note and easter-egg cards, which open by tap.
- A Dialog with `scroll` holds its own scroll at its end, even with `:modal="false"`, and the page keeps its scrollbar gutter while it's open. A Dialog opened from a Dialog, a Sheet or an enlarged figure stands above it, wherever the two are declared; Escape closes only the top surface, and focus goes back into the lower one as the top starts to leave.
- A bottom Sheet at its full detent stops under the top safe-area inset (read only in Chromium, which can fake the inset).
- A closing Select returns focus to its trigger without scrolling the page.
- Choosing a segmented or toggle item brings it into view in the nearest scroller and moves nothing beyond it. In the filter drawer a minimap item brought into view at the foot stops inside the body's 2.5rem fade; `scroll-padding-block-end: 2.5rem` on `.cp-drawer__body` would stop it above the fade, if you'd like that.
- DataTable's sort buttons are full targets (36 px with a mouse, 44 px with touch), with the focus ring drawn inside, so a sticky header can't clip it.

**Phones (11.1.2).**
- A Select, menu, popover or non-modal Sheet opened by touch holds the page still until it closes, your 768 px drawer included; a mouse changes nothing. One case it can't cover: while the keyboard is up, iOS lets the page scroll anyway, so a swipe on a surface holding a text field (your finder) can still move the page. iOS before 26.4 also lets it scroll once Safari's toolbar has shrunk.
- Glass slides your inset drawer by its own width plus its gap, so it starts and leaves wholly off screen. Nothing in glass reads `--sheet-travel`, so it can go.
- The entity sheet, the data viewer and the glossary vanish in the frame they close rather than sliding out, because each one's content is mounted only while it's open. Keeping the content until the sheet sends `leave-finished` would let them slide out like the others.
- A tap beside an open Select, menu or popover lands on a clear layer under it, `[data-slot="overlay-outside"]`, which closes the surface and presses nothing. That includes a tap on a popover's own trigger.
- The strip of page above the drawer isn't dimmed, and a tap there still reaches the page, because glass keeps the page beside a non-modal sheet live (your entity sheet stays open for exactly those taps). Two ways to a dimmed strip on a phone: open the drawer as a modal sheet there (its dim fades with it, and a tap on the dim closes it; you'd let go of `@interact-outside.prevent` on that arm), or keep it non-modal and have your dismiss arbiter swallow the click after the press it closes the drawer on.
- A swipe on that strip holds the page still now, and glass never closes a surface on a swipe. Your arbiter closes the drawer on any outside `pointerdown`, a swipe included.
- The /sci drawer's list not following a finger is still open. Glass's drag handling isn't the cause (your own trace shows the list scrolled away from its top), so I've kept my change to it out until we know.
- A detented sheet's body scrolls on the block axis only and leaves 4 px for a focus ring at its inline edges. Please keep your `overflow: visible` on the drawer's column: your body reaches 12 px into the sheet's padding for its scroll bar, and without the override glass would cut 8 px of that strip.

**What 11.2.0's candidates brought (rc.1 to rc.3).**
- `StillConstellation` and `StillPoint` from `@mkbabb/glass-ui/constellation`, with `nodes`, `aspect`, `link`, `degree` and `fit`. Edges take `--constellation-edge` (your text colour when unset), nodes `--constellation-node`, so the story grounds draw their hairlines as they do now, and the brand field draws exactly as now. `maxNodes` and `sampleEvenly` aren't in it, since you sample your own points.
- `run="plain"` lays a dock's run out as a row that never scrolls; a seat wider than the dock is cut at its edge, and nothing scrolls a cut seat into view on focus, so keep those docks to seats that fit.
- Every collapsed dock now waits for a pointer move: a page scrolled under a resting pointer no longer opens one, and the `hover-intent` you pass counts from that move, as your line's does. The fold after the reader leaves stays glass's 6 s, not half the dwell.
- The enlarged figure keeps your names: `origin`, `@settle("open" | "closed")` and `data-phase`. It grows out of its frame on the dock's spring (about 430 ms), goes back on the exit every glass overlay uses (about 130 ms), and fades with each move; under Reduce Motion it fades in place.
- The dock's search palette hangs from 18 % of the screen's height and, on a short screen, stops 1rem above the bottom edge with its list scrolling in the room left.
- Your marks hold still with their words: no trail while the page scrolls, no redraw on hover, press or focus, and `--hm-ink` on any ancestor inks them.
- On sci: the hero rail's dots name their slides from `slideLabel` on hover, keyboard focus, or a finger resting half a second, and a screen reader hears "Trends, 2 of 5". The district and school finders draw as fields that match the Select beside them, with "No PSU by that name." as a quiet caption under the text.
- For your Playwright specs: a one-step `hover()` that is a page's first pointer action leaves a collapsed dock shut until the next move, so add `await page.mouse.move(5, 5)` first. In WebKit an earlier move counts only once a dock is on the page, so after a client route with no dock, move the pointer once the dock has mounted; a dock in your shell, mounted by the time `goto()` returns, isn't affected.

**Settings you can carry until 12.0.0.** Set the lower blur ladder on your own `:root` (the block in your repin notes, plus `--liquid-fill-blur: none` for the slider's fill), writing the zeroed rungs as `none`, since a zero radius still makes a backdrop layer; delete it when 12.0.0 lands. If the filter sheet stays paper, give it `surface="opaque"` at every width. For the 18 % dock rim in both postures, set `--dock-plate-expanded-border` and `--dock-plate-collapsed-border`; for the 126 ms tab settle, `--tab-indicator-duration: var(--spring-dock-exit-duration)`. PlateTable keeps its own edge fades on the table container. In sci, the terms spec that matched the disclosure arm should read the `data-armed` attribute 11.1.2 ships.

**What I'd like from you, when you can.**
1. Print-preview one reading page with a figure's dock and a popover open, and tell me if anything prints that shouldn't.
2. Open the data view from an enlarged figure, press Escape once, let the data view finish leaving, then press it again: the first press should close only the data view, the second the figure.
3. On a phone-sized window, scroll the filter drawer's body so the minimap sits near the bottom edge and walk it with the arrow keys: the chosen item should stay in view, and only the body should scroll.
4. On a phone, tap a term card open and closed, and tell me whether your own tap handling behaves as before. A tap on one figure note's trigger would help too, since I haven't read those.
5. A trace of the /sci drawer's list on a phone-sized window, with `pointerdown`, `pointermove`, `pointerup`, `pointercancel` and whether each `touchmove` was cancelled, from a swipe up that leaves the list where it is.
6. Could your dismiss arbiter treat `[data-slot="overlay-outside"]` as inside the drawer? A tap on the drawer beside a popover opened from it lands on that layer, and today it closes the drawer too.
7. Keep the drawer's `overflow: visible` and check at 390 that its rows read whole and nothing slides sideways. If you'd like the drawer to stay open when a reader scrolls the strip above it, let the arbiter close it only on a tap. And which way to a dimmed strip suits you, if either?
8. Could the entity sheet, the data viewer and the glossary keep their content until `leave-finished`, so they slide out?
9. Point `StoryGround.vue` and `still-field.ts` at the package, drop the line's copy, and tell me if a ground draws differently. And does the hold you drop on the figure's closed settle still land on the right frame?
10. Try the rail's dot names on a phone: does half a second feel right? If a finder sits in a column that sets its own height, I'd like to hear how it looks.
11. Film the phone Select at the foot of the screen over your foot bar, so I can tell whether it should stand on the bar.

Thanks,
Mike
