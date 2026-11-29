## chromium

**`stale`** (an 80 ms task at a motion's start; fresh page, then twice after one open and one close at 80 ms frames and 1.2 s of rest)

| tree | the task in | fresh page: largest face step, open / close | fresh page: plate's largest share, open / close | after a slow stretch: largest face step, opens / closes | after a slow stretch: plate's largest share, opens / closes |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | the arming task | 1 / 0.88 | 0.62 / 0.62 | 1, 1 / 0.88, 0.88 | 0.57, 0.57 / 0.62, 0.61 |
| v11.1.1 | the first frame | 1 / 0.88 | 0.57 / 0.62 | 1, 1 / 0.88, 0.88 | 0.57, 0.57 / 0.62, 0.67 |
| v11.1.1 | the second frame | 1 / 0.75 | 0.56 / 0.66 | 1, 1 / 0.75, 0.72 | 0.57, 0.57 / 0.61, 0.65 |
| this patch | the arming task | 0.13 / 0.14 | 0.07 / 0.08 | 0.2, 0.2 / 0.13, 0.13 | 0.11, 0.11 / 0.07, 0.07 |
| this patch | the first frame | 0.15 / 0.2 | 0.08 / 0.11 | 0.2, 0.2 / 0.15, 0.14 | 0.11, 0.11 / 0.08, 0.07 |
| this patch | the second frame | 0.16 / 0.2 | 0.09 / 0.11 | 0.23, 0.14 / 0.13, 0.13 | 0.12, 0.08 / 0.07, 0.07 |

| tree | the slow stretch's frames (ms) |
| --- | --- |
| v11.1.1 | 74 to 92 |
| this patch | 73 to 85 |

**`stalexit`** (the exit's second frame held 80 ms; fresh page, then after the surface opened at 80 ms frames and 1 s of rest)

| tree | surface | fresh page: largest step in one frame | after a slow stretch: largest step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | Dialog (opacity) | 0.071, 0.071 | 0.071, 0.071 |
| v11.1.1 | Sheet (right, no detents) | 19, 22.1 px | 19, 19 px |
| this patch | Dialog (opacity) | 0.071, 0.071 | 0.071, 0.071 |
| this patch | Sheet (right, no detents) | 19, 19 px | 19, 19 px |

**`mid`** (an 80 ms task in the morph's fourth frame; Chromium's frames held near 60 Hz)

| tree | largest face step, opens | closes | plate's largest share, opens / closes |
| --- | --- | --- | --- |
| v11.1.1 | 0.45 | 0.42 to 0.45 | 0.42 to 0.43 / 0.42 to 0.45 |
| this patch | 0.25 | 0.25 to 0.26 | 0.14 / 0.14 |

**`middrop`** (the same, with 20 ms more in the second frame; Chromium's frames held near 60 Hz)

| tree | largest face step, opens | closes | plate's largest share, opens / closes |
| --- | --- | --- | --- |
| v11.1.1 | 0.65 to 0.84 | 0.45 to 0.6 | 0.34 to 0.39 / 0.33 to 0.35 |
| this patch | 0.25 | 0.25 to 0.26 | 0.14 / 0.14 |

**`rm`** (reduced motion, 3 opens and 3 closes)

| tree | frames with `data-morphing` | plate frames moving | full face: fade (ms), largest step | folded face: fade (ms), largest step |
| --- | --- | --- | --- | --- |
| v11.1.1 | 0 | 1 | 200 to 201, 0.05 to 0.06 | 200 to 201, 0.05 to 0.06 |
| this patch | 0 | 1 | 140 to 142, 0.07 to 0.08 | 140 to 142, 0.07 to 0.08 |

**`keyed`** (a word replaced by a new element every 100 ms for 1.5 s, folded at rest)

| tree | lowest | frames under 0.5 | dips under 0.5 | largest fall in one frame |
| --- | --- | --- | --- | --- |
| v11.1.1 | 1 | 0 of 202 | 0 | 0 |
| this patch | 1 | 0 of 203 | 0 | 0 |

**`prm`, `prmoff`** (computed clocks)

| tree | motion | as glass ships: overlay fade / menu fade / calm press / chevron | every `-settle` zeroed |
| --- | --- | --- | --- |
| v11.1.1 | no reduced motion | 0.45s / 0.222s / 0.12s / 0s | 0s / 0.12s / 0s / 0s |
| v11.1.1 | reduced motion | 0.2s / 0.2s / 0s / 0s | 0.2s / 0.2s / 0s / 0s |
| this patch | no reduced motion | 0.45s / 0.222024s / 0.12s / 0.2s | 0.45s / 0.12s / 0.12s / 0.2s |
| this patch | reduced motion | 0.2s / 0.2s / 0s / 0s | 0.2s / 0.2s / 0s / 0s |

**`steady`** (3 opens and 3 closes per rate, each after a rest; the plate within 0.5 px of its end)

| frame callback busy for | median frame (this patch, ms) | v11.1.1: the plate lands (ms) | this patch (ms) | this patch: `data-morphing` lasts (ms) |
| --- | --- | --- | --- | --- |
| 10 ms | 15.3 to 16.6 | 258 to 268 | 283 to 308 | 290 to 308 |
| 14 ms | 16.7 to 16.8 | 266 to 275 | 292 to 317 | 308 to 317 |
| 20 ms | 24.9 to 25 | 275 to 292 | 325 to 334 | 325 to 334 |
| 31 ms | 33.3 to 33.4 | 283 to 317 | 374 to 383 | 374 to 383 |
| nothing | 8.3 | 258 | 273 to 285 | 284 to 293 |

**`exit`, `exitreduced`, `exitlong`** (each surface opened, left 1.6 s and closed from a task, three times)

| tree | cell | surface | its clock (ms) | the close to `role="dialog"` gone (ms) | past its clock (ms) | frames (ms) | largest opacity step |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 80 ms frames | Dialog | 180 | 869 to 876 | 689 to 696 | 82.2 to 83.3 | 0.1 |
| v11.1.1 | 80 ms frames | Sheet (right, no detents) | 250 | 1268 to 1273 | 1018 to 1023 | 83.2 to 83.3 | 0 |
| v11.1.1 | 80 ms frames, reduced motion | Dialog | 180 | 868 to 871 | 688 to 691 | 83.3 | 0.1 |
| v11.1.1 | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 1033 to 1038 | 833 to 838 | 83.3 | 0.1 |
| v11.1.1 | one 80 ms frame | Dialog | 180 | 234 to 241 | 54 to 61 | 8.3 | 0.08 to 0.09 |
| v11.1.1 | one 80 ms frame | Sheet (right, no detents) | 250 | 302 to 309 | 52 to 59 | 8.3 | 0 |
| this patch | 80 ms frames | Dialog | 180 | 391 to 401 | 211 to 221 | 83.2 to 83.3 | 0.47 |
| this patch | 80 ms frames | Sheet (right, no detents) | 250 | 471 to 478 | 221 to 228 | 81.5 to 83.3 | 0 |
| this patch | 80 ms frames, reduced motion | Dialog | 180 | 390 to 398 | 210 to 218 | 83 to 83.4 | 0.47 |
| this patch | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 396 to 472 | 196 to 272 | 82.3 to 83.3 | 0.41 to 0.42 |
| this patch | one 80 ms frame | Dialog | 180 | 244 to 245 | 64 to 65 | 8.3 | 0.08 |
| this patch | one 80 ms frame | Sheet (right, no detents) | 250 | 310 to 312 | 60 to 62 | 8.3 | 0 |

**`ticker`, `badge`, `rest`** (folded at rest, per frame)

| tree | a word rewritten every 100 ms | every 1000 ms | a count beside a glyph: the glyph | a glyph that rests at 0.8, added |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 0.8 |
| this patch | stays at 1 | stays at 1 | stays at 1 | first frame 0, lowest 0, largest rise 0.058, largest fall 0 |

**this round's cells** (folded at rest, per frame)

| tree | `hoverfade`: a glyph at 0.8 with its own opacity transition | `moved`: the moved word / the other | `swapglyph`: the glyph on show | its frames under 0.5 |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 0.8 | stays at 1 / stays at 1 | stays at 1 | 0 of 179 |
| this patch | first frame 0, lowest 0, largest rise 0.055, largest fall 0 | stays at 1 / stays at 1 | stays at 1 | 0 of 178 |

**`inframe`** (an open reversed by Escape inside the frame the scalar passes 0.35)

| tree | the plate's width step in each frame from the reversal's (px) | frames (ms) |
| --- | --- | --- |
| v11.1.1 | 45.37, 0, 56.04, 6.7, -2.93, -9.92 | 8.2 to 16.6 |
| this patch | 46.52, 36.42, 19.93, 6.88, -2.71, -9.96 | 8.2 to 8.5 |

**`squeeze`** (three-seat docks narrowed below the width each asks; the end seat focused by key)

| tree | narrower by | fits | run's overflow | the run scrolls by (px) | seats past its port (px) | the end seat focused by key: run moved (px) | its ring cut (px) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 0 | yes | auto | 4 | 4 | -4 | 0 |
| v11.1.1 | 1 | yes | auto | 5 | 5 | -5 | 0 |
| v11.1.1 | 2 | yes | auto | 6 | 6 | -6 | 0 |
| v11.1.1 | 3 | yes | auto | 7 | 7 | -7 | 0 |
| v11.1.1 | 4 | yes | auto | 8 | 8 | -8 | 0 |
| v11.1.1 | 8 | no | auto | 12 | 12 | -12 | 0 |
| overflow's patch | 0 | yes | auto | 0 | 0 | 0 | 0 |
| overflow's patch | 1 | yes | auto | 1 | 1 | -1 | 0 |
| overflow's patch | 2 | yes | auto | 2 | 2 | -2 | 0 |
| overflow's patch | 3 | yes | auto | 3 | 3 | -3 | 0 |
| overflow's patch | 4 | yes | auto | 4 | 4 | -4 | 0 |
| overflow's patch | 8 | yes | auto | 8 | 8 | -8 | 0 |
| this patch | 0 | yes | visible | 0 | 0 | 0 | 0 |
| this patch | 1 | yes | visible | 0 | 1 | 0 | 0 |
| this patch | 2 | yes | visible | 0 | 2 | 0 | 0 |
| this patch | 3 | yes | visible | 0 | 3 | 0 | 0 |
| this patch | 4 | yes | visible | 0 | 4 | 0 | 0 |
| this patch | 8 | no | auto | 12 | 12 | -12 | 0 |
| overflow's patch and this one | 0 | yes | visible | 0 | 0 | 0 | 0 |
| overflow's patch and this one | 1 | yes | visible | 0 | 0 | 0 | 0 |
| overflow's patch and this one | 2 | yes | visible | 0 | 0 | 0 | 0 |
| overflow's patch and this one | 3 | yes | visible | 0 | 0 | 0 | 0 |
| overflow's patch and this one | 4 | yes | visible | 0 | 0 | 0 | 0 |
| overflow's patch and this one | 8 | yes | visible | 0 | 4 | 0 | 0 |

**round 2's probe** (`cpu`, `long`, `reverse`, `insert`)


cpu

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.34 to 0.88 (5 of 6 over 0.4) | 0.11 to 0.46 | 0.14 to 0.46 | 0.49 to 0.71 | 17 to 59 | 558 to 585 |
| v11.1.1 | close | 0.78 to 0.88 (6 of 6 over 0.4) | 0.31 to 0.57 | 0.31 to 0.57 | 0.38 to 0.64 | 41 to 75 | 575 to 590 |
| this patch | open | 0.14 to 0.25 (0 of 6 over 0.4) | 0 to 0.01 | 0.08 to 0.14 | 0 to 0.08 | 16 to 41 | 307 to 333 |
| this patch | close | 0.14 to 0.25 (0 of 6 over 0.4) | 0 | 0.08 to 0.14 | 0 to 0.09 | 24 to 51 | 309 to 359 |

long: an 80 ms task inside the arming task

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 (3 of 3 over 0.4) | 0.56 to 0.62 | 0.56 to 0.62 | 0.33 to 0.39 | 74 to 84 | 558 |
| v11.1.1 | close | 0.88 (3 of 3 over 0.4) | 0.61 to 0.62 | 0.61 to 0.62 | 0.33 to 0.34 | 82 to 83 | 558 to 567 |
| this patch | open | 0.13 to 0.14 (0 of 3 over 0.4) | 0.05 to 0.06 | 0.07 | 0.06 to 0.09 | 75 to 84 | 340 to 350 |
| this patch | close | 0.13 (0 of 3 over 0.4) | 0.05 | 0.07 | 0.08 to 0.09 | 75 to 83 | 342 to 350 |

long: an 80 ms task in the morph's second frame

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 (3 of 3 over 0.4) | 0.05 | 0.57 | 0.33 | 75 | 558 |
| v11.1.1 | close | 0.75 to 0.76 (3 of 3 over 0.4) | 0.05 | 0.57 to 0.61 | 0.29 to 0.33 | 75 to 84 | 558 to 559 |
| this patch | open | 0.13 to 0.23 (0 of 3 over 0.4) | 0 to 0.01 | 0.07 to 0.13 | 0.04 to 0.07 | 74 to 83 | 350 to 358 |
| this patch | close | 0.14 to 0.17 (0 of 3 over 0.4) | 0 to 0.02 | 0.08 to 0.1 | 0.06 to 0.08 | 83 | 350 to 359 |

reverse

| tree | reversal | the plate's width step in each frame after it (px) | largest face step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | an open, by Escape at 0.35 | 46.27, 50.54, 2.62, -7.69, -14.74 | 0.48 |
| v11.1.1 | a close, by a press on the seal at 0.35 | -47.38, -50.54, -3.31, 6.78, 13.7 | 0.476 |
| this patch | an open, by Escape at 0.35 | 42.95, 34.22, 16.44, 2.98, -6.79 | 0.153 |
| this patch | a close, by a press on the seal at 0.35 | -44.82, -32.74, -15.14, -1.73, 8.21 | 0.126 |

insert, at rest: what the folded summary paints after a change (opacity)

| tree | node added: the text beside it | node added: the node | node removed: the text that stayed | text changed | filled after empty |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 |
| this patch | stays at 1 | first frame 0.083, full after 184.8 ms, largest rise 0.069 | stays at 1 | stays at 1 | first frame 0.066, full after 192.2 ms, largest rise 0.073 |

insert, the rest

| tree | node added, then an open 60 ms later: the node | a node with its own entrance (a scale): the node / the text beside it | a node that fades itself in: the node / the text beside it |
| --- | --- | --- | --- |
| v11.1.1 | first frame 1, largest rise 0, largest fall 0.076 | stays at 1 / stays at 1 | first frame 0, full after 208.4 ms, largest rise 0.071 / stays at 1 |
| this patch | first frame 0.074, largest rise 0.073, largest fall 0.151 | stays at 1 / stays at 1 | first frame 0, full after 208.4 ms, largest rise 0.075 / stays at 1 |

