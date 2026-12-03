# What each site sees

Hi all,

11.1.2 went out with the first five fixes from this batch: named range ends, two fixes for sheets with snap points, the sheet's close button, and the Command field. The rest now ride 11.2.0. Most of them are fixes, so some may reach you a little sooner in an 11.1.x patch. The selected chip's new look and the range focus ring wait for 11.2.0. Nothing you import is added or renamed. Below is what you will see, site by site, and the few places I would love a second pair of eyes.

## The Command field, since 11.1.2

The change to `Command` in 11.1.2 does three things, and I only described the first last time:

- **After a pick**, glass no longer writes the picked item's text back into the field. A field you clear on a pick stays clear.
- **At mount**, the field no longer fills itself from the bound value. A `Command` with `model-value="Wake"` used to open with "Wake" in the field and the list already filtered to that one item. It now opens with an empty field and the whole list.
- **On blur**, what you typed stays. It used to snap back to the picked item's text.

To get the old behaviour back on a `Command`, pass `:reset-search-term-on-select="true"`, `:reset-search-term-on-blur="true"`, or both. `CommandDialog` does not pass those two through yet, so inside a dialog the new behaviour holds until a later release forwards them. I will say when it does.

## In 11.2.0, everywhere

- A closed Select inside an open popover or sheet keeps its chevron pointing down. Only the Select's own opening turns it.
- On a phone, a compact Select trigger or a dense command field is at least 44 px tall. With a mouse each keeps the size you set.
- Disclosure chevrons (a Select's, an accordion's) turn in about a third of a second and stop at the turn, with no dip first and no swing past. That is a little slower than the 0.2 s they took in 11.1.1.
- Nothing swings far past where it lands any more. A selectable chip's pop, a cartoon cast's travel and a slider fill's settle after you let go used to dip back first and then swing about a fifth past their rest. They now ride the panel spring: about 4 % past rest, settled in about two-thirds of a second. The cel entrance stays inside its own keyframes and keeps its length.
- **A new look:** the selected chip in a toggle group fills at 20 % with a 55 % rim, in both themes, up from 12 %. Its label still reads at better than 8:1. On a pick the rim and the label now ease in with the fill; the label used to change in one frame.
- A collapsible or accordion section that stays mounted while closed (`force-mount`) no longer plays its closing animation on load.
- The tab indicator lands on its first placement without a glide, even under a scaled parent.
- Focus rings on sliders:
  - On a two-handle range, the end that has keyboard focus shows a ring, with a forced-colours arm.
  - A slider shows its ring on keyboard focus only. A mouse press, a pen or a tap on a slider, a single one or either end of a range, used to leave the keyboard ring showing after you let go. It now leaves none, and the first arrow key brings the ring back.
  - Where the ring sits over the filled part of the track it is fainter than I want: under 3:1 along that side, and as low as 1.6:1 in WebKit. A later release lifts it.
- A command palette's search row shows its focus ring inside the row. In a light dialog that ring is also still fainter than I want, and the same later release lifts it.
- In the dock:
  - Compact icon buttons take a larger press on a phone: 44 px tall, and as wide as the room beside them allows (about 39 px), without changing their look or widening the dock.
  - A glass `Button` or a toggle chip placed in a dock now fills its whole face, out to its border, as it does outside a dock. The dock's own icon buttons are unchanged.
  - A static dock keeps its own hairline.
  - A pager is never where the run's highlight travels to.
  - A dock that opens on hover now stays open while the mouse rests on it, even after a popover inside it closes. A dock that opens on press keeps its idle fold.
- The aurora's still fallback now paints its gradients (the browser was rejecting them). The paper grid's opacity knob works when you set it on the ruled element itself.

## atlas

- **A correction to an earlier note.** I said the ring on the focused end of a two-handle range would come in 11.1.2. It comes in 11.2.0, and it shows on keyboard focus only: a press on either end leaves no ring.
- You will see the most of 11.2.0: the Selects in the filter sheet, the chips in SelectionSetPane, SourceDataBrowser and DataAside, and the compact Filters and Search doors in the dock.
- The dock's search palette clears its own query after a pick, and since 11.1.2 that clear holds.
- **Could you look at the selected chips in dark mode on the next 11.2.0 candidate?** They are the one change here you can see at a glance, and I would like your read on them before the tag.

## Home Assistant

