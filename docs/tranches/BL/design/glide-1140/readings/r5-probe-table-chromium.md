#### Real-time cells in chromium: green of runs (light and dark, Reduce Motion on and off, repeats)

| Cell | fixture | stack | cure4 | shape4 |
|---|---|---|---|---|
| set | plain | 0/4 | 4/4 | 2/2 |
| stream20 | plain | 0/4 | 26/26 | 17/18 |
| display | plain | 4/4 | 10/10 | 2/2 |
| uneven | plain | 0/4 | 24/26 | 16/18 |
| resume | plain | 4/4 | 10/10 | 2/2 |
| accel | plain | 4/4 | 10/10 | 2/2 |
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

Frame clock over 154 runs: mean frame 7.35 to 7.93 ms, sd 1.24 to 2.89 ms. Renderer: ANGLE (Apple, ANGLE Metal Renderer: Apple M5 Max, Unspecified Version).

Lane rows that read red:

- stream20 plain shape4 light reduced=False #0: {"holds": 0, "read": 97, "maxStep": 1.78, "minStep": 0.29, "holdsAt": [], "clock": {"frameMs": 7.51, "frameSdMs": 1.95, "frames": 214}, "errors": []}
- uneven plain cure4 dark reduced=True #0: {"holds": 1, "read": 130, "maxStep": 0.42, "minStep": 0, "holdsAt": [[[1031.9, 0.42], [1041.3, 0.29], [1049.5, 0], [1057.1, 0.15], [1065.1, 0.16]]], "clock": {"frameMs": 7.6, "frameSdMs": 1.94, "frames": 158}, "errors": []}
- uneven plain shape4 light reduced=False #0: {"holds": 1, "read": 116, "maxStep": 0.41, "minStep": 0, "holdsAt": [[[504.3, 0.34], [514.6, 0.36], [521.5, 0], [532, 0.21], [540.1, 0.16]]], "clock": {"frameMs": 7.6, "frameSdMs": 1.65, "frames": 158}, "errors": []}
- uneven plain shape4 light reduced=False #1: {"holds": 1, "read": 120, "maxStep": 0.37, "minStep": 0, "holdsAt": [[[1183.4, 0.37], [1192.5, 0.32], [1201.3, 0]]], "clock": {"frameMs": 7.56, "frameSdMs": 2.04, "frames": 159}, "errors": []}
- uneven plain cure4 light reduced=False #2: {"holds": 1, "read": 119, "maxStep": 0.36, "minStep": 0.01, "holdsAt": [[[425.3, 0.36], [434.4, 0.32], [442.3, 0.01], [451.9, 0.19], [460, 0.16]]], "clock": {"frameMs": 7.52, "frameSdMs": 1.93, "frames": 160}, "errors": []}

stream20 on the lane, 44 runs: holds 0 over 4555 frames read; largest step 1.78 px, smallest 0.26 px; own advance 0.76 to 0.81 px

display on the lane, 12 runs: holds 0 over 1223 frames read; largest step 1.31 px, smallest 0.32 px; own advance 0.75 to 0.79 px

uneven on the lane, 44 runs: holds 4 over 5567 frames read; largest step 0.47 px, smallest 0 px

resume on the lane, 12 runs: holds 24; largest step over the frame's own advance 1.45 to 1.62

accel on the lane, 12 runs: holds 0; largest step over the frame's own advance 1.22 to 1.36

resume on the stack, 4 runs: holds 8; largest step over the frame's own advance 1.74 to 1.91

accel on the stack, 4 runs: holds 1; largest step over the frame's own advance 1.48 to 2.27
