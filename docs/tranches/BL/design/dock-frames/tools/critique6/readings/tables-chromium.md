## chromium

**`cpu` (Chromium's 4x CPU throttle; WebKit as the machine was), 6 opens and 6 closes**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.18 to 0.62 | 0.457 (read in frame 3: 7.7 ms); 0.624 (read in frame 3: 7.6 ms); 0.624 (read in frame 3: 8.3 ms) | 0.05 to 0.25 | 0.14 to 0.62 |
| v11.1.1 | close | 0.43 to 0.88 | 0.609 (read in frame 3: 9.1 ms); 0.434 (read in frame 3: 9.1 ms); 0.876 (read in frame 3: 8.3 ms); 0.876 (read in frame 3: 16.4 ms); 0.788 (read in frame 3: 8.7 ms); 0.636 (read in frame 3: 7.3 ms) | 0.17 to 0.45 | 0.43 to 0.88 |
| this patch | open | 0.18 to 0.25 | none | 0 to 0.01 | 0 to 0.01 |
| this patch | close | 0.13 to 0.2 | none | 0 | 0 to 0.01 |

**`long`, an 80 ms task in the arming task**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 3: 8.3 ms); 1 (read in frame 3: 8.3 ms); 1 (read in frame 3: 8.4 ms) | 0.57 | 1 |
| v11.1.1 | close | 0.88 | 0.876 (read in frame 3: 8 ms); 0.876 (read in frame 3: 8.3 ms); 0.876 (read in frame 3: 8.3 ms) | 0.62 | 0.88 |
| this patch | open | 0.29 to 0.34 | none | 0.16 to 0.19 | 0.29 to 0.34 |
| this patch | close | 0.29 to 0.33 | none | 0.16 to 0.18 | 0.29 to 0.33 |

**`long`, an 80 ms task in the morph's second frame**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 4: 8.4 ms); 1 (read in frame 4: 8.2 ms); 1 (read in frame 4: 8.4 ms) | 0.05 | 0.12 to 0.13 |
| v11.1.1 | close | 0.75 | 0.746 (read in frame 4: 8.3 ms); 0.753 (read in frame 4: 8.8 ms); 0.748 (read in frame 4: 8.4 ms) | 0.05 | 0.12 to 0.13 |
| this patch | open | 0.4 to 0.41 | 0.413 (read in frame 4: 16.6 ms); 0.403 (read in frame 4: 8.3 ms); 0.402 (read in frame 4: 16.7 ms) | 0.02 | 0.03 to 0.04 |
| this patch | close | 0.3 to 0.38 | none | 0 to 0.01 | 0 to 0.02 |

**`stale`, an 80 ms task in the arming task: on a fresh page and twice after a stretch at 80 ms frames and 1.2 s of rest**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 3: 8.4 ms, the one before 83.3 ms); 1 (read in frame 3: 8.7 ms, the one before 74.1 ms); 1 (read in frame 3: 16.6 ms, the one before 75 ms) | 0.56 to 0.62 | 1 |
| v11.1.1 | close | 0.88 | 0.876 (read in frame 3: 8.3 ms, the one before 83.4 ms); 0.876 (read in frame 3: 7.5 ms, the one before 84.1 ms); 0.876 (read in frame 3: 8.3 ms, the one before 83.3 ms) | 0.62 | 0.88 |
| this patch | open | 0.29 to 0.33 | none | 0.16 to 0.18 | 0.29 to 0.33 |
| this patch | close | 0.29 | none | 0.16 | 0.29 |

**`stale`, an 80 ms task in the first frame: on a fresh page and twice after a stretch at 80 ms frames and 1.2 s of rest**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 3: 8.3 ms, the one before 75.5 ms); 1 (read in frame 3: 7.6 ms, the one before 75 ms); 1 (read in frame 3: 8.8 ms, the one before 74.6 ms) | 0.56 to 0.57 | 1 |
| v11.1.1 | close | 0.88 | 0.876 (read in frame 3: 8.4 ms, the one before 74.9 ms); 0.876 (read in frame 3: 9 ms, the one before 83 ms); 0.876 (read in frame 3: 7.7 ms, the one before 83.4 ms) | 0.57 to 0.62 | 0.88 |
| this patch | open | 0.32 to 0.34 | none | 0.18 | 0.32 to 0.34 |
| this patch | close | 0.29 to 0.34 | none | 0.16 to 0.18 | 0.29 to 0.34 |