- The same correction: I said the focused-end ring on a two-handle range would come in 11.1.2. It comes in 11.2.0, on keyboard focus only.
- If your panel has a two-handle range, would you tab onto it once on the candidate and tell me if the ring reads clearly against your background? Over the filled side of the track it is fainter than I want, so that side is the one to look at.

## value.js

- Your Selects (the aurora pane, the interpolation fields, and the generate, gradient and mix controls) pick up the chevron fix, and the 44 px phone floor wherever a trigger is set smaller.
- Your collapsibles mount their content only when open, so the load-time change does not reach them.
- **One line of yours plays the punch easing.** The palette card's hover rise, `demo/palettes/inspector/PaletteInspector.vue:531`, is `translate var(--duration-fast) var(--ease-cartoon-punch)`. With this batch `--ease-cartoon-punch` becomes the panel spring's easing, so the card stops dipping first and no longer rises about a fifth past its 2 px. Over your 0.2 s it plays a spring whose own clock is about 0.67 s, and since 11.1.2 every spring easing runs its spring faster over a fixed length: the panel's by 1.49 times. You have two choices:
  - `translate var(--spring-panel-duration) var(--spring-panel)` keeps the spring and gives it its own clock: a softer rise that settles in about two-thirds of a second.
  - `translate var(--duration-fast) var(--ease-out)` keeps the 0.2 s rise, with nothing past the 2 px. For a lift this small I would take this one.

  Either one also takes you off `--ease-cartoon-punch`, which leaves in 12.0.0.

## keyframes

- Your mobile controls pane is a bottom sheet with snap points. With 11.1.2 or later, a slider in it takes its own drag instead of moving the sheet. Options in it now pick under a mouse or a pen too. By touch they already picked on 11.1.1, so on a phone the slider is the change you will feel.
- You pin 11.1.0, so this reaches you when you move to 11.1.2 or later.
- In 11.2.0:
  - the easing catalogue's tabs land their indicator without a glide;
  - its toggle group takes the new selected look;
  - the transport dock on desktop stays open while the mouse rests on it.
- **One line of yours plays the punch easing.** The bake glyph's check, `demo/scenes/spring/SpringPhysicsFacet.vue:532`, is `scale var(--duration-normal, 240ms) var(--ease-cartoon-punch)`. With this batch `--ease-cartoon-punch` becomes the panel spring's easing, so the check stops shrinking first and no longer overshoots full size by about a fifth. Over your 0.3 s it plays a spring whose own clock is about 0.67 s, and since 11.1.2 every spring easing runs its spring faster over a fixed length: the panel's by 1.49 times. You have two choices:
  - `scale var(--spring-panel-duration) var(--spring-panel)` keeps the spring and gives it its own clock: the check lands about 4 % past full size and settles in about two-thirds of a second. Your comment asks for a landing with weight, so I would take this one.
  - `scale var(--duration-normal) var(--ease-out)` keeps the 0.3 s length, with no swing past full size.

  Either one also takes you off `--ease-cartoon-punch`, which leaves in 12.0.0.
- **Would you try one slider drag in that pane on a real phone once you are on 11.1.2 or later?** Our engines read it, but not an iPhone.

## fourier

- The paper search already turns both write-backs off, which has been the default since 11.1.2, so you can keep those two props or drop them.
- In 11.2.0 your Selects and toggle groups pick up the chevron fix and the new selected chip.

## daraksha

- The surah finder passes `:display-value="() => term"` to keep its own text in the field. Since 11.1.2 glass leaves the field alone after a pick, so that line is no longer needed. It does no harm if you keep it.
- It sits in a `CommandDialog`, which cannot turn the write-back on again yet. You do not want it, so nothing changes for you.

## gaggle

Your glass dashboard lives on the `site-redesign` branch (master predates glass), pinned to 11.1.0. I read it there:

- **With 11.1.2 or later.**
  - Your phone sheets have snap points: the item sheet in `App.vue` and `ItemSheet.vue`, the report page's sheet, and the freshness sheet in `Lamp.vue`. Any slider inside them takes its own drag instead of moving the sheet, and any option list picks under a mouse or pen.
  - On desktop the same sheets open from the right with no snap points. There the close button takes a press anywhere on its face, even under a positioned header.
- **With 11.2.0:**
  - the Ledger's sort Select keeps its chevron down whenever it sits closed inside an open sheet;
  - the run band's toggle group takes the new selected look;
  - the page dock, which is static, keeps its own hairline;
  - the "Go to today" door in the kit dock takes a larger press on a phone;
  - the aurora's still fallback paints if a canvas is ever unavailable.

Thanks,
Mike
