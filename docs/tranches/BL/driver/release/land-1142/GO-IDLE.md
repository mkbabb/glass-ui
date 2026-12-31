# Join the idle rate (2026-12-30 22:13, the orchestrator)

Its critic closed clean: `design/idle-rate/critique.md`. Join `design/idle-rate/idle-1142.patch` as step 2 of your brief, with its CHANGELOG line, its tests and the music staff's keyframe.

One small cure goes with it, from the critic's third note. On a 60 Hz screen a resting Blob asks for 60 draws a second and gains nothing, yet its frames now hang on a timer; with timers 8 ms late a simulation falls to 49 a second. So when the idle period is no longer than the loop's own refresh, skip the timer and ask for the frame as before. One condition in `createCanvasLifecycle.ts` and one unit test at a 60 Hz clock, red without it. If it takes more than that, leave it out and say so in LANDING.md: the patch is sound without it.

Do not reopen anything else in it. The whole reading's page with an Aurora and a Blob covers the rest: rest five seconds, touch, and look for a late or a stepped frame.
