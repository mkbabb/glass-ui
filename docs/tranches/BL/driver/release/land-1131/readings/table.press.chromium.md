## Summary

| scheme | state | build | reads | under 4.5 | lowest | where | press not engaged |
|---|---|---|---|---|---|---|---|
| dark | hover | fix | 10 | 0 | 4.59 | main dark fine-1440 page-secondary-hover | 0 |
| dark | hover | rows | 10 | 0 | 4.59 | main dark fine-1440 page-secondary-hover | 0 |
| dark | press | fix | 20 | 0 | 4.72 | main dark coarse-390 page-secondary-press | 0 |
| dark | press | rows | 20 | 20 | 3.67 | main dark coarse-390 page-secondary-press | 0 |
| dark | rest | fix | 20 | 0 | 5.68 | main dark coarse-390 page-secondary-rest | 0 |
| dark | rest | rows | 20 | 0 | 5.68 | main dark coarse-390 page-secondary-rest | 0 |
| light | hover | fix | 10 | 0 | 4.69 | main light fine-1440 card-primary-hover | 0 |
| light | hover | rows | 10 | 0 | 4.69 | main light fine-1440 card-primary-hover | 0 |
| light | press | fix | 20 | 0 | 4.76 | main light coarse-390 card-primary-press | 0 |
| light | press | rows | 20 | 4 | 4.09 | main light coarse-390 card-primary-press | 0 |
| light | rest | fix | 20 | 0 | 5.93 | main light coarse-390 card-primary-rest | 0 |
| light | rest | rows | 20 | 0 | 5.93 | main light coarse-390 card-primary-rest | 0 |

# The press witness, chromium (149.0.7827.55)

Under Reduce Motion, at 2x, a new context per cell. `rows`: v11.3.0 with the WCAG rows 1
to 8 (`9fa168b88`); `fix`: the head (`c897e1ab7` and on). Each figure is the highest ratio
of a drawn glyph pixel to the ground under it, the text shot drawn and then made
transparent.

