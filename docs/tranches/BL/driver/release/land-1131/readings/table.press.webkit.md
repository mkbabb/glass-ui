## Summary

| scheme | state | build | reads | under 4.5 | lowest | where | press not engaged |
|---|---|---|---|---|---|---|---|
| dark | hover | fix | 10 | 0 | 4.56 | main dark fine-1440 page-secondary-hover | 0 |
| dark | hover | rows | 10 | 0 | 4.56 | main dark fine-1440 page-secondary-hover | 0 |
| dark | press | fix | 20 | 0 | 4.76 | main dark coarse-390 page-secondary-press | 0 |
| dark | press | rows | 20 | 20 | 3.7 | main dark coarse-390 page-secondary-press | 0 |
| dark | rest | fix | 20 | 0 | 5.67 | main dark coarse-390 page-secondary-rest | 0 |
| dark | rest | rows | 20 | 0 | 5.67 | main dark coarse-390 page-secondary-rest | 0 |
| light | hover | fix | 10 | 0 | 5.22 | main light fine-1440 card-primary-hover | 0 |
| light | hover | rows | 10 | 0 | 5.22 | main light fine-1440 card-primary-hover | 0 |
| light | press | fix | 20 | 0 | 5.32 | main light coarse-390 card-primary-press | 0 |
| light | press | rows | 20 | 0 | 4.57 | main light coarse-390 card-primary-press | 0 |
| light | rest | fix | 20 | 0 | 6.81 | main light coarse-390 card-primary-rest | 0 |
| light | rest | rows | 20 | 0 | 6.81 | main light coarse-390 card-primary-rest | 0 |

# The press witness, webkit (26.5)

Under Reduce Motion, at 2x, a new context per cell. `rows`: v11.3.0 with the WCAG rows 1
to 8 (`9fa168b88`); `fix`: the head (`c897e1ab7` and on). Each figure is the highest ratio
of a drawn glyph pixel to the ground under it, the text shot drawn and then made
transparent.

