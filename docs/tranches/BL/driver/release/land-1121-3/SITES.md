# 11.2.1 letters, part three: focus rings, a selected Chip's light, a static dock's controls, the Slider's touch target and Escape

For the orchestrator. 11.2.1 is published on `latest` (2026-12-07), so these can go, with the first two parts'
letters for the same sites (`../land-1121/SITES.md`, `../land-1121-2/SITES.md`).
Where a site's earlier letter has not gone yet, send them together; each letter here also stands
alone. Inside a letter, headings are `###` or bold run-ins, so a split at `## ` keeps each letter
whole.

Gathered from the three lanes' site notes (focus rings and inks, a selected Chip's flood, and the
reply to sci-report and atlas), one letter a site, with the landing's corrections put in:
- **Part two's capsule press, narrowed.** "To every site", the invitation's letter and Home
  Assistant's said a press where the mouse rested reaches no capsule seat "as on the card seats"
  (or "your page seats"). That parity holds with motion on. With Reduce Motion on, the capsule's
  seats are now held the same way while they fade in, and a run seat takes the press, as in
  11.2.0. A finger's long press that opens a dock now leaves the capsule live. The replacement
  sentences are below, under "Changes to part two's letters".
- **The dark Chip figures.** The rings note told value.js and gaggle that a selected Chip's words
  read under 4:1 in dark where the glow was brightest. The Chip flood lands in the same release,
  so value.js's tag now reads 5.60:1, and every letter of a selected Chip reads 4.63:1 or above in
  dark in glass's own reads.
- **fourier's gallery batch delete** (a primary destructive Button) joins the red confirms whose
  words are not changed in this release.
- **Home Assistant's figures** are read on its own 12 % dark band: a lit pill against the unlit
  Porch Light, and its names. The 19 to 23 levels are named as read along the middle of the pill.
- **sci-report and atlas.** The static dock's line says what holds in both inks; the paper look
  comes with atlas's paper rule, which sci's pinned atlas 7.0.0 does not have. One Escape now
  reaches a Tooltip and a Popover that opens on hover, and a Popover kept inside another. The
  Slider's ring ships in 11.2.1, since the focus-ring work landed with it.
- **The rings that still cut.** fourier's, atlas's and gaggle's letters now say the dock's ring
  still cuts, as value.js's, keyframes' and daraksha's do, since each of those sites mounts glass's
  dock (gaggle on the branches that carry glass). value.js's letter adds the hero blob's ring, which
  also cuts, and an invalid field's ring in `--destructive`. daraksha's
  bullet opens on "Glass's rings" where it said "Every glass ring", which its own last
  sentence took back.
- **The static dock at rest.** sci's letter says nothing in a static dock blurs a backdrop at
  rest: a control held with a pointer still blurs the opaque plate under it while held, as in
  11.2.0, which the CHANGELOG's lead now says too.

## Changes to part two's letters

Each replaces the sentences named, in part two's letter, before it goes. None of these letters
has gone yet. The invitation gets no letter in this part: none of the three lanes wrote to it, and
its change is the second one below.

**"To every site", under "The capsule".** In place of "While a hover is still opening the dock,
a press where the mouse was resting reaches none of the capsule's seats, so nobody presses a seat
they couldn't see yet, and a menu or select in the capsule doesn't open on it. Once the mouse
moves, a press lands on the seat under it.":

> While a hover is still opening the dock, a press where the mouse was resting reaches none of
> the capsule's seats, so nobody presses a seat they couldn't see yet, and a menu or select in
> the capsule doesn't open on it. With Reduce Motion on, the same holds while the capsule's
> seats fade in. Once the mouse moves, a press lands on the seat under it. A finger doesn't rest
> on a dock the way a mouse does, so after a long press opens one, a tap on a capsule seat lands
> while the seat is still coming in.

**The invitation, "A press on day and night or the song".** In place of "While a hover is still
opening the dock, a press where the mouse was resting does nothing to either, as on the card
seats, so a quick press at the folded dock's right end doesn't switch the theme or open the
song.":

> While a hover is still opening the dock, a press where the mouse was resting does nothing to
> either, so a quick press at the folded dock's right end doesn't switch the theme or open the
> song. With Reduce Motion on, the two seats are held the same way while they fade in. With
> motion on, the card seats drop that press too; with Reduce Motion on, a card seat takes it, as
> it does today.

