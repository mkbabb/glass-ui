import sys
p = sys.argv[1] + "/tests/styles/feedback-motion.test.ts"
s = open(p).read()
a = '''        expect(prm).toMatch(
            /\\.glass-dot-ring-leave-active,\\s*\\.glass-dot-ring-leave-active \\.glass-dot-ring\\s*\\{\\s*transition: none;/,
        );'''
assert a in s, "regex not found"
s = s.replace(a, '''        // The direct wrap's arm (the ring carrying the leave class itself) ties at (0,2,0)
        // and is silenced in the same rule.
        expect(prm).toMatch(
            /\\.glass-dot-ring-leave-active,\\s*\\.glass-dot-ring-leave-active \\.glass-dot-ring,\\s*\\.glass-dot-ring\\.glass-dot-ring-leave-active\\s*\\{\\s*transition: none;/,
        );''', 1)
open(p, "w").write(s)
