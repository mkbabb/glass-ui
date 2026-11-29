
cpu

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.28 to 0.45 (1 of 6 over 0.4) | 0.06 to 0.18 | 0.11 to 0.18 | 0.69 to 0.7 | 16 to 25 | 557 to 567 |
| v11.1.1 | close | 0.45 to 0.78 (6 of 6 over 0.4) | 0.18 to 0.31 | 0.18 to 0.31 | 0.64 to 0.7 | 25 to 41 | 557 to 574 |
| this patch | open | 0.13 to 0.21 (0 of 6 over 0.4) | 0 to 0.01 | 0.07 to 0.12 | 0.04 to 0.09 | 9 to 27 | 290 to 310 |
| this patch | close | 0.14 to 0.23 (0 of 6 over 0.4) | 0 to 0.01 | 0.07 to 0.13 | 0.04 to 0.09 | 18 to 41 | 308 to 334 |

long: an 80 ms task inside the arming task

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 (3 of 3 over 0.4) | 0.56 to 0.57 | 0.56 to 0.57 | 0.38 to 0.39 | 75 | 567 to 568 |
| v11.1.1 | close | 0.88 (3 of 3 over 0.4) | 0.62 | 0.62 | 0.33 | 83 to 84 | 558 to 567 |
| this patch | open | 0.14 (0 of 3 over 0.4) | 0.05 to 0.06 | 0.07 | 0.08 to 0.09 | 76 to 83 | 341 to 351 |
| this patch | close | 0.14 to 0.15 (0 of 3 over 0.4) | 0.05 | 0.07 to 0.08 | 0.07 to 0.09 | 83 to 84 | 349 to 351 |

long: an 80 ms task in the morph's second frame

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 (3 of 3 over 0.4) | 0.05 | 0.57 | 0.33 | 75 to 76 | 557 to 559 |
| v11.1.1 | close | 0.73 to 0.75 (3 of 3 over 0.4) | 0.05 to 0.06 | 0.6 to 0.61 | 0.28 to 0.29 | 82 to 84 | 557 to 567 |
| this patch | open | 0.16 to 0.17 (0 of 3 over 0.4) | 0.01 to 0.02 | 0.09 | 0.06 to 0.09 | 74 to 82 | 340 to 350 |
| this patch | close | 0.13 to 0.22 (0 of 3 over 0.4) | 0 | 0.07 to 0.12 | 0.06 to 0.08 | 75 to 84 | 349 to 358 |

reverse

| tree | reversal | the plate's width step in each frame after it (px) | largest face step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | an open, by Escape at 0.35 | 45.72, 50.54, 3.12, -6.84, -13.85 | 0.483 |
| v11.1.1 | a close, by a press on the seal at 0.35 | -47.85, -50.29, -2.99, 6.9, 14.13 | 0.48 |
| this patch | an open, by Escape at 0.35 | 45.28, 34.11, 15.87, 4.22, -6.38 | 0.134 |
| this patch | a close, by a press on the seal at 0.35 | -44.8, -30.73, -18.3, -2.9, 5.92 | 0.148 |

insert, at rest: what the folded summary paints after a change (opacity)

| tree | node added: the text beside it | node added: the node | node removed: the text that stayed | text changed | filled after empty |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 |
| this patch | stays at 1 | first frame 0.064, full after 191.5 ms, largest rise 0.071 | stays at 1 | stays at 1 | first frame 0.07, full after 191.9 ms, largest rise 0.067 |

insert, the rest

| tree | node added, then an open 60 ms later: the node | a node with its own entrance (a scale): the node / the text beside it | a node that fades itself in: the node / the text beside it |
| --- | --- | --- | --- |
| v11.1.1 | first frame 1, largest rise 0, largest fall 0.081 | stays at 1 / stays at 1 | first frame 0, full after 208.3 ms, largest rise 0.069 / stays at 1 |
| this patch | first frame 0.063, largest rise 0.07, largest fall 0.139 | stays at 1 / stays at 1 | first frame 0, full after 209.9 ms, largest rise 0.071 / stays at 1 |
