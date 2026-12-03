cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/audit/phone-scroll/harness && python3 - <<'EOF'
p='c8-leave-lower.test.ts'
s=open(p).read()
old='''            await at(0.3);
            console.log(`[c8] ${side}: dim at rest ${dim().toFixed(3)} (law ${LAW(0.3).toFixed(3)}), past-edge ${past()}`);
            expect(dim()).toBeCloseTo(LAW(0.3), 3);
            expect(past()).toBe(false);
        });'''
new='''            await at(0.3);
            const rest = { dim: dim(), past: past() };
            // Then brought to 0 while it stays open (a release its host refuses): on 11.1.1
            // the law's 0.28 and, on a side sheet, its 42 px strip.
            await at(0);
            const down = { dim: dim(), past: past() };
            console.log(
                `[c8] ${side}: dim at rest ${rest.dim.toFixed(3)} (law ${LAW(0.3).toFixed(3)}), past-edge ${rest.past}; ` +
                    `brought to 0 while open: dim ${down.dim.toFixed(3)}, past-edge ${down.past}`,
            );
            expect(rest.dim).toBeCloseTo(LAW(0.3), 3);
            expect(rest.past).toBe(false);
            expect(down.dim).toBeCloseTo(0.28, 3);
            expect(down.past).toBe(false);
        });'''
assert s.count(old)==1
s=s.replace(old,new)
s=s.replace("// test asks the same of the cure once the sheet rests at its new lowest rung.","// test asks the same of the cure once the sheet rests at its new lowest rung, and, brought to 0\n// while it stays open, the law's 0.28 with no slide past the edge, as on 11.1.1.")
open(p,'w').write(s)
EOF
head -6 c8-leave-lower.test.ts; cd ../trees && for t in c8-plain c8-cure c8-1112 c8-fixb; do cp ../harness/c8-leave-lower.test.ts $t/tests/c8/; (cd $t && ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vitest/vitest.mjs run tests/c8/c8-leave-lower.test.ts > ../../harness/logs/c8/leave-lower-$t.log 2>&1; echo "$t rc=$?"); grep -E '\[c8\]|Tests ' ../harness/logs/c8/leave-lower-$t.log; done