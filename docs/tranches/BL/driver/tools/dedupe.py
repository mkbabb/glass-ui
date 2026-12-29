# Shares byte-identical files (>=16 KB) inside the folders named, by APFS clone. Deletes nothing; content, mode and times are kept.
import os,sys,hashlib,ctypes,time
libc=ctypes.CDLL(None,use_errno=True); t0=time.time(); by={}
for root in sys.argv[1:]:
    for d,ds,fs in os.walk(root):
        for x in ('.git','node_modules'):
            if x in ds: ds.remove(x)
        for f in fs:
            p=os.path.join(d,f)
            if os.path.islink(p): continue
            s=os.stat(p).st_size
            if s>=16384: by.setdefault(s,[]).append(p)
saved=n=0
for s in sorted(by,reverse=True):
    if len(by[s])<2: continue
    seen={}
    for p in by[s]:
        if time.time()-t0>45: print('time'); print(n,'files',round(saved/1e9,2),'GB shared'); sys.exit()
        h=hashlib.sha256(open(p,'rb').read()).digest()
        if h not in seen: seen[h]=p; continue
        st=os.stat(p); t=p+'.clone~'
        if libc.clonefile(seen[h].encode(),t.encode(),0)!=0: continue
        os.chmod(t,st.st_mode); os.utime(t,(st.st_atime,st.st_mtime)); os.replace(t,p); n+=1; saved+=s
print(n,'files',round(saved/1e9,2),'GB shared')
