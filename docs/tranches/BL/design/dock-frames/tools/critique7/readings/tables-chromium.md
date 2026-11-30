## chromium

**`cpu` (Chromium's 4x CPU throttle; WebKit as the machine was), 6 opens and 6 closes**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.27 to 0.51 | 0.509 (read in frame 3: 7.7 ms) | 0.08 to 0.2 | 0.19 to 0.51 |
| v11.1.1 | close | 0.37 to 0.88 | 0.691 (read in frame 3: 10.3 ms); 0.592 (read in frame 3: 9.5 ms); 0.876 (read in frame 3: 8.5 ms); 0.643 (read in frame 3: 7.9 ms); 0.876 (read in frame 3: 18 ms) | 0.12 to 0.38 | 0.31 to 0.88 |
| this patch | open | 0.13 to 0.22 | none | 0 to 0.01 | 0 to 0.01 |
| this patch | close | 0.13 to 0.17 | none | 0 | 0 to 0.01 |

**`long`, an 80 ms task in the arming task**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 3: 9.3 ms); 1 (read in frame 3: 6.8 ms); 1 (read in frame 3: 8.3 ms) | 0.56 to 0.6 | 1 |
| v11.1.1 | close | 0.88 | 0.876 (read in frame 3: 15 ms); 0.876 (read in frame 3: 4.7 ms); 0.876 (read in frame 3: 4.8 ms) | 0.58 to 0.63 | 0.88 |
| this patch | open | 0.29 to 0.37 | none | 0.16 to 0.2 | 0.29 to 0.37 |
| this patch | close | 0.29 to 0.33 | none | 0.16 to 0.18 | 0.29 to 0.33 |

**`long`, an 80 ms task in the morph's second frame**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 4: 5.1 ms); 1 (read in frame 4: 7.4 ms); 1 (read in frame 4: 15.5 ms) | 0.05 to 0.08 | 0.12 to 0.19 |
| v11.1.1 | close | 0.72 to 0.79 | 0.743 (read in frame 4: 6.4 ms); 0.785 (read in frame 4: 13.9 ms); 0.717 (read in frame 4: 7.9 ms) | 0.05 to 0.06 | 0.12 to 0.16 |
| this patch | open | 0.37 to 0.46 | 0.455 (read in frame 4: 7.1 ms); 0.441 (read in frame 4: 9.9 ms) | 0.01 to 0.04 | 0.02 to 0.08 |
| this patch | close | 0.34 to 0.37 | none | 0 to 0.01 | 0 to 0.01 |

**`stale`, an 80 ms task in the arming task: on a fresh page and twice after a stretch at 80 ms frames and 1.2 s of rest**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 3: 15.8 ms, the one before 73.7 ms); 1 (read in frame 3: 8.7 ms, the one before 78.6 ms); 1 (read in frame 3: 9.4 ms, the one before 77.9 ms) | 0.56 to 0.59 | 1 |
| v11.1.1 | close | 0.88 | 0.876 (read in frame 3: 8 ms, the one before 80.1 ms); 0.876 (read in frame 3: 8.2 ms, the one before 83 ms); 0.876 (read in frame 3: 7.8 ms, the one before 77.9 ms) | 0.58 to 0.62 | 0.88 |
| this patch | open | 0.29 to 0.31 | none | 0.16 to 0.17 | 0.29 to 0.31 |
| this patch | close | 0.29 | none | 0.16 | 0.29 |

**`stale`, an 80 ms task in the first frame: on a fresh page and twice after a stretch at 80 ms frames and 1.2 s of rest**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 3: 7.7 ms, the one before 79.8 ms); 1 (read in frame 3: 7.2 ms, the one before 80.1 ms); 1 (read in frame 3: 10.1 ms, the one before 80.1 ms) | 0.6 | 1 |
| v11.1.1 | close | 0.88 | 0.876 (read in frame 3: 9.3 ms, the one before 80.5 ms); 0.876 (read in frame 3: 6.3 ms, the one before 87.8 ms); 0.876 (read in frame 3: 8.4 ms, the one before 81.5 ms) | 0.6 to 0.64 | 0.88 |
| this patch | open | 0.29 to 0.36 | none | 0.16 to 0.2 | 0.29 to 0.36 |
| this patch | close | 0.29 | none | 0.16 | 0.29 |

