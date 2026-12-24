"""As clone-same.py, taking the first copy from the site's own checkout, which is only read. python3 clone-from.py <checkout> <copy>"""
import hashlib, os, sys, ctypes
libc = ctypes.CDLL(None, use_errno=True); src, dst = sys.argv[1:3]; saved = n = 0
sha = lambda p: hashlib.sha256(open(p, 'rb').read()).digest()
for d, dirs, files in os.walk(dst):
    dirs[:] = [x for x in dirs if x != 'node_modules']
    for f in files:
        p = os.path.join(d, f); q = os.path.join(src, os.path.relpath(p, dst))
        if os.path.islink(p) or not os.path.isfile(q) or os.path.islink(q): continue
        st = os.stat(p)
        if st.st_size < 4096 or os.stat(q).st_size != st.st_size or sha(p) != sha(q): continue
        t = p + '.clone~'
        if libc.clonefile(q.encode(), t.encode(), 0) != 0: continue
        os.chmod(t, st.st_mode); os.utime(t, (st.st_atime, st.st_mtime)); os.replace(t, p); saved += st.st_size; n += 1
print(f'{n} files, {saved / 1e9:.2f} GB shared with {src}')