**`stale`, an 80 ms task in the second frame: on a fresh page and twice after a stretch at 80 ms frames and 1.2 s of rest**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 4: 8.1 ms, the one before 75 ms); 1 (read in frame 4: 8.4 ms, the one before 75 ms); 1 (read in frame 4: 7.9 ms, the one before 74.7 ms) | 0.05 | 0.13 |
| v11.1.1 | close | 0.75 | 0.748 (read in frame 4: 7.8 ms, the one before 83.5 ms); 0.748 (read in frame 4: 8.4 ms, the one before 83.3 ms); 0.746 (read in frame 4: 8.3 ms, the one before 82.7 ms) | 0.05 | 0.13 |
| this patch | open | 0.41 to 0.42 | 0.42 (read in frame 4: 15.9 ms, the one before 75 ms); 0.407 (read in frame 4: 9 ms, the one before 82.7 ms); 0.412 (read in frame 4: 16.2 ms, the one before 74.6 ms) | 0.02 | 0.03 to 0.04 |
| this patch | close | 0.3 to 0.4 | 0.404 (read in frame 4: 8.3 ms, the one before 83.3 ms) | 0 to 0.02 | 0 to 0.03 |

**`mid`, an 80 ms task in the morph's fourth frame (Chromium's frames held near 60 Hz), 3 opens and 3 closes**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.45 to 0.48 | 0.453 (read in frame 3: 16.6 ms, the one before 25.2 ms); 0.48 (read in frame 6: 17.5 ms, the one before 99.2 ms); 0.477 (read in frame 6: 17 ms, the one before 99.6 ms) | 0.11 to 0.18 | 0.29 to 0.45 |
| v11.1.1 | close | 0.45 to 0.47 | 0.465 (read in frame 3: 16.7 ms, the one before 25.8 ms); 0.447 (read in frame 6: 8.9 ms, the one before 107.8 ms); 0.463 (read in frame 3: 16.6 ms, the one before 25.7 ms) | 0.18 to 0.19 | 0.45 to 0.47 |
| this patch | open | 0.47 to 0.49 | 0.469 (read in frame 6: 16.8 ms, the one before 99.9 ms); 0.487 (read in frame 6: 16.8 ms, the one before 91.5 ms); 0.487 (read in frame 6: 16.8 ms, the one before 99.5 ms) | 0.02 to 0.04 | 0.04 to 0.08 |
| this patch | close | 0.48 to 0.49 | 0.482 (read in frame 6: 16.1 ms, the one before 91.8 ms); 0.485 (read in frame 6: 17.5 ms, the one before 90.9 ms); 0.491 (read in frame 6: 17.7 ms, the one before 99.9 ms) | 0.02 to 0.04 | 0.03 to 0.07 |

