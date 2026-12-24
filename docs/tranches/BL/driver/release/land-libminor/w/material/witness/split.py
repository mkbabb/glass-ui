# Cuts the tree's change into one patch per row, through a private index; nothing in the tree moves.
import os,subprocess,re
F='/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/material'; T=F+'/trees/mm'
env=dict(os.environ,GIT_INDEX_FILE=T+'/.git/split-index')
def g(*a,inp=None): return subprocess.run(['git','-C',T,*a],env=env,input=inp,capture_output=True,text=True,check=True).stdout
def tree(over):
    g('read-tree','base')
    for p,t in over.items():
        h=g('hash-object','-w','--stdin',inp=t).strip(); g('update-index','--add','--cacheinfo',f'100644,{h},{p}')
    return g('write-tree').strip()
files=[l for l in (subprocess.run(['git','-C',T,'diff','--name-only','base'],capture_output=True,text=True,check=True).stdout+subprocess.run(['git','-C',T,'ls-files','-o','--exclude-standard'],capture_output=True,text=True,check=True).stdout).split('\n') if l]
now={p:open(T+'/'+p).read() for p in files}
base=lambda p: g('show','base:'+p)
SW=':root:is([data-glass="opaque"], [data-glass-power="low"])'; OP=':root[data-glass="opaque"]'
W4={'demo/main.ts','demo/vite.demo-dist.config.ts','index.html','package.json','vite.dark-stamp.ts','scripts/perf/count.mjs','scripts/perf/budget.json','src/composables/dark/index.ts','src/composables/dark/glassPowerSyncScript.ts','tests/composables/dark/glassPowerSyncScript.test.ts','tests/composables/dark/darkModeSyncScript.test.ts','src/styles/glass/a11y-fallback.css','src/styles/glass/deep.css','src/components/dialog/styles.css','tests/styles/opaque-flip.test.ts','src/styles/glass/focus-veil.css'}
def cut(t,a,b):
    i=t.index(a); return t[:i]+t[t.index(b,i):]
def f19(p):
    t=now[p]
    if p in W4: return None
    if p in('src/components/sheet/styles.css','src/styles/glass/surface-axis.css'): return t.replace(SW,OP)
    if p=='tests/styles/focus-veil.test.ts': return t.replace(r':root:is\(\[data-glass="opaque"\], \[data-glass-power="low"\]\)',r':root\[data-glass="opaque"\]')
    if p=='README.md':
        t=cut(t,"**A toggle's own colour.**",'**Glass with no GPU.**'); return cut(t,'**Glass with no GPU.**','**The glass bound.**')
    return f20less(p,t)
def f20less(p,t):
    # Row 1 carries the pressed item's fill, rim and word bounds in the page's ink; row 2 lets a site's tint stand in for that ink.
    t=t.replace('var(--toggle-tint, var(--foreground))','var(--foreground)')
    if p=='src/components/toggle-group/styles.css': t=cut(t,'       THE TINT.','       THE FILL IS THE BACKGROUND')
    if p=='src/styles/glass/control-surfaces.css':
        t=t.replace("The ink is the item's own\n       (`--_on-rim`, toggle-group/styles.css), which a site may tint. */","The ink is the item's own\n       (`--_on-rim`, toggle-group/styles.css). */").replace("""a toggle item's while on (it keeps its fill, and a tinted one
       its tint), none while off. */""","""a toggle item's while on (it keeps its fill), none while off. */""")
    if p=='tests/components/ui/toggle-group/ToggleGroup.test.ts':
        t=t.replace("so a site's own replaces it; a site's\n        // `--toggle-tint` stands in for the ink","so a site's own replaces it")
    if p=='tests/styles/material-bound.test.ts': t=cut(t,"\n// `--toggle-tint` takes any colour","\n// A rung is arithmetic resolved")
    return t
s1={p:t for p in files if (t:=f19(p)) is not None}
s2=dict(s1)
for p in ['src/components/toggle-group/styles.css','src/styles/glass/control-surfaces.css','tests/components/ui/toggle-group/ToggleGroup.test.ts','tests/styles/material-bound.test.ts']: s2[p]=now[p]
s2['README.md']=cut(now['README.md'],'**Glass with no GPU.**','**The glass bound.**')
t0=g('rev-parse','base^{tree}').strip(); t1,t2,t3=tree(s1),tree(s2),tree(now)
for name,a,b in [('rows/1-material-values.patch',t0,t1),('rows/2-toggle-tint.patch',t1,t2),('rows/3-count-boot-power.patch',t2,t3),('cure.patch',t0,t3)]:
    open(F+'/'+name,'w').write(g('diff','--binary',a,b)); print(name,g('diff','--shortstat',a,b).strip())
os.remove(T+'/.git/split-index')
