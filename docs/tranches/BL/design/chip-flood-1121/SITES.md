# The chip flood row: the note to Home Assistant

For the Home Assistant session, to go with the release that carries the row (11.2.1, or
11.2.2 with the focus-ring changes). It names no internal ids. It sits beside the note on
focus rings and inks in the same release.

---

Hi,

You were right about the plant lights. In dark, a lit pill's light was brightest at its
centre and fell away toward its ends, so a long pill like Shelf 1, or a lamp's name, read
brighter in its middle. It came from glass-ui, not from your CSS: the light over a selected
Chip was a soft oval centred on the pill.

Now that light is one even wash, so a pill reads the same from end to end at every length,
and the round icon Chips do too. I drew your pills the way your frontend does (the three
plant pills, the evening lamps and the car, at 390 and 1440, in Chromium and WebKit). On
11.2.0 the ends of a lit pill sat 19 to 23 levels (out of 255) below its middle in dark, and
11.1.4, which your newest branch pins, draws the same light. Now the ends sit within one
level of the middle.

In dark the wash is gentler than the old centre, about as bright as the old ends were. A lit
plant pill now reads red 83 from end to end, where 11.2.0 read 84 at its ends and 105 in its
middle. At the centre's brightness your names would read 4.9:1, and a pale tone with no
darker band behind it reads under 4.5:1, so I set the wash to keep every letter well above
that. Your plant names now read 6.8:1 at every letter and the lamps 6.9 to 7.0:1, where on
11.2.0 they read 5.3 to 6.6:1 depending on where the letter sat in the oval. The car's glyph
reads 6.9:1 in dark, where it read 4.3:1. A lit lamp keeps its disc, which sits over the
light, so a lamp's glyph doesn't move.

In light your names read 17.5:1, as before, and a lit pill is still white, as on 11.2.0. What
changes is its edge: a lit pill now keeps a thin line of its own colour all the way round,
where its round ends used to lose it.

Nothing needs to change on your side. Your darker band on `.chip-form`, your names standing
above the light and the plant edge all keep working. Three things you'll see:

- In dark, a lit pill is a little dimmer in its middle and the same at its ends. On a dark
  band like yours its fill reads about 2 to 2.5:1 against an unlit pill's, where the old
  middle read about 3 to 3.6:1, so lit and unlit still read apart.
- In light, the thin coloured edge round a lit pill.
- With Reduce Motion on, glass now fades a pill's fill and light in and out over about an
  eighth of a second, where they changed in one frame. Inside your cards they still change
  in one frame, for the same reason the focus rings still cut there: glass hangs its
  reduced-motion fades on `:where(:root:not([data-glass-scheme-flip]))`, and the rewrite in
  `core/sheet.ts` pairs only a bare `:root` with `:host`. The rewrite the focus-ring note
  suggests, `:where(:root:not([data-glass-scheme-flip]), :host)`, lets the pills fade too. I
  read a lit capsule both ways in a shadow root built as your sheet builds it, in Chromium
  and WebKit: as it stands it cuts, and with that pairing it fades in and out within about
  130 ms, in light and dark. With motion on, the fade is the one you have now either way.

Once you're on it, could you open the plants page and a kitchen fold in dark at 390 and tell
me whether a lit pill still reads lit enough beside an unlit one? And in light, whether a lit
pill should stay white inside its edge or keep a little of its colour. I've left it white,
as it was, and I'd rather hear it from you before I change it.

Thanks,
Mike
