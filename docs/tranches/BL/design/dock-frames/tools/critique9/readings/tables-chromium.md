## chromium

**`cpu` (Chromium's 4x CPU throttle; WebKit as the machine was), 6 opens and 6 closes**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.28 to 0.88 | 0.876 (read in frame 3: 17 ms); 0.451 (read in frame 3: 8.3 ms); 0.441 (read in frame 3: 9 ms) | 0.11 to 0.45 | 0.28 to 0.88 |
| v11.1.1 | close | 0.63 to 0.88 | 0.876 (read in frame 3: 16.7 ms); 0.63 (read in frame 3: 16.7 ms); 0.876 (read in frame 3: 17.2 ms); 0.807 (read in frame 3: 8.4 ms); 0.807 (read in frame 3: 7.8 ms); 0.876 (read in frame 3: 9.1 ms) | 0.25 to 0.59 | 0.63 to 0.88 |
| this patch | open | 0.24 to 0.38 | none | 0 to 0.03 | 0 to 0.06 |
| this patch | close | 0.14 to 0.29 | none | 0 to 0.01 | 0 to 0.01 |

**`long`, an 80 ms task in the arming task**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 3: 8.3 ms); 1 (read in frame 3: 8.3 ms); 1 (read in frame 3: 8.8 ms) | 0.56 to 0.62 | 1 |
| v11.1.1 | close | 0.88 | 0.876 (read in frame 3: 8.3 ms); 0.876 (read in frame 3: 8.3 ms); 0.876 (read in frame 3: 8.7 ms) | 0.62 | 0.88 |
| this patch | open | 0.29 to 0.32 | none | 0.16 to 0.18 | 0.29 to 0.32 |
| this patch | close | 0.29 to 0.33 | none | 0.16 to 0.18 | 0.29 to 0.33 |

**`long`, an 80 ms task in the morph's second frame**

| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 | 1 (read in frame 4: 7.4 ms); 1 (read in frame 4: 8.3 ms); 1 (read in frame 4: 8.2 ms) | 0.05 | 0.13 |
| v11.1.1 | close | 0.74 to 0.75 | 0.75 (read in frame 4: 8.3 ms); 0.741 (read in frame 4: 8.3 ms); 0.74 (read in frame 4: 9.3 ms) | 0.05 | 0.13 to 0.14 |
| this patch | open | 0.37 to 0.41 | 0.405 (read in frame 4: 16.5 ms) | 0.01 to 0.02 | 0.02 to 0.03 |
| this patch | close | 0.29 to 0.39 | none | 0 to 0.01 | 0 to 0.03 |

**`quarter`** (the close 20 ms after an open that ran at 80 ms frames landed, or 400 ms after, or on a fresh page; an 80 ms task in the close's arming task or its first frame)

| tree | the task in | placement | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |
| --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | the arming task | fresh page | 0.18 | none | 0.05 | 0.13 |
| v11.1.1 | the arming task | 20 ms after | 0.15 to 0.21 | none | 0.05 to 0.08 | 0.12 to 0.21 |
| v11.1.1 | the arming task | 400 ms after | 0.17 to 0.2 | none | 0.05 | 0.12 |
| v11.1.1 | the first frame | fresh page | 0.88 | 0.876 (read in frame 2: 10 ms, the one before 82.1 ms) | 0.61 | 0.88 |
| v11.1.1 | the first frame | 20 ms after | 0.88 | 0.876 (read in frame 2: 7.7 ms, the one before 83.6 ms); 0.876 (read in frame 2: 16.8 ms, the one before 83.2 ms) | 0.62 | 0.88 |
| v11.1.1 | the first frame | 400 ms after | 0.88 | 0.876 (read in frame 2: 8.2 ms, the one before 84.8 ms); 0.876 (read in frame 2: 7.9 ms, the one before 83.6 ms) | 0.62 to 0.63 | 0.88 |
| this patch | the arming task | fresh page | 0.29 | none | 0.16 | 0.29 |
| this patch | the arming task | 20 ms after | 0.29 | none | 0.16 | 0.29 |
| this patch | the arming task | 400 ms after | 0.29 | none | 0.16 | 0.29 |
| this patch | the first frame | fresh page | 0.29 | none | 0.16 | 0.29 |
| this patch | the first frame | 20 ms after | 0.29 to 0.34 | none | 0.16 to 0.18 | 0.29 to 0.34 |
| this patch | the first frame | 400 ms after | 0.29 | none | 0.16 | 0.29 |

