# 11.5.0, where it stands

31 December 2026, 14:14 (`date`), claude-opus-5-6, round 2. `release/11.5.0` in `/Users/mkbabb/Programming/.glass-release-1150` is at 5b473187d. Nothing is pushed, tagged or published. The tarball is `mkbabb-glass-ui-11.5.0.tgz` here, packed from that head, sha256 `5a32fb4585bab59adb4312319e282ae9e51a0c88214cb9ec351c68e395302601`. What joined and how is in `ASSEMBLY.md`; the letters are in `SITES.md`.

It passes everything asked of it. Three kinds of reading were made on 5e6dfe3a9 and not again: the pixel floor, the checks by hand, and the browser files the last three commits don't touch.

## The reading

The head's last three commits (the exit clock, a side dock's width, a CHANGELOG line) came after a whole reading of 5e6dfe3a9. The table says which head each row was read on. Logs: `readings/runs.log`, `readings/whole/` (5e6dfe3a9), `readings/last/` (5b473187d), `readings/sites/runs.log`.

| What | Head | Result |
|---|---|---|
| Build, demo, types, `verify:package`, payload, pack | 5b473187d | pass |
| The unit suite | 5b473187d | 434 files, 3,924 tests, and 3 that are expected to fail |
| atlas `376f12a8`, value.js `994257cd1`, fourier `7f7cee1`: types and build on the tarball | 5b473187d | all three pass |
| The demo's side rail, open, folded and open again, light and dark, Chromium | 5b473187d | 64px wide and its icon at 40px in all three |
| Chromium: the browser files of the Dialog, the Sheet, the dock, the exits, the exit clock and shadow roots | 5b473187d | 14 files, 445 pass |
| `gate:exits` in Chromium, phone and desktop, all four parts | 5b473187d | 274 pass, 32 skipped |
| `gate:exits` in WebKit, phone and desktop, all four parts | 5b473187d | 246 pass, 60 skipped |
| WebKit: the same 14 files | 5b473187d | 443 pass; 2 time out there and pass alone, see below |
| WebKit: the theme turn's last group | 5b473187d | 26 pass |
| WebKit: the other 12 files, a Constellation's redraw among them | 5b473187d | 178 pass |
| The browser suite in Chromium | 5e6dfe3a9 | 29 files, 777 pass, 4 skipped |
| The pixel floor | 5e6dfe3a9 | green, and red on each planted defect |
| A finger's vertical swipe that starts on a tab strip, from the chosen tab and from another | 5e6dfe3a9 | the page scrolls 184px |
| Enter and two ArrowDowns at once on a framed Select; two presses of the toggle 90 ms apart; the Shadows page's stamps | 5e6dfe3a9 | pass (`readings/whole/hand.txt`) |
| WebKit: the theme turn but for its last group, held presses, trigger presses, exits | 5e6dfe3a9 | 199 pass |

In one WebKit browser the theme turn's file stops answering after about 95 pages, on two heads, and every later cell times out. Its last group passes in a browser of its own (26 of 26, 5b473187d). The last two of a leaving Dialog's 92 cells, a grown Dialog on a dark phone under Reduce Motion, time out the same way on two heads, and both pass in a browser of their own (`readings/last/suite.webkit.dialog2.txt`). Neither file was run whole on v11.4.2 in WebKit here, so whether it does the same there is not read.

## Round 1's findings

| Finding | Cure |
|---|---|
| A control of one row grows with an Avatar, a swatch or an icon | 10d63376e. `button/styles.css` and `toggle-group/styles.css` carry one rule in the same words: a direct child that is an Avatar, `svg` or `img` takes `margin-block` of minus the block pad. A column, a tile and a control with a block pad class of the site's own are left out, since the same margin would pull the part into its label or eat the site's pad. The CHANGELOG names what still grows: anything else taller than 70% of the size less its border, 26px on a 40px Button |
| The Shadows page says three elevations over three cards that look alike | cb5caaffa. One card with the edge alone and one on each hard stamp, under "Surfaces have one edge and no soft shadow, with three hard stamps to add." Radii shows 8, 16, 20, 28 and full, each by its token |
| Nothing built, packed or read | the table above |
| Three letters state builds that have not happened | `tools/sites.sh` ran the three on this tarball at 11:57 and all pass, so the three sentences stay |
| A Command that a site plates itself, not blocking | 0738e0936, in the CHANGELOG |
| `INBOUND-ANIMATIONS.md`, not blocking | 617d1e1df. `Slider.vue` asks the boxes round the slider, and `found.ts` asks the regions closing in the box that scrolls the found one. A unit test for each fails if `document.getAnimations` is called |

`useGlobalDark.ts` keeps its four page-wide calls. The transition's animations stand on pseudo-elements of the root, so only the root's `getAnimations({ subtree: true })` would be narrower, and in WebKit's source that is the same call: `Element::getAnimations` with `subtree` returns `document->matchingAnimations(...)`, which gathers the page's animations and runs `std::ranges::stable_sort` over them (`Source/WebCore/dom/Element.cpp` and `Document.cpp` on WebKit's main branch, read 31 December). No crash has been seen in glass.

## Found on the way

The unit files, run in parts with no build, showed four failures on the joined head that round 1 had not seen, in three files. All were checks behind the source, and c1cc4c6bf brings them up to it: the gate roster's name for a Dialog's corner (its pin moves from d7321c82 to 42ab7bd3), and two sheet checks that did not know the width a phone's Select list has before it is measured.

## The letters

Four sites had moved since the letters were written, and each letter was read again at the new commit: keyframes.js `fa3914fe` (it's on 11.4.2 now, and five line numbers moved), gaggle `8630d298` (its popup's lines, its own star toggle and its flat block in `tokens.css`), Home Assistant `86d05c625` (nothing it names moved; a paragraph on a closing Dialog) and fourier's `ship-1230` `69dd870`. `python3 -I tools/letters.py`: 829 of 829 hold (`readings/letters.txt`).

## Left out

- `design/rim-halo/rows`: its critic lists five cures for row 2.
- The Slider's mount, `design/still-fast-1231/rows/2-slider-mount-1150.patch`: nothing blocks it, but its critique came while the head was being read. It is ready for the next small release.
- `grow-1231`: its critic has not closed.
