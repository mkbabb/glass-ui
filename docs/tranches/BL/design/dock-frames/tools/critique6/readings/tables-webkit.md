## webkit

**`cpu` (WebKit has no CPU throttle: the machine as it was), 6 opens and 6 closes**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.33 to 0.37 | none | 0.09 to 0.12 | 0.23 to 0.31 |
| v11.1.1 | close | 0.33 to 0.37 | none | 0.05 to 0.11 | 0.12 to 0.27 |
| this patch | open | 0.25 to 0.27 | none | 0.03 to 0.06 | 0.05 to 0.11 |
| this patch | close | 0.24 to 0.28 | none | 0.01 to 0.05 | 0.01 to 0.08 |

**`long`, an 80 ms task in the arming task**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.33 to 0.39 | none | 0.05 to 0.08 | 0.12 to 0.19 |
| v11.1.1 | close | 0.35 | none | 0.05 to 0.06 | 0.12 to 0.16 |
| this patch | open | 0.29 | none | 0.16 | 0.29 |
| this patch | close | 0.29 | none | 0.16 | 0.29 |

**`long`, an 80 ms task in the morph's second frame**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 4: 13 ms); 1 (read in frame 4: 12 ms); 1 (read in frame 4: 13 ms) | 0.09 to 0.11 | 0.21 to 0.27 |
| v11.1.1 | close | 0.72 to 0.74 | 0.736 (read in frame 4: 10 ms); 0.736 (read in frame 4: 8 ms); 0.719 (read in frame 4: 15 ms) | 0.06 | 0.14 to 0.16 |
| this patch | open | 0.42 to 0.44 | 0.436 (read in frame 4: 10 ms); 0.436 (read in frame 4: 11 ms); 0.422 (read in frame 4: 11 ms) | 0.03 to 0.04 | 0.05 to 0.07 |
| this patch | close | 0.41 to 0.44 | 0.436 (read in frame 4: 9 ms); 0.407 (read in frame 4: 7 ms); 0.442 (read in frame 4: 9 ms) | 0.02 to 0.04 | 0.04 to 0.07 |

**`stale`, an 80 ms task in the arming task: on a fresh page and twice after a stretch at 80 ms frames and 1.2 s of rest**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.33 | none | 0.05 to 0.1 | 0.12 to 0.25 |
| v11.1.1 | close | 0.27 to 0.37 | none | 0.07 | 0.17 |
| this patch | open | 0.29 | none | 0.16 | 0.29 |
| this patch | close | 0.29 | none | 0.16 | 0.29 |

**`stale`, an 80 ms task in the first frame: on a fresh page and twice after a stretch at 80 ms frames and 1.2 s of rest**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 3: 10 ms, the one before 88 ms); 1 (read in frame 3: 6 ms, the one before 83 ms); 1 (read in frame 3: 7 ms, the one before 83 ms) | 0.62 to 0.65 | 1 |
| v11.1.1 | close | 0.88 | 0.876 (read in frame 3: 13 ms, the one before 89 ms); 0.876 (read in frame 3: 8 ms, the one before 91 ms); 0.876 (read in frame 3: 13 ms, the one before 90 ms) | 0.65 to 0.66 | 0.88 |
| this patch | open | 0.29 to 0.32 | none | 0.16 to 0.18 | 0.29 to 0.32 |
| this patch | close | 0.31 | none | 0.17 | 0.31 |

**`stale`, an 80 ms task in the second frame: on a fresh page and twice after a stretch at 80 ms frames and 1.2 s of rest**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 4: 11 ms, the one before 88 ms); 1 (read in frame 4: 15 ms, the one before 86 ms); 1 (read in frame 4: 18 ms, the one before 84 ms) | 0.06 to 0.1 | 0.16 to 0.25 |
| v11.1.1 | close | 0.66 to 0.74 | 0.736 (read in frame 4: 8 ms, the one before 87 ms); 0.664 (read in frame 4: 11 ms, the one before 90 ms); 0.701 (read in frame 4: 9 ms, the one before 88 ms) | 0.06 to 0.09 | 0.14 to 0.21 |
| this patch | open | 0.43 to 0.47 | 0.449 (read in frame 4: 10 ms, the one before 88 ms); 0.43 (read in frame 4: 19 ms, the one before 83 ms); 0.469 (read in frame 4: 16 ms, the one before 83 ms) | 0.03 to 0.07 | 0.06 to 0.12 |
| this patch | close | 0.39 to 0.41 | 0.415 (read in frame 4: 9 ms, the one before 87 ms); 0.407 (read in frame 4: 8 ms, the one before 87 ms) | 0.01 to 0.02 | 0.02 to 0.04 |

