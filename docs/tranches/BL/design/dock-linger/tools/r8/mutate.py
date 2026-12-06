# mutate.py: each mutation of round 8's cure (trees/k7h) changes one clause, runs the rule file
# with the park cases, the round-7 critic's cases and the posture and capsule files (vitest, two
# workers), lists the failing cases, and puts the file back from tools/r8/keep/. Run under
# guarded --light.
import subprocess, sys, re, shutil, os
L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger"
T = L + "/trees/k7h"
D = "tests/components/custom/dock"
S = "src/components/dock/composables/useDockState.ts"
V = "src/components/dock/GlassDock.vue"
MUT = {
    "every-key": (S, "(nav || onward)", "true"),
    "no-onward": (S, "(nav || onward)", "nav"),
    "no-nav": (S, "(nav || onward)", "onward"),
    "nav-any-key": (S, "nav = /^(Tab|Arrow\\w+|Home|End)$/.test(k.key);", "nav = true;"),
    "no-persistent-escape": (V, '            class="dock-persistent dock-persistent-start"\n            @keydown="onFullKeydown"', '            class="dock-persistent dock-persistent-start"'),
    "layer-check-off": (V, "if (layer && (event.currentTarget as Element).contains(layer)) return;", "if (layer && false) return;"),
}
extra = [L + "/tools/critic-r6/k6-park.test.ts", L + "/tools/critic-r7/k7-adv.test.ts"]
for f in extra: shutil.copy(f, f"{T}/{D}/")
try:
    for name in sys.argv[1:] or MUT:
        path, a, b = MUT[name]
        full = f"{T}/{path}"
        s = open(full).read()
        assert s.count(a) == 1, (name, s.count(a))
        open(full, "w").write(s.replace(a, b))
        try:
            log = f"{L}/readings/r8/mut-{name}.log"
            with open(log, "w") as out:
                subprocess.run(["node", "node_modules/vitest/vitest.mjs", "run", f"{D}/GlassDock.linger.test.ts", f"{D}/k6-park.test.ts", f"{D}/k7-adv.test.ts", f"{D}/GlassDock.posture.test.ts", f"{D}/GlassDock.capsule.test.ts", "--maxWorkers=2", "--reporter=verbose"], cwd=T, stdout=out, stderr=subprocess.STDOUT)
            txt = re.sub(r"\x1b\[[0-9;]*m", "", open(log).read())
            fails = sorted(set(re.findall(r"^\s+× (.+?)(?: \d+ms)?$", txt, re.M)))
            tot = re.findall(r"Tests\s+(.+)", txt)
            print(f"{name}: {tot[-1] if tot else '?'}")
            for x in fails: print(f"    x {x}")
        finally:
            shutil.copy(f"{L}/tools/r8/keep/{os.path.basename(path)}", full)
finally:
    for f in extra: os.remove(f"{T}/{D}/{os.path.basename(f)}")
