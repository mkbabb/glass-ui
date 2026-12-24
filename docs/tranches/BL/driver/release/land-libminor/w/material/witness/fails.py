import re,sys
t=re.sub(r'\x1b\[[0-9;]*m','',open(sys.argv[1]).read())
for b in re.split(r'\n(?= FAIL )',t)[1:]:
    print('\n'.join(l[:300] for l in [l for l in b.split('\n') if l.strip()][:12])); print('--')
print('\n'.join(t.strip().split('\n')[-4:]))
