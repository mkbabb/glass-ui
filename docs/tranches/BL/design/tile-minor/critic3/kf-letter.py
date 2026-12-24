"""kf-letter.py <site>: writes the keyframes.js letter into a copy of kf662, as the letter says."""
import sys,re
S=sys.argv[1]
p=f"{S}/demo/scenes/spring/SpringPhysicsFacet.vue"; s=open(p).read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
r('''type="single"
                    class="preset-grid grid w-auto max-w-none grid-cols-2 items-stretch gap-2 rounded-none bg-transparent p-0"''','''type="single" shape="cell"
                    class="preset-grid grid w-auto max-w-none grid-cols-2"
                    style="--selection-tone: var(--color-progress)"''')
r('class="preset-cell w-full min-w-0 items-center justify-start px-3 py-2 text-start font-normal leading-normal"','class="w-full min-w-0"')
a=s.index("\n.preset-cell {"); b=s.index("/* owner-1112 [45] — the param row's field"); s=s[:a]+"\n"+s[b:]
open(p,"w").write(s)
p=f"{S}/demo/components/EasingCatalogue/EasingCatalogue.vue"; s=open(p).read()
r('size="sm"\n                class="specimen-grid-group"','size="sm" shape="cell"\n                class="specimen-grid-group"')
r('specimen-tile flex-col gap-1.5 px-2 py-2.5','specimen-tile')
r('padding: 2px 2px 1rem','padding: var(--focus-ring-reach) var(--focus-ring-reach) 1rem')
a=s.index("\n.specimen-tile {")+1; e=s.index("\n}",a); body=s[a:e]
for prop in ["border-radius","border","background","box-shadow","align-items","justify-content"]:
    body=re.sub(r"\n    "+prop+r":[^;]*;","",body)
s=s[:a]+body+s[e:]
a=s.index('.specimen-tile[data-state="on"],\n'); e=s.index("}\n",a)+2; s=s[:a]+s[e:]
a=s.index('@media (forced-colors: active) {\n    .specimen-tile[data-state="on"]'); e=s.index("\n}\n",a)+3; s=s[:a]+s[e:]
open(p,"w").write(s); print("letter written")
