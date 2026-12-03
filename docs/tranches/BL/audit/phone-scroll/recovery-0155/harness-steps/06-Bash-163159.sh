cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/audit/phone-scroll/harness && python3 - <<'EOF'
p='summarize-c8.py'
s=open(p).read()
old='''    d = {(e, t): (load("critic-c8-floor", e, t) or {}).get("cells", {}) for e in ("chromium", "webkit") for t in TREES}'''
new='''    FT = TREES + ("fix",)
    d = {(e, t): (load("critic-c8-floor", e, t) or {}).get("cells", {}) for e in ("chromium", "webkit") for t in FT}'''
assert s.count(old)==1; s=s.replace(old,new)
old2='''        for eng in ("chromium", "webkit"):
            for tree in TREES:
                runs = [v for k, v in d[(eng, tree)].items() if k.split("#")[0] == base]'''
new2='''        for eng in ("chromium", "webkit"):
            for tree in FT:
                runs = [v for k, v in d[(eng, tree)].items() if k.split("#")[0] == base]'''
assert s.count(old2)==1; s=s.replace(old2,new2)
s=s.replace('''(release/11.1.2 at 697e7b750 with cure.patch). Sections:''','''(release/11.1.2 at 697e7b750 with cure.patch); the floor lane also reads fix (cure with this
critic's one-line trial in SheetContent.vue). Sections:''')
open(p,'w').write(s)
EOF
python3 -I summarize-c8.py floor | grep -E '\| fix \|'