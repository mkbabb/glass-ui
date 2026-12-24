# seat15.py <cmd...>: one heavy run of this seat at a time. Holds an flock on m15/.seat.lock around the command, inside the
# guarded run, so the Chromium lane can go on while a WebKit run waits for the machine's one WebKit lock.
import fcntl, os, subprocess, sys
f = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".seat.lock"), "w"); fcntl.flock(f, fcntl.LOCK_EX)
sys.exit(subprocess.run(sys.argv[1:]).returncode)
