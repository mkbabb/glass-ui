# What glass 11.4.1 changes on colour, keyframes, fourier, daraksha and atlas

Hi,

Glass 11.4.1 is a patch on 11.4.0 with two fixes to GlassDock. Neither asks anything of you,
and nothing is renamed or removed. Here is what each site should see when it moves to it.

I measured both fixes on glass's own test pages, which rebuild fourier's canvas dock and a
scrolling run of 20 and 60 seats. I ran them in Chromium and in two builds of Playwright's
WebKit, light and dark, with and without reduced motion. I haven't run your sites on 11.4.1
yet, and I can't run Safari itself here, so read these as what each site should see. I'll
check each one once the release is cut.

## Every site

- **A hover that opens the dock after Escape keeps the keyboard's place.** When Escape folds
  a dock, focus lands on its folded face, where you can see it. Until now, if a hover then
  opened the dock, that focus fell to the page, so the next Tab started from the top of the
  page. On a device whose main pointer can't hover, such as an iPad with a trackpad, the
  dock also folded again 0.4 s after it opened. Now the run takes that focus on the seat
  the open shows, the current seat or the first, so the run doesn't slide when it gets
  focus, and the dock stays open until the pointer leaves it.
- **A click or a tap is still the pointer's own.** One that opens the dock moves no focus
  into it, even right after Escape, as before. Enter and Tab on the folded face still put
  focus on the first seat.
- **A scrolling run keeps its seat when a seat changes width.**
  - In Playwright's older WebKit, and most likely in Safari 26, a seat near the start of a
    run that changed width moved the whole run by one seat in a single frame, with or
    without a current seat. It did at every phone width I tried, from 375 to 414.
  - In every engine, Chrome included, a run resting at its end stopped short of the end
    when one of its last seats widened, and up to 27 px of the last seat was cut off.
  - Now the run keeps the seat it rests on, or stays at its end, from the first frame the
    change paints.
- **A run your page scrolled away from its current seat keeps the seat it was left on.**
  Before, a resize of the run brought it back to the current seat in one frame.

## colour

- The shell dock folds to a face of its own. After Escape, a hover that opens it puts focus
  on the current seat (Home, when you're on the home page) or on the first seat, which the
  open has already brought into view.
- Its run should keep its seat when a seat changes width, most likely in Safari too.

## keyframes

- The chrome dock's folded face holds the Scene control. A keyboard focus there already
  opens the dock and moves focus to the scene trigger on its own, and glass sees that and
  leaves it where you put it. I read this one from the code rather than on your page.
- After Escape, a hover that opens the chrome dock or the transport dock hands focus to the
  run, as above.

## fourier

- After Escape, a hover that opens the app dock puts focus on the current section's seat.
  The stage dock opens on a press, so nothing changes there.
- The app dock's run glides its seats' widths as a section's name comes and goes. In WebKit,
  and most likely in Safari, a run resting on a seat could move by a seat while that
  happened. Now it keeps its seat.
- Your own tests should read as they do now:
  - `f-1105-dock-collapse` presses Escape, then Enter, and expects Home focused. Enter still
    puts focus on the first seat itself.
  - `dock-theme-press` and `dock-open-width` expect the run at its start, and it stays there.

## daraksha

- The site dock folds to its own face, so the change to focus above applies. Your `busy()`
  counts focus inside the dock only after a key other than Escape. The focus handed over
  after Escape doesn't hold the dock open any longer than before.
- The surah dock is always open. Its run should keep its seat, and its end, when a seat
  changes width, most likely in Safari too.

## atlas

- The section dock has a persistent face and no folded face of its own, so nothing changes
  in its focus.
- Its run scrolls on the vertical axis and keeps its seat, and its end, the same way.

Thanks,
Mike
