"""Site copies share files byte for byte. Each repeat becomes an APFS clone of the first, in place: same bytes, same mode, one set of blocks. Nothing is removed.
python3 clone-same.py <root> [min bytes]"""
import hashlib, os, subprocess, sys, collections, ctypes
libc = ctypes.CDLL(None, use_errno=True); root, least = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 16384
by = collections.defaultdict(list)
for d, dirs, files in os.walk(root):
    dirs[:] = [x for x in dirs if x not in ('.git',)]
    for f in files:
        p = os.path.join(d, f); st = os.lstat(p)
        if os.path.islink(p) or st.st_size < least or st.st_nlink > 1: continue
        by[(st.st_size, f)].append(p)
saved = n = 0
for (size, _), ps in by.items():
    if len(ps) < 2: continue
    first = {}
    for p in ps:
        h = hashlib.sha256(open(p, 'rb').read()).digest()
        if h not in first: first[h] = p; continue
        t = p + '.clone~'; st = os.stat(p)
        if libc.clonefile(first[h].encode(), t.encode(), 0) != 0: continue
        os.chmod(t, st.st_mode); os.utime(t, (st.st_atime, st.st_mtime)); os.replace(t, p); saved += size; n += 1
print(f'{n} files, {saved / 1e9:.2f} GB of repeats now shared')
