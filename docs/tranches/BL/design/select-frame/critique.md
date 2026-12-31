
# Round 1, critic, 2026-12-30 23:26

claude-opus-5-6. `critic/setup.sh` archives 4da7093f5 and applies `frame-1150.patch` (11.5.0); 5d01bf65a took `frame-1200.patch` the same way. Both apply, and the source and the Select tests match the build seat's `cure-` trees. The probe is `critic/drive.mjs`, with `swipe.mjs` and `page.mjs` beside it.

**Verdict: holds after fixes.** The framed list of the brief is right at every place asked for. Two states of the same frame put the list or the article in the wrong place, and one row of the folder is not built.

## Blocking

1. **A frame that grows while its list is open sends the list off the reader's screen.** Trigger at 85% of 844 px and 500 px down a 700 px frame that becomes 1,200 px: the list turns from above the trigger to below it, 29% of it is on the screen and none of the chosen option. The same at 0, 60 and 500 ms after the press, in Chromium and Playwright WebKit on 11.5.0 (`critic/drive-cure-1150-chromium.log`, `drive-critic-1150-webkit.log`) and in Chromium on 12.0.0 (`1200-resize.log`). The head shows the whole list and the chosen option in this cell (`base-resize.log`), so the patch makes it worse. Cause: `framedRoom.ts` `beyond()` keeps `hidden.bottom` as a distance from the frame's foot, and the foot moves. Keep the strip's foot as a place in the frame and take the padding from the present `innerHeight`, or ask again on a resize. Picture: `critic/shots/resize-700-1200-y500-at85-500-cure-1150-chromium.png`. Add the cell to `frame.mjs`.
2. **In a frame of the same origin, WebKit throws the article 623 px as the list opens.** Trigger at 85% of 844 px: 3 of 4 cells (157 px down by finger and by keyboard, 700 px down by finger), `critic/own-critic-1150-webkit.log`; the 700 px finger cell did it in the first run too. The head does not move in the 700 px cells and moves 1,293 px in the 157 px ones (`own-base-1150-webkit.log`). Chromium does not move (`own-critic-1150-chromium.log`). The likely cause, read and not proved: reka focuses the chosen row once the list is placed, with a plain `focus()` (`reka-ui/dist/Menu/utils.js:38`), and at that moment the list is still below the trigger, off the screen, waiting for its report. The CHANGELOG line says "of this site or another", and `frame.mjs` reads another origin only. Picture: `critic/shots/own-85-y700-finger-critic-1150-webkit.png`.
3. **INBOUND-SHORT-LIST.md is not built.** That note tells the critic to block on it. It asks for a change on the page itself, and the build's brief says nothing changes there. The seat says so in SELECT-FRAME.md. It needs a ruling from whoever set the brief: build it here, or move it to another lane.

## What holds

- **The brief's places.** 20, 50 and 85% of 844 and 667 px, finger and keyboard: 12 of 12 with the whole list and the chosen option on the screen and the article still, in Chromium and WebKit on 11.5.0 and in Chromium on 12.0.0 (`1200-grid.log`).
- **Closing.** A pick, Escape and a press outside each close it; focus is back on the trigger and the page lock is off, in both engines.
- **The article afterwards.** A swipe on the figure moves the article 167 to 205 px after a close, 174 to 264 before the list was opened, 12 cells (`swipe.log`, Chromium). WebKit was scrolled by script, not by a finger. While the list is open the article can be scrolled and the list stays with its trigger.
- **The page itself.** 24 of 24 pictures and 24 of 24 computed styles the same, 11.5.0, Chromium (`page.log`). Not read in WebKit.
- **A sandboxed frame** (`allow-scripts`): 4 of 4 in each engine.
- **A short frame.** 200 to 400 px: usable, two rows or more in most, the chosen one in sight. At 90 and 160 px the list is 4 and 40 px tall and no row can be tapped; the head gives 2 and 36 px (`base-shortframe.log`), so this is not the patch's.
- **A frame that shrinks** from 1,200 to 800 px, or grows from 560 with the trigger at 50%: the list changes side in sight and stays on the screen.
- **Units.** `tests/components/select`: 42 of 42 in the critic's 11.5.0 tree.

