# What the guard costs, and how its lines move

Read on 30 December, 13:57 to 14:23, on the M5 Max (18 cores). Tools and the trial copies are in `cost/`; nothing under `~/.claude/guard` was changed. Line numbers are those of `guarded` as installed at 13:51.

## What it costs

| | read |
|---|---|
| Processes started a second, whole machine | 75.4 (90 s to 14:06), 70.9 (60 s to 14:10) |
| Of those, started by guards | 21.9 a second, 31% (second window) |
| Guards alive | 115 to 121, of them 21 to 29 running |
| A running guard with what it starts | 0.082 of a core |
| 21 running guards, followed for 60 s | 1.7 cores: 1.4 kernel, 0.3 user |
| Their share of the machine's kernel time | 21% and 23% in the two windows |
| All waiting guards together | under 0.05 of a core |

(`cost/live.py`; processor time is what the kernel booked to each guard.) The running guards cost, not the waiting ones. Each look, every 2 s, starts `ps` (line 90) and `kill -0` (line 582), and every 10 s `ps -E` (line 109).

| One call | wall | processor |
|---|---|---|
| `ps`, the whole table | 646 ms | 179 ms |
| The same through libproc, from Python | 8 ms | 7 ms |
| `ps -E`, the run tags | 540 ms | 203 ms |
| The same through `KERN_PROCARGS2`, kept between looks | 19 ms | 9 ms |
| `memory_pressure`, `sysctl` or `kill -0` | 16 to 19 ms | 6 to 7 ms |

(`cost/same.py`, `cost/t.py`.) The `ps` time adds to the 2 s look, so the memory cap is checked later than the header says.

**Short runs.** `guarded --light -- true` takes 5.1 to 8.2 s and 1.0 to 1.3 s of processor. Of that, 3 s is a fixed sleep in the cleanup (line 513), taken even when nothing is left to stop, as in 4,020 of today's 4,149 finished runs.

**The endpoint scanner** used 2.0 to 2.3 cores. How much of that the guard causes is not shown. Over four rounds of 8 s it read 2.15 cores with nothing added, 1.96 with 20 `kill` a second added, and 2.25 with 5 `ps` a second; the first arm alone ranged from 1.83 to 2.68 (`cost/scan.py`).

## How the lines work

1. **A named lock keeps order.** 40 rounds of 12 waiters, in one process, were served as they arrived (`cost/order.py`). At 14:06 the holders of `webkit` and `perf` were also the oldest arrivals in each line. The note that the lock keeps no order is wrong.
2. **The front of the browser line does not go first.** Line 295 lets the first six tickets race for a freed slot. The WebKit holder (pid 50964) had the front ticket from 13:58:03 and started at 14:20:04; seven other browser runs got a slot in between. In a scratch home with three slots, a holder at the front started 2nd, 2nd, 3rd and 2nd of 7. When only the head of the line may take a slot, it started 1st in four of four, and the rest in order (`cost/front.py`).
3. **Any lock name gets the front.** Line 412 does so for every `--exclusive` name, and `slots/` already holds `ex-n30-1`, `ex-chrome`, `ex-mlx` and `ex-bench`.
4. **Locks stand idle while their holder queues.** From 09:00 to 14:16 `webkit` ran 41 of 316 minutes, and nothing ran under it from 13:13:41 to 14:20:04. `perf` ran 98 of the 316.
5. **A slot is held while its run waits for load** (lines 411 to 425): today 5.8 of 65 heavy slot-hours and 4.9 of 61 browser slot-hours. The load is looked at every 30 s.

**Who waited longest.** A `perf` run (pid 40854) arrived at 08:41:28 and was still waiting at 14:22, 5 h 41 min. The one ahead of it arrived a second earlier, got the lock at 13:38:25, and then stood in the ordinary browser line until 14:17:54, because it had loaded the guard before today's change. Behind them are 20 more. The longest WebKit wait was 5 h 11 min. The log records only the wait for load, so other finished waits cannot be read back.

## What each change would give back

| Change | Gives back | Evidence |
|---|---|---|
| **libproc in place of `ps`, `kill`, `sysctl`, `memory_pressure`** | A 40 s run costs 0.64 s of processor, not 6.06. For 21 running guards: about 1.4 cores and 20 starts a second | measured, `cost/both.py`; the total is worked out |
| **Cleanup that ends when nothing is left** (still up to 3 s) | With libproc, `true` takes 0.23 to 0.37 s. Over today's 2,153 heavy and browser runs, about 3 slot-hours | measured on `true`; the total is worked out |
| **Head of the line only** | The lock holder gets the next free slot | measured |
| **Short runs let past:** every second pick goes to the shortest | With a line of 13, runs under 2 min wait 0.9 min at the median, not 4.7; the longest wait goes from 52 to 56 min | replay of today's browser runs since 07:00, arrivals squeezed to 0.7, lengths known, `cost/sim2.py` |
| The same, length guessed from the log | 2.1 min, not 4.7. Only 39% of browser runs repeat a command seen before | same replay |
| **Shared sampler,** on top of libproc | About 0.3 of a core at most | worked out, not built |
| **Ordered lock** | Nothing; it is ordered already | item 1 |
| **Quality-of-service classes** | No capacity. The same work took 1.2 to 6.0 s at the default, 2.8 to 4.0 s under `background` and 5.1 to 38 s under `utility` | four rounds, one process, `cost/qos.py` |

What the classes would give to *other* work was not measured: that needs a dozen busy cores, and a `perf` line was waiting.

**The trial copy**, `cost/guarded.lp`, starts no process but the command itself. It gave the same result as today's guard in each trial: memory cap (137), timeout (124), a detached child, a child the first look missed, a caller that died. Its table agreed with `ps` on parent and start time, and on memory (67.19 against 67.12 GB). It has not yet watched a real browser run. Its `peakCPU` will read higher, because it is the use since the last look and `ps` gives a decaying average.

## The order to take them in

1. The head-of-line rule, with the front kept for `webkit` and `perf`. It completes what the owner asked for at 13:44.
2. libproc and the early cleanup together (`cost/guarded.head` has these and the head rule, not the two-name limit). First run it beside the present guard on one Chromium and one WebKit run.
3. Write the arrival time and the line wait into the `start` line.
4. An optional `--minutes N` that a run states about itself; then every second pick to the shortest.
5. Leave the shared sampler out: the memory cap of every run would hang on one process.

None of these touches an owner's limit. A guard already waiting keeps the code it loaded, so the present lines clear under the old rules.
