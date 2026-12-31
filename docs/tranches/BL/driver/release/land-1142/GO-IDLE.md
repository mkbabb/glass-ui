# Join the idle rate (2026-12-30 22:13, the orchestrator)

Its critic closed clean: `design/idle-rate/critique.md`. Join `design/idle-rate/idle-1142.patch` as step 2 of your brief, with its CHANGELOG line, its tests and the music staff's keyframe.

One small cure goes with it, from the critic's third note. On a 60 Hz screen a resting Blob asks for 60 draws a second and gains nothing, yet its frames now hang on a timer; with timers 8 ms late a simulation falls to 49 a second. So when the idle period is no longer than the loop's own refresh, skip the timer and ask for the frame as before. One condition in `createCanvasLifecycle.ts` and one unit test at a 60 Hz clock, red without it. If it takes more than that, leave it out and say so in LANDING.md: the patch is sound without it.

Do not reopen anything else in it. The whole reading's page with an Aurora and a Blob covers the rest: rest five seconds, touch, and look for a late or a stepped frame.

## The quiet reading of the closed Select (2026-12-31 01:36, from the orchestrator)

`phone2` wants load under 25 and met 33. Keep trying it whenever the machine drops, but it does not hold the release. If it has not run when everything else stands, record it as NOT READ, never as passed, beside what is known: 20 films each of the head and 11.4.1 under the same load (`readings/abba-select.txt`), medians 49.0 and 48.5 ms, p 0.57, all over the 33.3 ms limit on both. The films were taken on the head before the idle rate and the sheet's rules were joined: say so, and if the Safari line is free take the same comparison once on the joined tree, which needs no quiet machine. That comparison is what would block, not `phone2`.
