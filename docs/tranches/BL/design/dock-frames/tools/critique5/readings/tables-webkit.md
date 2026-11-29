## quarter (dock close after a slow open lands; 80 ms task)
| c6-base | arm | fresh | 0.311 | 0.139 | 22 |
| c6-base | arm | gap 20 | 0.387 to 0.49 | 0.155 to 0.196 | 20 to 21 |
| c6-base | arm | gap 400 | 0.449 to 0.49 | 0.179 to 0.196 | 403 |
| c6-base | first | fresh | 0.876 | 0.671 | 20 |
| c6-base | first | gap 20 | 0.876 | 0.633 to 0.729 | 21 to 23 |
| c6-base | first | gap 400 | 0.876 | 0.711 to 0.715 | 401 to 403 |
| c6-cure | arm | fresh | 0.215 | 0.118 | 21 |
| c6-cure | arm | gap 20 | 0.989 to 1 | 0.544 to 0.551 | 20 to 21 |
| c6-cure | arm | gap 400 | 0.248 to 0.254 | 0.137 to 0.14 | 401 to 402 |
| c6-cure | first | fresh | 0.272 | 0.15 | 22 |
| c6-cure | first | gap 20 | 1 | 0.558 | 21 to 22 |
| c6-cure | first | gap 400 | 0.254 | 0.139 to 0.14 | 402 |
## quarterexit (Sheet close after the Dialog over it leaves an 80 ms page)
| c6-base | task | fresh | 29.2 | [True, True] |
| c6-base | task | gap 20 | 29.1 to 29.3 | [True, True] |
| c6-base | task | gap 400 | 29.2 | [True, True] |
| c6-base | first | fresh | 29.2 | [True, True] |
| c6-base | first | gap 20 | 29.1 to 29.3 | [True, True] |
| c6-base | first | gap 400 | 29.1 | [True, True] |
| c6-cure | task | fresh | 31.4 | [True, True] |
| c6-cure | task | gap 20 | 33 to 33.1 | [True, True] |
| c6-cure | task | gap 400 | 29.8 to 31.4 | [True, True] |
| c6-cure | first | fresh | 31.4 | [True, True] |
| c6-cure | first | gap 20 | 116.1 to 116.7 | [True, True] |
| c6-cure | first | gap 400 | 29.8 to 31.4 | [True, True] |
## stale / stalexit / middrop / keyed
| c6-base | stale fresh | open face 0.449 to 1 | close face 0.23 to 0.876 | plate 0.133 to 0.667 |
| c6-base | stale stale | open face 0.373 to 1 | close face 0.288 to 0.876 | plate 0.115 to 0.692 |
| c6-base | stalexit fresh | dialog 0.105 | sheet 28.7 to 29.1 px |
| c6-base | stalexit stale | dialog 0.106 | sheet 29.2 to 29.3 px |
| c6-base | middrop | open face 0.574 to 0.657 | close face 0.568 to 0.607 |
| c6-base | keyed | lowest 1 | under half 0 of 101 | largest fall 0 |
| c6-cure | stale fresh | open face 0.238 to 0.252 | close face 0.242 to 0.252 | plate 0.13 to 0.139 |
| c6-cure | stale stale | open face 0.242 to 0.252 | close face 0.219 to 0.252 | plate 0.121 to 0.139 |
| c6-cure | stalexit fresh | dialog 0.108 to 0.112 | sheet 31.6 px |
| c6-cure | stalexit stale | dialog 0.108 to 0.114 | sheet 29.1 to 29.9 px |
| c6-cure | middrop | open face 0.252 to 0.257 | close face 0.252 |
| c6-cure | keyed | lowest 1 | under half 0 of 101 | largest fall 0 |
## round3: steady, inframe, ticker, badge, exits
| c6-base | steady busy 10 | median frame 16 to 17 | plate lands 262 to 270 | morphing 563 to 582 |
| c6-base | steady busy 14 | median frame 19 to 20 | plate lands 269 to 283 | morphing 563 to 592 |
| c6-base | steady busy 20 | median frame 25 to 26 | plate lands 272 to 296 | morphing 569 to 595 |
| c6-base | steady busy 31 | median frame 35 to 37 | plate lands 283 to 298 | morphing 585 to 616 |
| c6-base | inframe | [86.95, 0, 47.97, -0.97, -21.08, -44.4, -48.21] |
| c6-base | ticker | 100 ms lowest 1, 1000 ms lowest 1 |
| c6-base | badge | lowest 1 |
| c6-base | exit | dialog | clock 180 | gone 877 to 885 | over 697 to 705 | frame 80 | step 0.105 |
| c6-base | exit | sheet | clock 250 | gone 1288 to 1304 | over 1038 to 1054 | frame 80 to 81 | step 0 |
| c6-base | exitreduced | dialog | clock 180 | gone 876 to 889 | over 696 to 709 | frame 79 to 80 | step 0.105 |
| c6-base | exitreduced | sheet | clock 200 | gone 1051 to 1068 | over 851 to 868 | frame 81 | step 0.095 |
| c6-base | exitlong | dialog | clock 180 | gone 275 to 280 | over 95 to 100 | frame 17 to 18 | step 0.105 to 0.106 |
| c6-base | exitlong | sheet | clock 250 | gone 331 to 339 | over 81 to 89 | frame 17 | step 0 |
| c6-cure | steady busy 10 | median frame 17 to 18 | plate lands 294 to 319 | morphing 300 to 319 |
| c6-cure | steady busy 14 | median frame 17 to 20 | plate lands 303 to 326 | morphing 303 to 337 |
| c6-cure | steady busy 20 | median frame 24 to 26 | plate lands 313 to 340 | morphing 319 to 352 |
| c6-cure | steady busy 31 | median frame 35 to 37 | plate lands 355 to 384 | morphing 355 to 384 |
| c6-cure | inframe | [88.99, 52.42, -1.65, -18.13, -22.98, -31.85, -47.16] |
| c6-cure | ticker | 100 ms lowest 1, 1000 ms lowest 1 |
| c6-cure | badge | lowest 1 |
| c6-cure | exit | dialog | clock 180 | gone 324 to 325 | over 144 to 145 | frame 80 | step 0.492 to 0.493 |
| c6-cure | exit | sheet | clock 250 | gone 406 to 412 | over 156 to 162 | frame 81 to 82 | step 0 |
| c6-cure | exitreduced | dialog | clock 180 | gone 325 to 329 | over 145 to 149 | frame 80 to 81 | step 0.493 |
| c6-cure | exitreduced | sheet | clock 200 | gone 404 to 411 | over 204 to 211 | frame 80 to 81 | step 0.44 to 0.446 |
| c6-cure | exitlong | dialog | clock 180 | gone 254 to 264 | over 74 to 84 | frame 16 to 17 | step 0.105 to 0.118 |
| c6-cure | exitlong | sheet | clock 250 | gone 341 to 346 | over 91 to 96 | frame 16 to 17 | step 0 |
## ship: steady, inframe, ticker, badge, exits
| c6-ship | exit | dialog | clock 180 | gone 411 to 417 | over 231 to 237 | frame 81 to 83 | step 0.499 to 0.505 |
| c6-ship | exit | sheet | clock 250 | gone 494 to 498 | over 244 to 248 | frame 82 | step 0 |
| c6-ship | exitreduced | dialog | clock 180 | gone 411 to 413 | over 231 to 233 | frame 81 | step 0.494 to 0.5 |
| c6-ship | exitreduced | sheet | clock 200 | gone 414 to 420 | over 214 to 220 | frame 82 to 83 | step 0.447 to 0.453 |
| c6-ship | squeeze | [{"n": 0, "natural": 228.78, "host": 228.78, "rest": {"fits": true, "overflowX": "visible", "range": 0, "run": "213/213", "scrollLeft": 0, "seat0": 84, "endRight": 288.78, "reach": 3, "ringCutPx": 0, "clipper": null, "focused": false, "visible": false}, "focused": {"fits": true, "overflowX": "visible", "range": 0, "run": "213/213", "scrollLeft": 0, "seat0": 84, "endRight": 288.78, "reach": 4, "ringCutPx": 0, "clipper": null, "focused": true, "visible": true}, "runMoved": 0}, {"n": 1, "natural": 228.78, "host": 227.78, "rest": {"fits": true, "overflowX": "visible", "range": 0, "run": "212/212", "scrollLeft": 0, "seat0": 84, "endRight": 288.78, "reach": 3, "ringCutPx": 0, "clipper": null, "focused": false, "visible": false}, "focused": {"fits": true, "overflowX": "visible", "range": 0, "run": "212/212", "scrollLeft": 0, "seat0": 84, "endRight": 288.78, "reach": 4, "ringCutPx": 0, "clipper" |
## round2: cpu (4x throttle in Chromium), long (80 ms task)
| c6-base | cpu open | face 0.351 to 0.511 (1 of 6 over 0.4) | first3 plate 0.07 to 0.204 | plate 0.141 to 0.204 | first4 dts max 18 to 28 | ms 582 to 584 |
| c6-base | cpu close | face 0.249 to 0.354 (0 of 6 over 0.4) | first3 plate 0.092 to 0.107 | plate 0.107 to 0.142 | first4 dts max 26 to 48 | ms 604 to 621 |
| c6-base | long arm open | face 0.332 to 0.354 | first3 plate 0.07 to 0.085 | plate 0.133 to 0.141 |
| c6-base | long arm close | face 0.24 to 0.374 | first3 plate 0.077 to 0.092 | plate 0.131 to 0.15 |
| c6-base | long second open | face 0.988 to 1 | first3 plate 0.07 to 0.115 | plate 0.614 to 0.641 |
| c6-base | long second close | face 0.638 to 0.719 | first3 plate 0.063 to 0.123 | plate 0.639 to 0.644 |
| c6-cure | cpu open | face 0.241 to 0.257 (0 of 6 over 0.4) | first3 plate 0.027 to 0.051 | plate 0.132 to 0.141 | first4 dts max 18 to 21 | ms 316 to 319 |
| c6-cure | cpu close | face 0.242 to 0.252 (0 of 6 over 0.4) | first3 plate 0.035 to 0.046 | plate 0.133 to 0.139 | first4 dts max 25 to 44 | ms 321 to 340 |
| c6-cure | long arm open | face 0.212 to 0.224 | first3 plate 0.077 to 0.113 | plate 0.116 to 0.126 |
| c6-cure | long arm close | face 0.232 to 0.242 | first3 plate 0.07 to 0.092 | plate 0.128 to 0.133 |
| c6-cure | long second open | face 0.251 to 0.252 | first3 plate 0.032 to 0.051 | plate 0.138 to 0.139 |
| c6-cure | long second close | face 0.242 to 0.249 | first3 plate 0.019 to 0.027 | plate 0.133 to 0.137 |
## round4: hoverfade, moved, swapglyph
| c6-base | hoverfade | {"state": {"collapsed": true, "summary": null}, "glyphAt08WithItsOwnTransition": {"first": 0.8, "lowest": 0.8, "last": 0.8, "largestRise": 0, "largestFall": 0, "framesUnderHalf": 0, "dipsUnderHalf": 0, "frames": 27, "series": [0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8]}} |
| c6-base | moved | {"state": {"collapsed": true, "summary": null}, "movedWord": {"first": 1, "lowest": 1, "last": 1, "largestRise": 0, "largestFall": 0, "framesUnderHalf": 0, "dipsUnderHalf": 0, "frames": 29, "series": [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]}, "otherWord": {"first": 1, "lowest": 1, "last": 1, "largestRise": 0, "largestFall": 0, "framesUnderHalf": 0, "dipsUnderHalf":  |
| c6-base | swapglyph | {"state": {"collapsed": true, "summary": null}, "glyphOnShow": {"first": 1, "lowest": 1, "last": 1, "largestRise": 0, "largestFall": 0, "framesUnderHalf": 0, "dipsUnderHalf": 0, "frames": 89, "series": [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]}} |
| c6-cure | hoverfade | {"state": {"collapsed": true, "summary": "filled"}, "glyphAt08WithItsOwnTransition": {"first": 0.104, "lowest": 0.104, "last": 0.8, "largestRise": 0.098, "largestFall": 0, "framesUnderHalf": 5, "dipsUnderHalf": 1, "frames": 26, "series": [0.104, 0.171, 0.269, 0.356, 0.442, 0.517, 0.593, 0.653, 0.708, 0.748, 0.782, 0.798, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8]}} |
| c6-cure | moved | {"state": {"collapsed": true, "summary": "filled"}, "movedWord": {"first": 1, "lowest": 1, "last": 1, "largestRise": 0, "largestFall": 0, "framesUnderHalf": 0, "dipsUnderHalf": 0, "frames": 29, "series": [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]}, "otherWord": {"first": 1, "lowest": 1, "last": 1, "largestRise": 0, "largestFall": 0, "framesUnderHalf": 0, "dipsUnderHal |
| c6-cure | swapglyph | {"state": {"collapsed": true, "summary": "filled"}, "glyphOnShow": {"first": 1, "lowest": 1, "last": 1, "largestRise": 0, "largestFall": 0, "framesUnderHalf": 0, "dipsUnderHalf": 0, "frames": 89, "series": [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]}} |
