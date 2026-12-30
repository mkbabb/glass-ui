# A small change to the guard, for the owner to approve (2026-12-30 12:58)

Nothing has been changed. `~/.claude/guard/guarded` is the owner's.

**What happens.** A run with `--exclusive webkit` takes the one WebKit lock first and then joins the back of the browser line for one of its six slots, still holding the lock. While that line is long, WebKit stands idle for everyone. From `~/.claude/guard/log/guarded.log`, 30 December: until 08:17 the lock was idle 0 to 2.4 minutes between runs; from 09:27 it was idle 23, 37, 28, 32 and 51 minutes, for runs of 0.4 to 9 minutes. The wait for the load, which the log prints, was 0 to 6.5 minutes of that.

**The change.** A run that holds a named lock goes to the front of the browser line. A named lock has one holder at a time, so few runs can pass ahead of others at once. The six slots, the load, the memory and the zone limits stay as they are.

```diff
--- a/guarded
+++ b/guarded
@@ -265,7 +265,7 @@
         return True
 
 
-def acquire_slot(n, pool="slot"):
+def acquire_slot(n, pool="slot", first=False):
     """FIFO: each waiter files a ticket (arrival time + pid); only the oldest
     live tickets, as many as there are slots, may take one. A dead waiter's
     ticket is dropped. (2026-10-15: plain polling let later arrivals starve an
@@ -273,7 +273,7 @@
     os.makedirs(SLOTS_DIR, exist_ok=True)
     qdir = os.path.join(SLOTS_DIR, "queue" if pool == "slot" else f"queue-{pool}")
     os.makedirs(qdir, exist_ok=True)
-    ticket = os.path.join(qdir, f"{time.time():020.6f}-{os.getpid()}")
+    ticket = os.path.join(qdir, f"{0 if first else time.time():020.6f}-{os.getpid()}")
     open(ticket, "w").close()
     try:
         while True:
@@ -406,7 +406,8 @@
             fcntl.flock(ex_fd, fcntl.LOCK_EX)
     slot_fd = None
     if is_browser:
-        slot_fd, slot = acquire_slot(int(os.environ.get("GUARD_BROWSER_SLOTS", 6)), "browser")
+        slot_fd, slot = acquire_slot(int(os.environ.get("GUARD_BROWSER_SLOTS", 6)), "browser",
+                                      first=bool(a.exclusive))
     elif not a.light:
         slot_fd, slot = acquire_slot(int(os.environ.get("GUARD_SLOTS", 5)))
     # Headroom gate follows --light (a browser run is bounded by its pool, not
```
