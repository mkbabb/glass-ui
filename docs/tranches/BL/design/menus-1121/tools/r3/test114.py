# test114.py <tree>: round 3's 114 test, a second pointer's release.
import sys
T = sys.argv[1]
p = f"{T}/tests/composables/motion/press.test.ts"
s = open(p).read()
anchor = '    it("lets a press go when its pointer slides off the control", async () => {\n'
assert s.count(anchor) == 1
test = '''    it("lets a held press go on its own pointer's release, not another's", async () => {
        const host = document.createElement("button");
        document.body.append(host);
        host.getBoundingClientRect = () => ({ left: 0, top: 0, right: 40, bottom: 40, x: 0, y: 0, width: 40, height: 40, toJSON: () => ({}) }) as DOMRect;
        const mounted = mountComposable(() => useLiquidPress({ response: 0.2, dampingFraction: 1, squish: false }));
        const pointer = (type: string, pointerId: number): PointerEvent => {
            const event = new MouseEvent(type, { button: 0 }) as PointerEvent;
            Object.defineProperty(event, "pointerId", { value: pointerId });
            return event;
        };

        mounted.result.handlers.onPointerdown(pointer("pointerdown", 1));
        mounted.result.handlers.onPointerleave(leave(host, { x: 20, y: 20 }, 0));
        // A second finger lifts: the first finger's press stays down.
        window.dispatchEvent(pointer("pointerup", 2));
        await settle();
        expect(mounted.result.value.value).toBeGreaterThan(0.95);

        window.dispatchEvent(pointer("pointerup", 1));
        await settle();
        expect(mounted.result.value.value).toBeLessThan(0.05);
        mounted.unmount();
        host.remove();
    });

'''
s = s.replace(anchor, test + anchor)
open(p, "w").write(s)
print("114 test added")