| cell | reading | rows | fix | :active | ink on ground (fix) |
|---|---|---|---|---|---|
| dialog dark coarse-390 | dialog-primary-press | 4.11 **under 4.5** | 5.28 | True | #f7b7ad on #5e4338 |
| dialog dark coarse-390 | dialog-primary-rest | 6.43 | 6.43 | False | #fc9285 on #41241a |
| dialog dark coarse-390 | dialog-secondary-press | 4.04 **under 4.5** | 5.19 | True | #f7b7ad on #5f443a |
| dialog dark coarse-390 | dialog-secondary-rest | 6.28 | 6.28 | False | #fc9285 on #44251b |
| dialog dark fine-1440 | dialog-primary-hover | 5.14 | 5.14 | False | #fc9285 on #503429 |
| dialog dark fine-1440 | dialog-primary-press | 4.11 **under 4.5** | 5.28 | True | #f7b7ad on #5e4338 |
| dialog dark fine-1440 | dialog-primary-rest | 6.43 | 6.43 | False | #fc9285 on #41241a |
| dialog dark fine-1440 | dialog-secondary-hover | 5.04 | 5.04 | False | #fc9285 on #52352b |
| dialog dark fine-1440 | dialog-secondary-press | 4.04 **under 4.5** | 5.19 | True | #f7b7ad on #5f443a |
| dialog dark fine-1440 | dialog-secondary-rest | 6.28 | 6.28 | False | #fc9285 on #44251b |
| dialog light coarse-390 | dialog-primary-press | 6.57 | 7.65 | True | #060505 on #b4998e |
| dialog light coarse-390 | dialog-primary-rest | 7.64 | 7.64 | False | #1c1917 on #c0a69b |
| dialog light coarse-390 | dialog-secondary-press | 7.03 | 8.18 | True | #060505 on #b99f93 |
| dialog light coarse-390 | dialog-secondary-rest | 8.02 | 8.02 | False | #1c1917 on #c5aaa0 |
| dialog light fine-1440 | dialog-primary-hover | 7.03 | 7.03 | False | #1c1917 on #b99f93 |
| dialog light fine-1440 | dialog-primary-press | 6.57 | 7.65 | True | #060505 on #b4998e |
| dialog light fine-1440 | dialog-primary-rest | 7.64 | 7.64 | False | #1c1917 on #c0a69b |
| dialog light fine-1440 | dialog-secondary-hover | 7.29 | 7.29 | False | #1c1917 on #bca297 |
| dialog light fine-1440 | dialog-secondary-press | 7.03 | 8.18 | True | #060505 on #b99f93 |
| dialog light fine-1440 | dialog-secondary-rest | 8.02 | 8.02 | False | #1c1917 on #c5aaa0 |
| main dark coarse-390 | card-primary-press | 3.94 **under 4.5** | 5.07 | True | #f7b7ad on #62453b |
| main dark coarse-390 | card-primary-rest | 6.06 | 6.06 | False | #fc9285 on #48271d |
| main dark coarse-390 | card-secondary-press | 3.82 **under 4.5** | 4.91 | True | #f7b7ad on #64473d |
| main dark coarse-390 | card-secondary-rest | 5.89 | 5.89 | False | #fc9285 on #4a291f |
| main dark coarse-390 | page-primary-press | 3.82 **under 4.5** | 4.91 | True | #f7b7ad on #64473e |
| main dark coarse-390 | page-primary-rest | 5.86 | 5.86 | False | #fc9285 on #492a20 |
| main dark coarse-390 | page-secondary-press | 3.7 **under 4.5** | 4.76 | True | #f7b7ad on #664940 |
| main dark coarse-390 | page-secondary-rest | 5.67 | 5.67 | False | #fc9285 on #4c2c22 |
| main dark coarse-390 ground #27201a | card-primary-press | 4.02 **under 4.5** | 5.17 | True | #f7b7ad on #60443a |
| main dark coarse-390 ground #27201a | card-primary-rest | 6.19 | 6.19 | False | #fc9285 on #45261d |
| main dark coarse-390 ground #27201a | card-secondary-press | 3.89 **under 4.5** | 5.01 | True | #f7b7ad on #62463d |
| main dark coarse-390 ground #27201a | card-secondary-rest | 6 | 6 | False | #fc9285 on #48281e |
| main dark coarse-390 ground #27201a | page-primary-press | 3.89 **under 4.5** | 5.01 | True | #f7b7ad on #62463d |
| main dark coarse-390 ground #27201a | page-primary-rest | 6.02 | 6.02 | False | #fc9285 on #472820 |
| main dark coarse-390 ground #27201a | page-secondary-press | 3.77 **under 4.5** | 4.85 | True | #f7b7ad on #64483f |
| main dark coarse-390 ground #27201a | page-secondary-rest | 5.78 | 5.78 | False | #fc9285 on #4a2b21 |
| main dark fine-1440 | card-primary-hover | 4.92 | 4.92 | False | #fc9285 on #55362c |
| main dark fine-1440 | card-primary-press | 3.94 **under 4.5** | 5.07 | True | #f7b7ad on #62453b |
| main dark fine-1440 | card-primary-rest | 6.06 | 6.06 | False | #fc9285 on #48271d |
| main dark fine-1440 | card-secondary-hover | 4.75 | 4.75 | False | #fc9285 on #58382e |
| main dark fine-1440 | card-secondary-press | 3.82 **under 4.5** | 4.91 | True | #f7b7ad on #64473d |
| main dark fine-1440 | card-secondary-rest | 5.89 | 5.89 | False | #fc9285 on #4a291f |
| main dark fine-1440 | page-primary-hover | 4.72 | 4.72 | False | #fc9285 on #57392f |
| main dark fine-1440 | page-primary-press | 3.82 **under 4.5** | 4.91 | True | #f7b7ad on #64473e |
| main dark fine-1440 | page-primary-rest | 5.86 | 5.86 | False | #fc9285 on #492a20 |
| main dark fine-1440 | page-secondary-hover | 4.56 | 4.56 | False | #fc9285 on #5a3b31 |
| main dark fine-1440 | page-secondary-press | 3.7 **under 4.5** | 4.76 | True | #f7b7ad on #664940 |
| main dark fine-1440 | page-secondary-rest | 5.67 | 5.67 | False | #fc9285 on #4c2c22 |
| main dark fine-1440 ground #27201a | card-primary-hover | 5.01 | 5.01 | False | #fc9285 on #53352c |
| main dark fine-1440 ground #27201a | card-primary-press | 4.02 **under 4.5** | 5.17 | True | #f7b7ad on #60443a |
| main dark fine-1440 ground #27201a | card-primary-rest | 6.19 | 6.19 | False | #fc9285 on #45261d |
| main dark fine-1440 ground #27201a | card-secondary-hover | 4.84 | 4.84 | False | #fc9285 on #56372e |
| main dark fine-1440 ground #27201a | card-secondary-press | 3.89 **under 4.5** | 5.01 | True | #f7b7ad on #62463d |
| main dark fine-1440 ground #27201a | card-secondary-rest | 6 | 6 | False | #fc9285 on #48281e |
| main dark fine-1440 ground #27201a | page-primary-hover | 4.82 | 4.82 | False | #fc9285 on #55382e |
| main dark fine-1440 ground #27201a | page-primary-press | 3.89 **under 4.5** | 5.01 | True | #f7b7ad on #62463d |
| main dark fine-1440 ground #27201a | page-primary-rest | 6.02 | 6.02 | False | #fc9285 on #472820 |
| main dark fine-1440 ground #27201a | page-secondary-hover | 4.67 | 4.67 | False | #fc9285 on #573a31 |
| main dark fine-1440 ground #27201a | page-secondary-press | 3.77 **under 4.5** | 4.85 | True | #f7b7ad on #64483f |
| main dark fine-1440 ground #27201a | page-secondary-rest | 5.78 | 5.78 | False | #fc9285 on #4a2b21 |
| main light coarse-390 | card-primary-press | 4.57 | 5.32 | True | #060505 on #9d7b6d |
| main light coarse-390 | card-primary-rest | 6.81 | 6.81 | False | #1c1917 on #bd9a8e |
| main light coarse-390 | card-secondary-press | 5.22 | 6.07 | True | #060505 on #a78577 |
| main light coarse-390 | card-secondary-rest | 7.74 | 7.74 | False | #1c1917 on #c8a599 |
| main light coarse-390 | page-primary-press | 5.49 | 6.39 | True | #060505 on #ab897b |
| main light coarse-390 | page-primary-rest | 8.54 | 8.54 | False | #1c1917 on #d0aea1 |
| main light coarse-390 | page-secondary-press | 6.36 | 7.4 | True | #060505 on #b69587 |
| main light coarse-390 | page-secondary-rest | 9.86 | 9.86 | False | #1c1917 on #debbb0 |
| main light coarse-390 ground #fdf3ea | card-primary-press | 4.62 | 5.37 | True | #060505 on #9d7c6e |
| main light coarse-390 ground #fdf3ea | card-primary-rest | 6.9 | 6.9 | False | #1c1917 on #be9b90 |
| main light coarse-390 ground #fdf3ea | card-secondary-press | 5.27 | 6.14 | True | #060505 on #a78679 |
| main light coarse-390 ground #fdf3ea | card-secondary-rest | 7.84 | 7.84 | False | #1c1917 on #c9a69c |
| main light coarse-390 ground #fdf3ea | page-primary-press | 5.55 | 6.46 | True | #060505 on #ab8a7d |
| main light coarse-390 ground #fdf3ea | page-primary-rest | 8.64 | 8.64 | False | #1c1917 on #d1afa4 |
| main light coarse-390 ground #fdf3ea | page-secondary-press | 6.45 | 7.51 | True | #060505 on #b7968a |
| main light coarse-390 ground #fdf3ea | page-secondary-rest | 9.98 | 9.98 | False | #1c1917 on #dfbcb3 |
| main light fine-1440 | card-primary-hover | 5.22 | 5.22 | False | #1c1917 on #a78577 |
| main light fine-1440 | card-primary-press | 4.57 | 5.32 | True | #060505 on #9d7b6d |
| main light fine-1440 | card-primary-rest | 6.81 | 6.81 | False | #1c1917 on #bd9a8e |
| main light fine-1440 | card-secondary-hover | 6.06 | 6.06 | False | #1c1917 on #b29184 |
| main light fine-1440 | card-secondary-press | 5.22 | 6.07 | True | #060505 on #a78577 |
| main light fine-1440 | card-secondary-rest | 7.74 | 7.74 | False | #1c1917 on #c8a599 |
| main light fine-1440 | page-primary-hover | 6.36 | 6.36 | False | #1c1917 on #b69587 |
| main light fine-1440 | page-primary-press | 5.49 | 6.39 | True | #060505 on #ab897b |
| main light fine-1440 | page-primary-rest | 8.54 | 8.54 | False | #1c1917 on #d0aea1 |
| main light fine-1440 | page-secondary-hover | 7.46 | 7.46 | False | #1c1917 on #c4a296 |
| main light fine-1440 | page-secondary-press | 6.36 | 7.4 | True | #060505 on #b69587 |
| main light fine-1440 | page-secondary-rest | 9.86 | 9.86 | False | #1c1917 on #debbb0 |
| main light fine-1440 ground #fdf3ea | card-primary-hover | 5.27 | 5.27 | False | #1c1917 on #a78679 |
| main light fine-1440 ground #fdf3ea | card-primary-press | 4.62 | 5.37 | True | #060505 on #9d7c6e |
| main light fine-1440 ground #fdf3ea | card-primary-rest | 6.9 | 6.9 | False | #1c1917 on #be9b90 |
| main light fine-1440 ground #fdf3ea | card-secondary-hover | 6.14 | 6.14 | False | #1c1917 on #b39286 |
| main light fine-1440 ground #fdf3ea | card-secondary-press | 5.27 | 6.14 | True | #060505 on #a78679 |
| main light fine-1440 ground #fdf3ea | card-secondary-rest | 7.84 | 7.84 | False | #1c1917 on #c9a69c |
| main light fine-1440 ground #fdf3ea | page-primary-hover | 6.45 | 6.45 | False | #1c1917 on #b7968a |
| main light fine-1440 ground #fdf3ea | page-primary-press | 5.55 | 6.46 | True | #060505 on #ab8a7d |
| main light fine-1440 ground #fdf3ea | page-primary-rest | 8.64 | 8.64 | False | #1c1917 on #d1afa4 |
| main light fine-1440 ground #fdf3ea | page-secondary-hover | 7.61 | 7.61 | False | #1c1917 on #c5a498 |
| main light fine-1440 ground #fdf3ea | page-secondary-press | 6.45 | 7.51 | True | #060505 on #b7968a |
| main light fine-1440 ground #fdf3ea | page-secondary-rest | 9.98 | 9.98 | False | #1c1917 on #dfbcb3 |
