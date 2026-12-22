# What glass 11.4.1 changes on colour, keyframes, fourier, daraksha and atlas

Hi,

Glass 11.4.1 is a patch on 11.4.0 with two fixes to GlassDock. Neither asks anything of you,
and nothing is renamed or removed. Here is what each site should see when it moves to it.

I measured both fixes on glass's own test pages, which rebuild fourier's canvas dock, with
each seat in a glass tooltip as your docks have them, and a scrolling run of 20 and 60
seats. I ran them in Chromium and in two builds of Playwright's WebKit, light and dark, with
and without reduced motion. I haven't run your sites on 11.4.1 yet, and I can't run Safari
itself here, so read these as what each site should see. I'll check each one once the
release is cut.

## Every site

- **A dock that a hover opens after Escape stays open.**
  - When Escape folds a dock, focus lands on its folded face. A hover that then opens the
    dock hides that face, and the page takes its focus, as in 11.4.0.
  - On a device whose main pointer can't hover, such as an iPad with a trackpad, the dock
    read that as focus leaving it and folded again 0.4 s later. The next Shift+Tab then
    reached nothing, and in WebKit the next Tab didn't either.
  - Now the dock stays open until the pointer leaves it.
  - The open moves no focus. No seat shows a focus ring or opens its tooltip beside a
    pointer that rests on another seat.
  - The next Tab or Shift+Tab lands on one of the dock's seats, and that seat shows its
    ring and its tooltip, since the reader asked for it.
- **A scrolling run keeps its seat when a seat changes width.**
  - In Playwright's older WebKit, and most likely in Safari 26, a seat near the start of a
    run that changed width moved the whole run by one seat in a single frame. It did at
    every phone width I tried, from 375 to 414, however the run had come to rest: a swipe,
    a wheel, an arrow key, or a press on a seat the run cut off at its edge.
  - In every engine, Chrome included, a run resting at its end stopped short of the end
    when one of its last seats widened, and up to 27 px of the last seat was cut off.
  - Now the run keeps the seat it rests on, or stays at its end, from the first frame the
    change paints.
- **A run your page scrolled away from its current seat keeps the seat it was left on.**
  Before, a resize of the run brought it back to the current seat in one frame.

## colour

- The shell dock folds to a face of its own, so the change after Escape and a hover applies:
  the dock stays open, and no seat takes focus.
- Its run should keep its seat when a seat changes width, most likely in Safari too.

## keyframes

- The chrome dock and the transport dock fold to faces of their own and wrap their seats in
  glass tooltips. After Escape, a hover that opens either one shows no tooltip and no ring,
  as in 11.4.0, and the dock stays open while the pointer is on it.
- A keyboard focus on the chrome dock's Scene control still opens the dock and moves focus to
  the scene trigger on its own. Glass leaves that focus where you put it. I read this one
  from your code rather than on your page.

## fourier

- After Escape, a hover that opens the app dock shows no tooltip and no ring, and the dock
  stays open while the pointer is on it. The stage dock opens on a press, so nothing changes
  there.
- The app dock's run glides its seats' widths as a section's name comes and goes. In WebKit,
  and most likely in Safari, a run resting on a seat could move by a seat while that
  happened, also right after an arrow key or a press had brought a seat to the centre. Now
  it should keep its seat.
- Your own tests should read as they do now:
  - `f-1105-dock-collapse` presses Escape, then Enter, and expects Home focused. Enter still
    puts focus on the first seat itself.
  - `dock-theme-press` and `dock-open-width` expect the run at its start, and it stays there.

## daraksha

- The site dock folds to its own face and opens each seat's tooltip on a keyboard's focus.
  After Escape, a hover that opens it shows no tooltip and no ring, and your `busy()` sees no
  focus inside the dock, as in 11.4.0.
- The surah dock is always open. Its run should keep its seat, and its end, when a seat
  changes width, most likely in Safari too.

## atlas

- The section dock has a persistent face and no folded face of its own, so nothing changes
  in its focus.
- Its run scrolls on the vertical axis and keeps its seat, and its end, the same way.

Thanks,
Mike
