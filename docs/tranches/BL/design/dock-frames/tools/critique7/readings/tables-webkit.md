## webkit

**`cpu` (WebKit has no CPU throttle: the machine as it was), 6 opens and 6 closes**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.29 to 0.38 | none | 0.08 to 0.12 | 0.19 to 0.29 |
| v11.1.1 | close | 0.27 to 0.41 | 0.408 (read in frame 3: 15 ms) | 0.06 to 0.16 | 0.14 to 0.41 |
| this patch | open | 0.21 to 0.28 | none | 0.04 to 0.08 | 0.07 to 0.14 |
| this patch | close | 0.23 to 0.27 | none | 0.02 to 0.07 | 0.04 to 0.12 |

**`long`, an 80 ms task in the arming task**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.3 to 0.33 | none | 0.05 to 0.07 | 0.12 to 0.17 |
| v11.1.1 | close | 0.29 to 0.39 | none | 0.05 to 0.06 | 0.12 to 0.16 |
| this patch | open | 0.29 | none | 0.16 | 0.29 |
| this patch | close | 0.29 | none | 0.16 | 0.29 |

**`long`, an 80 ms task in the morph's second frame**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 4: 9 ms); 1 (read in frame 4: 7 ms); 1 (read in frame 4: 6 ms) | 0.06 to 0.09 | 0.14 to 0.21 |
| v11.1.1 | close | 0.65 to 0.68 | 0.664 (read in frame 4: 6 ms); 0.646 (read in frame 4: 12 ms); 0.683 (read in frame 4: 11 ms) | 0.08 to 0.09 | 0.19 to 0.23 |
| this patch | open | 0.41 to 0.48 | 0.485 (read in frame 4: 13 ms); 0.473 (read in frame 4: 5 ms); 0.415 (read in frame 4: 6 ms) | 0.02 to 0.09 | 0.04 to 0.15 |
| this patch | close | 0.41 | 0.407 (read in frame 4: 6 ms); 0.407 (read in frame 4: 8 ms); 0.407 (read in frame 4: 7 ms) | 0.02 | 0.04 |

**`stale`, an 80 ms task in the arming task: on a fresh page and twice after a stretch at 80 ms frames and 1.2 s of rest**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.31 to 0.45 | 0.449 (read in frame 3: 15 ms, the one before 25 ms) | 0.05 to 0.18 | 0.12 to 0.45 |
| v11.1.1 | close | 0.27 to 0.33 | none | 0.08 to 0.13 | 0.19 to 0.33 |
| this patch | open | 0.29 | none | 0.16 | 0.29 |
| this patch | close | 0.29 | none | 0.16 | 0.29 |

**`stale`, an 80 ms task in the first frame: on a fresh page and twice after a stretch at 80 ms frames and 1.2 s of rest**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 3: 11 ms, the one before 92 ms); 1 (read in frame 3: 9 ms, the one before 86 ms); 1 (read in frame 3: 9 ms, the one before 86 ms) | 0.63 to 0.67 | 1 |
| v11.1.1 | close | 0.88 | 0.876 (read in frame 3: 13 ms, the one before 94 ms); 0.876 (read in frame 3: 11 ms, the one before 94 ms); 0.876 (read in frame 3: 12 ms, the one before 94 ms) | 0.68 | 0.88 |
| this patch | open | 0.29 to 0.31 | none | 0.16 to 0.17 | 0.29 to 0.31 |
| this patch | close | 0.29 to 0.31 | none | 0.16 to 0.17 | 0.29 to 0.31 |

