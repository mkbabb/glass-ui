// The round 2 critic's logic probes. `probe.sh` puts the harness preamble (lines 1 to 143)
// of tests/components/deck/snap-travel.test.ts as it stands after cure.patch above this
// block, at tests/components/deck/critic-r2.test.ts in a tree, and runs it on v11.3.0 and
// on the cure.
//
// `event.touches` lists every finger on the screen, wherever it came down. The arm takes
// `touches[0]` as its finger and reads an empty `touches` as the lift, so a second finger
// anywhere on the screen hides the lift of the finger on the strip.

// Each finger carries its identifier, and each event its changed fingers, as a browser's do.
const at = (x: number, identifier = 1): Touch => ({ clientX: x, clientY: 100, identifier }) as Touch;
const fire = (node: EventTarget, type: string, touches: Touch[], changedTouches: Touch[] = []): boolean =>
    node.dispatchEvent(new TouchEvent(type, { touches, changedTouches, bubbles: true }));

describe("critic round 2: a second finger", () => {
    it("a thumb resting outside the strip, then a drag across it: the strip commits where it rests, and a later wheel", async () => {
        const { deck, el } = harness();
        const outside = document.createElement("div");
        document.body.append(outside);
        const thumb = at(5, 2);
        fire(outside, "touchstart", [thumb], [thumb]);
        fire(el, "touchstart", [thumb, at(300)], [at(300)]);
        fire(el, "touchmove", [thumb, at(40)], [at(40)]);
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 1);
        fire(el, "touchend", [thumb], [at(40)]);
        fire(outside, "touchend", [], [thumb]);
        vi.advanceTimersByTime(400);
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        const lifted = deck.index.value;
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 400 }));
        el.scrollLeft = 800;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 2);
        vi.advanceTimersByTime(400);
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        expect([lifted, deck.index.value]).toEqual([1, 2]);
    });

    it("a drag on the strip, then a thumb down outside it before the lift: the strip commits where it rests, and a later wheel", async () => {
        const { deck, el } = harness();
        const outside = document.createElement("div");
        document.body.append(outside);
        const thumb = at(5, 2);
        fire(el, "touchstart", [at(300)], [at(300)]);
        fire(el, "touchmove", [at(40)], [at(40)]);
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 1);
        fire(outside, "touchstart", [at(40), thumb], [thumb]);
        fire(el, "touchend", [thumb], [at(40)]);
        fire(outside, "touchend", [], [thumb]);
        vi.advanceTimersByTime(400);
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        const lifted = deck.index.value;
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 400 }));
        el.scrollLeft = 800;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 2);
        vi.advanceTimersByTime(400);
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        expect([lifted, deck.index.value]).toEqual([1, 2]);
    });

    it("two fingers on two slides the page swaps out as the strip moves: the strip commits where it rests", async () => {
        const { deck, el } = harness();
        const a = el.children[0] as HTMLElement;
        const b = el.children[1] as HTMLElement;
        const one = at(300);
        fire(a, "touchstart", [one], [one]);
        fire(b, "touchstart", [one, at(420, 2)], [at(420, 2)]);
        fire(a, "touchmove", [at(40), at(160, 2)], [at(40)]);
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 1);
        el.replaceChild(a.cloneNode() as HTMLElement, a);
        el.replaceChild(b.cloneNode() as HTMLElement, b);
        fire(a, "touchend", [at(160, 2)], [at(40)]);
        fire(b, "touchend", [], [at(160, 2)]);
        vi.advanceTimersByTime(400);
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        expect(deck.index.value).toBe(1);
    });
});
