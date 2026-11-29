# What each site sees

Hi all,

This batch carries a set of fixes over from atlas's line into glass. The first five ship in 11.1.2, which freezes on Monday evening. The rest follow in 11.2.0. None of them adds or renames anything you import, so nothing on your side has to change. Below is what you will see, site by site, and the few places I would love a second pair of eyes.

## In 11.1.2, everywhere

- **Two-handle sliders name each end.** A range slider used to give both handles the same name, so a screen reader said "Enrollment, Enrollment" and you could not tell which end you were on. Each handle now takes the slider's name plus its end: "Enrollment from" and "Enrollment to" when the name comes from `aria-labelledby`, "Funding years, from" and "Funding years, to" when it comes from `aria-label`. A one-handle slider keeps the name you gave it.
- **Sliders inside a sheet with snap points take their own drag.** The sheet used to grab the press, so the handle stayed put while the sheet slid a little under your finger. The handle now moves and the sheet stays still.
- **Options inside that kind of sheet pick on a press.** With a mouse or a pen, pressing a row in a list inside a snapping sheet picked nothing. It picks now. Touch was already fine in both engines we test.
- **A sheet's close button takes a press anywhere on its face.** When a sheet's header was positioned (a sticky title, say), the header covered most of the ✕ and swallowed the press. The whole button is yours again.
- **A Command field you clear after a pick stays clear.** Glass used to write the picked item's text back into the field, once on the pick and again a moment later as the list closed, which printed over a field you had just emptied. If you want the old write-back, pass `:reset-search-term-on-select="true"` or `:reset-search-term-on-blur="true"` on the `Command`.

## In 11.2.0, everywhere

- A closed Select inside an open popover or sheet keeps its chevron pointing down. Only the Select's own opening turns it.
- On a phone, a compact Select trigger or a dense command field is at least 44 px tall. With a mouse it keeps the size you set.
- Disclosure chevrons turn in about a fifth of a second and stop at the turn, with no dip first and no swing past.
- The selected chip in a toggle group fills more strongly, with a darker rim, in both themes.
- A collapsible or accordion section that stays mounted while closed (`force-mount`) no longer plays its closing animation on load.
- The tab indicator lands on its first placement without a glide, even under a scaled parent.
- In the dock, compact icon buttons get a 44 px touch area without changing how they look. A static dock keeps its own hairline. A pager is never where the run's highlight travels to, and the active end dot on a ring-off pager is whole.
- The aurora's still fallback now paints its gradients (the browser was rejecting them), and the paper grid's opacity knob works when you set it on the ruled element itself.

## atlas

- **11.1.2.** RangeFacet names its range with `aria-label`, so its ends will read "<label>, from" and "<label>, to", and the four dashboard filters follow. The dock's search palette already clears its own query after a pick; from 11.1.2 that clear holds.
- **11.2.0.** You will see the most of 11.2.0's changes: the Selects in the filter sheet, the chips in SelectionSetPane, SourceDataBrowser and DataAside, and the compact Filters and Search doors in the dock.
- **Could you look at the selected chips in dark mode once 11.2.0's candidate is up?** They are the one change here you can see at a glance, and I would like your read on them before the tag.
- **One correction to what I told you earlier.** On a two-handle range, the ring that shows which end has keyboard focus is now planned for 11.2.0, not 11.1.2. I will tell you if it moves back.

## Home Assistant

- The same note on the range focus ring: it is now planned for 11.2.0, not 11.1.2.
- If your panel puts a slider or a list inside a sheet with snap points, both work under a mouse from 11.1.2. If you have a recording test over one, I would be glad to hear whether it still passes on the candidate.

## value.js

- Your Selects (the aurora pane, the interpolation fields, and the generate, gradient and mix controls) pick up 11.2.0's chevron and its 44 px phone floor for compact triggers.
- Your collapsibles mount their content only when open, so the load-time change above does not reach them.

## keyframes

- Your mobile controls pane is a bottom sheet with snap points. From 11.1.2, any slider or option list inside it takes its own drag and press instead of moving the sheet.
- **Would you try one slider drag in that pane on a phone with the candidate?** Our engines read it, but not a real iPhone.

## fourier

- The paper search already turns both write-backs off, which is now the default, so you can keep those two props or drop them. Nothing else changes for you in 11.1.2.
- In 11.2.0 your Selects and toggle groups pick up the chevron and the stronger selected chip.

## daraksha

- The surah finder passes `:display-value="() => term"` to keep its own text in the field. From 11.1.2 glass leaves the field alone after a pick, so that line is no longer needed. It does no harm if you keep it.

## gaggle

- None of these components appear in gaggle's master, so nothing changes for you.

Thanks,
Mike