**`stale`, an 80 ms task in the second frame: on a fresh page and twice after a stretch at 80 ms frames and 1.2 s of rest**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 4: 12 ms, the one before 91 ms); 1 (read in frame 4: 6 ms, the one before 84 ms); 1 (read in frame 4: 6 ms, the one before 84 ms) | 0.07 to 0.1 | 0.17 to 0.25 |
| v11.1.1 | close | 0.66 to 0.74 | 0.719 (read in frame 4: 8 ms, the one before 89 ms); 0.664 (read in frame 4: 12 ms, the one before 90 ms); 0.736 (read in frame 4: 7 ms, the one before 88 ms) | 0.06 to 0.09 | 0.14 to 0.21 |
| this patch | open | 0.4 to 0.47 | 0.464 (read in frame 4: 6 ms, the one before 87 ms); 0.473 (read in frame 4: 18 ms, the one before 83 ms) | 0.02 to 0.07 | 0.03 to 0.13 |
| this patch | close | 0.41 to 0.43 | 0.407 (read in frame 4: 6 ms, the one before 88 ms); 0.43 (read in frame 4: 11 ms, the one before 87 ms); 0.415 (read in frame 4: 6 ms, the one before 89 ms) | 0.02 to 0.03 | 0.04 to 0.06 |

**`mid`, an 80 ms task in the morph's fourth frame, 3 opens and 3 closes**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.47 to 0.58 | 0.471 (read in frame 6: 9 ms, the one before 88 ms); 0.495 (read in frame 6: 9 ms, the one before 87 ms); 0.577 (read in frame 6: 8 ms, the one before 87 ms) | 0.06 to 0.1 | 0.14 to 0.25 |
| v11.1.1 | close | 0.51 to 0.52 | 0.515 (read in frame 6: 9 ms, the one before 90 ms); 0.505 (read in frame 6: 19 ms, the one before 85 ms); 0.506 (read in frame 6: 12 ms, the one before 87 ms) | 0.08 to 0.1 | 0.19 to 0.25 |
| this patch | open | 0.46 to 0.49 | 0.492 (read in frame 6: 7 ms, the one before 86 ms); 0.481 (read in frame 6: 8 ms, the one before 87 ms); 0.457 (read in frame 6: 8 ms, the one before 87 ms) | 0.03 to 0.06 | 0.05 to 0.1 |
| this patch | close | 0.49 to 0.5 | 0.494 (read in frame 6: 16 ms, the one before 89 ms); 0.496 (read in frame 6: 7 ms, the one before 86 ms); 0.498 (read in frame 6: 12 ms, the one before 89 ms) | 0.02 to 0.04 | 0.04 to 0.07 |

**`middrop`, the same, with 20 ms more in the second frame, 3 opens and 3 closes**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.54 to 0.59 | 0.586 (read in frame 4: 8 ms, the one before 29 ms); 0.542 (read in frame 4: 7 ms, the one before 27 ms); 0.57 (read in frame 4: 7 ms, the one before 28 ms) | 0.06 to 0.09 | 0.16 to 0.21 |
| v11.1.1 | close | 0.57 | 0.566 (read in frame 4: 8 ms, the one before 28 ms); 0.566 (read in frame 4: 9 ms, the one before 28 ms); 0.566 (read in frame 4: 7 ms, the one before 28 ms) | 0.07 | 0.17 |
| this patch | open | 0.4 to 0.42 | 0.422 (read in frame 4: 10 ms, the one before 34 ms); 0.412 (read in frame 6: 10 ms, the one before 87 ms) | 0.02 to 0.05 | 0.04 to 0.09 |
| this patch | close | 0.44 to 0.47 | 0.444 (read in frame 4: 10 ms, the one before 33 ms); 0.457 (read in frame 6: 4 ms, the one before 84 ms); 0.472 (read in frame 6: 5 ms, the one before 84 ms) | 0.03 to 0.04 | 0.06 to 0.08 |