| cell | reading | rows | fix | :active | ink on ground (fix) |
|---|---|---|---|---|---|
| dialog dark coarse-390 | dialog-primary-press | 4.23 **under 4.5** | 5.45 | True | #f7b7ad on #5e4037 |
| dialog dark coarse-390 | dialog-primary-rest | 6.54 | 6.54 | False | #fc9285 on #412218 |
| dialog dark coarse-390 | dialog-secondary-press | 4.13 **under 4.5** | 5.31 | True | #f7b7ad on #5f4238 |
| dialog dark coarse-390 | dialog-secondary-rest | 6.37 | 6.37 | False | #fc9285 on #432419 |
| dialog dark fine-1440 | dialog-primary-hover | 5.32 | 5.32 | False | #fc9285 on #4f3127 |
| dialog dark fine-1440 | dialog-primary-press | 4.25 **under 4.5** | 5.47 | True | #f7b7ad on #5d4037 |
| dialog dark fine-1440 | dialog-primary-rest | 6.59 | 6.59 | False | #fc9285 on #412118 |
| dialog dark fine-1440 | dialog-secondary-hover | 5.14 | 5.14 | False | #fc9285 on #523329 |
| dialog dark fine-1440 | dialog-secondary-press | 4.13 **under 4.5** | 5.31 | True | #f7b7ad on #5f4238 |
| dialog dark fine-1440 | dialog-secondary-rest | 6.37 | 6.37 | False | #fc9285 on #432419 |
| dialog light coarse-390 | dialog-primary-press | 6.99 | 8.14 | True | #060505 on #ba9e92 |
| dialog light coarse-390 | dialog-primary-rest | 8.35 | 8.35 | False | #1c1917 on #c8aea1 |
| dialog light coarse-390 | dialog-secondary-press | 7.48 | 8.7 | True | #060505 on #bfa498 |
| dialog light coarse-390 | dialog-secondary-rest | 8.8 | 8.8 | False | #1c1917 on #cfb2a6 |
| dialog light fine-1440 | dialog-primary-hover | 7.48 | 7.48 | False | #1c1917 on #bfa498 |
| dialog light fine-1440 | dialog-primary-press | 6.99 | 8.14 | True | #060505 on #ba9e92 |
| dialog light fine-1440 | dialog-primary-rest | 8.37 | 8.37 | False | #1c1917 on #c9aea1 |
| dialog light fine-1440 | dialog-secondary-hover | 7.89 | 7.89 | False | #1c1917 on #c5a89e |
| dialog light fine-1440 | dialog-secondary-press | 7.48 | 8.7 | True | #060505 on #bfa498 |
| dialog light fine-1440 | dialog-secondary-rest | 8.78 | 8.78 | False | #1c1917 on #ceb2a6 |
| main dark coarse-390 | card-primary-press | 4.05 **under 4.5** | 5.2 | True | #f7b7ad on #614339 |
| main dark coarse-390 | card-primary-rest | 6.22 | 6.22 | False | #fc9285 on #46251b |
| main dark coarse-390 | card-secondary-press | 3.92 **under 4.5** | 5.04 | True | #f7b7ad on #63453b |
| main dark coarse-390 | card-secondary-rest | 6.06 | 6.06 | False | #fc9285 on #48271c |
| main dark coarse-390 | page-primary-press | 3.83 **under 4.5** | 4.93 | True | #f7b7ad on #66463a |
| main dark coarse-390 | page-primary-rest | 5.89 | 5.89 | False | #fc9285 on #4c281c |
| main dark coarse-390 | page-secondary-press | 3.67 **under 4.5** | 4.72 | True | #f7b7ad on #68493e |
| main dark coarse-390 | page-secondary-rest | 5.68 | 5.68 | False | #fc9285 on #4e2b1f |
| main dark coarse-390 ground #27201a | card-primary-press | 4.09 **under 4.5** | 5.26 | True | #f7b7ad on #5f4338 |
| main dark coarse-390 ground #27201a | card-primary-rest | 6.31 | 6.31 | False | #fc9285 on #43251b |
| main dark coarse-390 ground #27201a | card-secondary-press | 4 **under 4.5** | 5.14 | True | #f7b7ad on #61443b |
| main dark coarse-390 ground #27201a | card-secondary-rest | 6.15 | 6.15 | False | #fc9285 on #45271c |
| main dark coarse-390 ground #27201a | page-primary-press | 3.91 **under 4.5** | 5.02 | True | #f7b7ad on #64453a |
| main dark coarse-390 ground #27201a | page-primary-rest | 6.03 | 6.03 | False | #fc9285 on #49271c |
| main dark coarse-390 ground #27201a | page-secondary-press | 3.78 **under 4.5** | 4.87 | True | #f7b7ad on #66473d |
| main dark coarse-390 ground #27201a | page-secondary-rest | 5.79 | 5.79 | False | #fc9285 on #4a2b1f |
| main dark fine-1440 | card-primary-hover | 5.02 | 5.02 | False | #fc9285 on #53352a |
| main dark fine-1440 | card-primary-press | 4.05 **under 4.5** | 5.2 | True | #f7b7ad on #614339 |
| main dark fine-1440 | card-primary-rest | 6.22 | 6.22 | False | #fc9285 on #46251b |
| main dark fine-1440 | card-secondary-hover | 4.87 | 4.87 | False | #fc9285 on #55372c |
| main dark fine-1440 | card-secondary-press | 3.92 **under 4.5** | 5.04 | True | #f7b7ad on #63453b |
| main dark fine-1440 | card-secondary-rest | 6.06 | 6.06 | False | #fc9285 on #48271c |
| main dark fine-1440 | page-primary-hover | 4.75 | 4.75 | False | #fc9285 on #58382c |
| main dark fine-1440 | page-primary-press | 3.83 **under 4.5** | 4.93 | True | #f7b7ad on #66463a |
| main dark fine-1440 | page-primary-rest | 5.91 | 5.91 | False | #fc9285 on #4b281e |
| main dark fine-1440 | page-secondary-hover | 4.59 | 4.59 | False | #fc9285 on #5b3a2f |
| main dark fine-1440 | page-secondary-press | 3.71 **under 4.5** | 4.77 | True | #f7b7ad on #68483d |
| main dark fine-1440 | page-secondary-rest | 5.68 | 5.68 | False | #fc9285 on #4e2b1f |
| main dark fine-1440 ground #27201a | card-primary-hover | 5.12 | 5.12 | False | #fc9285 on #51342a |
| main dark fine-1440 ground #27201a | card-primary-press | 4.09 **under 4.5** | 5.26 | True | #f7b7ad on #5f4338 |
| main dark fine-1440 ground #27201a | card-primary-rest | 6.31 | 6.31 | False | #fc9285 on #43251b |
| main dark fine-1440 ground #27201a | card-secondary-hover | 4.96 | 4.96 | False | #fc9285 on #53362c |
| main dark fine-1440 ground #27201a | card-secondary-press | 4 **under 4.5** | 5.14 | True | #f7b7ad on #61443b |
| main dark fine-1440 ground #27201a | card-secondary-rest | 6.15 | 6.15 | False | #fc9285 on #45271c |
| main dark fine-1440 ground #27201a | page-primary-hover | 4.85 | 4.85 | False | #fc9285 on #56372b |
| main dark fine-1440 ground #27201a | page-primary-press | 3.92 **under 4.5** | 5.04 | True | #f7b7ad on #63453b |
| main dark fine-1440 ground #27201a | page-primary-rest | 6.06 | 6.06 | False | #fc9285 on #48271d |
| main dark fine-1440 ground #27201a | page-secondary-hover | 4.72 | 4.72 | False | #fc9285 on #59382f |
| main dark fine-1440 ground #27201a | page-secondary-press | 3.8 **under 4.5** | 4.89 | True | #f7b7ad on #65473e |
| main dark fine-1440 ground #27201a | page-secondary-rest | 5.83 | 5.83 | False | #fc9285 on #4c291f |
| main light coarse-390 | card-primary-press | 4.09 **under 4.5** | 4.76 | True | #060505 on #957364 |
| main light coarse-390 | card-primary-rest | 5.93 | 5.93 | False | #1c1917 on #b18f82 |
| main light coarse-390 | card-secondary-press | 4.51 | 5.25 | True | #060505 on #9c7a6c |
| main light coarse-390 | card-secondary-rest | 6.49 | 6.49 | False | #1c1917 on #b9968a |
| main light coarse-390 | page-primary-press | 5.5 | 6.41 | True | #060505 on #ac8979 |
| main light coarse-390 | page-primary-rest | 8.63 | 8.63 | False | #1c1917 on #d2af9e |
| main light coarse-390 | page-secondary-press | 6.39 | 7.44 | True | #060505 on #b89585 |
| main light coarse-390 | page-secondary-rest | 9.89 | 9.89 | False | #1c1917 on #e0bbac |
| main light coarse-390 ground #fdf3ea | card-primary-press | 4.13 **under 4.5** | 4.81 | True | #060505 on #957465 |
| main light coarse-390 ground #fdf3ea | card-primary-rest | 6.01 | 6.01 | False | #1c1917 on #b29084 |
| main light coarse-390 ground #fdf3ea | card-secondary-press | 4.55 | 5.3 | True | #060505 on #9c7b6d |
| main light coarse-390 ground #fdf3ea | card-secondary-rest | 6.57 | 6.57 | False | #1c1917 on #ba978c |
| main light coarse-390 ground #fdf3ea | page-primary-press | 5.61 | 6.53 | True | #060505 on #ac8b7b |
| main light coarse-390 ground #fdf3ea | page-primary-rest | 8.76 | 8.76 | False | #1c1917 on #d1b1a2 |
| main light coarse-390 ground #fdf3ea | page-secondary-press | 6.46 | 7.52 | True | #060505 on #b89688 |
| main light coarse-390 ground #fdf3ea | page-secondary-rest | 9.98 | 9.98 | False | #1c1917 on #e0bcb0 |
| main light fine-1440 | card-primary-hover | 4.69 | 4.69 | False | #1c1917 on #9f7d6d |
| main light fine-1440 | card-primary-press | 4.15 **under 4.5** | 4.83 | True | #060505 on #967465 |
| main light fine-1440 | card-primary-rest | 6.06 | 6.06 | False | #1c1917 on #b29183 |
| main light fine-1440 | card-secondary-hover | 5.19 | 5.19 | False | #1c1917 on #a68576 |
| main light fine-1440 | card-secondary-press | 4.53 | 5.27 | True | #060505 on #9d7a6d |
| main light fine-1440 | card-secondary-rest | 6.57 | 6.57 | False | #1c1917 on #ba978c |
| main light fine-1440 | page-primary-hover | 6.42 | 6.42 | False | #1c1917 on #b79685 |
| main light fine-1440 | page-primary-press | 5.55 | 6.46 | True | #060505 on #ac8a79 |
| main light fine-1440 | page-primary-rest | 8.64 | 8.64 | False | #1c1917 on #d2af9f |
| main light fine-1440 | page-secondary-hover | 7.55 | 7.55 | False | #1c1917 on #c6a393 |
| main light fine-1440 | page-secondary-press | 6.45 | 7.5 | True | #060505 on #b89685 |
| main light fine-1440 | page-secondary-rest | 9.89 | 9.89 | False | #1c1917 on #e0bbad |
| main light fine-1440 ground #fdf3ea | card-primary-hover | 4.74 | 4.74 | False | #1c1917 on #9f7e6f |
| main light fine-1440 ground #fdf3ea | card-primary-press | 4.15 **under 4.5** | 4.83 | True | #060505 on #967466 |
| main light fine-1440 ground #fdf3ea | card-primary-rest | 6.14 | 6.14 | False | #1c1917 on #b39285 |
| main light fine-1440 ground #fdf3ea | card-secondary-hover | 5.24 | 5.24 | False | #1c1917 on #a88579 |
| main light fine-1440 ground #fdf3ea | card-secondary-press | 4.57 | 5.32 | True | #060505 on #9d7b6e |
| main light fine-1440 ground #fdf3ea | card-secondary-rest | 6.66 | 6.66 | False | #1c1917 on #bb988e |
| main light fine-1440 ground #fdf3ea | page-primary-hover | 6.49 | 6.49 | False | #1c1917 on #b79787 |
| main light fine-1440 ground #fdf3ea | page-primary-press | 5.61 | 6.53 | True | #060505 on #ac8b7b |
| main light fine-1440 ground #fdf3ea | page-primary-rest | 8.76 | 8.76 | False | #1c1917 on #d1b1a2 |
| main light fine-1440 ground #fdf3ea | page-secondary-hover | 7.63 | 7.63 | False | #1c1917 on #c6a497 |
| main light fine-1440 ground #fdf3ea | page-secondary-press | 6.51 | 7.58 | True | #060505 on #b89788 |
| main light fine-1440 ground #fdf3ea | page-secondary-rest | 10.06 | 10.06 | False | #1c1917 on #e0bdb0 |
