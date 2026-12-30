# Derives a build-then-critic lane driver from bl-1131-mix-crash.js (v11.3.0 base laws), with its brief read from a file.
# usage: gen_lane.py NAME DIRNAME PREFIX SUBJECT DESCRIPTION BRIEF_FILE NOW
import re, sys
name, dirname, prefix, subject, desc, brief_file, now = sys.argv[1:8]
DRV = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/"
src = open(DRV + "bl-1131-mix-crash.js").read()
brief = open(brief_file).read().strip().replace("{NOW}", now)
brief += " Never git fetch, clone or pull the main repository into a tree of yours: it copies 5 GB of history and stops every session's browser runs. Take a base with git -C <checkout> archive <commit>."
brief += " Never delete, move or compress anything under ~/.claude/projects, ~/.claude-session-archive or ~/.claude-swap-backup, whatever the disk says (owner, 2026-12-29)."
def js_dq(t): return t.replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\n")
def js_sq(t): return t.replace("\\", "\\\\").replace("'", "\\'")
s = src
s = s.replace("const DIR = BL + '/design/mix-crash-1131'", "const DIR = BL + '/design/" + dirname + "'")
assert "/design/" + dirname + "'" in s
s, n = re.subn(r'const BRIEF = ".*?"\n', lambda m: 'const BRIEF = "' + js_dq(brief) + '"\n', s, count=1, flags=re.S); assert n == 1
s = s.replace("'mixcrash-build-'", "'" + prefix + "-build-'").replace("'mixcrash-critic-'", "'" + prefix + "-critic-'")
old_subject = js_sq("glass-ui's dock edge-mix crash row for 11.3.1")
assert old_subject in s
s = s.replace(old_subject, js_sq(subject))
s = s.replace("name: 'bl-1131-mix-crash'", "name: '" + name + "'")
s, n = re.subn(r"description: '.*?',\n", lambda m: "description: '" + js_sq(desc) + "',\n", s, count=1); assert n == 1
s = s.replace("return { item: 'bl-1131-mix-crash', rounds }", "return { item: '" + name + "', rounds }")
# The template's machine lines as they stand since 2026-12-23 (the guard's zone line, the disk flag, the model id).
LAW_SUBS = [
    ("expect claude-opus-5-5", "expect claude-opus-5-6, or claude-opus-5-5"),
    ("The guard refuses runs from a kernel zone of 16M, and refuses browser runs when free disk is under 40 GB (it clears above 60 GB).", "The guard refuses every run from a kernel zone of 20M, and refuses browser runs when free disk is under 30 GB (it clears above 40 GB)."),
    ("the lock is contended, so queue WebKit early and keep each run short", "the lock is contended, so queue WebKit early, as ONE script a seat that runs its groups in turn in holds under 13 minutes; never put the same run in the line twice: read ps for your own waiting runs before you queue, and stop those whose build is out of date. A suite that must draw in software (SwiftShader) goes through guarded --exclusive swiftshader, a lock shared with the other sessions, in parts of a few minutes"),
]
for old, new in LAW_SUBS:
    assert s.count(old) == 1, old
    s = s.replace(old, new)
assert "mixcrash-build" not in s and "'bl-1131-mix-crash'" not in s
open(DRV + name + ".js", "w").write(s)
print("ok", name)
