// The round 1 critic's two logic probes. To run: copy the harness preamble (lines 1 to 143)
// of tests/components/deck/snap-travel.test.ts as it stands after cure.patch above this
// block, put the file at tests/components/deck/critic-r1.test.ts in a tree, and run it with
// vitest on v11.3.0 (both pass) and on the cure (both fail).

describe("critic round 1", () => {
    it("a lift whose target left the document: the strip still commits a wheel's crossing", async () => {
        const { deck, el } = harness();
        const kid = el.children[0] as HTMLElement;
        const t = (type: string, touches: Touch[]) => kid.dispatchEvent(new TouchEvent(type, { touches, bubbles: true }));
        t("touchstart", [{ clientX: 300, clientY: 100 } as Touch]);
        // The page swaps the touched node out (a v-if on `moving` or `active`), so the lift
        // is dispatched to a node no longer in the strip and never reaches it.
        const gone = kid.cloneNode() as HTMLElement;
        el.replaceChild(gone, kid);
        kid.dispatchEvent(new TouchEvent("touchend", { touches: [], bubbles: true }));
        // Later, a wheel or a trackpad carries the strip to member 2.
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 800 }));
        el.scrollLeft = 800;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 2);
        vi.advanceTimersByTime(400);
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        expect(deck.index.value).toBe(2);
    });

    it("a missing curve token throws before the hold is taken", async () => {
        setReduced(true);
        const { deck, el } = harness();
        HTMLElement.prototype.animate = function () {
            throw new TypeError("'' is not a valid value for easing");
        } as typeof HTMLElement.prototype.animate;
        const errs: unknown[] = [];
        try {
            deck.go(2);
            await nextTick();
        } catch (e) {
            errs.push(e);
        }
        // The strip later scrolls by the reader's hand to member 1 and rests.
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 1);
        el.dispatchEvent(new Event("scrollend"));
        vi.advanceTimersByTime(2000);
        await nextTick();
        expect(deck.index.value).toBe(1);
    });
});
