# Critic, round 1 (2026-12-31 12:06, claude-opus-5-6)

Verdict: holds after fixes. Three block. Read on the tarball of 11:30 (`logs/again.log`, sha 54ea99e3).

## What I did

- Installed the tarball in an empty Vue app (`critic/app`), by TRIAL.md and the package's README: no peer refused, types pass, it builds. The build needs `tw-animate-css`, which the README's CSS sample imports and npm calls optional.
- Put seven docks in it (`critic/app/src/App.vue`): tabs with tools at the end, the same with the lens off, the same opened at first, links with a capsule, a side dock, one with a menu and a `DockOutlet`, and a `ControlsDock`. Used them in headless Chromium at 1440, 420 and 390, the tabs in both themes (`critic/drive.mjs`, `critic/drive.log`, `critic/shots/`).
- Compared exports, custom properties and the changed files of `ref/v11.4.2/src` and `tree/src` (`critic/exports.py`, and two one-off scripts).
- `git apply --check` of both site patches on fresh copies of `sites/base`: both apply.

## Blocks

1. **A folded dock with square corners.** A dock that folds, with no `#collapsed` and a `DockSeparator` first in `#persistent-end`, folds to an empty sliver beside a box with small corners (`critic/shots/open-folded.png`). TRIAL.md's own row on the separator ("glass of its own, folded too") leads a site there. Cause: `outline.ts:23` gives every piece the smallest piece's radius, and the main piece is empty when folded. Cure: draw no main piece when the folded face is empty.
2. **TRIAL.md's first paragraph leaves out what else changes on the page.** It says 11.4.2 with the new dock, the lens and rounder controls. Also in the file:
   - `--shadow-sm` to `--shadow-2xl`, `--shadow-soft` and `--shadow-elevated` are now empty (`tree/src/styles/tokens/shadow.css`), so a site's own rules that use them draw nothing. Daraksha points seven names at them (`sites/base/dk/src/styles.css:40-46`).
   - Edges go from 4 and 5 % of the ink to 12 and 14 % (`tokens/glass.css`).
   - The dark toggle is redrawn: a brown sun and a blue moon where 11.4.2 drew one ink (`dark-mode-toggle.css:80, 85`; `shots/sheets/kf-1440-top.png`). The page says only that "the new dark toggle is not in this file", which reads as the old one. `--toggle-tone` gives one ink and is not named.
3. **`ControlsDock` folds to a blank circle** when a site gives no `#collapsed` (`critic/shots/controls-rest.png`), and TRIAL.md's row does not ask for one. The dock's README says to give every folding dock that face, but that README is not in the package. Say it in TRIAL.md for both docks, or draw a glyph by default.

## Notes

- Names gone and not in the table: `--dock-morph-t`, `--dock-size-scale`, `--dock-region-shift` (ATLAS.md has these three), `--dock-trigger-gap`, `--dock-trigger-min-height`, `--dock-density-*-trigger-padding-*`, `--dock-layer-switcher-hover` and `-active`, `--dock-vertical-accent-*`, `--scale-press-dock`, `--btn-hover-color`. Step 5 tells a site to search the table's names, so these are missed. One row would do. The export rows match both sources.
- Daraksha's slider ends about 5 px from the dock's round end, where it had about 12 (`critic/slider.png`). Give that dock an end pad of its own.
- `shots/sheets/lens.png` is of 08:17, before row 5, and shows a lens with nothing in it. `final.png` has the cure at 1440 light only. Make the sheet again.
- At 390 my row of four words cuts "Alerts" to "Ale" at rest and the dock touches both sides of the window. TRIAL.md names the width, not the cut word.
- The lens let go over the third seat of a side dock chose the fourth, in all three heights (`critic/drive.log`). The lens judges a throw 0.12 s ahead by design, and my hand moved at some 430 px/s until it stopped, so this may be that. Not settled.

## Held as read

Press, drag and landing on rows, links and a phone's finger from the chosen place; lens off; Enter not read (my Tab order left the dock first). A side dock showed whole seats in windows of 900, 440 and 341 px. The menu held the dock open 3.2 s with the pointer gone; one Escape closed it, a second folded the dock. The hover fold came within 2.9 s. No page error.

## Not read

