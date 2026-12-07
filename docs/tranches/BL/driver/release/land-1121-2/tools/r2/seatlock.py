# seatlock.py <cmd>...: runs cmd holding this seat's lock (~/.dev-logs/glass-1121/land2r2/seat.lock),
# so no two of this seat's heavy runs overlap: a WebKit run queued early waits here, once
# the guard admits it, for a head read in progress, and a head read waits for it.
import fcntl, os, subprocess, sys, time
fd = os.open(os.path.expanduser("~/.dev-logs/glass-1121/land2r2/seat.lock"), os.O_CREAT | os.O_RDWR)
t = time.time()
fcntl.flock(fd, fcntl.LOCK_EX)
print(f"seatlock: held after {time.time() - t:.0f}s: {' '.join(sys.argv[1:])[:120]}", flush=True)
sys.exit(subprocess.call(sys.argv[1:]))
