# Notes to the sites, for glass-ui's focus rings and inks (11.2.1, or 11.2.2 if 11.2.1 ships first)

Each note goes to its site as written below.

## value.js

Hi,

Your foundation sets `--focus-ring-color` to the live accent so that every keyboard focus ring takes the picked colour. Until now glass honoured that in only a few places: the Slider's track, the sortable handle and a handful of others. Buttons, Select triggers, fields, toggles and menu triggers drew the page's ink at about half strength. In this release every glass ring reads `--focus-ring-color` at full strength, so all of them will take the accent. A ring needs 3:1 against what is around it, so try a pale pick in light and a dark pick in dark to see that it still reads. The dock's ring now reads the token as well, so the `--dock-ring-color` rule in `Dock.vue` can stay or go.

Glass's rings also fade in and out instead of cutting, with Reduce Motion on as well, since a fade moves nothing: most over 100 ms, a switch's or checkbox's face over 120 or 200 ms, and a field on its own spring. With Reduce Motion on, a Button's fill and words now fade over 120 ms as they change, where they changed in one frame. Under forced colours a ring still appears at once, in the system's colour. The dock's ring is the one that still cuts. Your own rings in ConsoleRail, SpectrumCanvas, ColorComponentDisplay, ColorSpaceSelector, the gradient easing editor and the pointer debug overlay read `--focus-ring-shadow`, which stays a 30 % shadow, so beside glass's full-strength outlines they will look lighter. Moving them to an outline in `--focus-ring-color` would make them match.

The glass dialogs (Browse, the two on Palettes and the flagged admin panel) look more solid in light. Over a light page the plate now frosts halfway toward the card, so their words read 8:1 where they read about 3.4:1 over the dimmed page. Dark is unchanged. The red confirm in each of them, and in the names and tags panels, is not part of this: its words still read under 3:1 on its red glass in light, and about 4:1 in dark, and I'm deciding how to fix that.

A quiet Button held on a touch screen now draws its words in the full ink while it is held, as a mouse hover does, where it kept the muted ink. That reaches your quiet Buttons on a phone.

The marks on the Generate count slider and the gradient angle slider are drawn in full ink, 13:1 on the track, where they were faint. The Badges in the admin panels use the default size, which is 4 px taller (28 px), so a list row built around a 24 px badge grows by that much.

In light the palette browser's Featured and tag Chips, and the API status chip, rest on a lighter glass with no shadow under them. A selected Chip's words now sit above its glow and take the page's ink, so a selected tag reads 17:1 in light where the glow washed it to about 3:1. In dark it reads about 5:1, and under 4:1 where the glow is brightest; I'm working on the dark glow next. The status chip keeps your own ink rules.

Thanks,
Mike

## daraksha

Hi,

Your stylesheet lists what glass got wrong about focus rings, and this release takes up most of that list:

- Every glass ring fades in and out instead of cutting, Reduce Motion included: 100 ms on the standard ease for most, a switch's or checkbox's face over 120 or 200 ms, and a field on its own spring. That covers the buttons, fields, switches, checkboxes, sliders, tabs, menu and disclosure triggers, cards and the Dialog's close. Under forced colours a ring still appears at once, in the system's colour. The dock's ring still cuts.
- With Reduce Motion on, a Button's fill and words fade over 120 ms as they change, where they changed in one frame.
- `.focus-ring`, `.interactive-item`, `.menu__trigger` and `.field-control` rings read `--focus-ring-color`, so your gold reaches them.
- A pager dot's ring is round.
- The dock's ring reads `--focus-ring-color` whole, so the `--dock-ring-color` line can go if you like. Your ring width and offset on the head dock still apply.

The Slider still draws its ring on its track.

`--focus-ring-shadow` is still defined, and your own rings on the scripture page and the gloss keep your value; no glass rule reads it now. Your fade is 144 ms on ease-out where you draw your own rings, so the two will differ a little. Tell me if you would like them to match.