**Home Assistant, "A capsule seat that is mid-press".** In place of "While a hover is still
opening the dock, a press where the mouse was resting reaches no capsule seat, as on your page
seats, and once the mouse moves a press lands where it's aimed.":

> While a hover is still opening the dock, a press where the mouse was resting reaches no capsule
> seat, and with Reduce Motion on none while the seats fade in. With motion on your page seats
> drop that press too; with Reduce Motion on they take it, as they do today. Once the mouse
> moves, a press lands where it's aimed.

## Home Assistant

Hi,

Your tiles, bubbles and lamp discs all wear glass's Chip recipe, so a few things in this release
reach them. I read your capsules and bubbles as your frontend draws them, in a shadow root with
your sheet's `:root` pairing and your own rules for them, with your five evening lamp colours, in
light and dark.

### Focus rings and inks

- In light, every tile, bubble and disc rests on the quieter glass with no shadow under it,
  closer to how they look in dark. An unlit capsule's words read 6.4:1 where they read 5.6:1.
- A lit capsule's words look as they do now in light. Your lamp tint (`--glass-fill-tint`) still
  paints nothing on a Chip a person can press, so the band your dark rule holds at 12 % is still
  the only colour under them. They read 17:1 in light. In dark, see the next section.
- The lead glyph on a lit capsule, and on a lit bubble with no fill or lamp, now takes the words'
  ink where it took the muted ink: near-black in light (17:1, from about 8.6 to 8.9:1) and the
  page's ink in dark (6.9 to 7.4:1 against the brightest pixel under it, from 4.4 to 5.0:1). Your
  glyphs stroke in `currentColor`, and glass no longer puts the muted ink on the recipe, so the
  Chip's own ink reaches them. An unlit capsule's glyph keeps its ink.
- A selected Chip's light now lies under the Chip's own content. Your words and lamp discs
  already stood above it. A bubble that is on and also wears a state fill (secured, open, alarm,
  trouble) now shows its fill above the light, as your lamp discs do: a secured green reads green
  in light where the light washed it white. If those bubbles are never on together with a fill,
  nothing changes there.
- Focus rings: every tile carries glass's ring through the recipe, and so do the controls you
  mark with `focus-ring` yourself (the dials, the slide, the colour pad, the schedule keys and the
  rest). They now rest as a clear outline and fade in and out over 100 ms instead of cutting,
  drawn at full strength in your `--l-color-focus-ring` (hsl(24 10% 10%) in light, hsl(48 10%
  70%) in dark), where before they drew the page's ink at about half.
- The grow-light edge on a Today row now steps out of its capsule as it goes. Your plant rule
  draws a 2 px green outline 2 px inside a grow light while the row is under the pointer. It fades
  in where you draw it, but as it goes its offset returns at once to the focus ring's, 2 px
  outside the capsule, and it fades there for about 100 ms. One line keeps it inside:
  `outline-offset: -2px` on `.plant-room .tile:not(:focus-visible)`, and the edge then fades out
  where it was drawn. If you'd rather it cut as it does now, give the edge a transition with no
  `outline-color` in it.
- With Reduce Motion on, those rings still cut inside your cards, as they do now, and so do the
  colours of a Button in them and a pill's fill and light, which now fade on a page. Glass hangs
  its reduced-motion fades on the document root, as `:where(:root:not([data-glass-scheme-flip]))`,
  and the rewrite in `core/sheet.ts` pairs only a bare `:root` with `:host`. Rewriting that one
  selector to `:where(:root:not([data-glass-scheme-flip]), :host)` lets the fades reach your
  cards: with it, I read your lit and unlit tiles' rings fading in and out in light and dark, and
  a lit capsule's fill and light fading in and out within about 130 ms, in Chromium and in WebKit.
  The host never carries the scheme-flip flag, so a focused ring would also fade while the scheme
  changes.
- A quiet Button held on your phone now draws its words in the full ink while it is held, as a
  mouse hover does, where it kept the muted ink.

### A lit pill's light

You were right about the plant lights. In dark, a lit pill's light was brightest at its centre
and fell away toward its ends, so a long pill like Shelf 1, or a lamp's name, read brighter in its
middle. It came from glass-ui, not from your CSS: the light over a selected Chip was a soft oval
centred on the pill.

