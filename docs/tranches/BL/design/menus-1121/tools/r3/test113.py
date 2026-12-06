# test113.py <tree>: round 3's 113 test, the plate hidden at rest without a conceal.
import sys
T = sys.argv[1]
p = f"{T}/tests/composables/motion/useElementMorph.test.ts"
s = open(p).read()
anchor = '    it("lands a second reveal at once under reduced motion, as the first", () => {\n'
assert s.count(anchor) == 1
test = '''    it("blooms at once from a new trigger when its host hid the plate at rest", async () => {
        // A ResizeObserver whose deliveries the test makes: each instance, what it observes, and
        // whether it is still connected.
        const observers: { el: Element | null; live: boolean; fire: (w: number, h: number) => void }[] = [];
        vi.stubGlobal(
            "ResizeObserver",
            class {
                private rec: (typeof observers)[number];
                constructor(callback: ResizeObserverCallback) {
                    this.rec = {
                        el: null,
                        live: true,
                        fire: (width, height) =>
                            callback(
                                [{ contentRect: { width, height } } as ResizeObserverEntry],
                                this as unknown as ResizeObserver,
                            ),
                    };
                    observers.push(this.rec);
                }
                observe(el: Element) {
                    this.rec.el = el;
                }
                unobserve() {}
                disconnect() {
                    this.rec.live = false;
                }
            },
        );
        const { raf, surface, sourceRef, second, morph, fromSecond } = twoTriggers();
        const seat = fromSecond();
        morph.play();
        raf.flushNext(0);
        raf.flushNext(2_000);
        await flushPromises();
        expect(surface.style.opacity).toBe("1");

        // The host hides the plate (`v-show`): its box goes to nothing, and it shows again.
        const watching = observers.filter((o) => o.live && o.el === surface);
        expect(watching).toHaveLength(1);
        watching[0].fire(0, 0);
        sourceRef.value = second;
        morph.play();
        // No leave: the plate stands at the new trigger, unseen, in the call itself.
        expect(surface.style.transform).toBe(seat.transform);
        expect(surface.style.opacity).toBe(seat.opacity);
        morph.cancel();
        document.body.replaceChildren();
    });

'''
s = s.replace(anchor, test + anchor)
open(p, "w").write(s)
print("113 test added")