## Notes, not blocking

- A trigger at 95% of 844 px and 0 to 60 px from the figure's top: 11% of the list on the screen, no chosen option; at 99%, none. The figure has no room above it. SELECT-FRAME.md says this was not read; these are the readings. The article scrolls with the list open, so a reader can reach it.
- At 85% and 0 to 60 px from the top the list is 77 px, one row and part of another.
- Not run: the iOS simulator, a phone, the grades figure.

# Round 2, critic, 2026-12-31 02:38

claude-opus-5-6. `critic/setup2.sh` archives 4da7093f5 and 5d01bf65a and lays the patches on, the frame patch alone (`trees/r2frame-*`) and both (`trees/r2both-*`). All four apply, and the source and the Select tests match the build seat's `cure-` and `short-` trees. The 11.5.0 framed cells ran on the build seat's `trees/out/short-1150`, made from the same source; the rest ran on the critic's own builds. The probes are `critic/drive2.mjs`, `r2-short.mjs`, `page2.mjs` and round 1's `swipe.mjs`.

**Verdict: clean.** Round 1's three blocks are closed, and no new one was found.

## Round 1's blocks

1. **A frame that grows.** The 700 to 1,200 px cell shows the whole list and the chosen option above the trigger at 0, 60 and 500 ms: Chromium and Playwright WebKit on 11.5.0, Chromium on 12.0.0. So do the 560 to 1,200 and 1,200 to 800 px cells, and a frame of the article's own origin that grows at 60 ms (`r2-drive-chromium.log`, `r2-drive-webkit.log`, `r2-drive-1200.log`). Closed.
2. **The article thrown in WebKit.** 16 cells of the article's own origin: it moves 0 px in each, in both engines. Closed.
3. **INBOUND-SHORT-LIST.md.** Built, as the ruling of 01:24 asks. 42 cells on the page itself, seven trigger places on 390 by 844, 390 by 667 and 320 by 568 px, four and seven options that wrap, the last one chosen: every option is in sight in 42 of 42, in one form and on one side from the first frame, in Chromium and in WebKit. The head cuts options off in 18 of the 42 (`r2-short-chromium.log`, `r2-short-webkit.log`). Each list the head already held whole opens in the same place and form. Closed.

## What else was driven

- **The brief's places**, 12 of 12, on 11.5.0 in both engines and on 12.0.0 in Chromium. A pick, Escape and a press outside each close the list and give the focus back.
- **Wrapped options in a frame**, which SELECT-FRAME.md says was not read: 12 of 12 on 11.5.0 in both engines and on 12.0.0 in Chromium. The chosen option is in sight; seven options at 50% of 844 px open above in 382 px and scroll.
- **A sandboxed frame**: 4 of 4 in each engine. **Seven one-line options in a frame**: 2 of 2, Chromium.
- **The article by finger**, Chromium: 183 to 243 px after a close, 181 to 237 before the list was opened, 178 to 220 with it open (`r2-swipe.log`).
- **The page itself, frame patch alone**: 24 of 24 pictures and 24 of 24 computed styles the same on 11.5.0, in Chromium and in WebKit (`r2-page-chromium.log`, `r2-page-webkit.log`). Round 1 had no WebKit reading.
- **A frame that turns** from 390 to 600 px wide with the list open: the list stays whole and in sight, both engines.
- **Units**: `tests/components/select`, 50 of 50 with both patches on 11.5.0.

## Notes, not blocking

- An ArrowDown sent at once after Enter is lost in a frame: the focus stays on the chosen option, in both engines. The head takes it (Chromium, `r2-fast-base.log`). With 20 ms or more between the keys the patch takes it too. The row gets its focus only when the list shows, so a slower device would lose a key for longer; that was not read.
- Where 200 px of article are put in above the figure while the list is open, the list goes down with its trigger, 84% of it on the screen and the chosen option below the edge. The trigger leaves the screen with it.
- A frame of 90 or 160 px gives a list of 4 or 40 px and no row to tap, as in round 1 and on the head.
- Not run: 12.0.0 in WebKit, the iOS simulator, a phone, the grades figure.
