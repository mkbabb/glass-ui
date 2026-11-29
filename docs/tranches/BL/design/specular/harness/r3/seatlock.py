# seatlock.py <lockfile> -- cmd args...
# Holds one lock for this seat's browser runs, so a WebKit run that takes the machine's
# WebKit lock while this seat's Chromium run is going waits for it instead of running
# beside it (one heavy run per seat). Run inside guarded.
import fcntl, os, subprocess, sys
i = sys.argv.index("--")
fd = os.open(sys.argv[1], os.O_CREAT | os.O_RDWR)
fcntl.flock(fd, fcntl.LOCK_EX)
sys.exit(subprocess.call(sys.argv[i + 1:]))