**`middrop`, the same, with 20 ms more in the second frame (Chromium's frames held near 60 Hz), 3 opens and 3 closes**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.68 to 0.83 | 0.828 (read in frame 4: 16.6 ms, the one before 41.5 ms); 0.695 (read in frame 4: 16.6 ms, the one before 34.2 ms); 0.678 (read in frame 4: 16 ms, the one before 33.4 ms) | 0.17 to 0.18 | 0.43 to 0.45 |
| v11.1.1 | close | 0.45 to 0.62 | 0.449 (read in frame 3: 33.4 ms, the one before 25 ms); 0.615 (read in frame 3: 33.1 ms, the one before 33 ms); 0.624 (read in frame 3: 32.6 ms, the one before 33.4 ms) | 0.18 to 0.25 | 0.45 to 0.62 |
| this patch | open | 0.39 to 0.44 | 0.436 (read in frame 4: 17.3 ms, the one before 40.9 ms); 0.425 (read in frame 4: 17.4 ms, the one before 32.7 ms) | 0.01 to 0.04 | 0.03 to 0.07 |
| this patch | close | 0.39 to 0.44 | 0.437 (read in frame 4: 16.9 ms, the one before 33.4 ms); 0.431 (read in frame 4: 16.6 ms, the one before 33.3 ms) | 0.01 to 0.04 | 0.02 to 0.07 |

**`quarter`** (the close 20 ms after an open that ran at 80 ms frames landed, or 400 ms after, or on a fresh page; an 80 ms task in the close's arming task or its first frame)

| tree | the task in | placement | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | the arming task | fresh page | 0.17 | none | 0.05 | 0.13 |
| v11.1.1 | the arming task | 20 ms after | 0.17 to 0.19 | none | 0.05 to 0.06 | 0.13 to 0.15 |
| v11.1.1 | the arming task | 400 ms after | 0.17 to 0.18 | none | 0.06 | 0.14 to 0.15 |
| v11.1.1 | the first frame | fresh page | 0.88 | 0.876 (read in frame 2: 8.3 ms, the one before 83.5 ms) | 0.62 | 0.88 |
| v11.1.1 | the first frame | 20 ms after | 0.88 | 0.876 (read in frame 2: 8 ms, the one before 83.3 ms); 0.876 (read in frame 2: 8.3 ms, the one before 75.1 ms) | 0.57 to 0.62 | 0.88 |
| v11.1.1 | the first frame | 400 ms after | 0.88 | 0.876 (read in frame 2: 8.3 ms, the one before 100 ms); 0.876 (read in frame 2: 8.3 ms, the one before 83.5 ms) | 0.62 to 0.71 | 0.88 |
| this patch | the arming task | fresh page | 0.29 | none | 0.16 | 0.29 |
| this patch | the arming task | 20 ms after | 0.29 | none | 0.16 | 0.29 |
| this patch | the arming task | 400 ms after | 0.29 | none | 0.16 | 0.29 |
| this patch | the first frame | fresh page | 0.29 | none | 0.16 | 0.29 |
| this patch | the first frame | 20 ms after | 0.29 | none | 0.16 | 0.29 |
| this patch | the first frame | 400 ms after | 0.29 | none | 0.16 | 0.29 |

**`quarterexit`** (a Sheet closed 20 ms after a Dialog over it left a page painting every 80 ms, or 400 ms after, or on a fresh page)

| tree | the hold | fresh page: largest step (px) | 20 ms after | 400 ms after | first three frames' largest step (px), all placements |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | an 80 ms close task | 15.2 | 15.1 to 16.3 | 15.7 to 19 | 9.1 to 19 |
| v11.1.1 | its first frame held 80 ms | 19 | 19 to 22.1 | 19 | 19 to 22.1 |
| this patch | an 80 ms close task | 15.2 | 15.4 to 15.8 | 14.8 to 16.2 | 9.2 to 11.5 |
| this patch | its first frame held 80 ms | 41.4 | 41.3 to 41.4 | 41.1 | 41.1 to 41.4 |

**`stalexit`** (the exit's second frame held 80 ms; fresh page, then after the surface opened at 80 ms frames and 1 s of rest)

| tree | surface | fresh page: largest step in one frame | after a slow stretch: largest step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | Dialog (opacity) | 0.071, 0.071 | 0.071, 0.071 |
| v11.1.1 | Sheet (right, no detents) | 19, 19 px | 19, 19 px |
| this patch | Dialog (opacity) | 0.156, 0.156 | 0.156, 0.156 |
| this patch | Sheet (right, no detents) | 41.1, 41.1 px | 41.1, 41.1 px |

**`steady`** (3 opens and 3 closes per rate, each after a rest; the time until the plate is within 0.5 px of its end)

| frame callback busy for | median frame, v11.1.1 / this patch (ms) | v11.1.1: the plate lands (ms) | this patch (ms) | this patch past v11.1.1's latest, in its median frames | this patch: `data-morphing` lasts (ms) |
| --- | --- | --- | --- | --- | --- |
| 10 ms | 15.6 to 16.2 / 9.1 to 16.7 | 258 to 276 | 283 to 300 | 1.5 | 283 to 316 |
| 14 ms | 16.6 to 16.7 / 16.7 | 267 to 276 | 291 to 309 | 2.0 | 300 to 309 |
| 20 ms | 24.9 to 25 / 24.9 to 25 | 274 to 292 | 292 to 325 | 1.3 | 292 to 325 |
| 31 ms | 33.3 to 33.4 / 33.3 to 33.7 | 308 to 309 | 308 to 342 | 1.0 | 334 to 342 |
| nothing | 8.3 / 8.3 | 258 | 275 | 2.0 | 275 |

**`exit`, `exitreduced`, `exitlong`** (each surface opened, left 1.6 s and closed from a task, three times)

| tree | cell | surface | its clock (ms) | the exit's last frame after the close (ms) | `role="dialog"` gone after the close (ms) | gone past its clock, in the page's frames | frames (ms) | largest opacity step |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 80 ms frames | Dialog | 180 | 866 to 875 | 866 to 875 | 8.2 to 8.4 | 82.3 to 83.3 | 0.1 |
| v11.1.1 | 80 ms frames | Sheet (right, no detents) | 250 | 1262 to 1268 | 1262 to 1268 | 12.2 to 12.3 | 82.4 to 83.2 | 0 |
| v11.1.1 | 80 ms frames, reduced motion | Dialog | 180 | 866 to 867 | 866 to 867 | 8.2 to 8.3 | 82.6 to 83.3 | 0.1 |
| v11.1.1 | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | -7 to -0 | 1033 to 1036 | 10 | 83.3 | 0.1 |
| v11.1.1 | one 80 ms frame | Dialog | 180 | 235 to 241 | 235 to 241 | 6.6 to 7.2 | 8.3 to 8.4 | 0.08 to 0.09 |
| v11.1.1 | one 80 ms frame | Sheet (right, no detents) | 250 | 311 to 317 | 311 to 317 | 7.3 to 8 | 8.3 | 0 |
| this patch | 80 ms frames | Dialog | 180 | 470 to 476 | 470 to 476 | 3.5 to 3.6 | 82.4 to 83.3 | 0.21 |
| this patch | 80 ms frames | Sheet (right, no detents) | 250 | 630 to 636 | 630 to 636 | 4.6 | 83.2 to 83.3 | 0 |
| this patch | 80 ms frames, reduced motion | Dialog | 180 | 473 to 476 | 473 to 476 | 3.5 to 3.6 | 83.2 to 83.3 | 0.21 |
| this patch | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | -7 to -0 | 475 to 478 | 3.3 | 82.4 to 83.3 | 0.19 |
| this patch | one 80 ms frame | Dialog | 180 | 229 to 231 | 229 to 231 | 5.9 to 6.1 | 8.3 | 0.16 to 0.18 |
| this patch | one 80 ms frame | Sheet (right, no detents) | 250 | 296 to 298 | 296 to 298 | 5.5 to 5.8 | 8.3 | 0 |
| the shipping stack | 80 ms frames | Dialog | 180 | 550 to 555 | 550 to 555 | 4.4 to 4.5 | 83.2 to 83.3 | 0.21 |
| the shipping stack | 80 ms frames | Sheet (right, no detents) | 250 | 708 to 716 | 708 to 716 | 5.5 to 5.6 | 82.6 to 83.3 | 0 |
| the shipping stack | 80 ms frames, reduced motion | Dialog | 180 | 549 to 554 | 549 to 554 | 4.5 | 82.7 to 83.3 | 0.21 |
| the shipping stack | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | -8 to -1 | 551 to 556 | 4.2 to 4.3 | 82.9 to 83.3 | 0.19 |
| the shipping stack | one 80 ms frame | Dialog | 180 | 236 to 240 | 236 to 240 | 6.8 to 7.2 | 8.3 to 8.4 | 0.16 to 0.17 |
| the shipping stack | one 80 ms frame | Sheet (right, no detents) | 250 | 303 to 308 | 303 to 308 | 6.4 to 6.9 | 8.3 | 0 |

**`keyed`** (a word replaced by a new element every 100 ms for 1.5 s, folded at rest)

| tree | lowest | frames under 0.5 | dips under 0.5 | largest fall in one frame |
| --- | --- | --- | --- | --- |
| v11.1.1 | 1 | 0 of 203 | 0 | 0 |
| this patch | 1 | 0 of 202 | 0 | 0 |

**`ticker`, `badge`, `rest`** (folded at rest, per frame)

| tree | a word rewritten every 100 ms | every 1000 ms | a count beside a glyph: the glyph | a glyph that rests at 0.8, added |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 0.8 |
| this patch | stays at 1 | stays at 1 | stays at 1 | first frame 0, lowest 0, largest rise 0.055, largest fall 0 |

**`hoverfade`, `moved`, `swapglyph`** (folded at rest, per frame)

| tree | a glyph at 0.8 with its own opacity transition | the moved word / the other | the swapped glyph on show | its frames under 0.5 |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 0.8 | stays at 1 / stays at 1 | stays at 1 | 0 of 179 |
| this patch | first frame 0, lowest 0, largest rise 0.055, largest fall 0 | stays at 1 / stays at 1 | stays at 1 | 0 of 178 |

**`pulse`, `bloom`** (a dot added beside the folded summary, per frame)

| tree | a dot with an endless pulse of its own | a dot that blooms in by its own animation, once |
| --- | --- | --- |
| v11.1.1 | stays at 1 | first frame 0.051, lowest 0.051, largest rise 0.046, largest fall 0 |
| this patch | first frame 0.063, lowest 0.063, largest rise 0.072, largest fall 0 | first frame 0.045, lowest 0.045, largest rise 0.046, largest fall 0 |

**`rm`** (reduced motion, 3 opens and 3 closes)

| tree | frames with `data-morphing` | plate frames moving | full face: fade (ms), largest step | folded face: fade (ms), largest step |
| --- | --- | --- | --- | --- |
| v11.1.1 | 0 | 1 | 200, 0.05 | 200, 0.05 |
| this patch | 0 | 1 | 141 to 152, 0.07 to 0.09 | 141 to 152, 0.07 to 0.09 |

**`inframe`** (an open reversed by Escape inside the frame the scalar passes 0.35)

| tree | the plate's width step in each frame from the reversal's (px) | frames (ms) |
| --- | --- | --- |
| v11.1.1 | 45.29, 0, 55.42, 2.84, -10.59, -15.34 | 8.2 to 16.7 |
| this patch | 45.15, 36.41, 18.48, 5.58, -4.1, -11.08 | 8 to 8.7 |

**`reverse`** (a reversal from a task at 0.35)

| tree | reversal | the plate's width step in each frame from the reversal (px) | largest face step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | an open, by Escape at 0.35 | 41.95, 50.13, 50.47, 3.14, -7.88 | 0.468 |
| v11.1.1 | a close, by a press on the seal at 0.35 | -46.39, -45.19, -50.6, -3.24, 6.63 | 0.484 |
| this patch | an open, by Escape at 0.35 | 46.38, 45.16, 34.22, 16.33, 3.09 | 0.127 |
| this patch | a close, by a press on the seal at 0.35 | -48.75, -39.6, -35.76, -13.6, -0.88 | 0.133 |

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
| v11.1.1 | 31 ms | Dialog | 33.3 to 33.4 | 180 | 349 to 357 | 5.06 to 5.32 | 349 to 357 | 5.06 to 5.32 | 0.1 |
| v11.1.1 | 31 ms | Sheet (right, no detents) | 33.3 | 250 | 512 to 514 | 7.87 to 7.94 | 512 to 514 | 7.87 to 7.94 | 0 |
| v11.1.1 | 20 ms | Dialog | 24.9 to 25 | 180 | 233 to 234 | 2.13 to 2.18 | 233 to 234 | 2.13 to 2.18 | 0.1 to 0.11 |
| v11.1.1 | 20 ms | Sheet (right, no detents) | 24.9 to 25 | 250 | 336 to 342 | 3.46 to 3.69 | 336 to 342 | 3.46 to 3.69 | 0 |
| v11.1.1 | 14 ms | Dialog | 16.6 to 16.7 | 180 | 177 to 183 | -0.2 to 0.16 | 177 to 183 | -0.2 to 0.16 | 0.1 to 0.11 |
| v11.1.1 | 14 ms | Sheet (right, no detents) | 16.6 to 16.7 | 250 | 253 to 258 | 0.19 to 0.46 | 253 to 258 | 0.19 to 0.46 | 0 |
| v11.1.1 | 0 ms | Dialog | 8.3 to 8.4 | 180 | 179 to 182 | -0.17 to 0.19 | 179 to 182 | -0.17 to 0.19 | 0.06 to 0.07 |
| v11.1.1 | 0 ms | Sheet (right, no detents) | 8.3 | 250 | 246 to 254 | -0.48 to 0.54 | 246 to 254 | -0.48 to 0.54 | 0 |
| this patch | 31 ms | Dialog | 33.3 | 180 | 188 to 195 | 0.25 to 0.44 | 188 to 195 | 0.25 to 0.44 | 0.21 |
| this patch | 31 ms | Sheet (right, no detents) | 33.3 | 250 | 256 to 260 | 0.17 to 0.31 | 256 to 260 | 0.17 to 0.31 | 0 |
| this patch | 20 ms | Dialog | 25 | 180 | 188 to 192 | 0.32 to 0.49 | 188 to 192 | 0.32 to 0.49 | 0.16 |
| this patch | 20 ms | Sheet (right, no detents) | 24.4 to 25 | 250 | 252 to 257 | 0.1 to 0.28 | 252 to 257 | 0.1 to 0.28 | 0 |
| this patch | 14 ms | Dialog | 16.6 to 16.7 | 180 | 181 to 196 | 0.07 to 0.99 | 181 to 196 | 0.07 to 0.99 | 0.11 |
| this patch | 14 ms | Sheet (right, no detents) | 16.6 to 16.7 | 250 | 254 to 260 | 0.21 to 0.63 | 254 to 260 | 0.21 to 0.63 | 0 |
| this patch | 0 ms | Dialog | 8.3 to 8.4 | 180 | 182 to 187 | 0.21 to 0.84 | 182 to 187 | 0.21 to 0.84 | 0.05 to 0.06 |
| this patch | 0 ms | Sheet (right, no detents) | 8.3 | 250 | 256 to 257 | 0.71 to 0.83 | 256 to 257 | 0.71 to 0.83 | 0 |
| the shipping stack | 31 ms | Dialog | 33.3 to 33.4 | 180 | 222 to 227 | 1.26 to 1.42 | 222 to 227 | 1.26 to 1.42 | 0.21 |
| the shipping stack | 31 ms | Sheet (right, no detents) | 33.3 to 33.4 | 250 | 286 to 289 | 1.07 to 1.17 | 286 to 289 | 1.07 to 1.17 | 0 |
| the shipping stack | 20 ms | Dialog | 24.3 to 24.9 | 180 | 208 to 212 | 1.11 to 1.28 | 208 to 212 | 1.11 to 1.28 | 0.16 |
| the shipping stack | 20 ms | Sheet (right, no detents) | 24.9 to 25 | 250 | 272 to 301 | 0.87 to 2.04 | 272 to 301 | 0.87 to 2.04 | 0 |
| the shipping stack | 14 ms | Dialog | 16.6 to 16.7 | 180 | 198 to 212 | 1.11 to 1.9 | 198 to 212 | 1.11 to 1.9 | 0.1 to 0.11 |
| the shipping stack | 14 ms | Sheet (right, no detents) | 16.5 to 16.7 | 250 | 272 to 276 | 1.34 to 1.58 | 272 to 276 | 1.34 to 1.58 | 0 |
| the shipping stack | 0 ms | Dialog | 8.3 | 180 | 190 to 197 | 1.2 to 2.02 | 190 to 197 | 1.2 to 2.02 | 0.05 to 0.06 |
| the shipping stack | 0 ms | Sheet (right, no detents) | 8.3 to 8.4 | 250 | 263 to 264 | 1.57 to 1.63 | 263 to 264 | 1.57 to 1.63 | 0 |

