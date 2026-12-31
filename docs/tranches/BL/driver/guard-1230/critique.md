# What an independent reading of the changed guard found

## Reading of 30 December 18:05 (claude-opus-5-6)

Verdict: it holds after fixes. `guarded.next` was read against the installed guard line by line (`cost/guarded.now` is byte for byte the installed one), its selftest was run again (39 of 39, `crit/selftest-mine.txt`), and harder cases were run on both guards in scratch homes (`crit/hard.py`, `crit/small.py`). `crit/cure.patch` cures 1 to 3; with it the selftest passes 39 of 39 (`crit/selftest-cured.txt`) and the cases behind 1 and 2 pass (`crit/hard-cured.txt`). Cure 3 has no case of its own yet.

### To fix before installing

1. **A leftover ticket can stop a whole line for good.** `waiting()` (`guarded.next:357-366`) reads no start time for another user's process, so it takes that process for a waiter. A waiter killed with nobody behind it leaves its ticket; if a root process later gets that pid, every new run waits behind it. With such a ticket and five free slots, three heavy runs had not started after 25 s; the installed guard finished them in 11.4 s, since it lets the first five race (`crit/hard-1.txt`). Cure: a process with no readable start time is not a guard, so drop the ticket.
2. **It can kill a process that is not its own.** `tagged` keeps bare pids for 10 s (`:699`) and `seen` then takes on whatever start time the pid has now (`:702-704`). If the pid changes hands inside those 10 s, cleanup stops the newcomer. Forced in a test, the newcomer was killed by `guarded.next` and spared by the installed guard. It is rare: pids come round about every 21 minutes at 79 starts a second. Cure: keep the start time with each tagged pid.
3. **One waiter with its own slot count holds everyone.** Only the head may take a slot now, and `GUARD_SLOTS` is read from each caller's environment (`:551-553`). Behind a waiter with `GUARD_SLOTS=1`, an ordinary run waited 8.7 s with four slots free (0.8 s on the installed guard); behind `GUARD_SLOTS=0` it never started (`crit/small.txt`). None of the 132 guards alive at 17:35 sets it. Cure: read both variables only when `GUARD_HOME` is set, which also stops a caller from raising the owner's limits.
4. **PUSH.md, limit 3: the WebKit memory figure is not the memory WebKit uses.** launchd starts WebKit's page, network and GPU processes, without the run's tag, so neither guard sees them. Over 8 minutes from 17:25 the guard's count peaked at 0.34 GB while 1.81 GB of WebKit went uncounted (`crit/wkmem.py`). In five live runs it found 1 process and missed 11 to 40 (`crit/wkwatch.txt`). So "nine runs in ten peak at 1.2 GB or less" cannot support a second WebKit run, and the 16 GB cap does not reach WebKit's pages in either guard. The owner should read that before deciding.
5. **PUSH.md, limit 2: "at most 2.6 cores" is an average.** 1.32 is the mean of each run's busiest minute. Of 622 browser runs of a minute or more today, 24 passed 2.6 cores alone and the largest reached 5.59 (`crit/figures.py`).

### Held up under the harder cases

| Case | Result |
|---|---|
| 100 waiters, a quarter on the installed guard, 20 killed and 5 stopped for 8 s | the other 80 ran, never more than 3 in 3 slots, no ticket left |
| Clock set back an hour | memory cap still kills (137) and four waiters keep their order. The time limit stretches by the hour, in both guards. A fifth waiter did not run: my test clock made its own start look later than now, and `check_readers` refuses that |
| Child that keeps changing its pid | none of 6 left alive; the installed guard left 2 of 6 |
| Child that answers the stop signal by starting a new process | left alive, 3 of 3, in both guards |
| Guard killed outright while holding the `webkit` lock | the lock is free at once while its command lives, in both; the reaper lists that command, and it runs every 5 minutes |
| Run tags of nine programs | read exactly where `ps -E` reads them |
| WebKit's own processes when the app closes | gone within 0.11 s in five live runs, so the shorter cleanup does not leave them when a run ends properly |

The zone sampler's rules (refused at 20M, or after 5 minutes without a reading) are the same lines in both files; no sampler was stalled for the full 5 minutes here.

### Figures checked

Right: 56% lowest free memory (21,094 starts); 2,280 runs by 16:28 against 2,264, 1.9 slot-hours either way; WebKit 41 and `perf` 98 minutes of 316; seven starts ahead of the WebKit holder; no two WebKit runs at once since 24 December; 0.0038 of a core for a guard on a sleeping command, against 0.0041; the 10:16:56 kill, in `reaper.log`. The compressor stood at 8.6% of its limit at 17:13, not 6%.

### In both guards unless said otherwise

- After a clock set back, processor and memory-footprint readings stop until the clock catches up (`:707`), new in `guarded.next`; the memory cap does not depend on them.
- If the caller dies while its run waits, the run still starts and nobody watches for its caller (`:578`, `:751`). The reaper used to end some of these; `reap-orphans.next` never does.
- Limit 1 proposes load under 72, with a fall back at 100. The abort of 14 October came after hours at 50 to 136, so the fall back sits inside the range that failed.

### Real browsers, 19:16 (PUSH.md lists this as not proven)

One page, closed properly, abandoned by a killed script, and cut off by the time limit; each twice under each guard (`crit/real2.py`).

