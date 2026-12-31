
## Round 1, 30 December 2026, 22:13

Read by claude-opus-5-6, which wrote none of the patch. Verdict: clean. Nothing blocks.

Each patch applies with `patch -p1 --fuzz=0` to a fresh `git archive` of its branch: release/11.4.2 b59644579,
release/11.5.0 4da7093f5, release/12.0.0 5d01bf65a. The two new test files fail 16 of 20 on each unpatched
branch. On each patched one the suites under `tests/composables/glass/webgl`, `tests/components/custom/blob`,
`tests/components/custom/aurora` and music-staff pass (292, one expected fail) and
`npx vue-tsc --noEmit -p tsconfig.src.json` is quiet. The browser readings below are of 11.4.2 alone.

### Cost at rest, under the perf lock

`critic/cost.mjs`, `critic/cost.log`: built demo, /forms/slider, 1440 by 900 at scale 2, Chromium on ANGLE Metal,
nobody touching the page, in turn, three times, load 31 to 35. Share of one core.

| | draws a second | GPU process | renderer |
|---|---|---|---|
| before | 130.8, 130.9, 130.7 | 37.3, 37.1, 36.0 % | 12.8, 12.9, 12.4 % |
| after | 30, 30.1, 30 | 10.3, 10.4, 9.9 % | 4.0, 4.3, 3.8 % |

IDLE.md has the GPU process at 33 to 11 % and the renderer at 14 to 6 %, read without the lock. This pair is
the locked one it lacked. The Blob's page was not read again.

### Trying to break it

`critic/break.mjs`; Chromium `critic/break-cr-before.log` and `break-cr-after.log`, WebKit `critic/break-wk.log`.
Before, then after.

| | Chromium | WebKit |
|---|---|---|
| Aurora, metal Aurora, Blob on one page, draws a second | 132 each; 30, 60, 60 | 98 each; 30, 60, 60 |
| the same with 9 ms tasks running all the time | 132 each; 30, 60, 60 | 98 each; 30, 60, 60 |
| field time less wall time over 12 taps and 12 rests, spread | 0.9 ms; 0.7 ms | 1 ms; 1 ms |
| slowest first Aurora draw after a tap, of 12 | 22.3 ms; 15 ms | 11 ms; 11 ms |
| scrolled away 6.5 s and back: first draw | 11 ms; 15 ms | 17 ms; 13 ms |
| how far the field moved while away | 0; 0 | 0; 0 |
| pause at rest: the ease ends after | 406 ms; 407 ms | 403 ms; 405 ms |
| play: first draw | 0.1 ms; 0.1 ms | 4 ms; 3 ms |
| config changed at rest: first draw | 7.6 ms; 9.4 ms | 6 ms; 6 ms |
| Reduce Motion turned on at rest, 3 s: draws, frames asked for | 0, 0; 0, 0 | 0, 0; 0, 0 |
| context lost, then restored: draws lost, draws back, at rest again | 0, 123, 133; 0, 121, 30 | 0, 91, 89; 0, 90, 30 |
| tab hidden 2 s: draws, frames, timers | 0, 0, 0; 0, 0, 0 | 0, 0, 0; 0, 0, 0 |
| all unmounted, 3 s: draws, frames, timers, listeners left | 0, 0, 0, 0; 0, 0, 0, 0 | 0, 0, 0, 0; 0, 0, 0, 0 |

While one field was paused the others on the page kept their own rates, and a Blob mounted paused drew nothing.
The tab was hidden by setting `document.hidden`, as in IDLE.md.

### By eye

`readings/strip-aurora-metal.png` and `readings/strip-blob.png` show what IDLE.md says: the 30 row holds a shape for
four refreshes and then steps, and the 60 row follows the full one.

### Notes, none of them blocking

1. The grain at 30, which IDLE.md leaves open, was measured and not watched: how far the mean of one tenth of a
   second differs from the next, over 2 by 2 px, in levels of 255 (the drift is in the figure too). Default 0.34 at
   120 a second and 0.43 at 30; oil 0.52 and 1.08; Van Gogh 0.71 and 1.38; crayon, the strongest grain, 1.33 and
   1.96. The largest rise is 0.7 of a level.
2. On a 60 Hz screen a Blob at 60 saves nothing and now depends on a timer. `critic/sim.mjs` runs the patch's schedule
   with timers up to 8 ms late: on a 60 Hz screen it holds 59.8 draws a second, on a 59.94 Hz one it falls to 49.
   With timers up to 4 ms late both hold 59.8 or more. No browser showed the fall here, 9 ms tasks included, but
   neither ran at 60 Hz. If a Blob is seen to catch on a 60 Hz screen, look here first; the cure is to skip the
   timer when `idleMs` is no longer than the loop's own refresh.
3. A capture-mode Aurora (a thumbnail) binds the seven document listeners and never uses them. They leave with it.
4. IDLE.md's WebKit columns were read at 60 Hz. The same headless WebKit ran at 91 to 98 draws a second here, so its
   clock is not a phone's. No phone, Safari or simulator was read.

The clean trees are deleted; `git archive` and the patches make them again under `critic/trees`.
