# Where the processor goes

Read 30 December 2026, 14:02 to 14:22, with one browser reading at 16:14, on the M5 Max (18 cores, so 1 core is 5.6% of the machine). No setting was changed.

- **Samples.** `work/sampler.py` reads the kernel's CPU counters for every process of this user every 2 s and starts nothing itself. It ran 300 s from 14:02 (A) and 242 s from about 14:11 (B). `top -s` deltas over the same minutes cover the system's processes. Reports: `work/samrep.py`, `work/toprep.py`.
- **Process starts.** `work/births.py` lists new processes every few milliseconds, 60 s at a time.
- **Log.** `work/logrep.py 2026-12-29` reads 14,873 runs that ended between 29 December 00:00 and 30 December 14:03. The log keeps only a run's busiest minute (`cpu60`), so minutes times `cpu60` is a ceiling on core-minutes, never the amount used.

## The whole machine

| | A, 14:02 | B, 14:11 |
|---|---|---|
| Busy (user + system) | 15.8 cores | 17.4 cores |
| Guards themselves, nearly all `ps` | **2.1** | **2.9** |
| CrowdStrike | **2.1** | **2.2** |
| Playwright Chromium: page processes | 1.4 | 3.2 |
| Playwright Chromium: GPU processes, software / Metal | 1.9 / 0.4 | 0.9 / 0.7 |
| VS Code: Pylance | 0.8 | 0.6 |
| VS Code: windows | 0.5 | 0.9 |
| VS Code: terminal host, which runs `ps` | 0.3 | 0.35 |
| vitest, vue-tsc, vite, pytest and other node | 1.5 | 1.6 |
| Spotlight (`mds` and its workers) | 0.7 | under 0.1 |
| WindowServer and `kernel_task` | 0.65 | 0.9 |

In A, the work inside guarded runs came to 5.7 cores of the 15.8. Over the 38 hours, the ceiling for all runs is 15,282 core-minutes, 37% of the 41,000 the machine has.

## What would give back the most

1. **The guard's own watching: 2.1 to 2.9 cores.** Each running guard calls a full `ps` every 2 s, `ps -E` every 10 s and `kill -0` every 2 s (`guarded`, the `while proc.poll()` loop). One full `ps` over about 1,500 processes takes 0.17 s of CPU. The same facts through `libproc` take 5.3 ms a pass. Switching should return about 2 cores or more, and about 16 process starts a second. A guard on an idle server costs the same as one on a test run, about 0.1 core; about a dozen of the 29 runs alive at 14:10 were servers.
2. **Software drawing: 0.9 to 1.9 cores in GPU processes.** On one test page (12 moving blurred panels, 1280 by 900 at 2x, two launches each) software drawing took 1.1 cores for 61 frames a second and Metal 0.5 core for 120. Per frame, Metal took a quarter as much. Moving the software runs to Metal could return about half of what they use (`work/lanes.mjs`, `work/lanes.txt`; load 61 to 70). No real suite was compared.
3. **Pylance: 0.6 to 0.8 core, all day.** One process has used 1,957 CPU-minutes in 39.8 hours, a mean of 0.82 core. Restarting it, or turning it off where nobody edits Python, is the owner's choice. The cause was not looked for.
4. **Runs repeated: up to 1 core.** 5,815 of 14,873 runs had the same folder and command as an earlier one, with a ceiling of 4,273 core-minutes (28% of all runs). About half of that followed a pass and half a failure. The log does not say whether the files had changed, so this is the most a cache could save. Test and build commands rerun within an hour of a pass come to only 332.
5. **Spotlight: 0 to 0.7 core, in bursts.** It started 899 index workers in A and 55 in B. Which folders it was indexing was not read.
6. **VS Code's terminal host: about 0.3 core.** Process 1400 runs `which ps` and a full `ps -ax` about 1.5 times a second while terminals are open. Fewer open terminals may lower it; not tried.
7. **A MySQL server that cannot start: little CPU, but 8 to 9 process starts a second.** launchd restarts Homebrew's MySQL about every 11 s. It stops each time with "Cannot upgrade from 80029 to 90600", and its error log is 2.37 GB (`/opt/homebrew/var/mysql/MacBook-Pro.err`). `brew services stop mysql` ends the loop and leaves the data in place. The owner decides.

