#### Real-time cells in webkit: green of runs (light and dark, Reduce Motion on and off, repeats)

| Cell | fixture | stack | cure4 | shape4 |
|---|---|---|---|---|
| set | plain | 0/2 | 2/2 | 2/2 |
| stream20 | plain | 0/2 | 10/10 | 10/10 |
| display | plain | 2/2 | 10/10 | 10/10 |
| uneven | plain | 0/2 | 10/10 | 10/10 |
| resume | plain | 2/2 | 10/10 | 10/10 |
| accel | plain | 2/2 | 10/10 | 10/10 |
| back | plain | 0/0 | 2/2 | 0/0 |
| backResize | plain | 0/0 | 2/2 | 0/0 |
| hiddenResize | plain | 0/0 | 2/2 | 0/0 |
| clampResize | plain | 0/0 | 2/2 | 0/0 |
| resize | plain | 0/0 | 2/2 | 0/0 |
| inplace | plain | 0/0 | 2/2 | 0/0 |
| valuejs | valuejs | 0/0 | 2/2 | 0/0 |
| valuejs | valuejsRide | 0/0 | 2/2 | 0/0 |
| edd | edd | 0/0 | 2/2 | 0/0 |
| edd | eddBare | 0/0 | 2/2 | 0/0 |
| grab | plain | 0/0 | 2/2 | 0/0 |
| keyAfterStream | plain | 0/0 | 2/2 | 0/0 |

Frame clock over 116 runs: mean frame 10.02 to 10.24 ms, sd 1.13 to 2.11 ms. Renderer: Apple GPU.

Lane rows that read red:


stream20 on the lane, 20 runs: holds 0 over 1551 frames read; largest step 1.82 px, smallest 0.3 px; own advance 1.04 to 1.04 px

display on the lane, 20 runs: holds 0 over 1567 frames read; largest step 1.4 px, smallest 0.44 px; own advance 1.03 to 1.04 px

uneven on the lane, 20 runs: holds 0 over 1864 frames read; largest step 0.48 px, smallest 0.16 px

resume on the lane, 20 runs: holds 38; largest step over the frame's own advance 1.32 to 1.63

accel on the lane, 20 runs: holds 0; largest step over the frame's own advance 1.17 to 1.31

resume on the stack, 2 runs: holds 4; largest step over the frame's own advance 1.37 to 1.38

accel on the stack, 2 runs: holds 0; largest step over the frame's own advance 1.82 to 2
