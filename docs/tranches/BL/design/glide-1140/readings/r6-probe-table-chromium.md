#### Real-time cells in chromium: green of runs (light and dark, Reduce Motion on and off, repeats)

| Cell | fixture | stack | cure4 | shape4 |
|---|---|---|---|---|
| set | plain | 0/4 | 4/4 | 2/2 |
| stream20 | plain | 0/4 | 20/20 | 18/18 |
| display | plain | 4/4 | 20/20 | 18/18 |
| uneven | plain | 0/4 | 20/20 | 18/18 |
| resume | plain | 4/4 | 20/20 | 18/18 |
| accel | plain | 3/4 | 20/20 | 18/18 |
| back | plain | 0/0 | 2/2 | 2/2 |
| backResize | plain | 0/0 | 2/2 | 2/2 |
| hiddenResize | plain | 0/0 | 2/2 | 2/2 |
| clampResize | plain | 0/0 | 2/2 | 2/2 |
| resize | plain | 0/0 | 2/2 | 2/2 |
| inplace | plain | 0/0 | 2/2 | 2/2 |
| valuejs | valuejs | 0/0 | 2/2 | 2/2 |
| valuejs | valuejsRide | 0/0 | 2/2 | 2/2 |
| edd | edd | 0/0 | 2/2 | 2/2 |
| edd | eddBare | 0/0 | 2/2 | 2/2 |
| grab | plain | 0/0 | 2/2 | 2/2 |
| keyAfterStream | plain | 0/0 | 2/2 | 2/2 |

Frame clock over 220 runs: mean frame 7.34 to 8.2 ms, sd 1.23 to 2.62 ms. Renderer: ANGLE (Apple, ANGLE Metal Renderer: Apple M5 Max, Unspecified Version).

Lane rows that read red:


stream20 on the lane, 38 runs: holds 0 over 3996 frames read; largest step 1.64 px, smallest 0.43 px; own advance 0.75 to 0.83 px

display on the lane, 38 runs: holds 0 over 4038 frames read; largest step 1.41 px, smallest 0.19 px; own advance 0.75 to 0.84 px

uneven on the lane, 38 runs: holds 0 over 4833 frames read; largest step 0.36 px, smallest 0.1 px

resume on the lane, 38 runs: holds 75; largest step over the frame's own advance 1.35 to 1.63

accel on the lane, 38 runs: holds 0; largest step over the frame's own advance 1.14 to 1.23

resume on the stack, 4 runs: holds 8; largest step over the frame's own advance 1.53 to 1.79

accel on the stack, 4 runs: holds 1; largest step over the frame's own advance 1.81 to 2.98