**`mid`, an 80 ms task in the morph's fourth frame, 3 opens and 3 closes**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.46 to 0.47 | 0.469 (read in frame 6: 12 ms, the one before 87 ms); 0.471 (read in frame 6: 10 ms, the one before 88 ms); 0.455 (read in frame 6: 12 ms, the one before 88 ms) | 0.08 to 0.11 | 0.19 to 0.27 |
| v11.1.1 | close | 0.46 to 0.53 | 0.534 (read in frame 6: 11 ms, the one before 88 ms); 0.471 (read in frame 6: 12 ms, the one before 88 ms); 0.458 (read in frame 6: 13 ms, the one before 87 ms) | 0.07 to 0.11 | 0.17 to 0.27 |
| this patch | open | 0.43 to 0.48 | 0.483 (read in frame 6: 14 ms, the one before 86 ms); 0.427 (read in frame 6: 16 ms, the one before 85 ms); 0.457 (read in frame 6: 15 ms, the one before 85 ms) | 0.03 to 0.06 | 0.06 to 0.11 |
| this patch | close | 0.44 to 0.5 | 0.496 (read in frame 6: 14 ms, the one before 86 ms); 0.442 (read in frame 6: 14 ms, the one before 86 ms); 0.494 (read in frame 6: 14 ms, the one before 85 ms) | 0.02 to 0.05 | 0.03 to 0.09 |

**`middrop`, the same, with 20 ms more in the second frame, 3 opens and 3 closes**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.55 to 0.61 | 0.615 (read in frame 4: 10 ms, the one before 30 ms); 0.554 (read in frame 4: 9 ms, the one before 27 ms); 0.589 (read in frame 4: 10 ms, the one before 29 ms) | 0.08 to 0.11 | 0.19 to 0.27 |
| v11.1.1 | close | 0.56 to 0.65 | 0.563 (read in frame 4: 12 ms, the one before 28 ms); 0.61 (read in frame 4: 10 ms, the one before 30 ms); 0.648 (read in frame 4: 13 ms, the one before 32 ms) | 0.06 to 0.08 | 0.16 to 0.19 |
| this patch | open | 0.39 to 0.44 | 0.427 (read in frame 6: 12 ms, the one before 86 ms); 0.442 (read in frame 6: 15 ms, the one before 85 ms) | 0.05 to 0.06 | 0.08 to 0.11 |
| this patch | close | 0.48 to 0.49 | 0.485 (read in frame 6: 3 ms, the one before 83 ms); 0.49 (read in frame 6: 3 ms, the one before 84 ms); 0.492 (read in frame 6: 4 ms, the one before 82 ms) | 0.02 | 0.03 to 0.04 |

