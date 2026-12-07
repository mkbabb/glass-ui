# rows-compare.py: each release/11.2.1 commit (trees/critic-r1, base..cand) against its lane's row patch, file by
# file, by the added and removed lines (context and line numbers left out). Prints SAME or the files that differ.
import subprocess, re, sys, os
T='/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/critic-r1'
D='/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/'
commits=subprocess.check_output(['git','-C',T,'rev-list','--reverse','base..cand']).decode().split()
menus=['104','118','119','175','186','102','206','110','247','105','103','192','108','113','114','106']
rows=[D+'dock-linger/cure.patch']
import glob
for m in menus: rows.append(glob.glob(D+f'menus-1121/rows/{m}-*.patch')[0])
for s in ['sheet-wheel','armed-ctx','off-scrim']: rows.append(D+f'sheets-1121/rows/{s}.patch')
for r in ['01','02','03','04','05','06','08','09','10','11','12','13']: rows.append(glob.glob(D+f'reduced-1121/rows/{r}-*.patch')[0])
for s in ['ssr','nonmodal-focus','83','82','O-100','O-213','80','227','181','185']: rows.append(D+f'surfaces-1121/rows/{s}.patch')
for s in ['165-icons-and-404s','F2-scroll-chrome-rest','O390i-button-mark-slot','254-boot-graph-hint']: rows.append(D+f'demo-site/rows/{s}.patch')
for i in range(1,23): rows.append(glob.glob(D+f'controls-1121/rows/{i:04d}-*.patch')[0])
def parse(text):
    files={}; cur=None
    for line in text.splitlines():
        if line.startswith('diff --git'):
            cur=line.split(' b/')[-1]; files.setdefault(cur,[])
        elif cur and (line.startswith('+') or line.startswith('-')) and not line.startswith('+++') and not line.startswith('---') and line != '-- ':
            files[cur].append(line)
    return files
for i,(c,r) in enumerate(zip(commits,rows),1):
    a=parse(subprocess.check_output(['git','-C',T,'show','--format=','--binary',c]).decode('utf-8','replace'))
    b=parse(open(r,encoding='utf-8',errors='replace').read())
    diffs=[]
    for f in sorted(set(a)|set(b)):
        if a.get(f)!=b.get(f):
            diffs.append(f)
    print(i, c[:9], os.path.basename(r)[:40], 'SAME' if not diffs else 'DIFF '+' '.join(diffs))
