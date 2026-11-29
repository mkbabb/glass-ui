
cpu

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.33 to 0.39 (0 of 6 over 0.4) | 0.08 to 0.12 | 0.13 to 0.16 | 0.64 to 0.71 | 17 to 23 | 583 to 585 |
| v11.1.1 | close | 0.26 to 0.33 (0 of 6 over 0.4) | 0.08 to 0.1 | 0.13 to 0.16 | 0.62 to 0.7 | 19 to 42 | 583 to 602 |
| this patch | open | 0.24 to 0.26 (0 of 6 over 0.4) | 0.04 to 0.05 | 0.13 to 0.14 | 0 to 0.03 | 17 to 21 | 301 to 318 |
| this patch | close | 0.23 to 0.25 (0 of 6 over 0.4) | 0.03 to 0.05 | 0.13 to 0.14 | 0 to 0.07 | 29 to 40 | 320 to 339 |

long: an 80 ms task inside the arming task

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.33 to 0.34 (0 of 3 over 0.4) | 0.08 to 0.1 | 0.14 | 0.68 to 0.71 | 100 to 106 | 666 to 672 |
| v11.1.1 | close | 0.25 to 0.32 (0 of 3 over 0.4) | 0.08 to 0.1 | 0.13 to 0.15 | 0.68 to 0.7 | 103 to 121 | 672 to 686 |
| this patch | open | 0.23 to 0.25 (0 of 3 over 0.4) | 0.07 to 0.1 | 0.13 to 0.14 | 0 to 0.02 | 101 to 103 | 383 to 384 |
| this patch | close | 0.23 to 0.26 (0 of 3 over 0.4) | 0.07 to 0.1 | 0.13 to 0.14 | 0 to 0.01 | 104 to 121 | 388 to 406 |

long: an 80 ms task in the morph's second frame

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.99 to 1 (3 of 3 over 0.4) | 0.08 to 0.12 | 0.62 to 0.64 | 0.32 to 0.41 | 89 to 92 | 583 to 584 |
| v11.1.1 | close | 0.63 to 0.68 (3 of 3 over 0.4) | 0.08 to 0.11 | 0.63 to 0.64 | 0.32 to 0.39 | 88 to 93 | 586 to 618 |
| this patch | open | 0.25 to 0.3 (0 of 3 over 0.4) | 0.03 to 0.07 | 0.14 to 0.16 | 0.04 to 0.09 | 90 to 92 | 382 to 387 |
| this patch | close | 0.22 to 0.26 (0 of 3 over 0.4) | 0.04 | 0.13 to 0.14 | 0 to 0.04 | 88 to 90 | 401 to 422 |

reverse

| tree | reversal | the plate's width step in each frame after it (px) | largest face step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | an open, by Escape at 0.35 | 87.44, 40.71, -4, -17.42, -28.99 | 0.458 |
| v11.1.1 | a close, by a press on the seal at 0.35 | -95.26, -43.7, 4.34, 32.31, 50.64 | 0.415 |
| this patch | an open, by Escape at 0.35 | 74.13, 46.36, -1.85, -13.91, -41.44 | 0.272 |
| this patch | a close, by a press on the seal at 0.35 | -80.09, -47.18, 8.26, 37.15, 47.56 | 0.252 |

insert, at rest: what the folded summary paints after a change (opacity)

| tree | node added: the text beside it | node added: the node | node removed: the text that stayed | text changed | filled after empty |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 |
| this patch | stays at 1 | first frame 0.13, full after 200 ms, largest rise 0.128 | stays at 1 | stays at 1 | first frame 0.137, full after 200 ms, largest rise 0.121 |

insert, the rest

| tree | node added, then an open 60 ms later: the node | a node with its own entrance (a scale): the node / the text beside it | a node that fades itself in: the node / the text beside it |
| --- | --- | --- | --- |
| v11.1.1 | first frame 1, largest rise 0, largest fall 0.147 | stays at 1 / stays at 1 | first frame 0, full after 233 ms, largest rise 0.122 / stays at 1 |
| this patch | first frame 0.137, largest rise 0.128, largest fall 0.247 | stays at 1 / stays at 1 | first frame 0, full after 217 ms, largest rise 0.153 / stays at 1 |
