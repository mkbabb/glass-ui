
#### chromium: green of runs

| Cell | stack | cure4 | shape4 |
|---|---|---|---|
| resume (a stream after 1.5 D of quiet) | 8/8 | 8/8 | 8/8 |
| accel (every other frame, then every frame) | 8/8 | 8/8 | 8/8 |
| dropped (one frame missed) | 0/8 | 8/8 | 8/8 |
| quant (a stepped clock at 5/6 of the display's rate) | 8/8 | 8/8 | 8/8 |

Light and dark read the same frames in 48 of 48 forms.
Rows with a page error: 0.

#### chromium: readings (light)

| State | Hz | Reduce | (c) lag frames, largest step off own px | resume v0.05; v0.12: largest step / own px (ratio), met ms | accel v0.05; v0.12: ratio, holds | dropped v0.05; v0.12: ratio, holds | quant: largest step / one step px (ratio), holds |
|---|---|---|---|---|---|---|---|
| stack | 60 | no | None, None | 1.7/1.7 (1), 0; 4.08/4.08 (1), 0 | 1, 0; 1, 0 | 2, 1; 2, 1 | 2.04/2.04 (1), 6 |
| stack | 60 | yes | None, None | 1.7/1.7 (1), 0; 4.08/4.08 (1), 0 | 1, 0; 1, 0 | 2, 1; 2, 1 | 2.04/2.04 (1), 7 |
| stack | 120 | no | None, None | 0.85/0.85 (1), 0; 2.04/2.04 (1), 0 | 1, 0; 1, 0 | 2, 1; 2, 1 | 2.04/2.04 (1), 10 |
| stack | 120 | yes | None, None | 0.85/0.85 (1), 0; 2.04/2.04 (1), 0 | 1, 0; 1, 0 | 2, 1; 2, 1 | 2.04/2.04 (1), 12 |
| cure4 | 60 | no | None, None | 2.37/1.7 (1.39), 166.67; 5.7/4.08 (1.4), 166.67 | 1.24, 0; 1.24, 0 | 1.28, 0; 1.27, 0 | 2.14/2.04 (1.05), 0 |
| cure4 | 60 | yes | None, None | 2.17/1.7 (1.28), 66.67; 5.21/4.08 (1.28), 66.67 | 1.24, 0; 1.24, 0 | 1.28, 0; 1.27, 0 | 2.14/2.04 (1.05), 0 |
| cure4 | 120 | no | None, None | 1.23/0.85 (1.45), 183.33; 2.95/2.04 (1.45), 183.33 | 1.24, 0; 1.24, 0 | 1.27, 0; 1.27, 0 | 2.15/2.04 (1.05), 0 |
| cure4 | 120 | yes | None, None | 1.2/0.85 (1.41), 75; 2.86/2.04 (1.4), 83.33 | 1.24, 0; 1.24, 0 | 1.27, 0; 1.27, 0 | 2.14/2.04 (1.05), 0 |
| shape4 | 60 | no | None, None | 2.37/1.7 (1.39), 166.67; 5.7/4.08 (1.4), 166.67 | 1.24, 0; 1.24, 0 | 1.28, 0; 1.27, 0 | 2.14/2.04 (1.05), 0 |
| shape4 | 60 | yes | None, None | 2.17/1.7 (1.28), 66.67; 5.21/4.08 (1.28), 66.67 | 1.24, 0; 1.24, 0 | 1.28, 0; 1.27, 0 | 2.14/2.04 (1.05), 0 |
| shape4 | 120 | no | None, None | 1.23/0.85 (1.45), 183.33; 2.95/2.04 (1.45), 183.33 | 1.24, 0; 1.24, 0 | 1.27, 0; 1.27, 0 | 2.15/2.04 (1.05), 0 |
| shape4 | 120 | yes | None, None | 1.2/0.85 (1.41), 75; 2.86/2.04 (1.4), 83.33 | 1.24, 0; 1.24, 0 | 1.27, 0; 1.27, 0 | 2.14/2.04 (1.05), 0 |
