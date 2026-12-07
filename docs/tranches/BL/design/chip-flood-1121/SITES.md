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

Now that light is one even wash at the strength the centre had, so a pill reads the same
from end to end at every length, in dark and in light, and the round icon Chips do too. I
drew your pills the way your frontend does (the three plant pills and the evening lamps, at
390 and 1440, in Chromium and WebKit). On 11.2.0 the ends of a lit pill sat 19 to 23 levels
(out of 255) below its middle in dark. Now they sit within one level of it.

Your names now read everywhere as they did at their brightest point. In dark the plant
names read 4.9:1 at every letter and the lamps 5.0:1, still above the 4.5 you tuned the
band for. The letters toward a pill's ends sat on the dim part of the old oval and read up
to 6.6:1 there; they now read like the rest of the name. In light your names read 17.5:1,
as before. A lit icon Chip's glyph reads 3.3:1 in dark, where it read 3.6:1.

Nothing needs to change on your side. Your darker band on `.chip-form`, your names standing
above the light and the plant edge all keep working. Two things you'll see:

- In dark, the ends of a lit pill are brighter now, up to the middle's level.
- With Reduce Motion on, glass now fades a pill's fill and light in and out over about an
  eighth of a second, where they changed in one frame. Inside your cards they still change
  in one frame, for the same reason the focus rings still cut there: glass hangs its
  reduced-motion fades on `:where(:root:not([data-glass-scheme-flip]))`, and the rewrite in
  `core/sheet.ts` pairs only a bare `:root` with `:host`. The rewrite the focus-ring note
  suggests, `:where(:root:not([data-glass-scheme-flip]), :host)`, lets the pills fade too. I
  read a lit capsule both ways in a shadow root built as your sheet builds it: as it stands
  it cuts, and with that pairing it fades in and out within 130 ms, in light and dark. With
  motion on, the fade is the one you have now either way.

Once you're on it, could you open the plants page and a kitchen fold in dark at 390 and tell
me whether the lights read right to you? And if a lit pill in light looks too white, tell me
that too. In light the light still clips a lit pill to white, as it did on 11.2.0, and I'd
rather hear it from you before I touch it.

Thanks,
Mike
