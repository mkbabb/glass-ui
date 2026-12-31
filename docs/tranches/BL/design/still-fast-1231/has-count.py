import re,sys,glob,os,collections
for r in sys.argv[1:]:
    c=collections.Counter(); bare=0
    for f in glob.glob(r+'/src/**/*',recursive=True):
        if not f.endswith(('.css','.vue')): continue
        s=open(f).read()
        if f.endswith('.vue'): s='\n'.join(re.findall(r'<style.*?>(.*?)</style>',s,flags=re.S))
        s=re.sub(r'/\*.*?\*/','',s,flags=re.S)
        for m in re.finditer(r'([^{};]+)\{',s):
            q=m.group(1).strip()
            if ':has(' in q and not q.startswith('@supports'):
                c[os.path.relpath(f,r+'/src')]+=1; bare+=bool(re.match(r'(:not\([^)]*\))?:has\(',q))
    print('==',r.split('/')[-1],'rules',sum(c.values()),'bare',bare); [print(' ',n,f) for f,n in c.most_common(14)]