Thanks,
Mike

## fourier

Hi,

A few things in this release will show on fourier:

- The glass Dialog is more solid over a light page: its plate frosts halfway toward the card, so its words read 8:1 where they read about 3.4:1. That reaches AdminTokens, the paper search, ConfirmDialog, the export dialog and the visualization's dialogs. Dark is unchanged.
- A Badge at the default size is 4 px taller (28 px, between `sm` at 24 and `lg` at 34). That reaches the tier badge in the equation tools and the gallery card and modal badges that set no size. The ones with `size="sm"` are unchanged.
- The admin tables' sort headers answer a mouse with a light fill and full-strength words.
- The wash mark on the animation controls' slider is drawn in full ink.
- A destructive quiet or text Button's words are a darker red in light, 5:1 and up at rest on a page or a card. Under the pointer, held, or on, a quiet one's words step a little further toward the page's ink, in light and in dark, so they keep 4.8:1 over the red fill under them. The gallery card's delete glyph takes the same steps.
- A quiet Button held on a touch screen draws its words in the full ink while held, as a mouse hover does.
- Focus rings are drawn at full strength and fade in and out instead of cutting (under forced colours they still appear at once). With Reduce Motion on, a Button's fill and words fade over 120 ms as they change, where they changed in one frame.
- ConfirmDialog's red confirm and the user list's red batch delete are not part of this: their words still read under 3:1 on their red glass in light, and about 4:1 in dark, and I'm deciding how to fix that.

The like button keeps its own colours: your rule for its pressed state outranks the new fill glass gives a pressed quiet Button.

Thanks,
Mike

## keyframes

Hi,

In light the readout chips on the sequence, spring and square scenes rest on a lighter glass with no shadow under them, closer to how they look in dark. Their words read 4.6:1 on a card.

The scene picker in the main dock and the channel picker in the transport dock show no keyboard ring after you pick an option with the mouse; a key pressed in the list still brings the ring back. Glass's focus rings are drawn at full strength and fade in and out, Reduce Motion included: most over 100 ms, and a switch's face and a field on their own clocks. With Reduce Motion on, a Button's fill and words also fade over 120 ms as they change, where they changed in one frame. Under forced colours they still appear at once, and the dock's ring still cuts. Your own rings in SequenceLanes, SpringHeatmap and the design idioms read `--focus-ring-shadow`, which stays a 30 % shadow, so they will look lighter beside glass's. The playback ribbon's contract test, which looks for that token, still finds it.

The keyboard shortcuts dialog and the menu's confirm use the glass Dialog, which is more solid over a light page: its words read 8:1 where they read about 3.4:1. Dark is unchanged. The confirm's red button is not part of this: its words still read under 3:1 on its red glass in light, and about 4:1 in dark, and I'm deciding how to fix that.

A quiet Button held on a touch screen now draws its words in the full ink while it is held, as a mouse hover does, where it kept the muted ink. That reaches your quiet Buttons on a phone.

The Reverse and preview toggles keep their own fills, since your utility classes outrank the new pressed fill, but their glyphs take the full ink while they are on.

Thanks,
Mike

## gaggle

Hi,

The tier and channel filter chips change a little in light. They rest on a lighter glass with no shadow, and a selected chip's label now sits above its glow in the page's ink, so it reads 17:1 where the glow washed it to about 3:1. In dark it reads about 5:1, and under 4:1 where the glow is brightest; I'm working on the dark glow next. The sends drawer's sort headers answer a mouse with a light fill, and glass's focus rings are drawn at full strength and fade in and out instead of cutting.

Thanks,
Mike

## atlas

Hi,

