import re,sys
for f in sys.argv[1:]:
    s=open(f).read(); s=re.sub(r'/\*.*?\*/','',s,flags=re.S); s=re.sub(r'<!--.*?-->','',s,flags=re.S)
    print('=== '+f); print('\n'.join(f'{l}' for l in s.split('\n') if l.strip() and not l.strip().startswith('//')))
