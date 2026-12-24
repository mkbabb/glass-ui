"""union.py: settles the overlaps of cure.patch with the lanes ahead, run in the tree after `git apply --3way`."""
import re,subprocess
for f in subprocess.run("git diff --name-only --diff-filter=U",shell=True,capture_output=True,text=True).stdout.split():
    s=open(f).read()
    def r(m):
        a,b=m.group(1),m.group(2)
        if 'SelectLabel' in f: return a.replace('font-semibold','font-normal text-muted-foreground')
        if 'NumberField.vue' in f and 'reka-ui' in a: return a.replace('provide, ref','onScopeDispose, provide, ref')+'import { heldMark, isDisabled } from "../../composables/motion/engage/engageMarks";\n'
        return a+b
    s=re.sub(r'<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n',r,s,flags=re.S); 
    if 'NumberField.vue' in f:
        # One provide, with their name and this lane's hold.
        s=s.replace('provide(numberFieldContextKey, { ariaInvalid, required, size, name });\n','').replace('{ ariaInvalid, required, size, hold });','{ ariaInvalid, required, size, name, hold });')
        assert s.count('provide(numberFieldContextKey')==1 and 'size, name, hold' in s
    open(f,'w').write(s); print('resolved',f)