Glass's focus rings now read `--focus-ring-color` at full strength, the same token your plot and legend rings use, so the two kinds of ring match in both schemes. Where nothing sets the token, the light ring is the page's ink at full strength and the dark ring is the token's mid-tone; glass's rings mixed the page's ink at about half before. The VFT germination dashboard sets the token to its accent, so every glass ring there now takes that accent at full strength, and under forced colours its own Highlight arm still applies. Glass's DataTable marks a selected card with a border in the same token; the source data browser draws its DataTable as rows (`responsive` is off), so that border doesn't reach it. The rings also fade in and out instead of cutting, and with Reduce Motion on a Button's fill and words now fade over 120 ms as they change. LabeledField's description is darker in light (6:1). The quiet Button in the census brush, held on a touch screen, now draws its words in the full ink while it is held, as a mouse hover does. The applied-filters badge on the viz plate is `sm` and does not change size.

Thanks,
Mike

## Home Assistant

Hi,

Your tiles, bubbles and lamp discs all wear glass's Chip recipe, so a few things in this release reach them. I read your capsules and bubbles as your frontend draws them, in a shadow root with your sheet's `:root` pairing and your own rules for them, with your five evening lamp colours, in light and dark.

- In light, every tile, bubble and disc rests on the quieter glass with no shadow under it, closer to how they look in dark. An unlit capsule's words read 6.4:1 where they read 5.6:1.
- A lit capsule's words look as they do now. Your lamp tint (`--glass-fill-tint`) still paints nothing on a Chip a person can press, so the band your dark rule holds at 12 % is still the only colour under them. They read 17:1 in light, and in dark 4.9 to 5.0:1 against the brightest pixel under them for all five colours, before and after.
- The lead glyph on a lit capsule, and on a lit bubble with no fill or lamp, now takes the words' ink where it took the muted ink: near-black in light (17:1, from about 8.6 to 8.9:1) and the page's ink in dark (5.4 to 6.2:1 against the brightest pixel under it, from 4.4 to 5.0:1). Your glyphs stroke in `currentColor`, and glass no longer puts the muted ink on the recipe, so the Chip's own ink reaches them. An unlit capsule's glyph keeps its ink.
- A selected Chip's glow now lies under the Chip's own content. Your words and lamp discs already stood above it. A bubble that is on and also wears a state fill (secured, open, alarm, trouble) now shows its fill above the glow, as your lamp discs do: a secured green reads green in light where the glow washed it white. If those bubbles are never on together with a fill, nothing changes there.
- Focus rings: every tile carries glass's ring through the recipe, and so do the controls you mark with `focus-ring` yourself (the dials, the slide, the colour pad, the schedule keys and the rest). They now rest as a clear outline and fade in and out over 100 ms instead of cutting, drawn at full strength in your `--l-color-focus-ring` (hsl(24 10% 10%) in light, hsl(48 10% 70%) in dark), where before they drew the page's ink at about half.
- The grow-light edge on a Today row now steps out of its capsule as it goes. Your plant rule draws a 2 px green outline 2 px inside a grow light while the row is under the pointer. It fades in where you draw it, but as it goes its offset returns at once to the focus ring's, 2 px outside the capsule, and it fades there for about 100 ms. One line keeps it inside: `outline-offset: -2px` on `.plant-room .tile:not(:focus-visible)`, and the edge then fades out where it was drawn. If you'd rather it cut as it does now, give the edge a transition with no `outline-color` in it.
- With Reduce Motion on, those rings still cut inside your cards, as they do now, and so do the colours of a Button in them, which now fade on a page. Glass hangs its reduced-motion fades on the document root, as `:where(:root:not([data-glass-scheme-flip]))`, and the rewrite in `core/sheet.ts` pairs only a bare `:root` with `:host`. Rewriting that one selector to `:where(:root:not([data-glass-scheme-flip]), :host)` lets the fades reach your cards: with it, I read your lit and unlit tiles' rings fading in and out in light and dark, in Chromium and in WebKit. The host never carries the scheme-flip flag, so a focused ring would also fade while the scheme changes.
- A quiet Button held on your phone now draws its words in the full ink while it is held, as a mouse hover does, where it kept the muted ink.

Thanks,
Mike
