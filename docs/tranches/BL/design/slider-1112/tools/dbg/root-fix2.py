import sys
p = sys.argv[1]
s = open(p).read()
old = """Two WebKit cells failed on navigation under load (57 against a gate of 36). Each was read again in another run before being counted:
- `base20 mount` in `w-final` timed out in `page.goto`. It reads clean in `w-c219` (0 shifts).
- `base20 chip` in `w-c219` timed out the same way. It reads in `w-final` (pans 11 px, as in Chromium)."""
new = """Some WebKit cells on `base20` failed. Each was read in the other run before being counted:
- `base20 mount` in `w-final` timed out in `page.goto` under load (57 against the guard's 36). It reads clean in `w-c219` (0 shifts).
- `base20 held` in `w-final` then hung for about 8 minutes, with the browser idle, so the run was stopped. Its `held`, `disabled` and `loupe` cells read "browser has been closed". All three read in `w-c219`: held 38.41 px, a disabled press holding with 2 carriers, and the loupe whole.
- `base20 chip` in `w-c219` timed out in `page.goto`. It reads in `w-final`: pans 11 px, as in Chromium.

Every cure and 11.1.2 cell in `w-final` read on the first run."""
assert s.count(old) == 1
s = s.replace(old, new)
open(p, "w").write(s)