Now that light is one even wash, so a pill reads the same from end to end at every length, and
the round icon Chips do too. I drew your pills the way your frontend does (the three plant pills,
the evening lamps and the car, at 390 and 1440, in Chromium and WebKit). Read along the middle of
a lit pill in dark, its ends sat 19 to 23 levels (out of 255) below its centre on 11.2.0, and
11.1.4, which your newest branch pins, draws the same light. Now the ends sit within one level of
the middle.

In dark the wash is gentler than the old centre, about as bright as the old ends were. A lit
plant pill now reads red 83 from end to end, where 11.2.0 read 84 at its ends and 105 in its
middle. At the centre's brightness your names would read 4.9:1, and a pale tone with no darker
band behind it reads under 4.5:1, so I set the wash to keep every letter well above that. Your
names now read 6.8 to 7.0:1 at every letter, where on 11.2.0 they read 5.3 to 6.6:1 depending on
where the letter sat in the oval. The car's glyph reads 6.9:1 in dark, where it read 4.3:1. A lit
lamp keeps its disc, which sits over the light, so a lamp's glyph doesn't move. The light now
reaches the pill's edge in dark, so a lit pill keeps the thin bright line along its top, and its
round ends carry no darker line round them.

In light your names read 17.5:1, as before, and a lit pill is still white, as on 11.2.0. What
changes is its edge: a lit pill now keeps a thin line of its own colour all the way round, where
its round ends used to lose it.

Nothing needs to change on your side. Your darker band on `.chip-form`, your names standing above
the light and the plant edge all keep working. Three things you'll see:

- In dark, a lit pill is a little dimmer in its middle and the same at its ends. On your 12 %
  dark band a lit pill reads 1.62 to 1.68:1 against the unlit Porch Light, where it read 2.23 to
  2.30:1 at its middle and 1.68 to 1.72:1 at its ends.
- In light, the thin coloured edge round a lit pill.
- With Reduce Motion on, glass now fades a pill's fill and light in and out over about an eighth
  of a second, where they changed in one frame. Inside your cards they still change in one frame
  until the `:host` pairing above is in.

Once you're on it, could you open the plants page and a kitchen fold in dark at 390 and tell me
whether a lit pill still reads lit enough beside an unlit one? And in light, whether a lit pill
should stay white inside its edge or keep a little of its colour. I've left it white, as it was,
and I'd rather hear it from you before I change it.

Thanks,
Mike

## sci-report and atlas

This goes to sci-report as written below; atlas reads the same note, and has its own letter
after it.

Hi,

Thanks for the careful report on /svf. Here is where each of the six points stands. The fixes
below are in the 11.2.1 patch release.

**The tabs' text under 640 px.** 11.2.0 keeps both floors. The caption step floors at 14 px under
768 px whatever the pointer, and at every width on a touch screen. At 390 px a SegmentedTabs label
reads 14 px under a mouse and 14 px under a finger, and a new test holds both. The 12.18 px you
measured comes from the critical slice. It inlines the token blocks and the coarse-pointer block
after the linked sheet, but not the `@media (width < 768px)` block in the same file. So on a
narrow mouse window the slice's base floor (0.75rem) comes last and wins, and the label reads
12.18 px; on a phone the slice's coarse block puts it back to 14 px. That width block holds this
one token and nothing else, so carrying it in the slice next to the coarse block costs nothing and
brings the narrow mouse window back to 14 px. Our answer on a fine pointer under 640 px is the
same 14 px floor.

**The second veil in a static dock.** You were right, and the comment in
`adaptive-legibility.css` was wrong. The plate colours, the control rest fill and the blurs were
set once at the page root, so the dock's own level never reached them. A segmented track or a
Select trigger painted glass's veil on top of the plate, and the trigger blurred what was behind
it. In 11.2.1 the controls inside a static dock rest on the card under the dock's ink, with no
second veil: every rest fill inside it is the card, and at rest nothing in it blurs a backdrop,
the Slider's fill included. Hovers and the thin top and bottom rims keep glass's values, so a hover
still shows. Switches, Slider tracks and quiet Buttons are unchanged.

