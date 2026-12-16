# Writes playSpring.fix.ts: the cured player with one change, for the probes only. A settle's
# end is written to the node (as the dip's already is) instead of read back by commitStyles(),
# and the node's own transition on that property, which WebKit starts from the style under the
# animation, is ended in the same task.
L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3"
s = open(f"{L}/trees/critic2/src/composables/motion/spring/playSpring.ts").read()
def sub(old, new, n=1):
    global s
    assert s.count(old) == n, (old, s.count(old))
    s = s.replace(old, new)
sub('../core/motionTempo', '../trees/critic2/src/composables/motion/core/motionTempo')
sub('"./springPresets"', '"../trees/critic2/src/composables/motion/spring/springPresets"')
a, b = s.index("function commit("), s.index("/**\n * Play `row`'s spring")
s = s[:a] + '''function keep(el: HTMLElement, property: SpringPlayProperty, value: string, animation: Animation): void {
    el.style.setProperty(property, value);
    animation.cancel();
    for (const own of el.getAnimations())
        if ((own as CSSTransition).transitionProperty === property) own.cancel();
}

''' + s[b:]
sub('''        left = value;
        commit(animation);''', '''        left = value;
        keep(el, property, format(value), animation);''')
sub('''        () => commit(animation),
        () => {},''', '''        () => keep(el, "opacity", format(to), animation),
        () => {},''')
sub("stop: () => commit(animation),", 'stop: () => keep(el, "opacity", format(drawn()), animation),')
sub('''            el.style.setProperty(property, format(to));
            animation.cancel();''', '''            keep(el, property, format(to), animation);''')
sub('''            left = at;
            el.style.setProperty(property, format(at));''', '''            left = at;
            keep(el, property, format(at), animation);''')
open(f"{L}/critique-r3/playSpring.fix.ts", "w").write(s)
open(f"{L}/critique-r3/player-fix-entry.ts", "w").write('import { playSpring } from "./playSpring.fix";\n(window as unknown as { playSpring: typeof playSpring }).playSpring = playSpring;\n')