**`stale`, an 80 ms task in the second frame: on a fresh page and twice after a stretch at 80 ms frames and 1.2 s of rest**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 4: 7.9 ms, the one before 74 ms); 1 (read in frame 4: 5.3 ms, the one before 78 ms); 1 (read in frame 4: 13.4 ms, the one before 73.8 ms) | 0.05 to 0.06 | 0.12 to 0.15 |
| v11.1.1 | close | 0.74 to 0.77 | 0.772 (read in frame 4: 6.7 ms, the one before 82.8 ms); 0.74 (read in frame 4: 7.8 ms, the one before 86.6 ms); 0.745 (read in frame 4: 8.3 ms, the one before 85.7 ms) | 0.05 | 0.12 to 0.14 |
| this patch | open | 0.33 to 0.4 | 0.402 (read in frame 4: 6.6 ms, the one before 79.1 ms) | 0 to 0.02 | 0 to 0.03 |
| this patch | close | 0.29 to 0.4 | 0.402 (read in frame 4: 7.1 ms, the one before 82.9 ms) | 0 to 0.02 | 0 to 0.03 |

**`mid`, an 80 ms task in the morph's fourth frame (Chromium's frames held near 60 Hz), 3 opens and 3 closes**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.46 to 0.51 | 0.455 (read in frame 6: 20.8 ms, the one before 96.1 ms); 0.511 (read in frame 6: 21.5 ms, the one before 94.5 ms); 0.472 (read in frame 6: 15.4 ms, the one before 96.6 ms) | 0.09 to 0.15 | 0.22 to 0.38 |
| v11.1.1 | close | 0.47 to 0.49 | 0.487 (read in frame 4: 13.9 ms, the one before 23.5 ms); 0.472 (read in frame 6: 13.6 ms, the one before 104.1 ms); 0.486 (read in frame 4: 13.2 ms, the one before 23.6 ms) | 0.15 to 0.17 | 0.38 to 0.43 |
| this patch | open | 0.39 to 0.49 | 0.492 (read in frame 6: 17.3 ms, the one before 98.6 ms); 0.494 (read in frame 6: 14.6 ms, the one before 102.5 ms) | 0.01 to 0.03 | 0.02 to 0.06 |
| this patch | close | 0.49 | 0.493 (read in frame 6: 17.5 ms, the one before 96.9 ms); 0.486 (read in frame 6: 14.6 ms, the one before 99.1 ms); 0.489 (read in frame 6: 14.7 ms, the one before 96.2 ms) | 0.02 to 0.03 | 0.04 to 0.05 |

