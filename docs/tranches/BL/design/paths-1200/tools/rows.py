"""cure.patch and one patch a row. Applied in order over the base, the rows give the cure's tree: python3 rows.py"""
import difflib, os, re, subprocess
F = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T = F + '/trees/t'; IX = T + '/.git/rows-index'
def g(*a, inp=None, env=None): return subprocess.run(['git', '-C', T, *a], input=inp, capture_output=True, check=True, env={**os.environ, **(env or {})}).stdout
ROWS = ['1-sidebar', '2-peers', '3-git-install', '4-fonts', '5-part-sheets', '6-docs']
FONT = re.compile(r'font-display|preload|Fallback|fonts\.css|font-files|fonts/|Jakarta|Fira|stand-in|as="font"|size-adjust|linkFonts|inlineFonts|brand face|woff2|crossorigin|\.load\(', re.I)
def row(path, a, b):
    t = '\n'.join(a + b)
    if path in ('MIGRATION.md', 'README.md', 'DESIGN.md'): return 5
    if 'sidebar' in path or 'toc-tracking' in path or path == 'scripts/data/surface.json': return 0
    if path in ('demo/router.ts',) and 'sidebar' in t: return 0
    if path == 'package-lock.json': return 1
    if path == 'package.json': return 2 if '"prepare"' in t else 0 if 'sidebar' in t and len(a) + len(b) < 12 else 1 if re.search(r'tw-animate|peer|vueuse|"typescript"|"vue"|optional', t) and 'styles' not in t else 4
    if path in ('src/styles/fonts.css', 'src/styles/font-files.css', 'src/styles/typography/scale.css', 'src/styles/tokens/scheme-motion.css', 'scripts/fonts/calibrate-fallback.mjs', 'index.html', 'demo/chassis/code/code-face.ts', 'demo/shell/configurator/preset-editor/defaults.ts'): return 3
    if path in ('demo/demo.css', 'scripts/lib/subpath-policy.mjs', 'vite.style-fold.ts', 'tests/public-surface.spec.ts', 'scripts/data/payload.json'):
        if re.search(r'sidebar', t, re.I) and len(a) + len(b) < 14: return 0
        if path == 'demo/demo.css' and FONT.search(t): return 3
    if path.endswith('.fixture.css') and 'tw-animate' in t: return 1
    return 4
ls = lambda c: {l.split(b'\t')[1].decode(): l.split()[0:3:2] and l.split()[0].decode() for l in g('ls-tree', '-r', c).splitlines()}
A, B = ls('base'), ls('HEAD'); names = [n for n in sorted(set(A) | set(B)) if A.get(n) is None or B.get(n) is None or g('rev-parse', f'base:{n}') != g('rev-parse', f'HEAD:{n}')]
show = lambda c, n: g('show', f'{c}:{n}').decode()
if os.path.exists(IX): os.replace(IX, IX + '.was')
env = {'GIT_INDEX_FILE': IX}; g('read-tree', 'base', env=env); trees = [g('rev-parse', 'base^{tree}').decode().strip()]
moves = {}  # a file only one side has goes whole into one row
for k in range(len(ROWS)):
    for n in names:
        if n not in A or n not in B:
            if row(n, [], []) != k: continue
            if n in B: blob = g('rev-parse', f'HEAD:{n}').decode().strip(); g('update-index', '--add', '--cacheinfo', f'{B[n]},{blob},{n}', env=env)
            else: g('update-index', '--force-remove', n, env=env)
            continue
        a, b = show('base', n).split('\n'), show('HEAD', n).split('\n'); out = []; hit = False
        for op, i, j, x, y in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
            if op == 'equal': out += a[i:j]; continue
            r = row(n, a[i:j], b[x:y]); hit |= r == k; out += b[x:y] if r <= k else a[i:j]
        if hit: blob = g('hash-object', '-w', '--stdin', inp='\n'.join(out).encode()).decode().strip(); g('update-index', '--cacheinfo', f'{B[n]},{blob},{n}', env=env)
    trees.append(g('write-tree', env=env).decode().strip())
assert trees[-1] == g('rev-parse', 'HEAD^{tree}').decode().strip(), 'the rows do not add up'
for k, r in enumerate(ROWS):
    p = g('diff', '--binary', '-M', trees[k], trees[k + 1]); open(f'{F}/rows/{r}.patch', 'wb').write(p); print(r, p.count(b'\ndiff --git') + p.startswith(b'diff'), 'files', len(p))
open(f'{F}/cure.patch', 'wb').write(g('diff', '--binary', '-M', 'base', 'HEAD')); print('cure', os.path.getsize(f'{F}/cure.patch'))