**`quarter`** (the close 20 ms after an open that ran at 80 ms frames landed, or 400 ms after, or on a fresh page; an 80 ms task in the close's arming task or its first frame)

| tree | the task in | placement | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | the arming task | fresh page | 0.3 | none | 0.06 | 0.15 |
| v11.1.1 | the arming task | 20 ms after | 0.35 to 0.43 | 0.428 (read in frame 2: 17 ms, the one before 24 ms) | 0.14 to 0.17 | 0.35 to 0.43 |
| v11.1.1 | the arming task | 400 ms after | 0.37 to 0.39 | none | 0.15 | 0.37 to 0.39 |
| v11.1.1 | the first frame | fresh page | 0.88 | 0.876 (read in frame 2: 7 ms, the one before 89 ms) | 0.65 | 0.88 |
| v11.1.1 | the first frame | 20 ms after | 0.88 | 0.876 (read in frame 2: 18 ms, the one before 92 ms); 0.876 (read in frame 2: 16 ms, the one before 100 ms) | 0.67 to 0.71 | 0.88 |
| v11.1.1 | the first frame | 400 ms after | 0.88 | 0.876 (read in frame 2: 16 ms, the one before 104 ms); 0.876 (read in frame 2: 19 ms, the one before 95 ms) | 0.68 to 0.72 | 0.88 |
| this patch | the arming task | fresh page | 0.29 | none | 0.16 | 0.29 |
| this patch | the arming task | 20 ms after | 0.33 to 0.36 | none | 0.18 to 0.2 | 0.33 to 0.36 |
| this patch | the arming task | 400 ms after | 0.29 to 0.3 | none | 0.16 | 0.29 to 0.3 |
| this patch | the first frame | fresh page | 0.29 | none | 0.16 | 0.29 |
| this patch | the first frame | 20 ms after | 0.31 | none | 0.17 | 0.31 |
| this patch | the first frame | 400 ms after | 0.31 to 0.32 | none | 0.17 to 0.18 | 0.31 to 0.32 |

**`quarterexit`** (a Sheet closed 20 ms after a Dialog over it left a page painting every 80 ms, or 400 ms after, or on a fresh page)

| tree | the hold | fresh page: largest step (px) | 20 ms after | 400 ms after | first three frames' largest step (px), all placements |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | an 80 ms close task | 29.2 | 29.1 to 29.2 | 29.2 | 9.1 to 21.9 |
| v11.1.1 | its first frame held 80 ms | 29.3 | 29 to 29.3 | 29.1 to 29.2 | 19 to 22.1 |
| this patch | an 80 ms close task | 31.2 | 29.8 to 32.7 | 31.6 to 33.2 | 17.4 to 23.7 |
| this patch | its first frame held 80 ms | 43.7 | 41.6 to 41.9 | 41.9 to 42.3 | 41.6 to 43.7 |

**`stalexit`** (the exit's second frame held 80 ms; fresh page, then after the surface opened at 80 ms frames and 1 s of rest)

| tree | surface | fresh page: largest step in one frame | after a slow stretch: largest step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | Dialog (opacity) | 0.105, 0.106 | 0.105, 0.105 |
| v11.1.1 | Sheet (right, no detents) | 29, 29.2 px | 29.3, 29.2 px |
| this patch | Dialog (opacity) | 0.159, 0.159 | 0.158, 0.159 |
| this patch | Sheet (right, no detents) | 41.9, 41.9 px | 41.6, 41.9 px |

**`steady`** (3 opens and 3 closes per rate, each after a rest; the time until the plate is within 0.5 px of its end)

| frame callback busy for | median frame, v11.1.1 / this patch (ms) | v11.1.1: the plate lands (ms) | this patch (ms) | this patch past v11.1.1's latest, in its median frames | this patch: `data-morphing` lasts (ms) |
| --- | --- | --- | --- | --- | --- |
| 10 ms | 17 / 16 to 18 | 264 to 274 | 281 to 291 | 1.0 | 286 to 306 |
| 14 ms | 17 to 19 / 17 | 265 to 277 | 282 to 304 | 1.6 | 286 to 305 |
| 20 ms | 23 to 25 / 23 to 24 | 276 to 292 | 289 to 315 | 1.0 | 303 to 315 |
| 31 ms | 34 to 36 / 35 to 36 | 279 to 313 | 314 to 330 | 0.5 | 318 to 356 |
| nothing | 16 to 17 / 16 to 17 | 264 to 278 | 283 to 290 | 0.7 | 283 to 290 |

**`exit`, `exitreduced`, `exitlong`** (each surface opened, left 1.6 s and closed from a task, three times)

| tree | cell | surface | its clock (ms) | the exit's last frame after the close (ms) | `role="dialog"` gone after the close (ms) | gone past its clock, in the page's frames | frames (ms) | largest opacity step |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 80 ms frames | Dialog | 180 | 883 to 887 | 883 to 887 | 8.8 | 80 | 0.1 |
| v11.1.1 | 80 ms frames | Sheet (right, no detents) | 250 | 1291 to 1300 | 1291 to 1300 | 12.9 to 13 | 80 to 81 | 0 |
| v11.1.1 | 80 ms frames, reduced motion | Dialog | 180 | 875 to 880 | 875 to 880 | 8.7 to 8.8 | 79 to 80 | 0.1 |
| v11.1.1 | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 3 to 4 | 1044 to 1046 | 10.6 | 80 | 0.1 |
| v11.1.1 | one 80 ms frame | Dialog | 180 | 255 to 273 | 255 to 273 | 4.4 to 5.5 | 17 | 0.1 |
| v11.1.1 | one 80 ms frame | Sheet (right, no detents) | 250 | 330 to 339 | 330 to 339 | 4.7 to 5.2 | 17 | 0 |
| this patch | 80 ms frames | Dialog | 180 | 477 to 479 | 477 to 479 | 3.8 | 79 | 0.21 |
| this patch | 80 ms frames | Sheet (right, no detents) | 250 | 644 to 645 | 644 to 645 | 4.9 | 80 | 0 |
| this patch | 80 ms frames, reduced motion | Dialog | 180 | 479 to 480 | 479 to 480 | 3.8 | 79 | 0.21 |
| this patch | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 4 | 484 to 486 | 3.5 to 3.6 | 80 | 0.19 |
| this patch | one 80 ms frame | Dialog | 180 | 241 to 244 | 241 to 244 | 3.6 | 17 to 18 | 0.19 |
| this patch | one 80 ms frame | Sheet (right, no detents) | 250 | 307 to 309 | 307 to 309 | 3.4 to 3.5 | 17 | 0 |
| the shipping stack | 80 ms frames | Dialog | 180 | 563 to 572 | 563 to 572 | 4.8 | 80 to 81 | 0.21 |
| the shipping stack | 80 ms frames | Sheet (right, no detents) | 250 | 726 to 733 | 726 to 733 | 5.9 to 6 | 80 to 81 | 0 |
| the shipping stack | 80 ms frames, reduced motion | Dialog | 180 | 561 to 573 | 561 to 573 | 4.8 to 4.9 | 80 to 81 | 0.21 |
| the shipping stack | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 5 to 7 | 573 to 576 | 4.5 to 4.6 | 81 to 82 | 0.19 |
| the shipping stack | one 80 ms frame | Dialog | 180 | 257 to 262 | 257 to 262 | 4.5 to 4.8 | 17 | 0.19 |
| the shipping stack | one 80 ms frame | Sheet (right, no detents) | 250 | 321 to 326 | 321 to 326 | 4.2 to 4.5 | 17 | 0 |

**`keyed`** (a word replaced by a new element every 100 ms for 1.5 s, folded at rest)

| tree | lowest | frames under 0.5 | dips under 0.5 | largest fall in one frame |
| --- | --- | --- | --- | --- |
| v11.1.1 | 1 | 0 of 101 | 0 | 0 |
| this patch | 1 | 0 of 101 | 0 | 0 |

**`ticker`, `badge`, `rest`** (folded at rest, per frame)

| tree | a word rewritten every 100 ms | every 1000 ms | a count beside a glyph: the glyph | a glyph that rests at 0.8, added |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 0.8 |
| this patch | stays at 1 | stays at 1 | stays at 1 | first frame 0.066, lowest 0.066, largest rise 0.099, largest fall 0 |

**`hoverfade`, `moved`, `swapglyph`** (folded at rest, per frame)

| tree | a glyph at 0.8 with its own opacity transition | the moved word / the other | the swapped glyph on show | its frames under 0.5 |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 0.8 | stays at 1 / stays at 1 | stays at 1 | 0 of 89 |
| this patch | first frame 0.072, lowest 0.072, largest rise 0.099, largest fall 0 | stays at 1 / stays at 1 | stays at 1 | 0 of 89 |

**`pulse`, `bloom`** (a dot added beside the folded summary, per frame)

| tree | a dot with an endless pulse of its own | a dot that blooms in by its own animation, once |
| --- | --- | --- |
| v11.1.1 | stays at 1 | first frame 0.088, lowest 0.088, largest rise 0.098, largest fall 0 |
| this patch | first frame 0.13, lowest 0.13, largest rise 0.121, largest fall 0 | first frame 0.077, lowest 0.077, largest rise 0.099, largest fall 0 |

**`rm`** (reduced motion, 3 opens and 3 closes)

| tree | frames with `data-morphing` | plate frames moving | full face: fade (ms), largest step | folded face: fade (ms), largest step |
| --- | --- | --- | --- | --- |
| v11.1.1 | 0 | 1 | 210 to 266, 0.1 to 0.11 | 199 to 266, 0.1 to 0.11 |
| this patch | 0 | 1 | 147 to 219, 0.14 to 0.15 | 147 to 219, 0.14 to 0.15 |

**`inframe`** (an open reversed by Escape inside the frame the scalar passes 0.35)

| tree | the plate's width step in each frame from the reversal's (px) | frames (ms) |
| --- | --- | --- |
| v11.1.1 | 89.36, 0, 53.61, 3.36, -20.59, -44.95 | 13 to 37 |
| this patch | 83.5, 53.23, -22.08, -20.77, -34.33, -46.69 | 9 to 29 |

**`reverse`** (a reversal from a task at 0.35)

| tree | reversal | the plate's width step in each frame from the reversal (px) | largest face step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | an open, by Escape at 0.35 | 94.44, 82.03, 40.71, -4, -34.99 | 0.458 |
| v11.1.1 | a close, by a press on the seal at 0.35 | -92.94, -83.55, -36.1, 19.8, 48.65 | 0.459 |
| this patch | an open, by Escape at 0.35 | 94.32, 81.79, 25.74, -18.41, -28.92 | 0.256 |
| this patch | a close, by a press on the seal at 0.35 | -105.9, -78.02, -43.55, 10.9, 43.36 | 0.286 |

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
| v11.1.1 | 31 ms | Dialog | 32 | 180 | 357 to 359 | 5.53 to 5.59 | 357 to 359 | 5.53 to 5.59 | 0.1 |
| v11.1.1 | 31 ms | Sheet (right, no detents) | 33 | 250 | 530 to 531 | 8.48 to 8.52 | 530 to 531 | 8.48 to 8.52 | 0 |
| v11.1.1 | 20 ms | Dialog | 21 | 180 | 235 to 238 | 2.62 to 2.76 | 235 to 238 | 2.62 to 2.76 | 0.1 |
| v11.1.1 | 20 ms | Sheet (right, no detents) | 22 | 250 | 355 to 357 | 4.77 to 4.86 | 355 to 357 | 4.77 to 4.86 | 0 |
| v11.1.1 | 14 ms | Dialog | 16 to 17 | 180 | 201 to 205 | 1.24 to 1.47 | 201 to 205 | 1.24 to 1.47 | 0.11 |
| v11.1.1 | 14 ms | Sheet (right, no detents) | 17 | 250 | 268 to 270 | 1.06 to 1.18 | 268 to 270 | 1.06 to 1.18 | 0 |
| v11.1.1 | 0 ms | Dialog | 17 | 180 | 200 to 202 | 1.18 to 1.29 | 200 to 202 | 1.18 to 1.29 | 0.1 to 0.11 |
| v11.1.1 | 0 ms | Sheet (right, no detents) | 16 to 17 | 250 | 266 to 268 | 0.94 to 1.12 | 266 to 268 | 0.94 to 1.12 | 0 |
| this patch | 31 ms | Dialog | 33 | 180 | 203 to 206 | 0.7 to 0.79 | 203 to 206 | 0.7 to 0.79 | 0.21 |
| this patch | 31 ms | Sheet (right, no detents) | 33 to 34 | 250 | 268 to 282 | 0.55 to 0.94 | 268 to 282 | 0.55 to 0.94 | 0 |
| this patch | 20 ms | Dialog | 22 | 180 | 183 to 202 | 0.14 to 1 | 183 to 202 | 0.14 to 1 | 0.14 to 0.15 |
| this patch | 20 ms | Sheet (right, no detents) | 23 | 250 | 256 to 260 | 0.26 to 0.43 | 256 to 260 | 0.26 to 0.43 | 0 |
| this patch | 14 ms | Dialog | 16 to 17 | 180 | 184 to 187 | 0.25 to 0.41 | 184 to 187 | 0.25 to 0.41 | 0.1 to 0.11 |
| this patch | 14 ms | Sheet (right, no detents) | 17 | 250 | 252 to 256 | 0.12 to 0.35 | 252 to 256 | 0.12 to 0.35 | 0 |
| this patch | 0 ms | Dialog | 17 | 180 | 187 to 189 | 0.41 to 0.53 | 187 to 189 | 0.41 to 0.53 | 0.11 to 0.12 |
| this patch | 0 ms | Sheet (right, no detents) | 17 | 250 | 256 to 258 | 0.35 to 0.47 | 256 to 258 | 0.35 to 0.47 | 0 |
| the shipping stack | 31 ms | Dialog | 33 | 180 | 236 to 237 | 1.7 to 1.73 | 236 to 237 | 1.7 to 1.73 | 0.21 |
| the shipping stack | 31 ms | Sheet (right, no detents) | 34 | 250 | 307 to 318 | 1.68 to 2 | 307 to 318 | 1.68 to 2 | 0 |
| the shipping stack | 20 ms | Dialog | 22 | 180 | 204 to 224 | 1.09 to 2 | 204 to 224 | 1.09 to 2 | 0.14 to 0.15 |
| the shipping stack | 20 ms | Sheet (right, no detents) | 23 | 250 | 280 to 285 | 1.3 to 1.52 | 280 to 285 | 1.3 to 1.52 | 0 |
| the shipping stack | 14 ms | Dialog | 16 | 180 | 200 to 209 | 1.25 to 1.81 | 200 to 209 | 1.25 to 1.81 | 0.11 to 0.14 |
| the shipping stack | 14 ms | Sheet (right, no detents) | 17 | 250 | 269 to 274 | 1.12 to 1.41 | 269 to 274 | 1.12 to 1.41 | 0 |
| the shipping stack | 0 ms | Dialog | 17 | 180 | 203 to 207 | 1.35 to 1.59 | 203 to 207 | 1.35 to 1.59 | 0.11 |
| the shipping stack | 0 ms | Sheet (right, no detents) | 16 to 17 | 250 | 270 to 277 | 1.18 to 1.59 | 270 to 277 | 1.18 to 1.59 | 0 |