- **WebKit, 18:50:** 6 of 6 runs under `guarded.next` had nothing of the engine alive when the guard returned, the three processes launchd starts included. The same held for the installed guard (`crit/real2-webkit.txt`).
- **Chromium, 19:15:** in the 5 runs under `guarded.next` that were watched by run tag, the last engine process was gone 0.1 to 0.2 s before the guard wrote its end line; exit codes match the installed guard's (`crit/bytag.txt`). `crit/real2-chromium.txt` also counts other sessions' browsers, so its "aliveAtExit" says nothing about these runs. `cost/real.py` picks processes the same way and has the same fault for Chromium.

PUSH.md's "Not proven yet" paragraph can now say this. WebKit waited 1 h 42 min for its turn and Chromium 2 h 5 min; 22 minutes of the WebKit wait were inside its slot, waiting for load (`guarded.log`, 18:48:15 and 19:10:30). The browser runs used `guarded.next` as it stood at 16:25, without `crit/cure.patch`.

## Second reading, 30 December 21:15 (claude-opus-5-6)

Verdict: it holds after fixes. The first reading's five points are answered in `guarded.next` and PUSH.md. The selftest passes 43 of 43 (`crit2/selftest-mine.txt`), and the first reading's cases were run again (`crit2/hard-again.txt`). New cases found one new leak and one old gap. `crit2/cure.patch` cures both; with it the selftest passes 43 of 43 (`crit2/selftest-cured.txt`).

### To fix before installing

1. **It can leave a browser running where the installed guard does not.** macOS hides the environment of its own programs: neither `guarded.next` nor `ps -E` can read the run tag on `/bin/bash`, `/bin/sh` or `/bin/zsh` (`crit2/envread.txt`). Playwright starts WebKit through a bash script, `pw_run.sh`. If the script that called it dies before the guard's next look, that bash has no parent, group or tag to find it by. `cleanup()` (`guarded.next:654-684`) reads the process list once and returns within milliseconds, before WebKit itself exists. The installed guard is slow enough that the tag has appeared by the time it looks.
   - With a stand-in for the browser started the same way (`crit2/wrapper.py`): script dies at once, 16 of 16 left alive under `guarded.next`, 0 of 16 under the installed guard; script dies after 30 ms, 6 of 16 against 0; after 100 ms, 0 against 0.
   - The reaper leaves such a browser alone for its first 15 minutes (`reap-orphans.next:891`), and meanwhile the `webkit` lock is free, so a second WebKit run can start beside it.
   - Cure: look again until nothing of the run is left, and for up to 1.5 s while a new parentless process shows no tag. Result: 0 of 48 left (`crit2/wrapper-cured.txt`). It also ends the child that answers the stop signal by starting a new process, 0 of 3 left, which both guards missed (`crit2/hard-cured.txt`).
2. **A run can start past the zone line or with the disk flag up.** Both gates are read once, on arrival (`:505-538`), and a run may then wait hours. With the zone moved to 20.5M, or DISK-LOW raised, or the sampler dead while a run stood in line, the run still started, in both guards (`crit2/hard2.txt`). Cure: read the gates again after any wait; all three are then refused with 75 (`crit2/hard2-cured.txt`). This is an old gap, but the zone line is the one that stops a panic.

### PUSH.md

3. **Limit 1 opens the gate at the wrong moment.** In the 15 minutes read, "15% idle with load 50 or less" adds three readings: 19:33:21, 19:33:31 and 19:33:52. All three fall in a memory squeeze: free memory went from 30.8 GB to 0.3 GB at 19:32:41 and the compressor from 32.5 to 48 GB by 19:33:52 (`work/idle-1930.txt`). The processor was idle because programs were waiting for memory. The proposal needs limit 5's compressor reading beside it, or free memory above a few GB; it should not go in alone.
4. **"At least 56% free at every start" is now 55%,** at 19:33:52 the same evening (`crit2/figures-2030.py`). No guarded run alive then and since ended peaked above 3.4 GB, so what took the memory is not known.
5. **The real-browser result does not cover point 1.** Its "abandoned" case closed cleanly, but no case kills the script while the browser is still starting. I did not run one with real WebKit either.

### Held up

| Case | Result |
|---|---|
| Sampler dead, missing or writing garbage at the start | heavy refused (75), light runs, same as the installed guard |
| Guard told to stop within 20 ms of its command starting | 0 of 30 commands left; the installed guard leaves 30 of 30 |
| 100 waiters, old and new, 20 killed, 5 stopped | the other 80 ran, 3 at most in 3 slots, no ticket left; the same with the cure |
| Clock set back an hour | memory cap still kills; the time limit stretches by the hour, in both guards |
| Holder of the lock killed outright | lock free in 0.2 s while its command lives, as before; the reaper lists it |
| Memory level, process count and system Python 3.9 | agree with `memory_pressure` and `ps`; it runs |

Right in PUSH.md: 2,280 runs and 1.9 slot-hours; 6.6% idle; 57%, 53% and 11%; WebKit 41 of 316 minutes; no two WebKit runs at once. Browser runs over 2.6 cores are 27 of 713 at 21:15, largest 5.59. The 1.34 cores in limit 2 counts long runs for more (1.38 now, by the same count); each run counted once gives 0.91. Say which.

Not tested: the cured guard with real browsers. Run WebKit and Chromium once each with it, and once with the script killed as the browser starts, before installing.
