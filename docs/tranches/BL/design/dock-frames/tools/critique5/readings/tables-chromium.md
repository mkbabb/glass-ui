## quarter (dock close after a slow open lands; 80 ms task)
| c6-base | arm | fresh | 0.186 | 0.074 | 22.2 |
| c6-base | arm | gap 20 | 0.187 to 0.195 | 0.075 to 0.078 | 20.6 to 21.2 |
| c6-base | arm | gap 400 | 0.186 to 0.282 | 0.074 to 0.113 | 401.9 to 402.8 |
| c6-base | first | fresh | 0.876 | 0.659 | 21.8 |
| c6-base | first | gap 20 | 0.876 | 0.567 to 0.618 | 20.9 to 21.6 |
| c6-base | first | gap 400 | 0.876 | 0.615 to 0.616 | 402.2 to 403.1 |
| c6-cure | arm | fresh | 0.147 | 0.081 | 22.6 |
| c6-cure | arm | gap 20 | 0.765 to 0.972 | 0.421 to 0.534 | 22.7 to 23 |
| c6-cure | arm | gap 400 | 0.128 to 0.205 | 0.07 to 0.113 | 401.1 to 402.5 |
| c6-cure | first | fresh | 0.136 | 0.075 | 21.8 |
| c6-cure | first | gap 20 | 0.913 to 0.99 | 0.502 to 0.545 | 20.6 to 21.5 |
| c6-cure | first | gap 400 | 0.127 to 0.145 | 0.07 to 0.08 | 402 to 402.4 |
## quarterexit (Sheet close after the Dialog over it leaves an 80 ms page)
| c6-base | task | fresh | 17.4 | [True, True] |
| c6-base | task | gap 20 | 17.3 to 17.4 | [True, True] |
| c6-base | task | gap 400 | 16.6 to 19 | [True, True] |
| c6-base | first | fresh | 19 | [True, True] |
| c6-base | first | gap 20 | 19 to 22.1 | [True, True] |
| c6-base | first | gap 400 | 19 | [True, True] |
| c6-cure | task | fresh | 17.7 | [True, True] |
| c6-cure | task | gap 20 | 15.7 to 16.9 | [True, True] |
| c6-cure | task | gap 400 | 15.9 to 16 | [True, True] |
| c6-cure | first | fresh | 20.6 | [True, True] |
| c6-cure | first | gap 20 | 107 to 110.2 | [True, True] |
| c6-cure | first | gap 400 | 19 | [True, True] |
## stale / stalexit / middrop / keyed
| c6-base | stale fresh | open face 1 | close face 0.768 to 0.876 | plate 0.566 to 0.663 |
| c6-base | stale stale | open face 1 | close face 0.748 to 0.876 | plate 0.556 to 0.665 |
| c6-base | stalexit fresh | dialog 0.071 to 0.085 | sheet 19 px |
| c6-base | stalexit stale | dialog 0.071 | sheet 19 px |
| c6-base | middrop | open face 0.676 to 0.843 | close face 0.447 to 0.628 |
| c6-base | keyed | lowest 1 | under half 0 of 202 | largest fall 0 |
| c6-cure | stale fresh | open face 0.132 to 0.239 | close face 0.127 to 0.147 | plate 0.07 to 0.132 |
| c6-cure | stale stale | open face 0.134 to 0.233 | close face 0.126 to 0.201 | plate 0.069 to 0.128 |
| c6-cure | stalexit fresh | dialog 0.071 | sheet 19 px |
| c6-cure | stalexit stale | dialog 0.071 | sheet 19 px |
| c6-cure | middrop | open face 0.251 to 0.375 | close face 0.25 to 0.253 |
| c6-cure | keyed | lowest 1 | under half 0 of 202 | largest fall 0 |
## round3: steady, inframe, ticker, badge, exits
| c6-base | steady busy 10 | median frame 9.9 to 16.4 | plate lands 257.5 to 266.7 | morphing 550 to 568.3 |
| c6-base | steady busy 14 | median frame 16.6 to 16.7 | plate lands 265.2 to 275.1 | morphing 558.4 to 575 |
| c6-base | steady busy 20 | median frame 24.1 to 25 | plate lands 274.9 to 291.6 | morphing 565.1 to 583.3 |
| c6-base | steady busy 31 | median frame 33.3 to 33.4 | plate lands 283.3 to 315.5 | morphing 574.9 to 608.3 |
| c6-base | inframe | [46.38, 0, 55.27, 6.18, -3.56, -10.06, -13.23] |
| c6-base | ticker | 100 ms lowest 1, 1000 ms lowest 1 |
| c6-base | badge | lowest 1 |
| c6-base | exit | dialog | clock 180 | gone 867.8 to 871.2 | over 687.8 to 691.2 | frame 82 to 83.2 | step 0.105 |
| c6-base | exit | sheet | clock 250 | gone 1266.4 to 1268.2 | over 1016.4 to 1018.2 | frame 81.7 to 83.3 | step 0 |
| c6-base | exitreduced | dialog | clock 180 | gone 863.6 to 870 | over 683.6 to 690 | frame 82.9 to 83.3 | step 0.105 |
| c6-base | exitreduced | sheet | clock 200 | gone 1028.8 to 1032.5 | over 828.8 to 832.5 | frame 82.5 to 83.3 | step 0.095 |
| c6-base | exitlong | dialog | clock 180 | gone 237.7 to 238.7 | over 57.7 to 58.7 | frame 8.3 to 8.4 | step 0.085 |
| c6-base | exitlong | sheet | clock 250 | gone 302.9 to 312.1 | over 52.9 to 62.1 | frame 8.3 to 8.4 | step 0 |
| c6-cure | steady busy 10 | median frame 9.5 to 16.6 | plate lands 283.3 to 300 | morphing 283.3 to 308.3 |
| c6-cure | steady busy 14 | median frame 16.6 to 16.7 | plate lands 290.5 to 308.3 | morphing 300.4 to 323.5 |
| c6-cure | steady busy 20 | median frame 24.7 to 25 | plate lands 316.8 to 333.4 | morphing 316.8 to 341.5 |
| c6-cure | steady busy 31 | median frame 33.3 to 33.4 | plate lands 358.3 to 375.5 | morphing 358.3 to 375.5 |
| c6-cure | inframe | [45.93, 36.64, 19.58, 6.53, -3.09, -10.03, -14.87] |
| c6-cure | ticker | 100 ms lowest 1, 1000 ms lowest 1 |
| c6-cure | badge | lowest 1 |
| c6-cure | exit | dialog | clock 180 | gone 391 to 401.9 | over 211 to 221.9 | frame 82.6 to 83.4 | step 0.464 to 0.467 |
| c6-cure | exit | sheet | clock 250 | gone 471.5 to 482.7 | over 221.5 to 232.7 | frame 82.8 to 83.4 | step 0 |
| c6-cure | exitreduced | dialog | clock 180 | gone 390.1 to 397.8 | over 210.1 to 217.8 | frame 83.1 to 84.4 | step 0.457 to 0.465 |
| c6-cure | exitreduced | sheet | clock 200 | gone 390.3 to 475 | over 190.3 to 275 | frame 76.2 to 82.8 | step 0.414 to 0.42 |
| c6-cure | exitlong | dialog | clock 180 | gone 239.1 to 246.9 | over 59.1 to 66.9 | frame 8.3 to 8.5 | step 0.076 to 0.083 |
| c6-cure | exitlong | sheet | clock 250 | gone 312 to 312.9 | over 62 to 62.9 | frame 8.3 to 8.8 | step 0 |
## ship: steady, inframe, ticker, badge, exits
| c6-ship | exit | dialog | clock 180 | gone 471.6 to 475.3 | over 291.6 to 295.3 | frame 82.5 to 83.3 | step 0.457 to 0.47 |
| c6-ship | exit | sheet | clock 250 | gone 547.5 to 553.5 | over 297.5 to 303.5 | frame 81.7 to 83.3 | step 0 |
| c6-ship | exitreduced | dialog | clock 180 | gone 469.2 to 470.4 | over 289.2 to 290.4 | frame 82 to 83 | step 0.461 to 0.468 |
| c6-ship | exitreduced | sheet | clock 200 | gone 473.2 to 552.1 | over 273.2 to 352.1 | frame 81.9 to 83.4 | step 0.418 to 0.42 |
| c6-ship | squeeze | [{"n": 0, "natural": 228.73, "host": 228.73, "rest": {"fits": true, "overflowX": "visible", "range": 0, "run": "213/213", "scrollLeft": 0, "seat0": 84, "endRight": 288.73, "reach": 3, "ringCutPx": 0, "clipper": null, "focused": false, "visible": false}, "focused": {"fits": true, "overflowX": "visible", "range": 0, "run": "213/213", "scrollLeft": 0, "seat0": 84, "endRight": 288.73, "reach": 4, "ringCutPx": 0, "clipper": null, "focused": true, "visible": true}, "runMoved": 0}, {"n": 1, "natural": 228.73, "host": 227.73, "rest": {"fits": true, "overflowX": "visible", "range": 0, "run": "212/212", "scrollLeft": 0, "seat0": 84, "endRight": 288.73, "reach": 3, "ringCutPx": 0, "clipper": null, "focused": false, "visible": false}, "focused": {"fits": true, "overflowX": "visible", "range": 0, "run": "212/212", "scrollLeft": 0, "seat0": 84, "endRight": 288.73, "reach": 4, "ringCutPx": 0, "clipper" |
## round2: cpu (4x throttle in Chromium), long (80 ms task)
| c6-base | cpu open | face 0.344 to 0.801 (5 of 6 over 0.4) | first3 plate 0.112 to 0.32 | plate 0.137 to 0.32 | first4 dts max 16.8 to 41.9 | ms 566.7 to 575 |
| c6-base | cpu close | face 0.876 (6 of 6 over 0.4) | first3 plate 0.387 to 0.573 | plate 0.387 to 0.573 | first4 dts max 50.1 to 76 | ms 564.7 to 592.5 |
| c6-base | long arm open | face 1 | first3 plate 0.561 to 0.618 | plate 0.561 to 0.618 |
| c6-base | long arm close | face 0.876 | first3 plate 0.566 to 0.618 | plate 0.566 to 0.618 |
| c6-base | long second open | face 1 | first3 plate 0.05 to 0.052 | plate 0.558 to 0.574 |
| c6-base | long second close | face 0.717 to 0.755 | first3 plate 0.05 to 0.064 | plate 0.608 to 0.656 |
| c6-cure | cpu open | face 0.235 to 0.252 (0 of 6 over 0.4) | first3 plate 0 to 0.035 | plate 0.129 to 0.139 | first4 dts max 16.7 to 41.6 | ms 300.1 to 332 |
| c6-cure | cpu close | face 0.226 to 0.252 (0 of 6 over 0.4) | first3 plate 0 to 0.004 | plate 0.124 to 0.138 | first4 dts max 26.5 to 59 | ms 317.6 to 375.3 |
| c6-cure | long arm open | face 0.141 to 0.144 | first3 plate 0.05 to 0.058 | plate 0.077 to 0.079 |
| c6-cure | long arm close | face 0.126 to 0.205 | first3 plate 0.05 | plate 0.069 to 0.113 |
| c6-cure | long second open | face 0.148 to 0.161 | first3 plate 0.009 to 0.015 | plate 0.081 to 0.089 |
| c6-cure | long second close | face 0.144 to 0.208 | first3 plate 0 to 0.005 | plate 0.079 to 0.114 |
## round4: hoverfade, moved, swapglyph
| c6-base | hoverfade | {"state": {"collapsed": true, "summary": null}, "glyphAt08WithItsOwnTransition": {"first": 0.8, "lowest": 0.8, "last": 0.8, "largestRise": 0, "largestFall": 0, "framesUnderHalf": 0, "dipsUnderHalf": 0, "frames": 58, "series": [0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8]}} |
| c6-base | moved | {"state": {"collapsed": true, "summary": null}, "movedWord": {"first": 1, "lowest": 1, "last": 1, "largestRise": 0, "largestFall": 0, "framesUnderHalf": 0, "dipsUnderHalf": 0, "frames": 58, "series": [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]}, "otherWord": {"first": 1, "lowest": 1, "last": 1, "largestRise": 0, "largestFall": 0, "framesUnderHalf": 0, "dipsUnderHalf":  |
| c6-base | swapglyph | {"state": {"collapsed": true, "summary": null}, "glyphOnShow": {"first": 1, "lowest": 1, "last": 1, "largestRise": 0, "largestFall": 0, "framesUnderHalf": 0, "dipsUnderHalf": 0, "frames": 178, "series": [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]}} |
| c6-cure | hoverfade | {"state": {"collapsed": true, "summary": "filled"}, "glyphAt08WithItsOwnTransition": {"first": 0, "lowest": 0, "last": 0.8, "largestRise": 0.056, "largestFall": 0, "framesUnderHalf": 11, "dipsUnderHalf": 1, "frames": 59, "series": [0, 0.055, 0.11, 0.166, 0.214, 0.262, 0.309, 0.345, 0.39, 0.431, 0.479, 0.516, 0.553, 0.587, 0.62, 0.65, 0.674, 0.702, 0.728, 0.745, 0.767, 0.779, 0.79, 0.798]}} |
| c6-cure | moved | {"state": {"collapsed": true, "summary": "filled"}, "movedWord": {"first": 1, "lowest": 1, "last": 1, "largestRise": 0, "largestFall": 0, "framesUnderHalf": 0, "dipsUnderHalf": 0, "frames": 58, "series": [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]}, "otherWord": {"first": 1, "lowest": 1, "last": 1, "largestRise": 0, "largestFall": 0, "framesUnderHalf": 0, "dipsUnderHal |
| c6-cure | swapglyph | {"state": {"collapsed": true, "summary": "filled"}, "glyphOnShow": {"first": 1, "lowest": 1, "last": 1, "largestRise": 0, "largestFall": 0, "framesUnderHalf": 0, "dipsUnderHalf": 0, "frames": 178, "series": [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]}} |
