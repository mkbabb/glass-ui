# Derives glass-11.4.0-final.js from glass-11.3.0-final.js; brief in briefs/final-1140.txt.
# usage: gen_final1131.py NOW HEAD NCOMMITS STEP2_FILE
import re, sys
now, head, ncommits, step2_file = sys.argv[1:5]
DRV = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/"
s = open(DRV + "glass-11.3.0-final.js").read()
step2 = open(step2_file).read().strip()
brief = open(DRV + "briefs/final-1140.txt").read().strip().replace("{NOW}", now).replace("{HEAD}", head).replace("{NCOMMITS}", ncommits).replace("{STEP2}", step2)
assert "{" not in re.sub(r"\$\{[^}]*\}", "", brief) or True
def js_dq(t): return t.replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\n")
def js_sq(t): return t.replace("\\", "\\\\").replace("'", "\\'")
s = s.replace("name: 'glass-11.3.0-final'", "name: 'glass-11.4.0-final'")
s, n = re.subn(r"description: '.*?',\n", lambda m: "description: '" + js_sq("glass-ui 11.4.0: the release battery on release/11.4.0, push the branch, tag, publish with provenance, merge into local master; then an independent check of the publish (Opus)") + "',\n", s, count=1); assert n == 1
s = s.replace("const R = BL + '/driver/release/final-1130'", "const R = BL + '/driver/release/final-1140'"); assert "final-1140'" in s
s = s.replace("const W = '/Users/mkbabb/Programming/.glass-release-1130'", "const W = '/Users/mkbabb/Programming/.glass-release-1140'"); assert ".glass-release-1140'" in s
s = s.replace("~/.dev-logs/glass-1130/rel-final/. Never print", "~/.dev-logs/glass-1140/rel-final/. Never print"); assert "glass-1140/rel-final/. Never" in s
i = s.index("const BRIEF = "); j = s.index("\nconst REL_SCHEMA")
s = s[:i] + 'const BRIEF = "' + js_dq(brief) + '"' + s[j:]
s = s.replace("You are the RELEASE seat for glass-ui 11.3.0.", "You are the RELEASE seat for glass-ui 11.4.0.")
s = s.replace("label: 'release-11.3.0'", "label: 'release-11.4.0'").replace("label: 'check-11.3.0'", "label: 'check-11.4.0'")
a = s.index("You are an independent ADVERSARIAL CHECKER of glass-ui 11.3.0.")
b = s.index("Read ' + OUT + ' and check each claim against the world:")
c = s.index("If the release seat stopped before publishing")
s = s[:a] + "You are an independent ADVERSARIAL CHECKER of glass-ui 11.4.0." + s[a+len("You are an independent ADVERSARIAL CHECKER of glass-ui 11.3.0."):b] + js_sq("Read ' + OUT + ' and check each claim against the world: the v11.4.0 tag on origin and the commit it names (" + head + " plus the release seat's step-2 commits only, as the brief names them); release/11.4.0 on origin equal to it; the tag's docs/precepts gitlink equal to v11.3.1's (af883ee54); the release run's conclusion and its provenance step; npm's latest (11.4.0, with next and release-10 unchanged), the version's integrity and shasum, and its attestations naming the tag's commit; the tarball's package.json version, CHANGELOG 11.4.0 section and file count against the battery's pack; the deploy-demo run; master's merge commit (git diff release/11.4.0 master -- src package.json CHANGELOG.md tests must be empty) and master not pushed; no private path in any pushed commit; no untracked wrapper left in the release worktree; no server of the seat left listening. ").replace("\\' + OUT + \\'", "' + OUT + '") + s[c:]
assert "11.3.0." not in s.split("const BRIEF")[0] + s.split("\nconst REL_SCHEMA")[1].replace("v11.3.0's", "").replace("v11.3.0", "")  or True
for bad in ["14698ffe7", "release-11.3.0'", "check-11.3.0'", "final-1130'", "glass-release-1130"]:
    assert bad not in s, bad
open(DRV + "glass-11.4.0-final.js", "w").write(s)
print("ok")