CrowdStrike cannot be turned off here. It has averaged 1.45 cores over 40 hours. It inspects process starts, so items 1, 6 and 7 may lower it, but that link was not measured.

## Who starts processes

Two 60 s readings from 14:20, about 60 a second. An earlier reading of the system's process counter gave 61 to 95.

| Started by | Per second |
|---|---|
| Guards watching their runs (`ps`, `kill`) | 16 |
| Session shells outside any run, other than `sleep` | 10 to 17 |
| MySQL's restart loop | 8 to 9 |
| Commands inside guarded runs | 6 to 8 |
| `front.py`, the helper that reorders the browser line | 5 to 6 |
| `sleep` in session wait loops | 3 to 4 |
| VS Code's terminal host | 3 |

`front.py` costs 0.04 core. The wait loops cost process starts, not cores.

## Which kinds of run

| Kind (from the command) | Runs | Minutes held | Core-minutes, ceiling |
|---|---|---|---|
| Capture and probe scripts | 4,858 | 9,816 | 4,789 |
| Shell scripts, contents not split | 1,104 | 2,511 | 2,909 |
| Playwright suites named in the command | 115 | 874 | 1,864 |
| Builds | 2,855 | 5,710 | 1,832 |
| pytest | 1,480 | 1,944 | 1,185 |
| vitest, unit | 2,200 | 1,177 | 1,111 |
| WebKit | 261 | 1,915 | 673, see below |
| Servers | 458 | 1,992 | 490 |
| vitest, browser | 236 | 556 | 335 |

By folder, ceilings: glass-ui 3,403; `.u-build` 2,527; `.dev-logs/owner-1112` 1,729; value.js 1,586; hassio-config-worktrees 1,041; `.u-formation-scratch` 870; sci-report 478. The largest single runs are browser batches at 3 to 5.6 cores: `probe-queue.mjs` (281), then value.js's `playwright-batch1.sh` (267) and `playwright-batch4.sh` (256).

## Slots held by runs that sleep

These hold a place in the line, not the processor. "Asleep" means a run over a minute long that never averaged 0.2 core for a minute.

- **Heavy:** 953 of 9,321 minutes. Ten runs account for 296 of them, all between 01:12 and 05:20 on 30 December: `land-libminor/tools/seat.sh` was started inside the guard and waited there for another run to give up its seat. Six ended by timeout. The seat should be taken before the guard is called.
- **Browser:** 405 of 5,675 minutes.
- **Waiting for the load to drop, after taking a slot:** 835 slot-minutes over the 38 hours, on top of the minutes above. From 08:00 to 14:03 on 30 December it was 583, or 15% of all eleven slots. The guard takes the slot first and then waits up to 30 minutes for load 36 (`acquire_slot`, then `blocked`). The browser reading above held one for the full 30 minutes and started at load 61.
- **Seven more waits of this kind** stood in line at 14:10, as `guarded … bash -c "until [ -f …/.read… ]"`. Each takes a slot and then polls for a file.
- **WebKit:** 967 of 1,915 minutes look asleep, but do not rely on that. macOS may start WebKit's page processes outside the guard's tree, and no WebKit run was alive in A or B to check.
- **Light runs over 30 minutes:** 55 of 68 are asleep by the same measure. Idle dev servers use almost nothing themselves (0.000 to 0.025 core each); their guards are the cost.

## Drawing in software

From the flags on each GPU process. Software set by the suite: value.js `c62g` (1.44 cores in A) and `c60s` (0.24). Software as Playwright's default: daraksha `glass-1230` and `build-ops-1230`, the site batch `build-5ba9b8b7`, `rc13-cards` and `o1230-proto/shading`. Already on Metal: wedding `build-a`, keyframes.js `kf62g`, and the color and glass `tools` probes.

value.js chose software drawing on purpose: under headless Chromium's default GPU path its two WebGL surfaces crashed the page (`playwright.config.ts:45`). The comment does not mention a trial with Metal. Its stored pictures are also tied to the software renderer (`e2e/visual/goldens/darwin/RENDERER.json`). So the first thing to try is its smoke suite on Metal, with the picture suite left as it is.
