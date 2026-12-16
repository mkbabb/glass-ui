# The critic's trial of a cure for round 3's blocking item, laid on the cure's useGlobalDark.ts
# in the critic's tree only: a click goes to the nearest element holding the down and the up,
# the target is looked for inside open shadow roots, and a right press's context menu is held
# and given as the rest of the press is. Usage: python3 -I trial-handon.py <path>
import sys
p = sys.argv[1]
s = open(p).read()
old_press = '''    "click",
    "dblclick",
];'''
assert old_press in s
s = s.replace(old_press, '''    "click",
    "dblclick",
    "contextmenu",
];''')
old_give = '''    const give = (e: MouseEvent): [Element, boolean] => {
        const to = document.elementFromPoint(e.clientX, e.clientY) ?? root;
        return [to, to.dispatchEvent(new (e.constructor as typeof MouseEvent)(e.type, e))];
    };'''
assert old_give in s
s = s.replace(old_give, '''    let down: Element | null = null;
    const give = (e: MouseEvent): [Element, boolean] => {
        let to: Element = document.elementFromPoint(e.clientX, e.clientY) ?? root;
        for (let inner; (inner = to.shadowRoot?.elementFromPoint(e.clientX, e.clientY)) && inner !== to; )
            to = inner;
        if (e.type === "pointerdown") down = to;
        else if (down && e.type.endsWith("click"))
            while (to !== root && !to.contains(down)) to = to.parentElement ?? root;
        return [to, to.dispatchEvent(new (e.constructor as typeof MouseEvent)(e.type, e))];
    };''')
old_pd = '''        if (m.type === "mousedown") m.preventDefault();'''
assert old_pd in s
s = s.replace(old_pd, '''        if (m.type === "mousedown" || m.type === "contextmenu") m.preventDefault();''')
open(p, "w").write(s)
print("trial laid")
