#### Real-time cells in chromium: green of runs (light and dark, Reduce Motion on and off, repeats)

| Cell | fixture | stack | cure2 |
|---|---|---|---|
| set | plain | 0/4 | 4/4 |
| stream20 | plain | 0/4 | 12/12 |
| display | plain | 4/4 | 11/12 |
| uneven | plain | 0/4 | 11/12 |
| back | plain | 2/2 | 2/2 |
| backResize | plain | 2/2 | 2/2 |
| hiddenResize | plain | 2/2 | 2/2 |
| clampResize | plain | 2/2 | 2/2 |
| resize | plain | 2/2 | 2/2 |
| inplace | plain | 0/2 | 2/2 |
| valuejs | valuejs | 2/2 | 2/2 |
| valuejs | valuejsRide | 0/2 | 2/2 |
| edd | edd | 2/2 | 2/2 |
| edd | eddBare | 0/2 | 2/2 |
| grab | plain | 2/2 | 2/2 |
| keyAfterStream | plain | 2/2 | 2/2 |

Frame clock over 56 runs: mean frame 7.33 to 7.99 ms, sd 1.23 to 2.55 ms. Renderer: ANGLE (Apple, ANGLE Metal Renderer: Apple M5 Max, Unspecified Version).

Lane rows that read red:

- display plain cure2 light reduced=False #2: {"holds": 1, "read": 97, "maxStep": 2.06, "minStep": 0, "holdsAt": [[[722.5, 0.76], [738.8, 0.71], [746.8, 0], [754.1, 0.75], [763.8, 1.41]]], "clock": {"frameMs": 7.76, "frameSdMs": 2.41, "frames": 130}, "errors": []}
- uneven plain cure2 light reduced=False #3: {"holds": 3, "read": 118, "maxStep": 0.53, "minStep": 0, "holdsAt": [[[790.4, 0.3], [805.6, 0.48], [813.5, 0], [821.9, 0.17], [830.2, 0.17]], [[858.9, 0.34], [867.2, 0.38], [867.9, 0.02], [876, 0.33], [884.9, 0.35]], [[1024.2, 0.29], [1038.9, 0.53], [1046.8, 0], [1053.7, 0.13], [1064, 0.21]]], "clock": {"frameMs": 7.56, "frameSdMs": 2.05, "frames": 159}, "errors": []}

stream20 on the lane, 12 runs: holds 0 over 1215 frames read; largest step 1.5 px, smallest 0.3 px; own advance 0.75 to 0.78 px

display on the lane, 12 runs: holds 1 over 1208 frames read; largest step 2.06 px, smallest 0 px

uneven on the lane, 12 runs: holds 3 over 1447 frames read; largest step 0.53 px, smallest 0 px
