## webkit

| frame callback busy for | frames (this patch's morphs) | v11.1.1: the plate lands (ms) | this patch (ms) |
| --- | --- | --- | --- |
| 10 ms | 17 ms (94 %) | 261 to 269 | 281 to 312 |
| 14 ms | 17 ms (77 %), 25 ms (20 %) | 264 to 279 | 287 to 301 |
| 20 ms | 25 ms (96 %) | 272 to 292 | 303 to 316 |
| 31 ms | 33 ms (89 %) | 280 to 310 | 307 to 320 |
| nothing | median 16.0 to 17.0 ms | 260 to 277 | 287 to 298 |

| tree | cell | surface | its clock (ms) | the close to `role="dialog"` gone (ms) | past its clock (ms) | frames (ms) | largest opacity step |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 80 ms frames | Dialog | 180 | 874 to 878 | 694 to 698 | 79.0 to 80.0 | 0.10 |
| v11.1.1 | 80 ms frames | Sheet (right, no detents) | 250 | 1287 to 1288 | 1037 to 1038 | 80.0 | 0.00 |
| v11.1.1 | 80 ms frames, reduced motion | Dialog | 180 | 877 to 881 | 697 to 701 | 79.0 to 80.0 | 0.10 |
| v11.1.1 | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 1044 to 1050 | 844 to 850 | 80.0 to 81.0 | 0.10 |
| v11.1.1 | one 80 ms frame | Dialog | 180 | 259 to 270 | 79 to 90 | 17.0 | 0.10 |
| v11.1.1 | one 80 ms frame | Sheet (right, no detents) | 250 | 331 to 333 | 81 to 83 | 17.0 | 0.00 |
| this patch | 80 ms frames | Dialog | 180 | 240 to 241 | 60 to 61 | 80.0 | 0.47 |
| this patch | 80 ms frames | Sheet (right, no detents) | 250 | 323 to 325 | 73 to 75 | 80.0 to 81.0 | 0.00 |
| this patch | 80 ms frames, reduced motion | Dialog | 180 | 242 to 245 | 62 to 65 | 80.0 to 81.0 | 0.47 |
| this patch | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 244 to 247 | 44 to 47 | 81.0 to 82.0 | 0.44 |
| this patch | one 80 ms frame | Dialog | 180 | 258 to 261 | 78 to 81 | 17.0 | 0.12 to 0.13 |
| this patch | one 80 ms frame | Sheet (right, no detents) | 250 | 319 to 324 | 69 to 74 | 16.0 to 17.0 | 0.00 |
| phone-scroll's patch and this one | 80 ms frames | Dialog | 180 | 320 to 323 | 140 to 143 | 79.0 to 80.0 | 0.47 |
| phone-scroll's patch and this one | 80 ms frames | Sheet (right, no detents) | 250 | 404 to 408 | 154 to 158 | 80.0 to 81.0 | 0.00 |
| phone-scroll's patch and this one | 80 ms frames, reduced motion | Dialog | 180 | 326 to 329 | 146 to 149 | 80.0 to 81.0 | 0.47 |
| phone-scroll's patch and this one | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 326 to 327 | 126 to 127 | 80.0 to 81.0 | 0.44 |
| phone-scroll's patch and this one | one 80 ms frame | Dialog | 180 | 267 to 275 | 87 to 95 | 16.0 to 17.0 | 0.11 to 0.12 |
| phone-scroll's patch and this one | one 80 ms frame | Sheet (right, no detents) | 250 | 338 to 341 | 88 to 91 | 17.0 | 0.00 |

| tree | a word rewritten every 100 ms | every 1000 ms | a count beside a glyph: the glyph | a glyph that rests at 0.8, added |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 0.8 |
| this patch | stays at 1 | stays at 1 | stays at 1 | first frame 0.066, lowest 0.066, largest rise 0.098, largest fall 0 |

| tree | the plate's width step in each frame from the reversal's (px) | frames (ms) |
| --- | --- | --- |
| v11.1.1 | 89.03, 0, 52.46, 4.17, -11.29, -35.68 | 9.0 to 28.0 |
| this patch | 95.06, 40.86, 18.11, -6.74, -20.83, -38.05 | 7.0 to 31.0 |

| tree | narrower by | fits | run's overflow | sideways range at rest (px) | the end seat focused by key: run moved (px) | its ring cut (px) |
| --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 0 | yes | auto | 4 | -4 | 0 |
| v11.1.1 | 1 | yes | auto | 5 | -5 | 0 |
| v11.1.1 | 2 | yes | auto | 6 | -6 | 0 |
| v11.1.1 | 3 | yes | auto | 7 | -7 | 0 |
| v11.1.1 | 4 | yes | auto | 8 | -8 | 0 |
| v11.1.1 | 8 | no | auto | 12 | -12 | 0 |
| overflow's patch | 0 | yes | auto | 0 | 0 | 0 |
| overflow's patch | 1 | yes | auto | 0 | 0 | 0.78 |
| overflow's patch | 2 | yes | auto | 0 | 0 | 1.78 |
| overflow's patch | 3 | yes | auto | 0 | 0 | 2.78 |
| overflow's patch | 4 | yes | auto | 0 | 0 | 3.78 |
| overflow's patch | 8 | yes | auto | 8 | 0 | 0 |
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