**`middrop`, the same, with 20 ms more in the second frame (Chromium's frames held near 60 Hz), 3 opens and 3 closes**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.63 to 0.76 | 0.632 (read in frame 4: 20.7 ms, the one before 30.8 ms); 0.756 (read in frame 4: 13.9 ms, the one before 37.2 ms); 0.755 (read in frame 4: 14.5 ms, the one before 37.1 ms) | 0.14 to 0.16 | 0.36 to 0.39 |
| v11.1.1 | close | 0.51 to 0.52 | 0.521 (read in frame 4: 18.3 ms, the one before 38.4 ms); 0.511 (read in frame 4: 14 ms, the one before 41.5 ms); 0.505 (read in frame 4: 16 ms, the one before 37.4 ms) | 0.14 to 0.15 | 0.35 to 0.37 |
| this patch | open | 0.37 to 0.44 | 0.437 (read in frame 4: 14.7 ms, the one before 36.1 ms) | 0.01 to 0.04 | 0.01 to 0.07 |
| this patch | close | 0.4 to 0.42 | 0.412 (read in frame 4: 14.6 ms, the one before 36.9 ms); 0.42 (read in frame 4: 14.1 ms, the one before 37.3 ms) | 0.01 to 0.03 | 0.03 to 0.05 |

**`quarter`** (the close 20 ms after an open that ran at 80 ms frames landed, or 400 ms after, or on a fresh page; an 80 ms task in the close's arming task or its first frame)

| tree | the task in | placement | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | the arming task | fresh page | 0.19 | none | 0.05 | 0.12 |
| v11.1.1 | the arming task | 20 ms after | 0.17 to 0.28 | none | 0.05 to 0.11 | 0.12 to 0.28 |
| v11.1.1 | the arming task | 400 ms after | 0.17 to 0.21 | none | 0.05 to 0.06 | 0.13 to 0.14 |
| v11.1.1 | the first frame | fresh page | 0.88 | 0.876 (read in frame 2: 8.1 ms, the one before 79.1 ms) | 0.59 | 0.88 |
| v11.1.1 | the first frame | 20 ms after | 0.88 | 0.876 (read in frame 2: 6.3 ms, the one before 86.9 ms); 0.876 (read in frame 2: 5.6 ms, the one before 81.3 ms) | 0.61 to 0.64 | 0.88 |
| v11.1.1 | the first frame | 400 ms after | 0.88 | 0.876 (read in frame 2: 5.1 ms, the one before 87.8 ms); 0.876 (read in frame 2: 7.8 ms, the one before 85.5 ms) | 0.63 to 0.64 | 0.88 |
| this patch | the arming task | fresh page | 0.29 | none | 0.16 | 0.29 |
| this patch | the arming task | 20 ms after | 0.29 | none | 0.16 | 0.29 |
| this patch | the arming task | 400 ms after | 0.29 | none | 0.16 | 0.29 |
| this patch | the first frame | fresh page | 0.29 | none | 0.16 | 0.29 |
| this patch | the first frame | 20 ms after | 0.29 | none | 0.16 | 0.29 |
| this patch | the first frame | 400 ms after | 0.29 | none | 0.16 | 0.29 |

**`quarterexit`** (a Sheet closed 20 ms after a Dialog over it left a page painting every 80 ms, or 400 ms after, or on a fresh page)

| tree | the hold | fresh page: largest step (px) | 20 ms after | 400 ms after | first three frames' largest step (px), all placements |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | an 80 ms close task | 19 | 15.6 to 19 | 16.2 to 17.8 | 6.7 to 19 |
| v11.1.1 | its first frame held 80 ms | 19 | 19 to 21.6 | 19 | 19 to 21.6 |
| this patch | an 80 ms close task | 17.1 | 16.5 to 16.6 | 17.3 to 17.4 | 7.4 to 14.6 |
| this patch | its first frame held 80 ms | 41.1 | 41.1 | 41.1 | 41.1 |

**`stalexit`** (the exit's second frame held 80 ms; fresh page, then after the surface opened at 80 ms frames and 1 s of rest)

| tree | surface | fresh page: largest step in one frame | after a slow stretch: largest step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | Dialog (opacity) | 0.071, 0.071 | 0.071, 0.071 |
| v11.1.1 | Sheet (right, no detents) | 19, 19 px | 20.5, 19 px |
| this patch | Dialog (opacity) | 0.156, 0.156 | 0.156, 0.156 |
| this patch | Sheet (right, no detents) | 41.1, 41.1 px | 41.1, 41.1 px |

**`steady`** (3 opens and 3 closes per rate, each after a rest; the time until the plate is within 0.5 px of its end)

| frame callback busy for | median frame, v11.1.1 / this patch (ms) | v11.1.1: the plate lands (ms) | this patch (ms) | this patch past v11.1.1's latest, in its median frames | this patch: `data-morphing` lasts (ms) |
| --- | --- | --- | --- | --- | --- |
| 10 ms | 12.4 to 13.4 / 10.6 to 13.2 | 254 to 274 | 282 to 296 | 1.7 | 289 to 296 |
| 14 ms | 15 to 15.8 / 14.9 to 15.9 | 264 to 281 | 283 to 303 | 1.5 | 290 to 303 |
| 20 ms | 21.6 to 23.2 / 21.7 to 22.4 | 270 to 293 | 304 to 312 | 0.9 | 304 to 312 |
| 31 ms | 32.5 to 35.1 / 31.9 to 33.4 | 298 to 308 | 325 to 330 | 0.7 | 325 to 330 |
| nothing | 8.2 to 8.3 / 7.6 to 7.8 | 254 to 259 | 271 to 274 | 1.9 | 277 to 281 |

**`exit`, `exitreduced`, `exitlong`** (each surface opened, left 1.6 s and closed from a task, three times)

| tree | cell | surface | its clock (ms) | the exit's last frame after the close (ms) | `role="dialog"` gone after the close (ms) | gone past its clock, in the page's frames | frames (ms) | largest opacity step |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 80 ms frames | Dialog | 180 | 863 to 868 | 863 to 868 | 8.5 to 8.8 | 78.4 to 80.6 | 0.1 |
| v11.1.1 | 80 ms frames | Sheet (right, no detents) | 250 | 1256 to 1261 | 1256 to 1261 | 12.6 to 12.9 | 78.6 to 80.1 | 0 |
| v11.1.1 | 80 ms frames, reduced motion | Dialog | 180 | 861 to 864 | 861 to 864 | 8.5 to 8.6 | 79 to 80.5 | 0.1 |
| v11.1.1 | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | -7 to -5 | 1023 to 1026 | 10.3 | 79.9 to 80 | 0.1 |
| v11.1.1 | one 80 ms frame | Dialog | 180 | 240 to 245 | 240 to 245 | 7.6 to 8.4 | 7.8 to 7.9 | 0.08 |
| v11.1.1 | one 80 ms frame | Sheet (right, no detents) | 250 | 303 to 313 | 303 to 313 | 6.8 to 7.9 | 7.8 to 8 | 0 |
| this patch | 80 ms frames | Dialog | 180 | 471 to 472 | 471 to 472 | 3.6 to 3.7 | 79.5 to 81.1 | 0.21 |
| this patch | 80 ms frames | Sheet (right, no detents) | 250 | 629 to 633 | 629 to 633 | 4.7 to 4.8 | 79.6 to 81.5 | 0 |
| this patch | 80 ms frames, reduced motion | Dialog | 180 | 469 to 475 | 469 to 475 | 3.6 to 3.8 | 77.9 to 80.1 | 0.21 |
| this patch | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | -8 to -1 | 469 to 472 | 3.3 to 3.4 | 78.3 to 81.1 | 0.19 |
| this patch | one 80 ms frame | Dialog | 180 | 223 to 227 | 223 to 227 | 5.5 to 5.7 | 7.7 to 8.5 | 0.17 |
| this patch | one 80 ms frame | Sheet (right, no detents) | 250 | 293 to 298 | 293 to 298 | 4.7 to 5.7 | 7.9 to 9.2 | 0 |
| the shipping stack | 80 ms frames | Dialog | 180 | 550 to 555 | 550 to 555 | 4.6 to 4.7 | 79.3 to 81.3 | 0.21 |
| the shipping stack | 80 ms frames | Sheet (right, no detents) | 250 | 707 to 711 | 707 to 711 | 5.7 to 5.8 | 79.8 to 81 | 0 |
| the shipping stack | 80 ms frames, reduced motion | Dialog | 180 | 553 to 556 | 553 to 556 | 4.7 | 79.7 to 80.4 | 0.21 |
| the shipping stack | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | -6 to -3 | 549 to 557 | 4.3 to 4.5 | 79.4 to 81.7 | 0.19 |
| the shipping stack | one 80 ms frame | Dialog | 180 | 235 to 243 | 235 to 243 | 6.9 to 8.1 | 7.8 to 8.4 | 0.17 |
| the shipping stack | one 80 ms frame | Sheet (right, no detents) | 250 | 306 to 310 | 306 to 310 | 7.2 to 7.4 | 7.7 to 8.1 | 0 |

**`keyed`** (a word replaced by a new element every 100 ms for 1.5 s, folded at rest)

| tree | lowest | frames under 0.5 | dips under 0.5 | largest fall in one frame |
| --- | --- | --- | --- | --- |
| v11.1.1 | 1 | 0 of 220 | 0 | 0 |
| this patch | 1 | 0 of 216 | 0 | 0 |

**`ticker`, `badge`, `rest`** (folded at rest, per frame)

| tree | a word rewritten every 100 ms | every 1000 ms | a count beside a glyph: the glyph | a glyph that rests at 0.8, added |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 0.8 |
| this patch | stays at 1 | stays at 1 | stays at 1 | first frame 0, lowest 0, largest rise 0.054, largest fall 0 |

**`hoverfade`, `moved`, `swapglyph`** (folded at rest, per frame)

| tree | a glyph at 0.8 with its own opacity transition | the moved word / the other | the swapped glyph on show | its frames under 0.5 |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 0.8 | stays at 1 / stays at 1 | stays at 1 | 0 of 194 |
| this patch | first frame 0, lowest 0, largest rise 0.082, largest fall 0 | stays at 1 / stays at 1 | stays at 1 | 0 of 191 |

**`pulse`, `bloom`** (a dot added beside the folded summary, per frame)

| tree | a dot with an endless pulse of its own | a dot that blooms in by its own animation, once |
| --- | --- | --- |
| v11.1.1 | stays at 1 | first frame 0.049, lowest 0.049, largest rise 0.074, largest fall 0 |
| this patch | first frame 0.079, lowest 0.079, largest rise 0.061, largest fall 0 | first frame 0.046, lowest 0.046, largest rise 0.073, largest fall 0 |

**`rm`** (reduced motion, 3 opens and 3 closes)

| tree | frames with `data-morphing` | plate frames moving | full face: fade (ms), largest step | folded face: fade (ms), largest step |
| --- | --- | --- | --- | --- |
| v11.1.1 | 0 | 1 | 202 to 207, 0.05 | 202 to 207, 0.05 |
| this patch | 0 | 1 | 140 to 147, 0.07 to 0.1 | 140 to 147, 0.07 to 0.1 |

**`inframe`** (an open reversed by Escape inside the frame the scalar passes 0.35)

| tree | the plate's width step in each frame from the reversal's (px) | frames (ms) |
| --- | --- | --- |
| v11.1.1 | 49.93, 0, 53.48, 4.97, -7.41, -15.48 | 6.4 to 11.4 |
| this patch | 43.36, 34.88, 19.55, 4.55, -1.24, -8.44 | 5.4 to 8.8 |

**`reverse`** (a reversal from a task at 0.35)

| tree | reversal | the plate's width step in each frame from the reversal (px) | largest face step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | an open, by Escape at 0.35 | 33.32, 47.41, 49.04, 2.74, -4.84 | 0.504 |
| v11.1.1 | a close, by a press on the seal at 0.35 | -52.59, -24.73, -53.02, -4.65, 1.36 | 0.511 |
| this patch | an open, by Escape at 0.35 | 41.94, 55.41, 19.87, 27.14, 5.51 | 0.165 |
| this patch | a close, by a press on the seal at 0.35 | -43.53, -46.65, -26.65, -19.64, -6.78 | 0.126 |

**`squeeze`** (three-seat docks narrowed below the width each asks; the end seat focused by key)

| tree | narrower by | fits | run's overflow | the run scrolls by (px) | seats past its port (px) | the end seat focused by key: run moved (px) | its ring cut (px) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 0 | yes | auto | 4 | 4 | -4 | 0 |
| v11.1.1 | 1 | yes | auto | 5 | 5 | -5 | 0 |
| v11.1.1 | 2 | yes | auto | 6 | 6 | -6 | 0 |
| v11.1.1 | 3 | yes | auto | 7 | 7 | -7 | 0 |
| v11.1.1 | 4 | yes | auto | 8 | 8 | -8 | 0 |
| v11.1.1 | 8 | no | auto | 12 | 12 | -12 | 0 |
| this patch | 0 | yes | visible | 0 | 0 | 0 | 0 |
| this patch | 1 | yes | visible | 0 | 1 | 0 | 0 |
| this patch | 2 | yes | visible | 0 | 2 | 0 | 0 |
| this patch | 3 | yes | visible | 0 | 3 | 0 | 0 |
| this patch | 4 | yes | visible | 0 | 4 | 0 | 0 |
| this patch | 8 | no | auto | 12 | 12 | -12 | 0 |
| the shipping stack | 0 | yes | visible | 0 | 0 | 0 | 0 |
| the shipping stack | 1 | yes | visible | 0 | 0 | 0 | 0 |
| the shipping stack | 2 | yes | visible | 0 | 0 | 0 | 0 |
| the shipping stack | 3 | yes | visible | 0 | 0 | 0 | 0 |
| the shipping stack | 4 | yes | visible | 0 | 0 | 0 | 0 |
| the shipping stack | 8 | yes | visible | 0 | 4 | 0 | 0 |

**`exitsteady`** (each surface opened, left 1.6 s and closed from a task, three times per lane; a lane's frame callback busy for the ms shown)

| tree | lane | surface | median frame (ms) | its clock (ms) | the exit's last frame after the close (ms) | past its clock, in the page's frames | `role="dialog"` gone after the close (ms) | past its clock, in the page's frames | largest opacity step |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 31 ms | Dialog | 32.5 to 35.5 | 180 | 352 to 354 | 4.91 to 5.28 | 352 to 354 | 4.91 to 5.28 | 0.1 |
| v11.1.1 | 31 ms | Sheet (right, no detents) | 30.1 to 31.9 | 250 | 506 to 515 | 8.01 to 8.67 | 506 to 515 | 8.01 to 8.67 | 0 |
| v11.1.1 | 20 ms | Dialog | 21.3 to 22.5 | 180 | 227 to 248 | 2.1 to 3.19 | 227 to 248 | 2.1 to 3.19 | 0.1 to 0.11 |
| v11.1.1 | 20 ms | Sheet (right, no detents) | 20.8 to 22.1 | 250 | 329 to 335 | 3.72 to 3.96 | 329 to 335 | 3.72 to 3.96 | 0 |
| v11.1.1 | 14 ms | Dialog | 14.8 to 15.8 | 180 | 189 to 201 | 0.56 to 1.4 | 189 to 201 | 0.56 to 1.4 | 0.1 to 0.11 |
| v11.1.1 | 14 ms | Sheet (right, no detents) | 14.7 to 15.7 | 250 | 252 to 265 | 0.13 to 1.01 | 252 to 265 | 0.13 to 1.01 | 0 |
| v11.1.1 | 0 ms | Dialog | 7.7 to 8.1 | 180 | 183 to 187 | 0.35 to 0.87 | 183 to 187 | 0.35 to 0.87 | 0.06 to 0.07 |
| v11.1.1 | 0 ms | Sheet (right, no detents) | 8 to 8.2 | 250 | 248 to 255 | -0.24 to 0.65 | 248 to 255 | -0.24 to 0.65 | 0 |
| this patch | 31 ms | Dialog | 31.3 to 32.5 | 180 | 188 to 191 | 0.26 to 0.34 | 188 to 191 | 0.26 to 0.34 | 0.19 to 0.21 |
| this patch | 31 ms | Sheet (right, no detents) | 32.1 to 33.8 | 250 | 282 to 287 | 0.96 to 1.12 | 282 to 287 | 0.96 to 1.12 | 0 |
| this patch | 20 ms | Dialog | 21.5 to 22.5 | 180 | 182 to 191 | 0.09 to 0.52 | 182 to 191 | 0.09 to 0.52 | 0.15 |
| this patch | 20 ms | Sheet (right, no detents) | 20.7 to 21.9 | 250 | 252 to 267 | 0.1 to 0.77 | 252 to 267 | 0.1 to 0.77 | 0 |
| this patch | 14 ms | Dialog | 15.7 to 16.2 | 180 | 182 to 193 | 0.15 to 0.82 | 182 to 193 | 0.15 to 0.82 | 0.1 to 0.12 |
| this patch | 14 ms | Sheet (right, no detents) | 14.8 to 16.8 | 250 | 252 to 264 | 0.15 to 0.97 | 252 to 264 | 0.15 to 0.97 | 0 |
| this patch | 0 ms | Dialog | 8.2 to 9.3 | 180 | 186 | 0.59 to 0.78 | 186 | 0.59 to 0.78 | 0.06 to 0.09 |
| this patch | 0 ms | Sheet (right, no detents) | 7.9 to 8 | 250 | 252 to 257 | 0.25 to 0.92 | 252 to 257 | 0.25 to 0.92 | 0 |
| the shipping stack | 31 ms | Dialog | 29.9 to 32.3 | 180 | 222 to 250 | 1.28 to 2.3 | 222 to 250 | 1.28 to 2.3 | 0.19 to 0.21 |
| the shipping stack | 31 ms | Sheet (right, no detents) | 30.3 to 33 | 250 | 287 to 317 | 1.13 to 2.07 | 287 to 317 | 1.13 to 2.07 | 0 |
| the shipping stack | 20 ms | Dialog | 21.4 to 22 | 180 | 204 to 208 | 1.12 to 1.27 | 204 to 224 | 1.12 to 2.02 | 0.15 to 0.17 |
| the shipping stack | 20 ms | Sheet (right, no detents) | 21.8 to 22.9 | 250 | 270 to 291 | 0.88 to 1.9 | 270 to 291 | 0.88 to 1.9 | 0 |
| the shipping stack | 14 ms | Dialog | 14.7 to 15.7 | 180 | 203 to 206 | 1.46 to 1.66 | 203 to 206 | 1.46 to 1.66 | 0.11 to 0.13 |
| the shipping stack | 14 ms | Sheet (right, no detents) | 14.9 to 15.1 | 250 | 264 to 269 | 0.97 to 1.27 | 264 to 269 | 0.97 to 1.27 | 0 |
| the shipping stack | 0 ms | Dialog | 7.9 to 8.2 | 180 | 189 to 194 | 1.13 to 1.65 | 189 to 194 | 1.13 to 1.65 | 0.07 to 0.09 |
| the shipping stack | 0 ms | Sheet (right, no detents) | 7.8 to 8 | 250 | 262 to 269 | 1.46 to 2.47 | 262 to 269 | 1.46 to 2.47 | 0 |

