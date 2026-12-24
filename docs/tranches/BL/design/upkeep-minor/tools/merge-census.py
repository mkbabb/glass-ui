"""merge-census.py <dir of site trees>: every glass part a site passes a class to where the merge now drops a longhand.
Two ways: the site's own string holds a longhand before a shorthand, or the part's own classes hold a longhand the site's shorthand covers."""
import os, re, sys
FAM = {"p": ["px","py","pt","pr","pb","pl","ps","pe"], "px": ["pr","pl"], "py": ["pt","pb"], "m": ["mx","my","mt","mr","mb","ml","ms","me"], "mx": ["mr","ml"], "my": ["mt","mb"], "gap": ["gap-x","gap-y"], "size": ["w","h"], "overflow": ["overflow-x","overflow-y"], "rounded": ["rounded-"+c for c in "t r b l s e tl tr br bl ss se ee es".split()], "rounded-t": ["rounded-tl","rounded-tr"], "rounded-b": ["rounded-bl","rounded-br"], "rounded-l": ["rounded-tl","rounded-bl"], "rounded-r": ["rounded-tr","rounded-br"]}
KEYS = sorted(set(FAM) | {x for v in FAM.values() for x in v}, key=len, reverse=True)
def key(tok):
    m = re.match(r"^((?:[^\s\[\]()]+:|\[[^\]]*\]:)*)!?-?(.*)$", tok); sc, core = m.group(1), m.group(2)
    for k in KEYS:
        if core.startswith(k + "-") or (k.startswith("rounded") and core == k): return sc, k
    return None
OWN = {"Alert": "w-full px-4 py-3 gap-y-0.5 items-start", "Chip": "px-1 py-1 items-center", "Badge": "items-center", "ConfiguratorLayer": "w-full py-2", "ConfiguratorRow": "py-2", "DropdownMenuItem": "w-full items-center py-1 px-2", "DropdownMenuCheckboxItem": "w-full items-center py-1 ps-7 pe-2", "DropdownMenuRadioItem": "w-full items-center py-1 ps-7 pe-2", "DropdownMenuSubTrigger": "w-full items-center py-1 px-2", "DropdownMenuLabel": "py-1 px-2", "SelectTrigger": "h-9 w-full items-center px-3 py-2", "SelectItem": "w-full items-center py-1 ps-7 pe-2", "SelectLabel": "py-1 ps-7 pe-2", "SelectSeparator": "-mx-1 my-1", "DropdownMenuSeparator": "-mx-1 my-1", "SelectContent": "rounded-t-card", "SelectGroup": "w-full", "DialogContent": "overflow-y-auto", "ToastAction": "h-8 px-3 items-center", "Table": "w-full", "TableCaption": "mt-4", "CarouselPager": "items-center", "PagerDots": "items-center", "SegmentedTabs": "w-fit"}
def drops(first, second):
    """longhands in `first` that a shorthand in `second` (after them) covers"""
    out = []; a = [(t, key(t)) for t in first.split()]; b = [(t, key(t)) for t in second.split()]
    for t, k in b:
        if k and k[1] in FAM:
            for u, j in a:
                if j and j[0] == k[0] and j[1] in FAM[k[1]]: out.append(f"{u} under {t}")
    return out
def own(s):
    toks = s.split(); out = []
    for i, t in enumerate(toks): out += drops(" ".join(toks[:i]), t)
    return out
for site in sorted(d for d in os.listdir(sys.argv[1]) if "@" in d or d == "gregg"):
    root = os.path.join(sys.argv[1], site); n = uses = 0; hits = []
    for d, _, fs in os.walk(root):
        for f in fs:
            p = os.path.join(d, f); s = open(p, errors="ignore").read()
            names = set()
            for m in re.finditer(r"import\s+(?:type\s+)?\{([^}]*)\}\s*from\s*[\"']@mkbabb/glass-ui[^\"']*[\"']", s):
                for x in m.group(1).split(","):
                    x = x.strip().replace("type ", ""); 
                    if x and x[0].isupper(): names.add((x.split(" as ")[0].strip(), x.split(" as ")[-1].strip()))
            for orig, local in names:
                kebab = re.sub(r"(?<!^)(?=[A-Z])", "-", local).lower()
                for m in re.finditer(r"<(?:%s|%s)(?=[\s>/])((?:\"[^\"]*\"|'[^']*'|[^>\"'])*)>" % (local, kebab), s):
                    attrs = m.group(1); uses += 1; line = s[:m.start()].count("\n") + 1
                    st = " ".join(x for _, x in re.findall(r"(?<![:\w-])class=(\"|')(.*?)\1", attrs, re.S))
                    dy = " ".join(re.findall(r"'([^']*)'", " ".join(re.findall(r"(?::|v-bind:)class=\"(.*?)\"", attrs, re.S))))
                    both = (st + " " + dy).strip()
                    if both: n += 1
                    r = own(both) + drops(OWN.get(orig, ""), both)
                    if r: hits.append(f"  {os.path.relpath(p, root)}:{line} <{orig}> {'; '.join(r)}   [{both[:120]}]")
    print(f"{site}: {uses} glass parts, {n} with a class, {len(hits)} changed"); print("\n".join(hits)) if hits else None
# Home Assistant writes its parts as render functions: every class string in a file that imports glass, by the string alone, and each part of glass's that carries a longhand of its own.
for site in sorted(d for d in os.listdir(sys.argv[1]) if d.startswith("hassio@")):
    root = os.path.join(sys.argv[1], site); n = 0; hits = []
    for d, _, fs in os.walk(root):
        for f in fs:
            p = os.path.join(d, f); s = open(p, errors="ignore").read()
            if "@mkbabb/glass-ui" not in s: continue
            for m in re.finditer(r"class: ?([\"'`])(.*?)\1", s, re.S):
                n += 1; r = own(m.group(2))
                if r: hits.append(f"  {os.path.relpath(p, root)}:{s[:m.start()].count(chr(10)) + 1} {'; '.join(r)}")
            for m in re.finditer(r"h\(\s*(\w+)[\w\s]*,\s*\{([^{}]*)\}", s):
                c = re.search(r"class: ?([\"'`])(.*?)\1", m.group(2), re.S)
                if c and m.group(1) in OWN and drops(OWN[m.group(1)], c.group(2)): hits.append(f"  {os.path.relpath(p, root)} {m.group(1)} {drops(OWN[m.group(1)], c.group(2))}")
    print(f"{site}: {n} class strings in files that import glass, {len(hits)} changed"); print("\n".join(hits)) if hits else None