What you see depends on the dock's ink. The paper look comes with atlas's paper rule
(`--glass-veil-ink: var(--dock-paper)` on a static dock), which is on atlas's 8.0.0 line; atlas
7.0.0, which sci pins, doesn't have it. With that rule, the tracks and the trigger read as the
paper itself: 1.01:1 on the plate where they read 1.21:1 in our test page. Without it, on glass's
own ink, the plate is glass's veil over the card and the wells are the card, so they read a step
lighter than the plate (1.21:1), where they read a step darker before. One thing to look at once
it lands: the selected segment now stands out mainly by its full-strength label, its lifted shape
and its shadow. Its fill is 1.05:1 on the track in light and 1.08:1 in dark, and its lower edge
reads 1.2:1 in light and does not show in dark. A clear edge for that segment on a paper plate is
part of the dock work in 11.3.0 (below). Once 11.2.1 and the paper rule are in, the line in your
comment about the wells keeping glass's veil can go.

**A named paper option for static docks.** It adds a public name, so it goes in 11.3.0 with the
dock redesign. Until then atlas's `--glass-veil-ink: var(--dock-paper)` rule is the right way to
get the paper.

**Stadium controls by default, and the selected segment's edge on paper.** This changes a
default, so it also goes in 11.3.0 with the dock redesign. The dock trigger's `background-clip:
content-box` is intended: it is the gap between a control's plate and the dock's edge. Its corner
is half the control's cell, so the trigger itself is already a stadium. A Select or SegmentedTabs
set inside a dock reads `--radius-pill` (1rem), which your `--radius-pill: 9999px` on the dock
already overrides.

**A token for the Slider's fill colour.** It adds a public name, so it goes in 11.3.0.

**The three Slider and Escape items on /svf:**
- The focus ring. In 11.2.1 the Slider draws its ring as a full-strength outline in
  `--focus-ring-color`, like every other glass control. A single slider rings its track, and a
  range rings the end that has focus. It reads about 10:1 and up in light and 3.8:1 and up in
  dark, where the old 6 % shadow read about 2:1. Nothing is needed on your side.
- The thumb under a finger. On a touch screen every thumb now has a 44 px target, as wide as the
  touch floor and as tall as the slider, and its painted disc stays 20 px. That holds at both ends
  of the travel too, which is where your NSLP range rests. When the two ends of a range sit within
  a finger's width of each other, a tap goes to the nearer end.
- One Escape closing a Select and the sheet under it. glass's layers closed themselves from a
  window listener added when they opened, and they never marked the key, so PlaceSheet's
  listener, added earlier, ran first and found it unmarked. In 11.2.1 a Select, a Popover (opened
  by a click or a hover), a menu, a Command list or a Tooltip takes the key before any window
  listener, marks it (`preventDefault()`) and closes. Only the top one closes: a Tooltip over a
  Popover closes alone, and a Popover kept inside another one marks its key too. PlaceSheet
  already checks `defaultPrevented`, so it will stay open. The `onKey` listener in ToolDocks does
  not check it, so a Select's Escape will still close the docks you opened over the page. Adding
  `!e.defaultPrevented` there makes one Escape close one thing. A glass Sheet or Dialog does not
  mark its own Escape yet, so a page listener under one of those still hears it.

**The notes you sent for information:**
- Thanks for confirming that the glass half of the tool check is fixed in 11.2.0-rc.3.
- rc.4 paints your static plates as rc.3 does, as you saw. 11.2.1 does not change the plate
  either; it changes only what sits inside it.
- `.glass-dock { margin: 0 auto }` centres a dock in its own box. In a wrapped row of docks,
  resetting it as you do is the right fix.
- SelectTrigger's `w-full` fills its container, so in a wrapping flex row it takes a whole line.
  Giving it a size as you do is right.

Thanks,
Mike

## atlas

Hi,

Glass's focus rings now read `--focus-ring-color` at full strength, the same token your plot and
legend rings use, so the two kinds of ring match in both schemes. Where nothing sets the token,
the light ring is the page's ink at full strength and the dark ring is the token's mid-tone;
glass's rings mixed the page's ink at about half before. The VFT germination dashboard sets the
token to its accent, so every glass ring there now takes that accent at full strength, and under
forced colours its own Highlight arm still applies. Glass's DataTable marks a selected card with a
border in the same token; the source data browser draws its DataTable as rows (`responsive` is
off), so that border doesn't reach it. The rings also fade in and out instead of cutting, except
the dock's ring, which still cuts on your dock and the plates' controls. With Reduce Motion on, a
Button's fill and words now fade over 120 ms as they change. LabeledField's
description is darker in light (6:1). The quiet Button in the census brush, held on a touch
screen, now draws its words in the full ink while it is held, as a mouse hover does. The
applied-filters badge on the viz plate is `sm` and does not change size.

The note to sci-report above covers a static dock's controls, the Slider's touch target and one
Escape per layer; your paper rule is what gives sci's docks the paper look once sci is on your
8.0.0 line.

Thanks,
Mike

## value.js

Hi,

Your foundation sets `--focus-ring-color` to the live accent so that every keyboard focus ring
takes the picked colour. Until now glass honoured that in only a few places: the Slider's track,
the sortable handle and a handful of others. Buttons, Select triggers, fields, toggles and menu
triggers drew the page's ink at about half strength. In this release glass's rings read
`--focus-ring-color` at full strength, so they will take the accent. The one exception on your
pages is an invalid field, such as a refused gradient stop, whose ring stays in `--destructive`. A ring needs 3:1
against what is around it, so try a pale pick in light and a dark pick in dark to see that it
still reads. The dock's ring now reads the token as well, so the `--dock-ring-color` rule in
`Dock.vue` can stay or go.

Glass's rings also fade in and out instead of cutting, with Reduce Motion on as well, since a fade
moves nothing: most over 100 ms, a switch's or checkbox's face over 120 or 200 ms, and a field on
its own spring. With Reduce Motion on, a Button's fill and words now fade over 120 ms as they
change, where they changed in one frame. Under forced colours a ring still appears at once, in the
system's colour. Two rings still cut: the dock's, and the hero blob's when it takes focus. Your own rings in ConsoleRail,
SpectrumCanvas, ColorComponentDisplay, ColorSpaceSelector, the gradient easing editor and the
pointer debug overlay read `--focus-ring-shadow`, which stays a 30 % shadow, so beside glass's
full-strength outlines they will look lighter. Moving them to an outline in `--focus-ring-color`
would make them match.

The glass dialogs (Browse, the two on Palettes and the flagged admin panel) look more solid in
light. Over a light page the plate now frosts halfway toward the card, so their words read 8:1
where they read about 3.4:1 over the dimmed page. Dark is unchanged. The red confirm in each of
them, and in the names and tags panels, is not part of this: its words still read under 3:1 on
its red glass in light, and about 4:1 in dark, and I'm deciding how to fix that.

A quiet Button held on a touch screen now draws its words in the full ink while it is held, as a
mouse hover does, where it kept the muted ink. That reaches your quiet Buttons on a phone.

The marks on the Generate count slider and the gradient angle slider are drawn in full ink, 13:1 or more
on the track, where they were faint. The Badges in the admin panels use the default size, which is
4 px taller (28 px), so a list row built around a 24 px badge grows by that much.

In light the palette browser's Featured and tag Chips, and the API status chip, rest on a lighter
glass with no shadow under them. A selected Chip's words now sit above its light and take the
page's ink, so a selected tag reads 17:1 in light where the light washed it to about 3:1. In dark
it reads 5.60:1: the light under a selected Chip is now one even wash from end to end, where it
was a bright oval in the middle. The status chip keeps your own ink rules.

Thanks,
Mike

## keyframes

Hi,

In light the readout chips on the sequence, spring and square scenes rest on a lighter glass with
no shadow under them, closer to how they look in dark. Their words read 4.6:1 on a card.

The scene picker in the main dock and the channel picker in the transport dock show no keyboard
ring after you pick an option with the mouse; a key pressed in the list still brings the ring
back. Glass's focus rings are drawn at full strength and fade in and out, Reduce Motion included:
most over 100 ms, and a switch's face and a field on their own clocks. With Reduce Motion on, a
Button's fill and words also fade over 120 ms as they change, where they changed in one frame.
Under forced colours they still appear at once, and the dock's ring still cuts. Your own rings in
SequenceLanes, SpringHeatmap and the design idioms read `--focus-ring-shadow`, which stays a 30 %
shadow, so they will look lighter beside glass's. The playback ribbon's contract test, which looks
for that token, still finds it.

The keyboard shortcuts dialog and the menu's confirm use the glass Dialog, which is more solid
over a light page: its words read 8:1 where they read about 3.4:1. Dark is unchanged. The
confirm's red button is not part of this: its words still read under 3:1 on its red glass in
light, and about 4:1 in dark, and I'm deciding how to fix that.

A quiet Button held on a touch screen now draws its words in the full ink while it is held, as a
mouse hover does, where it kept the muted ink. That reaches your quiet Buttons on a phone.

The Reverse and preview toggles keep their own fills, since your utility classes outrank the new
pressed fill, but their glyphs take the full ink while they are on.

Thanks,
Mike

## fourier

Hi,

A few things in this release will show on fourier:

- The glass Dialog is more solid over a light page: its plate frosts halfway toward the card, so
  its words read 8:1 where they read about 3.4:1. That reaches AdminTokens, the paper search,
  ConfirmDialog, the export dialog and the visualization's dialogs. Dark is unchanged.
- A Badge at the default size is 4 px taller (28 px, between `sm` at 24 and `lg` at 34). That
  reaches the tier badge in the equation tools and the gallery card and modal badges that set no
  size. The ones with `size="sm"` are unchanged.
- The admin tables' sort headers answer a mouse with a light fill and full-strength words.
- The wash mark on the animation controls' slider is drawn in full ink.
- A destructive quiet or text Button's words are a darker red in light, 5:1 and up at rest on a
  page or a card. Under the pointer, held, or on, a quiet one's words step a little further toward
  the page's ink, in light and in dark, so they keep 4.8:1 over the red fill under them. The
  gallery card's delete glyph takes the same steps.
- A quiet Button held on a touch screen draws its words in the full ink while held, as a mouse
  hover does.
- Focus rings are drawn at full strength and fade in and out instead of cutting (under forced
  colours they still appear at once). The dock's ring still cuts. With Reduce Motion on, a
  Button's fill and words fade over 120 ms as they change, where they changed in one frame.
- ConfirmDialog's red confirm, the user list's red batch delete and the gallery's batch delete are
  not part of this: their words still read under 3:1 on their red glass in light, and about 4:1 in
  dark, and I'm deciding how to fix that.

The like button keeps its own colours: your rule for its pressed state outranks the new fill
glass gives a pressed quiet Button.

Thanks,
Mike

## daraksha

Hi,

Your stylesheet lists what glass got wrong about focus rings, and this release takes up most of
that list:

- Glass's rings fade in and out instead of cutting, Reduce Motion included: 100 ms on the
  standard ease for most, a switch's or checkbox's face over 120 or 200 ms, and a field on its own
  spring. That covers the buttons, fields, switches, checkboxes, sliders, tabs, menu and
  disclosure triggers, cards and the Dialog's close. Under forced colours a ring still appears at
  once, in the system's colour. The dock's ring still cuts.
- With Reduce Motion on, a Button's fill and words fade over 120 ms as they change, where they
  changed in one frame.
- `.focus-ring`, `.interactive-item`, `.menu__trigger` and `.field-control` rings read
  `--focus-ring-color`, so your gold reaches them.
- A pager dot's ring is round.
- The dock's ring reads `--focus-ring-color` whole, so the `--dock-ring-color` line can go if you
  like. Your ring width and offset on the head dock still apply.

The Slider still draws its ring on its track.

`--focus-ring-shadow` is still defined, and your own rings on the scripture page and the gloss
keep your value; no glass rule reads it now. Your fade is 144 ms on ease-out where you draw your
own rings, so the two will differ a little. Tell me if you would like them to match.

Thanks,
Mike

## gaggle

Hi,

The tier and channel filter chips change a little in light. They rest on a lighter glass with no
shadow, and a selected chip's label now sits above its light in the page's ink, so it reads 17:1
where the light washed it to about 3:1. In dark the light under a selected chip is now one even
wash from end to end, where it was a bright oval in the middle, and its letters read 4.6:1 or
better. The sends drawer's sort headers answer a mouse with a light fill, and glass's focus rings
are drawn at full strength and fade in and out instead of cutting. The dock's ring still cuts.

Thanks,
Mike
