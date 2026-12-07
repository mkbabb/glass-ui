# seat10.py <command...>: MEASURE-10 part H7. One heavy run per seat at a time, across the seat's own queues: the command
# runs holding an exclusive lock on m10/q/.seat.lock (fcntl), which m10/wkbatch10.py also takes around each item. So a
# Chromium run started while a WebKit batch waits for the machine's WebKit lock never overlaps one of the batch's items:
# whichever takes the seat lock first runs, the other waits. Exit code is the command's.
import fcntl, os, subprocess, sys, time
L = os.path.join(os.path.dirname(os.path.abspath(__file__)), "q", ".seat.lock")
with open(L, "a") as f:
    t = time.time(); fcntl.flock(f, fcntl.LOCK_EX)
    w = time.time() - t
    if w > 1: print(f"[seat10] waited {w:.0f} s for the seat", file=sys.stderr)
    sys.exit(subprocess.call(sys.argv[1:]))
