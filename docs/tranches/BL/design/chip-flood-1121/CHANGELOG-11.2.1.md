# The chip flood row: its CHANGELOG lines for 11.2.1

The row lands after the rings lane's rows, so its lines go into 11.2.1's section with them
(or into 11.2.2's, if both go there).

The line goes under `### Controls`, after the static `Chip`'s line:

- **A selected `Chip` is lit evenly from end to end.** The light over a selected Chip was
  brightest at its centre, so in dark a long Chip read brighter in its middle than at its
  ends. It is now one even wash inside the Chip's rim, on a pill, a cell and an icon Chip of
  any length, and it still fades in and out just after the fill. In light it keeps the
  strength its centre had, so a selected Chip is white inside a rim that reads whole. In dark
  it is a quarter of the band, so the words read 4.5:1 or more with no tone and with a tone
  as light as a pale green or amber (oklch lightness 0.85), where at the centre's strength
  they read 3.1 to 3.8:1.

Its companion in the section's `### Reduced motion` list, after the controls' line:

- **A `Chip`'s fill and ink, and a selected Chip's light, fade.** Under reduced motion they
  changed in one frame; they now fade over 120 ms.

And in the lead's list of defaults that change how a page looks:

- a selected `Chip` is lit evenly from end to end, less brightly in dark, and under reduced
  motion its selection fades;
