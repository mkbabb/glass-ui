# Derives bl-1131-landing.js from bl-1130-landing.js; the brief is briefs/land-1131.txt.
import re, sys
now = sys.argv[1]
DRV = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/"
s = open(DRV + "bl-1130-landing.js").read()
brief = open(DRV + "briefs/land-1131.txt").read().strip().replace("{NOW}", now)
def js_dq(t): return t.replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\n")
def js_sq(t): return t.replace("\\", "\\\\").replace("'", "\\'")
s = s.replace("name: 'bl-1130-landing'", "name: 'bl-1131-landing'")
s, n = re.subn(r"description: '.*?',\n", lambda m: "description: '" + js_sq("the 11.3.1 landing: the dock edge note and the WCAG colour rows with their rulings' fixes, onto release/11.3.1 from v11.3.0; the version, CHANGELOG and ratchet; build then integration critic, up to 3 rounds (Opus)") + "',\n", s, count=1); assert n == 1
s = s.replace("const DIR = BL + '/driver/release/land-1130'", "const DIR = BL + '/driver/release/land-1131'"); assert "land-1131'" in s
s, n = re.subn(r"const FIXED = \{.*?\}\n(?=const RES)", "const FIXED = {}\n", s, count=1, flags=re.S); assert n == 1
i = s.index("Work on a git archive of release/11.2.0"); j = s.index("Never change files on any branch;")
s = s[:i] + "Work on a git archive of release/11.3.1 as it stands when your round starts (read its git log first), excluding docs/, in a plain directory under ' + DIR + '/trees/ made its own git root (node_modules a symlink to the main checkout, never installed into). Read tags and branches with git -C /Users/mkbabb/Programming/glass-ui, git log, git show and git archive only. " + s[j:]
s = re.sub(r"release/11\.2\.0 is checked out in ~/Programming/\.glass-release-1120 \(cut 2026-12-01 from release/11\.1\.2 at 697e7b750; atlas-minor\\'s M-6, M-3 and M-1 landed on it\); read it with git -C, git log, git show and git archive only\. ", "", s)
assert "glass-release-1112" not in s and "glass-release-1120" not in s, "stale worktree left"
s, n = re.subn(r'const BRIEF = ".*?"\n', lambda m: 'const BRIEF = "' + js_dq(brief) + '"\n', s, count=1, flags=re.S); assert n == 1
s = s.replace("'land1130-build-'", "'land1131-build-'").replace("'land1130-critic-'", "'land1131-critic-'")
s = s.replace("11.3.0 landing", "11.3.1 landing")
s = s.replace("for (let r = 1; r <= 5; r++) {", "for (let r = 1; r <= 3; r++) {"); assert "r <= 3" in s
s = s.replace("return { item: 'bl-1130-landing', rounds }", "return { item: 'bl-1131-landing', rounds }")
assert "land1130" not in s and "'bl-1130-landing'" not in s
open(DRV + "bl-1131-landing.js", "w").write(s)
print("ok")
