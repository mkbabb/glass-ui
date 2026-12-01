## webkit

**`cpu` (WebKit has no CPU throttle: the machine as it was), 6 opens and 6 closes**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.34 to 0.37 | none | 0.08 to 0.12 | 0.19 to 0.31 |
| v11.1.1 | close | 0.28 to 0.35 | none | 0.06 to 0.11 | 0.16 to 0.27 |
| this patch | open | 0.24 to 0.26 | none | 0.02 to 0.05 | 0.04 to 0.08 |
| this patch | close | 0.24 to 0.26 | none | 0.03 to 0.04 | 0.06 to 0.07 |

**`long`, an 80 ms task in the arming task**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.28 to 0.35 | none | 0.08 to 0.11 | 0.19 to 0.27 |
| v11.1.1 | close | 0.23 to 0.35 | none | 0.09 to 0.1 | 0.23 to 0.25 |
| this patch | open | 0.29 | none | 0.16 | 0.29 |
| this patch | close | 0.29 | none | 0.16 | 0.29 |

**`long`, an 80 ms task in the morph's second frame**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 4: 11 ms); 1 (read in frame 4: 8 ms); 1 (read in frame 4: 11 ms) | 0.07 to 0.11 | 0.17 to 0.27 |
| v11.1.1 | close | 0.65 to 0.68 | 0.664 (read in frame 4: 10 ms); 0.683 (read in frame 4: 9 ms); 0.646 (read in frame 4: 10 ms) | 0.08 to 0.09 | 0.19 to 0.23 |
| this patch | open | 0.45 to 0.48 | 0.485 (read in frame 4: 8 ms); 0.459 (read in frame 4: 9 ms); 0.454 (read in frame 4: 11 ms) | 0.05 to 0.09 | 0.09 to 0.17 |
| this patch | close | 0.41 to 0.44 | 0.442 (read in frame 4: 10 ms); 0.43 (read in frame 4: 10 ms); 0.415 (read in frame 4: 8 ms) | 0.02 to 0.04 | 0.04 to 0.07 |

**`quarter`** (the close 20 ms after an open that ran at 80 ms frames landed, or 400 ms after, or on a fresh page; an 80 ms task in the close's arming task or its first frame)

| tree | the task in | placement | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | the arming task | fresh page | 0.31 | none | 0.09 | 0.21 |
| v11.1.1 | the arming task | 20 ms after | 0.33 to 0.39 | none | 0.06 to 0.15 | 0.14 to 0.39 |
| v11.1.1 | the arming task | 400 ms after | 0.43 to 0.47 | 0.469 (read in frame 2: 16 ms, the one before 26 ms); 0.428 (read in frame 2: 16 ms, the one before 24 ms) | 0.17 to 0.19 | 0.43 to 0.47 |
| v11.1.1 | the first frame | fresh page | 0.88 | 0.876 (read in frame 2: 10 ms, the one before 92 ms) | 0.67 | 0.88 |
| v11.1.1 | the first frame | 20 ms after | 0.88 | 0.876 (read in frame 2: 14 ms, the one before 115 ms); 0.876 (read in frame 2: 17 ms, the one before 93 ms) | 0.67 to 0.77 | 0.88 |
| v11.1.1 | the first frame | 400 ms after | 0.88 | 0.876 (read in frame 2: 16 ms, the one before 109 ms); 0.876 (read in frame 2: 15 ms, the one before 102 ms) | 0.71 to 0.75 | 0.88 |
| this patch | the arming task | fresh page | 0.29 | none | 0.16 | 0.29 |
| this patch | the arming task | 20 ms after | 0.29 to 0.42 | 0.419 (read in frame 2: 17 ms, the one before 28 ms) | 0.16 to 0.23 | 0.29 to 0.42 |
| this patch | the arming task | 400 ms after | 0.29 | none | 0.16 | 0.29 |
| this patch | the first frame | fresh page | 0.31 | none | 0.17 | 0.31 |
| this patch | the first frame | 20 ms after | 0.31 | none | 0.17 | 0.31 |
| this patch | the first frame | 400 ms after | 0.31 | none | 0.17 | 0.31 |