- **No site dock was moved and built by me.** The site pictures I judged are the build seat's.
- Where the lens lands after a stop, arrow keys and the focus ring: `critic/lens-land.mjs` is written. Its two runs were ended before any reading, the second with exit 143. `driver/HOLD` (11:58, the house's window) forbids browser runs and was still there at 12:05.
- A finger on a place that is not the chosen one (my gesture began on the chosen one), page changes, and any Safari.

# Critic, round 2 (2026-12-31 13:16, claude-opus-5-6)

Verdict: holds after fixes. One blocks. Read on the tarball of 12:53 (sha256 a358a235).

## What I did

- Fresh copies of `sites/base`, the two patches by `git apply`, `npm install`, types, build: all pass, and each `src` is the build seat's own (`critic/r2/build.sh`, `kf.log`, `dk.log`).
- By TRIAL.md alone, keyframes's transport dock, which the patch does not touch: none of its steps asks a change of it, and it works as it is. Every dock of daraksha is in the patch, so I used its Portraits corner dock and its site dock instead.
- Five more docks in the empty app: no folded face, a separator in both fixed parts, a side dock that folds, the same with a `#persistent-end`, a phone (`critic/r2/app.mjs`, `app-run.log`; the sites in `sites.mjs`, `kf-run.log`, `dk-run.log`; pictures in `critic/r2/shots`).
- Names declared or read in `ref/v11.4.2/src` and `tree/src`, against `gone.txt` and the table.

## Round 1's three: cured

Folded docks with a separator in a fixed part are round at both ends (`shots/open-folded.png`, `startsep-folded.png`). TRIAL.md's first paragraph names the shadows, the edges and the toggle. A dock or `ControlsDock` with no face shows three dots (`noface-*-folded.png`, `controls-*-folded.png`).

## Blocks

1. **On daraksha the lens leaves the old icon on the new dock.** Open the dock on /motion, drag from Motion to Portraits, stop, let go. The page changes and the dock turns to that page's tools, but the lens stays: the portrait on a grey disc covers the Back arrow and the divider at full strength until about 400 ms after the hand lets go, then goes in one frame (`critic/r2/ghost.png`, frames at 21 to 715 ms; `ghost.log`: opacity 1 from the first line, 0 at 396 ms). The same to Qur'an and in dark. It meets every page there that has tools, four of five. Any dock that swaps its row on a choice can meet it. Cause, by reading: the lens lands on a place without asking whether that place still shows (`lens.ts` `land`, `follow`; `useDockLens.ts`). Cure: when its row has left, or its layer is leaving, fade the lens with that layer, on the same clock. Until then the patch could set `:lens="false"` on that dock, but the lens is what the trial is for.

## Notes

- **Let go while still moving and the lens takes the next place.** Released over the middle of Alerts at an even speed, it chose You, on a row (some 900 px/s) and on a side dock (some 400 px/s); after a stop of 300 ms it chose Alerts both times (`app-run.log`). This settles round 1's note: it is the throw of 0.12 s (`lens.ts` `THROW`). On a side dock 0.12 s at 400 px/s is one whole seat. TRIAL.md does not say it; a sentence would do, or a shorter throw.
- **`gone.txt` misses a few names:** `--scale-press-dock`, `--dock-layer-switcher-active`, `--dock-content-safe-inset`, `--dock-motion-resize`, `--dock-resize-spring`, and `useDockCtaReceive` from `/dock`, which the table has. Neither site uses one.
- **Menus, hints and sheets keep 11.4.2's grey in light, beside a cream dock** (`shots/kf-foot-light-list.png`, `kf-phone-light-sheet.png`). LENS.md says 11.5.0 brings them together; TRIAL.md does not mention it, and the owner will see it first.
- **The arrow of a select stands tight to its word and to the end of its seat** in both keyframes docks (`kf-foot-light-open.png`), where 11.4.2 left room (`shots/sheets/kf-1440-foot.png`).
- **A `ControlsDock` opened by a press folds after 3 s, not 6** (`density.css:251`), and waits 120 ms for a hover, not 60.
- A side dock with a divider and a `#persistent-end` in a 440 px window cuts the last icon against the fixed button (`shots/railend-440-open.png`). TRIAL.md names the cut. It is the least good picture here; atlas's rail has both parts.
- The dock's README says 0.69 for dark (`tree/src/components/dock/README.md:184`); the glass is 0.78. It is not in the package.

## Held as read

The transport opens, folds, keeps open under its list with the hand gone 3.2 s, and carries over Home to Cube. Both sites at 390 in both themes: docks round, nothing past the window, a tap on the page folds them. A side dock with a folded face opens with its icons still, 0 px of travel in 90 frames. Arrows, Enter and Tab go where they should, with one ring round the focused seat. No page error in any run.

## Not read

Safari, by the note of 07:19. Daraksha's reader dock was looked at and not used by hand. Atlas's list was read, not checked at its release branch.