**`quarter`** (the close 20 ms after an open that ran at 80 ms frames landed, or 400 ms after, or on a fresh page; an 80 ms task in the close's arming task or its first frame)

| tree | the task in | placement | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | the arming task | fresh page | 0.27 | none | 0.11 | 0.27 |
| v11.1.1 | the arming task | 20 ms after | 0.47 to 0.61 | 0.469 (read in frame 2: 17 ms, the one before 26 ms); 0.615 (read in frame 2: 19 ms, the one before 33 ms) | 0.19 to 0.25 | 0.47 to 0.61 |
| v11.1.1 | the arming task | 400 ms after | 0.37 to 0.39 | none | 0.15 | 0.37 to 0.39 |
| v11.1.1 | the first frame | fresh page | 0.88 | 0.876 (read in frame 2: 9 ms, the one before 91 ms) | 0.66 | 0.88 |
| v11.1.1 | the first frame | 20 ms after | 0.88 | 0.876 (read in frame 2: 6 ms, the one before 84 ms); 0.876 (read in frame 2: 19 ms, the one before 98 ms) | 0.62 to 0.7 | 0.88 |
| v11.1.1 | the first frame | 400 ms after | 0.88 | 0.876 (read in frame 2: 14 ms, the one before 97 ms); 0.876 (read in frame 2: 16 ms, the one before 105 ms) | 0.69 to 0.73 | 0.88 |
| this patch | the arming task | fresh page | 0.29 | none | 0.16 | 0.29 |
| this patch | the arming task | 20 ms after | 0.31 to 0.39 | none | 0.17 to 0.21 | 0.31 to 0.39 |
| this patch | the arming task | 400 ms after | 0.33 to 0.43 | 0.434 (read in frame 2: 12 ms, the one before 29 ms) | 0.18 to 0.24 | 0.33 to 0.43 |
| this patch | the first frame | fresh page | 0.32 | none | 0.18 | 0.32 |
| this patch | the first frame | 20 ms after | 0.31 | none | 0.17 | 0.31 |
| this patch | the first frame | 400 ms after | 0.31 | none | 0.17 | 0.31 |

**`quarterexit`** (a Sheet closed 20 ms after a Dialog over it left a page painting every 80 ms, or 400 ms after, or on a fresh page)

| tree | the hold | fresh page: largest step (px) | 20 ms after | 400 ms after | first three frames' largest step (px), all placements |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | an 80 ms close task | 28 | 27.9 to 28 | 27 to 28.7 | 6.8 to 22 |
| v11.1.1 | its first frame held 80 ms | 29.3 | 29.1 to 29.3 | 28.3 to 29.1 | 19 to 22.1 |
| this patch | an 80 ms close task | 32 | 28.1 to 33.2 | 28 to 29.5 | 9.4 to 26.6 |
| this patch | its first frame held 80 ms | 41.9 | 41.9 to 42.3 | 41.9 to 42.3 | 41.9 to 42.3 |

**`stalexit`** (the exit's second frame held 80 ms; fresh page, then after the surface opened at 80 ms frames and 1 s of rest)

| tree | surface | fresh page: largest step in one frame | after a slow stretch: largest step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | Dialog (opacity) | 0.104, 0.1 | 0.105, 0.105 |
| v11.1.1 | Sheet (right, no detents) | 28.7, 29.3 px | 29, 29.1 px |
| this patch | Dialog (opacity) | 0.158, 0.158 | 0.159, 0.159 |
| this patch | Sheet (right, no detents) | 41.9, 41.9 px | 41.9, 41.6 px |

**`steady`** (3 opens and 3 closes per rate, each after a rest; the time until the plate is within 0.5 px of its end)

| frame callback busy for | median frame, v11.1.1 / this patch (ms) | v11.1.1: the plate lands (ms) | this patch (ms) | this patch past v11.1.1's latest, in its median frames | this patch: `data-morphing` lasts (ms) |
| --- | --- | --- | --- | --- | --- |
| 10 ms | 15 / 15 to 17 | 260 to 270 | 276 to 300 | 1.9 | 283 to 304 |
| 14 ms | 18 to 20 / 18 to 19 | 262 to 284 | 281 to 306 | 1.2 | 292 to 306 |
| 20 ms | 24 to 26 / 24 to 25 | 270 to 289 | 289 to 314 | 1.0 | 301 to 324 |
| 31 ms | 35 to 37 / 36 | 284 to 296 | 322 to 338 | 1.2 | 322 to 338 |
| nothing | 15 / 15 | 273 to 274 | 289 | 1.0 | 289 |

**`exit`, `exitreduced`, `exitlong`** (each surface opened, left 1.6 s and closed from a task, three times)

| tree | cell | surface | its clock (ms) | the exit's last frame after the close (ms) | `role="dialog"` gone after the close (ms) | gone past its clock, in the page's frames | frames (ms) | largest opacity step |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 80 ms frames | Dialog | 180 | 882 to 890 | 882 to 890 | 8.8 | 80 to 81 | 0.1 |
| v11.1.1 | 80 ms frames | Sheet (right, no detents) | 250 | 1295 to 1309 | 1295 to 1309 | 12.9 to 13.1 | 81 | 0 |
| v11.1.1 | 80 ms frames, reduced motion | Dialog | 180 | 879 to 888 | 879 to 888 | 8.7 to 8.8 | 80 | 0.1 |
| v11.1.1 | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 4 to 5 | 1046 to 1050 | 10.6 | 80 | 0.1 |
| v11.1.1 | one 80 ms frame | Dialog | 180 | 254 to 262 | 254 to 262 | 4.9 to 5.5 | 15 to 16 | 0.1 |
| v11.1.1 | one 80 ms frame | Sheet (right, no detents) | 250 | 330 to 336 | 330 to 336 | 5.3 to 5.4 | 15 to 16 | 0 |
| this patch | 80 ms frames | Dialog | 180 | 485 to 490 | 485 to 490 | 3.8 to 3.9 | 80 to 81 | 0.21 |
| this patch | 80 ms frames | Sheet (right, no detents) | 250 | 647 to 654 | 647 to 654 | 5 | 80 to 81 | 0 |
| this patch | 80 ms frames, reduced motion | Dialog | 180 | 484 to 488 | 484 to 488 | 3.8 to 3.9 | 80 | 0.21 |
| this patch | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 5 to 6 | 486 to 487 | 3.6 | 80 | 0.19 |
| this patch | one 80 ms frame | Dialog | 180 | 231 to 242 | 231 to 242 | 3.4 to 3.9 | 15 to 16 | 0.18 to 0.19 |
| this patch | one 80 ms frame | Sheet (right, no detents) | 250 | 305 to 313 | 305 to 313 | 3.7 to 4.2 | 15 | 0 |
| the shipping stack | 80 ms frames | Dialog | 180 | 558 to 566 | 558 to 566 | 4.7 to 4.8 | 79 to 80 | 0.21 |
| the shipping stack | 80 ms frames | Sheet (right, no detents) | 250 | 723 to 729 | 723 to 729 | 5.9 to 6 | 80 to 81 | 0 |
| the shipping stack | 80 ms frames, reduced motion | Dialog | 180 | 558 to 560 | 558 to 560 | 4.8 | 79 to 80 | 0.21 |
| the shipping stack | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 4 | 564 | 4.5 | 80 | 0.19 |
| the shipping stack | one 80 ms frame | Dialog | 180 | 246 to 257 | 246 to 257 | 4.2 to 5.1 | 15 to 16 | 0.18 to 0.19 |
| the shipping stack | one 80 ms frame | Sheet (right, no detents) | 250 | 316 to 324 | 316 to 324 | 4.1 to 4.9 | 15 to 16 | 0 |

**`keyed`** (a word replaced by a new element every 100 ms for 1.5 s, folded at rest)

| tree | lowest | frames under 0.5 | dips under 0.5 | largest fall in one frame |
| --- | --- | --- | --- | --- |
| v11.1.1 | 1 | 0 of 112 | 0 | 0 |
| this patch | 1 | 0 of 109 | 0 | 0 |

**`ticker`, `badge`, `rest`** (folded at rest, per frame)

| tree | a word rewritten every 100 ms | every 1000 ms | a count beside a glyph: the glyph | a glyph that rests at 0.8, added |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 0.8 |
| this patch | stays at 1 | stays at 1 | stays at 1 | first frame 0.079, lowest 0.079, largest rise 0.098, largest fall 0 |

**`hoverfade`, `moved`, `swapglyph`** (folded at rest, per frame)

| tree | a glyph at 0.8 with its own opacity transition | the moved word / the other | the swapped glyph on show | its frames under 0.5 |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 0.8 | stays at 1 / stays at 1 | stays at 1 | 0 of 99 |
| this patch | first frame 0.059, lowest 0.059, largest rise 0.089, largest fall 0 | stays at 1 / stays at 1 | stays at 1 | 0 of 99 |

**`pulse`, `bloom`** (a dot added beside the folded summary, per frame)

| tree | a dot with an endless pulse of its own | a dot that blooms in by its own animation, once |
| --- | --- | --- |
| v11.1.1 | stays at 1 | first frame 0.072, lowest 0.072, largest rise 0.083, largest fall 0 |
| this patch | first frame 0.137, lowest 0.137, largest rise 0.115, largest fall 0 | first frame 0.077, lowest 0.077, largest rise 0.099, largest fall 0 |

**`rm`** (reduced motion, 3 opens and 3 closes)

| tree | frames with `data-morphing` | plate frames moving | full face: fade (ms), largest step | folded face: fade (ms), largest step |
| --- | --- | --- | --- | --- |
| v11.1.1 | 0 | 1 | 200 to 266, 0.09 to 0.11 | 200 to 266, 0.09 to 0.11 |
| this patch | 0 | 1 | 140 to 221, 0.12 to 0.17 | 140 to 221, 0.12 to 0.17 |

**`inframe`** (an open reversed by Escape inside the frame the scalar passes 0.35)

| tree | the plate's width step in each frame from the reversal's (px) | frames (ms) |
| --- | --- | --- |
| v11.1.1 | 71.46, 0, 50.61, 2.96, -6.95, -26.49 | 8 to 30 |
| this patch | 115.24, 47.72, -38.8, -21.83, -32.48, -50.9 | 8 to 39 |

**`reverse`** (a reversal from a task at 0.35)

| tree | reversal | the plate's width step in each frame from the reversal (px) | largest face step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | an open, by Escape at 0.35 | 67.23, 85.21, 45.16, 0.3, -20.25 | 0.429 |
| v11.1.1 | a close, by a press on the seal at 0.35 | -89.36, -78.74, -43.7, 7.04, 32.27 | 0.476 |
| this patch | an open, by Escape at 0.35 | 87.85, 79.98, 36.46, -7.3, -32.15 | 0.238 |
| this patch | a close, by a press on the seal at 0.35 | -77.21, -81.19, -39.37, 9.1, 32.13 | 0.244 |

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
| v11.1.1 | 31 ms | Dialog | 33 | 180 | 368 to 370 | 5.7 to 5.76 | 368 to 370 | 5.7 to 5.76 | 0.1 |
| v11.1.1 | 31 ms | Sheet (right, no detents) | 33 to 35 | 250 | 537 to 559 | 8.7 to 8.83 | 537 to 559 | 8.7 to 8.83 | 0 |
| v11.1.1 | 20 ms | Dialog | 22 to 23 | 180 | 240 to 252 | 2.73 to 3.13 | 240 to 252 | 2.73 to 3.13 | 0.1 |
| v11.1.1 | 20 ms | Sheet (right, no detents) | 23 | 250 | 365 to 371 | 5 to 5.26 | 365 to 371 | 5 to 5.26 | 0 |
| v11.1.1 | 14 ms | Dialog | 16 | 180 | 196 to 197 | 1 to 1.06 | 196 to 197 | 1 to 1.06 | 0.1 |
| v11.1.1 | 14 ms | Sheet (right, no detents) | 16 to 17 | 250 | 260 to 271 | 0.62 to 1.24 | 260 to 271 | 0.62 to 1.24 | 0 |
| v11.1.1 | 0 ms | Dialog | 15 | 180 | 192 to 204 | 0.8 to 1.6 | 192 to 204 | 0.8 to 1.6 | 0.1 to 0.11 |
| v11.1.1 | 0 ms | Sheet (right, no detents) | 15 to 16 | 250 | 268 to 270 | 1.12 to 1.33 | 268 to 270 | 1.12 to 1.33 | 0 |
| this patch | 31 ms | Dialog | 32 to 34 | 180 | 196 to 207 | 0.5 to 0.79 | 196 to 207 | 0.5 to 0.79 | 0.2 to 0.21 |
| this patch | 31 ms | Sheet (right, no detents) | 33 to 34 | 250 | 272 to 277 | 0.67 to 0.79 | 272 to 277 | 0.67 to 0.79 | 0 |
| this patch | 20 ms | Dialog | 22 to 23 | 180 | 181 to 185 | 0.05 to 0.22 | 181 to 185 | 0.05 to 0.22 | 0.14 |
| this patch | 20 ms | Sheet (right, no detents) | 23 | 250 | 255 to 261 | 0.22 to 0.48 | 255 to 261 | 0.22 to 0.48 | 0 |
| this patch | 14 ms | Dialog | 15 to 16 | 180 | 187 | 0.44 to 0.47 | 187 | 0.44 to 0.47 | 0.11 to 0.13 |
| this patch | 14 ms | Sheet (right, no detents) | 16 | 250 | 259 to 265 | 0.56 to 0.94 | 259 to 265 | 0.56 to 0.94 | 0 |
| this patch | 0 ms | Dialog | 14 to 15 | 180 | 183 to 194 | 0.21 to 0.93 | 183 to 194 | 0.21 to 0.93 | 0.12 to 0.17 |
| this patch | 0 ms | Sheet (right, no detents) | 15 to 16 | 250 | 251 to 257 | 0.06 to 0.47 | 251 to 257 | 0.06 to 0.47 | 0 |
| the shipping stack | 31 ms | Dialog | 32 | 180 | 227 to 228 | 1.47 to 1.5 | 227 to 228 | 1.47 to 1.5 | 0.2 to 0.21 |
| the shipping stack | 31 ms | Sheet (right, no detents) | 33 | 250 | 300 to 302 | 1.52 to 1.58 | 300 to 302 | 1.52 to 1.58 | 0 |
| the shipping stack | 20 ms | Dialog | 21 | 180 | 213 to 214 | 1.57 to 1.62 | 213 to 214 | 1.57 to 1.62 | 0.13 |
| the shipping stack | 20 ms | Sheet (right, no detents) | 22 | 250 | 286 to 288 | 1.64 to 1.73 | 286 to 288 | 1.64 to 1.73 | 0 |
| the shipping stack | 14 ms | Dialog | 15 to 16 | 180 | 204 to 210 | 1.6 to 1.88 | 204 to 210 | 1.6 to 1.88 | 0.11 |
| the shipping stack | 14 ms | Sheet (right, no detents) | 16 | 250 | 271 to 278 | 1.31 to 1.75 | 271 to 278 | 1.31 to 1.75 | 0 |
| the shipping stack | 0 ms | Dialog | 15 to 16 | 180 | 202 to 213 | 1.47 to 2.06 | 202 to 213 | 1.47 to 2.06 | 0.11 to 0.14 |
| the shipping stack | 0 ms | Sheet (right, no detents) | 16 | 250 | 268 to 277 | 1.12 to 1.69 | 268 to 277 | 1.12 to 1.69 | 0 |

