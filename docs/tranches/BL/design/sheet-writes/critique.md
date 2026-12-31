## Round 1

30 December 2026, 19:59, by claude-opus-5-6. Verdict: clean. Nothing blocks.

**What was read.** Each patch applies to a fresh `git archive` of its head (1410f6fe1, 4da7093f5, 5d01bf65a). `src`, `demo`
and `tests` then match the build seat's `c1142`, `c1150` and `c1200` file for file, so my cost run used the demos built there.
"Before" is the branch's head. My scripts and logs are in `critic/`.

**One inline write** (`node ccost.mjs b1142 c1142 write move`, 390x844, 4x CPU, Chromium 149 on ANGLE Metal, load 34 to 60, in turn):

| | before | after |
|---|---|---|
| a write, `/feedback/progress` | 2.11, 2.58, 2.50, 2.16 ms | 0.04, 0.035, 0.04, 0.035 |
| a write, `/substrates` | 3.06, 2.38, 3.36, 3.11 ms | 0.03, 0.025, 0.035, 0.04 |
| drag a slider, style | 420, 424, 424, 432 ms | 209, 196, 184, 206 |
| drag a slider, total | 1036, 1015, 1066, 1067 ms | 899, 829, 825, 899 |
| drag a slider, frames dropped | 43, 47, 50, 40 | 25, 18, 19, 22 |
| open the navigation sheet, total | 755, 691, 726, 698 ms | 571, 588, 549, 562 |

The write-up's figures hold. No reading after is as high as any before it.

**The header's row** (`node break.mjs`): the first eight frames after each step and the row 0.7 s on, head against patch, with motion.
11.4.2 and 12.0.0 in Chromium at 390 and 1440, 11.4.2 in Playwright WebKit at 390. Moves: `v-show` on and off while open, closed and
reopened, a second header in the first one's place, an async child, Suspense, `sr-only` and `hidden` put on and taken off, a header moved into and out
of a site's block or to second place, `scroll`, `side` and `detents` changed while open, a Transition, KeepAlive, `!important`, two sheets at once,
and a shadow root. One step differs in each run, and the patch is the one that is right: `style="--x-display: none"` hides nothing, and the old rule took the row away for it.
In every other step the first frame and the last are the same as before.

**Observers.** One a sheet with a grip, none once the sheet has left, after a change to another side or to no detents, or after unmounting. While a
closing sheet is still drawn it keeps its one, as the write-up says.

**A server's open sheet.** Before script the patched row stands where it stands after hydration, two sheets at once included. The development build gives no
hydration warning for the mark.

### To fix or carry, none of it blocking

1. `DialogHeader.vue` reads `\bdisplay` in the server's style, so `--x-display: none` marks a header that shows. The grip then takes its
   own row (title at 57 px) until hydration puts it back (20 px). `(?<![-\w])display` cures it. It needs a site's own property with a name ending in `-display`.
2. **Limits for the landing.** 11.4.2: the boot graph is 565,650 bytes against 565,248, so `tests/gates/boot-graph.test.ts` fails until it is rebound, as the write-up says;
   the package grows by 838 bytes, not measured again here. 11.5.0, which the write-up left unknown: 577,967 against 577,536, so it passes on the head and fails with the patch,
   by 431 bytes. 12.0.0: 585,243 with the patch and 584,575 without, so it fails either way.
3. The query in `useRouteTransition.ts` still reads the style attribute, against the letter of the brief. A query leaves nothing behind for a later write to check, and
   the cost above is read with it in. I agree with keeping it.

**Tests.** `tests/gates`, `tests/styles`, `tests/components/sheet` and `dialog` on the three patched copies: the failures are the boot graph above, the comment
census (it needs a git tree), and on 11.5.0 and 12.0.0 three tests that want `dist/`, which I did not build. `sheet-travel.test.ts` missed once on 12.0.0 by 0.0004 px under load, then passed
three times in three on the patch and on the head.

**Not read.** 11.5.0 in my own moves (the build seat's 80 cases cover it), a real iPhone, and a write inside a dock.

**Left on the disk.** My six archives hold `docs/`, 6.8 GB each, about 41 GB in `critic/{h,k}{1142,1150,1200}/docs`. A safety check refused their removal, so someone has to
delete them; the disk has 93 GB free.
