#### Real-time cells in webkit: green of runs (light and dark, Reduce Motion on and off, repeats)

| Cell | fixture | cure3 |
|---|---|---|
| set | plain | 4/4 |
| stream20 | plain | 8/8 |
| display | plain | 8/8 |
| uneven | plain | 8/8 |
| back | plain | 2/2 |
| backResize | plain | 2/2 |
| hiddenResize | plain | 2/2 |
| clampResize | plain | 2/2 |
| resize | plain | 2/2 |
| inplace | plain | 2/2 |
| valuejs | valuejs | 2/2 |
| valuejs | valuejsRide | 2/2 |
| edd | edd | 2/2 |
| edd | eddBare | 2/2 |
| grab | plain | 2/2 |
| keyAfterStream | plain | 2/2 |

Frame clock over 28 runs: mean frame 10.07 to 10.22 ms, sd 1.18 to 2.23 ms. Renderer: Apple GPU.

Lane rows that read red:


stream20 on the lane, 8 runs: holds 0 over 601 frames read; largest step 1.44 px, smallest 0.47 px; own advance 1.04 to 1.04 px

display on the lane, 8 runs: holds 0 over 607 frames read; largest step 1.63 px, smallest 0.61 px

uneven on the lane, 8 runs: holds 0 over 722 frames read; largest step 0.54 px, smallest 0.14 px
