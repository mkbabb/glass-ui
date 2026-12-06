# mutate.py <name>: one mutation of the cure's useDockState.ts or GlassDock.vue in trees/r6, the
# rule file and the critic's park cases run under vitest (two workers), and the file put back from
# tools/r7/keep. Log: readings/r7/mut-<name>.log. Run under guarded --light.
import subprocess, sys, shutil, re
L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger"
T = L + "/trees/r6"
S = T + "/src/components/dock"
M = {
    "nopressclear": ("composables/useDockState.ts", "            keyed = false;\n            keyFocus = null;\n", "            keyed = false;\n"),
    "nohanding-key": ("composables/useDockState.ts", "keyFocus = keyed && !handing ? at : null;", "keyFocus = keyed ? at : null;"),
    "nohanding-open": ("composables/useDockState.ts", "if (handing || isQuiet() || pressOnly()) return;", "if (isQuiet() || pressOnly()) return;"),
    "noreturnto-skip": ("composables/useDockState.ts", "if (at !== returnTo) keyFocus", "keyFocus"),
    "noreturnto-set": ("composables/useDockState.ts", "            returnTo = deepActive();\n", ""),
    "nobeforeinput": ("composables/useDockState.ts", "            if (keyed) keyFocus = hitOf(e);\n", ""),
    "nofoldclear": ("composables/useDockState.ts", "        if (folded && ownsFocus(keyFocus)) keyFocus = null;\n", ""),
    "keyedread": ("composables/useDockState.ts", "return !pressOnly() && at === keyFocus && ownsFocus(at);", "return !pressOnly() && keyed && ownsFocus(at);"),
    "nosummarymark": ("GlassDock.vue", "        !handingFocus() &&\n", ""),
    "nokeyfilter": ("composables/useDockState.ts", "if (!bare && !k.metaKey && !k.ctrlKey && !k.altKey) keyed = true;", "keyed = true;"),
    "plainhandoff": ("GlassDock.vue", "    handFocus(target);\n", "    target.focus({ preventScroll: true });\n"),
}
name = sys.argv[1]
f, a, b = M[name]
path = S + "/" + f
keep = L + "/tools/r7/keep/" + ("useDockState.r7.ts" if f.endswith(".ts") else "GlassDock.r7.vue")
src = open(keep).read()
assert src.count(a) == 1, name
open(path, "w").write(src.replace(a, b))
try:
    log = L + f"/readings/r7/mut-{name}.log"
    with open(log, "w") as out:
        subprocess.run(["node", "node_modules/vitest/vitest.mjs", "run", "tests/components/custom/dock/GlassDock.linger.test.ts", "tests/components/custom/dock/k6-park.test.ts", "--maxWorkers=2", "--reporter=verbose"], cwd=T, stdout=out, stderr=subprocess.STDOUT)
finally:
    shutil.copyfile(keep, path)
txt = re.sub(r"\x1b\[[0-9;]*m", "", open(log).read())
fails = [l.strip() for l in txt.splitlines() if re.match(r"^ +× ", l)]
tot = [l.strip() for l in txt.splitlines() if l.strip().startswith("Tests ")]
print(f"== {name}: {tot[0] if tot else '?'}")
for l in fails: print("   " + l.split(" > ", 1)[-1])
