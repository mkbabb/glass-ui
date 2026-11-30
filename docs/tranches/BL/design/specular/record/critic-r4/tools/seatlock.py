# seatlock.py <lockfile> -- cmd args...: holds one lock for this seat's browser runs, so
# its Chromium and WebKit runs never overlap (one heavy run per seat). Run inside guarded.
import fcntl, os, subprocess, sys
i = sys.argv.index("--")
fd = os.open(sys.argv[1], os.O_CREAT | os.O_RDWR)
fcntl.flock(fd, fcntl.LOCK_EX)
sys.exit(subprocess.call(sys.argv[i + 1:]))
