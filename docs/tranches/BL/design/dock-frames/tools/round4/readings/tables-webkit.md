## webkit

**`stale`** (an 80 ms task at a motion's start; fresh page, then twice after one open and one close at 80 ms frames and 1.2 s of rest)

| tree | the task in | fresh page: largest face step, open / close | fresh page: plate's largest share, open / close | after a slow stretch: largest face step, opens / closes | after a slow stretch: plate's largest share, opens / closes |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | the arming task | 0.41 / 0.24 | 0.16 / 0.12 | 0.37, 0.37 / 0.25, 0.29 | 0.15, 0.15 / 0.14, 0.12 |
| v11.1.1 | the first frame | 1 / 0.88 | 0.66 / 0.67 | 1, 1 / 0.88, 0.88 | 0.63, 0.64 / 0.7, 0.69 |
| v11.1.1 | the second frame | 1 / 0.65 | 0.62 / 0.64 | 0.97, 1 / 0.65, 0.68 | 0.6, 0.6 / 0.65, 0.63 |
| this patch | the arming task | 0.2 / 0.21 | 0.11 / 0.11 | 0.24, 0.25 / 0.23, 0.25 | 0.13, 0.14 / 0.13, 0.14 |
| this patch | the first frame | 0.23 / 0.24 | 0.13 / 0.13 | 0.24, 0.25 / 0.24, 0.26 | 0.13, 0.14 / 0.13, 0.14 |
| this patch | the second frame | 0.25 / 0.24 | 0.14 / 0.13 | 0.26, 0.24 / 0.25, 0.23 | 0.14, 0.13 / 0.14, 0.12 |

| tree | the slow stretch's frames (ms) |
| --- | --- |
| v11.1.1 | 82 to 96 |
| this patch | 82 to 94 |

**`stalexit`** (the exit's second frame held 80 ms; fresh page, then after the surface opened at 80 ms frames and 1 s of rest)

| tree | surface | fresh page: largest step in one frame | after a slow stretch: largest step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | Dialog (opacity) | 0.105, 0.106 | 0.105, 0.104 |
| v11.1.1 | Sheet (right, no detents) | 29.1, 29.2 px | 29.2, 29.3 px |
| this patch | Dialog (opacity) | 0.112, 0.108 | 0.113, 0.115 |
| this patch | Sheet (right, no detents) | 30, 29.9 px | 29.7, 31.4 px |

**`mid`** (an 80 ms task in the morph's fourth frame)

| tree | largest face step, opens | closes | plate's largest share, opens / closes |
| --- | --- | --- | --- |
| v11.1.1 | 0.44 to 0.49 | 0.47 to 0.49 | 0.44 to 0.48 / 0.47 to 0.49 |
| this patch | 0.25 | 0.25 | 0.14 / 0.14 |

**`middrop`** (the same, with 20 ms more in the second frame)

| tree | largest face step, opens | closes | plate's largest share, opens / closes |
| --- | --- | --- | --- |
| v11.1.1 | 0.68 to 0.74 | 0.57 to 0.61 | 0.35 to 0.38 / 0.37 to 0.4 |
| this patch | 0.25 to 0.27 | 0.25 | 0.14 to 0.15 / 0.14 |

**`rm`** (reduced motion, 3 opens and 3 closes)

| tree | frames with `data-morphing` | plate frames moving | full face: fade (ms), largest step | folded face: fade (ms), largest step |
| --- | --- | --- | --- | --- |
| v11.1.1 | 0 | 1 | 202 to 269, 0.1 to 0.34 | 202 to 269, 0.1 to 0.34 |
| this patch | 0 | 1 | 141 to 234, 0.14 to 0.2 | 141 to 234, 0.14 to 0.2 |

**`keyed`** (a word replaced by a new element every 100 ms for 1.5 s, folded at rest)

| tree | lowest | frames under 0.5 | dips under 0.5 | largest fall in one frame |
| --- | --- | --- | --- | --- |
| v11.1.1 | 1 | 0 of 101 | 0 | 0 |
| this patch | 1 | 0 of 101 | 0 | 0 |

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
| 10 ms | 16 to 20 | 261 to 274 | 297 to 317 | 297 to 334 |
| 14 ms | 19 to 21 | 263 to 279 | 299 to 335 | 299 to 335 |
| 20 ms | 24 to 26 | 271 to 292 | 311 to 343 | 315 to 348 |
| 31 ms | 36 to 37 | 292 to 300 | 357 to 382 | 357 to 382 |
| nothing | 17 | 266 to 275 | 290 to 292 | 292 to 307 |

**`exit`, `exitreduced`, `exitlong`** (each surface opened, left 1.6 s and closed from a task, three times)

| tree | cell | surface | its clock (ms) | the close to `role="dialog"` gone (ms) | past its clock (ms) | frames (ms) | largest opacity step |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 80 ms frames | Dialog | 180 | 883 to 895 | 703 to 715 | 80 to 81 | 0.1 |
| v11.1.1 | 80 ms frames | Sheet (right, no detents) | 250 | 1304 to 1309 | 1054 to 1059 | 81 | 0 |
| v11.1.1 | 80 ms frames, reduced motion | Dialog | 180 | 890 to 892 | 710 to 712 | 80 to 81 | 0.1 |
| v11.1.1 | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 1063 to 1070 | 863 to 870 | 81 to 82 | 0.1 |
| v11.1.1 | one 80 ms frame | Dialog | 180 | 270 to 272 | 90 to 92 | 16 to 17 | 0.1 to 0.11 |
| v11.1.1 | one 80 ms frame | Sheet (right, no detents) | 250 | 335 to 340 | 85 to 90 | 16 to 17 | 0 |
| this patch | 80 ms frames | Dialog | 180 | 324 to 326 | 144 to 146 | 80 to 81 | 0.49 |
| this patch | 80 ms frames | Sheet (right, no detents) | 250 | 404 to 410 | 154 to 160 | 80 to 81 | 0 |
| this patch | 80 ms frames, reduced motion | Dialog | 180 | 327 to 338 | 147 to 158 | 80 to 83 | 0.49 to 0.5 |
| this patch | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 341 to 415 | 141 to 215 | 81 to 84 | 0.45 |
| this patch | one 80 ms frame | Dialog | 180 | 256 to 266 | 76 to 86 | 16 to 17 | 0.1 to 0.11 |
| this patch | one 80 ms frame | Sheet (right, no detents) | 250 | 323 to 347 | 73 to 97 | 17 | 0 |

**`ticker`, `badge`, `rest`** (folded at rest, per frame)

| tree | a word rewritten every 100 ms | every 1000 ms | a count beside a glyph: the glyph | a glyph that rests at 0.8, added |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 0.8 |
| this patch | stays at 1 | stays at 1 | stays at 1 | first frame 0.104, lowest 0.104, largest rise 0.099, largest fall 0 |

**this round's cells** (folded at rest, per frame)

| tree | `hoverfade`: a glyph at 0.8 with its own opacity transition | `moved`: the moved word / the other | `swapglyph`: the glyph on show | its frames under 0.5 |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 0.8 | stays at 1 / stays at 1 | stays at 1 | 0 of 89 |
| this patch | first frame 0.141, lowest 0.141, largest rise 0.095, largest fall 0 | stays at 1 / stays at 1 | stays at 1 | 0 of 89 |

**`inframe`** (an open reversed by Escape inside the frame the scalar passes 0.35)

| tree | the plate's width step in each frame from the reversal's (px) | frames (ms) |
| --- | --- | --- |
| v11.1.1 | 77.34, 0, 51.24, -5.95, -37.75, -44 | 12 to 46 |
| this patch | 93.21, 46.75, 14.71, -9.92, -17.59, -41.83 | 10 to 46 |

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
| overflow's patch | 1 | yes | auto | 0 | 0 | 0 | 0.78 |
| overflow's patch | 2 | yes | auto | 0 | 0 | 0 | 1.78 |
| overflow's patch | 3 | yes | auto | 0 | 0 | 0 | 2.78 |
| overflow's patch | 4 | yes | auto | 0 | 0 | 0 | 3.78 |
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
| v11.1.1 | open | 0.3 to 0.82 (1 of 6 over 0.4) | 0.09 to 0.33 | 0.12 to 0.33 | 0.62 to 0.7 | 18 to 43 | 583 to 599 |
| v11.1.1 | close | 0.29 to 0.37 (0 of 6 over 0.4) | 0.11 to 0.15 | 0.12 to 0.15 | 0.66 to 0.71 | 33 to 49 | 608 to 626 |
| this patch | open | 0.24 to 0.26 (0 of 6 over 0.4) | 0.03 to 0.06 | 0.13 to 0.14 | 0 to 0.07 | 19 to 27 | 316 to 322 |
| this patch | close | 0.23 to 0.25 (0 of 6 over 0.4) | 0.05 to 0.06 | 0.13 to 0.14 | 0.01 to 0.07 | 33 to 48 | 330 to 348 |

long: an 80 ms task inside the arming task

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.29 to 0.35 (0 of 3 over 0.4) | 0.1 to 0.13 | 0.12 to 0.15 | 0.64 to 0.7 | 93 to 103 | 663 to 667 |
| v11.1.1 | close | 0.29 to 0.33 (0 of 3 over 0.4) | 0.11 to 0.13 | 0.12 to 0.14 | 0.64 to 0.71 | 113 to 136 | 691 to 706 |
| this patch | open | 0.2 to 0.25 (0 of 3 over 0.4) | 0.11 | 0.12 to 0.14 | 0 to 0.07 | 96 to 125 | 382 to 399 |
| this patch | close | 0.22 to 0.24 (0 of 3 over 0.4) | 0.11 | 0.12 to 0.13 | 0.05 to 0.07 | 112 to 128 | 409 to 411 |

long: an 80 ms task in the morph's second frame

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.97 to 1 (3 of 3 over 0.4) | 0.11 to 0.12 | 0.63 to 0.65 | 0.39 to 0.43 | 93 to 95 | 582 to 584 |
| v11.1.1 | close | 0.63 to 0.64 (3 of 3 over 0.4) | 0.12 to 0.15 | 0.63 to 0.64 | 0.43 to 0.49 | 94 to 96 | 608 to 630 |
| this patch | open | 0.21 to 0.24 (0 of 3 over 0.4) | 0.03 to 0.06 | 0.12 to 0.13 | 0 to 0.04 | 93 to 95 | 402 to 407 |
| this patch | close | 0.23 (0 of 3 over 0.4) | 0.06 | 0.13 | 0.03 to 0.08 | 94 to 95 | 412 to 431 |

reverse

| tree | reversal | the plate's width step in each frame after it (px) | largest face step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | an open, by Escape at 0.35 | 70.22, 47.97, -3.1, -21.16, -25.17 | 0.439 |
| v11.1.1 | a close, by a press on the seal at 0.35 | -94.84, -36.88, 7.8, 31.49, 47.91 | 0.436 |
| this patch | an open, by Escape at 0.35 | 69.64, 38.4, -6.77, -22.31, -41.35 | 0.247 |
| this patch | a close, by a press on the seal at 0.35 | -77.61, -35.3, 5.84, 35.65, 56.1 | 0.244 |

insert, at rest: what the folded summary paints after a change (opacity)

| tree | node added: the text beside it | node added: the node | node removed: the text that stayed | text changed | filled after empty |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 |
| this patch | stays at 1 | first frame 0.153, full after 200 ms, largest rise 0.134 | stays at 1 | stays at 1 | first frame 0.153, full after 200 ms, largest rise 0.127 |

insert, the rest

| tree | node added, then an open 60 ms later: the node | a node with its own entrance (a scale): the node / the text beside it | a node that fades itself in: the node / the text beside it |
| --- | --- | --- | --- |
| v11.1.1 | first frame 1, largest rise 0, largest fall 0.14 | stays at 1 / stays at 1 | first frame 0, full after 216 ms, largest rise 0.145 / stays at 1 |
| this patch | first frame 0.145, largest rise 0.135, largest fall 0.24 | stays at 1 / stays at 1 | first frame 0, full after 233 ms, largest rise 0.137 / stays at 1 |

