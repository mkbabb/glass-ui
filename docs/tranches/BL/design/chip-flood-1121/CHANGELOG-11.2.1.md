# The chip flood row: its CHANGELOG lines for 11.2.1

The row lands after the rings lane's rows, so its lines go into 11.2.1's section with them
(or into 11.2.2's, if both go there).

The line goes under `### Controls`, after the static `Chip`'s line:

- **A selected `Chip` is lit evenly from end to end.** The light over a selected Chip was
  brightest at its centre, so in dark a long Chip read brighter in its middle than at its
  ends. It is now one even wash at the strength its centre had, on a pill, a cell and an
  icon Chip of any length, and it still fades in and out just after the fill. In light a
  selected Chip was already white at its centre; it is now white to its ends.

Its companion in the section's `### Reduced motion` list, after the controls' line:

- **A `Chip`'s selection fades.** Under reduced motion a selected Chip's fill, ink and light
  changed in one frame; they now fade over 120 ms.

And in the lead's list of defaults that change how a page looks:

- a selected `Chip` is lit evenly from end to end, and under reduced motion its selection
  fades;
