## chromium

| frame callback busy for | frames (this patch's morphs) | v11.1.1: the plate lands (ms) | the shortest of the last three (ms) | this patch (ms) |
| --- | --- | --- | --- | --- |
| 10 ms | 8 ms (52 %), 17 ms (47 %) | 257 to 277 | 283 to 292 | 282 to 300 |
| 14 ms | 17 ms (80 %), 8 ms (12 %) | 267 to 276 | – | 292 to 316 |
| 20 ms | 25 ms (62 %), 17 ms (36 %) | 275 to 283 | 375 to 376 | 302 to 333 |
| 31 ms | 33 ms (80 %), 25 ms (12 %) | 283 to 308 | 324 to 334 | 325 to 341 |
| nothing | median 8.1 to 8.4 ms | 257 to 258 | 275 to 276 | 274 to 275 |

| tree | cell | surface | its clock (ms) | the close to `role="dialog"` gone (ms) | past its clock (ms) | frames (ms) | largest opacity step |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 80 ms frames | Dialog | 180 | 865 to 868 | 685 to 688 | 82.3 to 83.3 | 0.10 |
| v11.1.1 | 80 ms frames | Sheet (right, no detents) | 250 | 1265 to 1269 | 1015 to 1019 | 82.6 to 83.3 | 0.00 |
| v11.1.1 | 80 ms frames, reduced motion | Dialog | 180 | 868 to 870 | 688 to 690 | 83.3 | 0.10 |
| v11.1.1 | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 1024 to 1028 | 824 to 828 | 81.8 to 83.2 | 0.10 |
| v11.1.1 | one 80 ms frame | Dialog | 180 | 234 to 238 | 54 to 58 | 8.3 to 8.4 | 0.09 |
| v11.1.1 | one 80 ms frame | Sheet (right, no detents) | 250 | 303 to 313 | 53 to 63 | 8.3 to 8.4 | 0.00 |
| this patch | 80 ms frames | Dialog | 180 | 234 to 236 | 54 to 56 | 83.2 to 83.3 | 0.46 to 0.50 |
| this patch | 80 ms frames | Sheet (right, no detents) | 250 | 312 to 313 | 62 to 63 | 81.9 to 82.6 | 0.00 |
| this patch | 80 ms frames, reduced motion | Dialog | 180 | 233 to 237 | 53 to 57 | 81.6 to 83.3 | 0.46 to 0.50 |
| this patch | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 234 to 238 | 34 to 38 | 83.2 to 84.1 | 0.42 to 0.47 |
| this patch | one 80 ms frame | Dialog | 180 | 246 to 250 | 66 to 70 | 8.3 to 8.5 | 0.08 |
| this patch | one 80 ms frame | Sheet (right, no detents) | 250 | 313 to 315 | 63 to 65 | 8.3 to 8.4 | 0.00 |
| phone-scroll's patch and this one | 80 ms frames | Dialog | 180 | 313 to 317 | 133 to 137 | 75.2 to 83.5 | 0.45 to 0.50 |
| phone-scroll's patch and this one | 80 ms frames | Sheet (right, no detents) | 250 | 389 to 393 | 139 to 143 | 81.4 to 82.7 | 0.00 |
| phone-scroll's patch and this one | 80 ms frames, reduced motion | Dialog | 180 | 310 to 317 | 130 to 137 | 82.0 to 83.5 | 0.45 to 0.50 |
| phone-scroll's patch and this one | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 313 to 320 | 113 to 120 | 81.6 to 82.9 | 0.42 to 0.46 |
| phone-scroll's patch and this one | one 80 ms frame | Dialog | 180 | 248 to 256 | 68 to 76 | 8.3 | 0.07 to 0.08 |
| phone-scroll's patch and this one | one 80 ms frame | Sheet (right, no detents) | 250 | 318 to 325 | 68 to 75 | 8.1 to 8.4 | 0.00 |

| tree | a word rewritten every 100 ms | every 1000 ms | a count beside a glyph: the glyph | a glyph that rests at 0.8, added |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 0.8 |
| this patch | stays at 1 | stays at 1 | stays at 1 | first frame 0, lowest 0, largest rise 0.056, largest fall 0 |

| tree | the plate's width step in each frame from the reversal's (px) | frames (ms) |
| --- | --- | --- |
| v11.1.1 | 39.15, 0, 55.71, 6.43, -2.91, -9.98 | 8.0 to 9.9 |
| this patch | 46.84, 35.45, 19.3, 5.74, -3.93, -11.1 | 6.9 to 10.1 |

| tree | narrower by | fits | run's overflow | sideways range at rest (px) | the end seat focused by key: run moved (px) | its ring cut (px) |
| --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 0 | yes | auto | 4 | -4 | 0 |
| v11.1.1 | 1 | yes | auto | 5 | -5 | 0 |
| v11.1.1 | 2 | yes | auto | 6 | -6 | 0 |
| v11.1.1 | 3 | yes | auto | 7 | -7 | 0 |
| v11.1.1 | 4 | yes | auto | 8 | -8 | 0 |
| v11.1.1 | 8 | no | auto | 12 | -12 | 0 |
| overflow's patch | 0 | yes | auto | 0 | 0 | 0 |
| overflow's patch | 1 | yes | auto | 1 | -1 | 0 |
| overflow's patch | 2 | yes | auto | 2 | -2 | 0 |
| overflow's patch | 3 | yes | auto | 3 | -3 | 0 |
| overflow's patch | 4 | yes | auto | 4 | -4 | 0 |
| overflow's patch | 8 | yes | auto | 8 | -8 | 0 |
| this patch | 0 | yes | visible | 0 | 0 | 0 |
| this patch | 1 | yes | visible | 0 | 0 | 0 |
| this patch | 2 | yes | visible | 0 | 0 | 0 |
| this patch | 3 | yes | visible | 0 | 0 | 0 |
| this patch | 4 | yes | visible | 0 | 0 | 0 |
| this patch | 8 | no | auto | 12 | -12 | 0 |
| overflow's patch and this one | 0 | yes | visible | 0 | 0 | 0 |
| overflow's patch and this one | 1 | yes | visible | 0 | 0 | 0 |
| overflow's patch and this one | 2 | yes | visible | 0 | 0 | 0 |
| overflow's patch and this one | 3 | yes | visible | 0 | 0 | 0 |
| overflow's patch and this one | 4 | yes | visible | 0 | 0 | 0 |
| overflow's patch and this one | 8 | yes | visible | 0 | 0 | 0 |

