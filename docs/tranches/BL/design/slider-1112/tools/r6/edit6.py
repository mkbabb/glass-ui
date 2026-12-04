#!/usr/bin/env python3
"""edit6.py <tree>: round 6's edits to row 149, made over round 5's 149 in a lane tree.

1. A tap ends where it commits. Where no target holds the pointer once reka has the copy of
   the press, reka ends no slide on the release, and the release may not pass the slider's
   root at all (an element above the slider took the pointer at the press, as keyframes.js's
   scrubs do). So the tap commits if its value moved and lets go in onIntentEnd's tap branch.
2. Two fingers resting on a slider keep its dock open until the last of them lifts. A second
   finger still leaves both to the page, but the posture hold stays, and the window's release
   listeners stay on to hear each finger's end. A new press while they rest is read on its
   own, and the hold is then its.
3. Tests: a tap whose release goes to a wrapper holding the pointer (touch-intent), the posture
   through a two-finger rest (touch-intent's spy dock), and two fingers resting in a real dock
   (dock-rest).

Each replacement must match exactly once, or the script stops."""
import pathlib
import sys

tree = pathlib.Path(sys.argv[1])


def edit(rel: str, pairs: list[tuple[str, str]]) -> None:
    path = tree / rel
    text = path.read_text()
    for old, new in pairs:
        n = text.count(old)
        if n != 1:
            sys.exit(f"{rel}: expected one match, found {n}:\n{old[:300]}")
        text = text.replace(old, new)
    path.write_text(text)


SLIDER = "src/components/slider/Slider.vue"
edit(SLIDER, [
    (
        "   While a press is held its finger is on the slider's dock, so the dock stays open\n"
        "   (below, `pressHold`).\n",
        "   While a press is held its finger is on the slider's dock, so the dock stays open\n"
        "   (below, `pressHold`), and two resting fingers keep it open until the last lifts.\n",
    ),
    (
        " *  and the lens wait for the slide, so a swipe opens nothing. The posture hold is\n"
        " *  given back when the press goes to the page, ends as a tap, or hands over to the\n"
        " *  hand's hold as the slide starts. */\n"
        "const dock = useOptionalDockContext();\n"
        "const pressHold = useHoldToken(() => dock);\n",
        " *  and the lens wait for the slide, so a swipe opens nothing. The posture hold is\n"
        " *  given back when the press moves across or wanders, ends as a tap, or hands over\n"
        " *  to the hand's hold as the slide starts. A second finger leaves both fingers to\n"
        " *  the page, and the dock stays open under them until the last of them lifts. */\n"
        "const dock = useOptionalDockContext();\n"
        "const pressHold = useHoldToken(() => dock);\n"
        "/** The two fingers of a press a second finger left to the page, until each lifts. */\n"
        "const resting = new Set<number>();\n",
    ),
    (
        "    intent = { press: event, target: event.target, across: false, moved: false };\n"
        "    listenForIntent(true);\n"
        "    pressHold.acquire();\n",
        "    // A finger beside two resting ones is read on its own, and the dock's hold is its.\n"
        "    resting.clear();\n"
        "    intent = { press: event, target: event.target, across: false, moved: false };\n"
        "    listenForIntent(true);\n"
        "    pressHold.acquire();\n",
    ),
    (
        "/** A second finger: it goes to the page, with the press it found still held. */\n"
        "function leaveToPage(pointerId: number): void {\n"
        "    stopped.add(pointerId);\n"
        "    leftToPage = true;\n"
        "    if (!intent) return;\n"
        "    stopped.add(intent.press.pointerId);\n"
        "    intent = null;\n"
        "    listenForIntent(false);\n"
        "    pressHold.release();\n"
        "}\n",
        "/** A second finger: it goes to the page, with the press it found still held. The two\n"
        " *  rest on the dock, and the window hears each one's end (`onIntentEnd`). */\n"
        "function leaveToPage(pointerId: number): void {\n"
        "    stopped.add(pointerId);\n"
        "    leftToPage = true;\n"
        "    if (!intent) return;\n"
        "    stopped.add(intent.press.pointerId);\n"
        "    resting.add(intent.press.pointerId).add(pointerId);\n"
        "    intent = null;\n"
        "}\n",
    ),
    (
        "function onIntentEnd(event: PointerEvent): void {\n"
        "    const held = intent;\n",
        "function onIntentEnd(event: PointerEvent): void {\n"
        "    if (resting.delete(event.pointerId)) {\n"
        "        if (resting.size > 0) return;\n"
        "        listenForIntent(false);\n"
        "        pressHold.release();\n"
        "        return;\n"
        "    }\n"
        "    const held = intent;\n",
    ),
    (
        "        // Where no target holds the pointer at the release, reka ends no slide, so the\n"
        "        // tap commits here.\n"
        "        if (target && !target.hasPointerCapture(event.pointerId) && own.value.join() !== before) {\n"
        "            onRekaCommit([...own.value]);\n"
        "        }\n"
        "        return;\n",
        "        // Where no target holds the pointer at the release, reka ends no slide, and the\n"
        "        // release may never pass the root: an element above the slider that took the\n"
        "        // pointer at the press is its target. So the tap commits and lets go here.\n"
        "        if (target && !target.hasPointerCapture(event.pointerId)) {\n"
        "            if (own.value.join() !== before) onRekaCommit([...own.value]);\n"
        "            onLetGo(event);\n"
        "        }\n"
        "        return;\n",
    ),
    (
        "    stopGlide();\n"
        "    stopped.clear();\n"
        "});\n",
        "    stopGlide();\n"
        "    resting.clear();\n"
        "    stopped.clear();\n"
        "});\n",
    ),
])

TI = "tests/components/ui/slider/touch-intent.test.ts"
edit(TI, [
    (
        "    it(\"takes a press a page's own lock hands on in a release, and leaves no hold\", async () => {\n",
        "    it(\"ends a tap whose release goes to an element above the slider that holds the pointer\", async () => {\n"
        "        // A site's wrapper takes the pointer in the press's capture phase, so the browser\n"
        "        // sends the release to the wrapper, and it never passes the slider. A pointer\n"
        "        // that is up takes no capture, as in the engines.\n"
        "        const capture = new Map<number, Element>();\n"
        "        let released = false;\n"
        "        const set = vi\n"
        "            .spyOn(Element.prototype, \"setPointerCapture\")\n"
        "            .mockImplementation(function (this: Element, id: number) {\n"
        "                if (!released) capture.set(id, this);\n"
        "            });\n"
        "        const has = vi\n"
        "            .spyOn(Element.prototype, \"hasPointerCapture\")\n"
        "            .mockImplementation(function (this: Element, id: number) {\n"
        "                return capture.get(id) === this;\n"
        "            });\n"
        "        const log = {\n"
        "            update: [] as number[][],\n"
        "            commit: [] as number[][],\n"
        "            grab: 0,\n"
        "            release: 0,\n"
        "        };\n"
        "        const value = ref([50]);\n"
        "        const Host = defineComponent({\n"
        "            setup() {\n"
        "                return () =>\n"
        "                    h(\n"
        "                        \"div\",\n"
        "                        {\n"
        "                            onPointerdownCapture: (e: PointerEvent) =>\n"
        "                                (e.currentTarget as Element).setPointerCapture(\n"
        "                                    e.pointerId,\n"
        "                                ),\n"
        "                        },\n"
        "                        [\n"
        "                            h(Slider, {\n"
        "                                modelValue: value.value,\n"
        "                                \"aria-label\": \"Time\",\n"
        "                                \"onUpdate:modelValue\": (v: number[] | undefined) => {\n"
        "                                    if (!v) return;\n"
        "                                    value.value = v;\n"
        "                                    log.update.push([...v]);\n"
        "                                },\n"
        "                                onValueCommit: (v: number[]) => log.commit.push([...v]),\n"
        "                                onGrab: () => log.grab++,\n"
        "                                onRelease: () => log.release++,\n"
        "                            }),\n"
        "                        ],\n"
        "                    );\n"
        "            },\n"
        "        });\n"
        "        const wrapper = mount(Host, { attachTo: document.body });\n"
        "        const rail = wrapper.element as HTMLElement;\n"
        "        const root = rail.querySelector('[data-slot=\"slider\"]') as HTMLElement;\n"
        "        const thumbNow = () =>\n"
        "            root.querySelector('[role=\"slider\"]')?.getAttribute(\"aria-valuenow\");\n"
        "        await frame();\n"
        "        const tap = async (x: number) => {\n"
        "            released = false;\n"
        "            window.addEventListener(\"pointerup\", () => (released = true), {\n"
        "                capture: true,\n"
        "                once: true,\n"
        "            });\n"
        "            pointer(root, \"pointerdown\", x, 10);\n"
        "            expect(capture.get(pointerId), \"the wrapper holds the pointer\").toBe(rail);\n"
        "            pointer(rail, \"pointerup\", x, 10);\n"
        "            await frame();\n"
        "            pointerId++;\n"
        "        };\n"
        "        try {\n"
        "            await tap(150);\n"
        "            expect(log).toEqual({\n"
        "                update: [[75]],\n"
        "                commit: [[75]],\n"
        "                grab: 1,\n"
        "                release: 1,\n"
        "            });\n"
        "            // Outside a grab the thumb follows the model, as a playback clock moves it.\n"
        "            value.value = [60];\n"
        "            await frame();\n"
        "            expect(thumbNow()).toBe(\"60\");\n"
        "            // The next tap is the slider's as well.\n"
        "            await tap(50);\n"
        "            expect(log).toEqual({\n"
        "                update: [[75], [25]],\n"
        "                commit: [[75], [25]],\n"
        "                grab: 2,\n"
        "                release: 2,\n"
        "            });\n"
        "        } finally {\n"
        "            set.mockRestore();\n"
        "            has.mockRestore();\n"
        "            wrapper.unmount();\n"
        "        }\n"
        "    });\n"
        "\n"
        "    it(\"takes a press a page's own lock hands on in a release, and leaves no hold\", async () => {\n",
    ),
    (
        "        it(\"gives the dock back when the press goes to the page or ends as a tap\", async () => {\n",
        "        it(\"gives the dock back when the press goes to the page, as two resting fingers lift, or as a tap ends\", async () => {\n",
    ),
    (
        "            pointer(root, \"pointerdown\", 40, 10, \"touch\", pointerId + 1000);\n"
        "            expect(holds.slice(2)).toEqual([\"+posture\", \"-posture\"]);\n"
        "            pointer(root, \"pointerup\", 40, 10, \"touch\", pointerId + 1000);\n"
        "            pointer(root, \"pointerup\", 150, 10);\n",
        "            pointer(root, \"pointerdown\", 40, 10, \"touch\", pointerId + 1000);\n"
        "            // Both fingers rest on the dock, which stays held until the last of them lifts.\n"
        "            pointer(root, \"pointerup\", 40, 10, \"touch\", pointerId + 1000);\n"
        "            expect(holds.slice(2)).toEqual([\"+posture\"]);\n"
        "            pointer(root, \"pointerup\", 150, 10);\n"
        "            expect(holds.slice(2)).toEqual([\"+posture\", \"-posture\"]);\n",
    ),
])

DR = "tests/components/ui/slider/dock-rest.test.ts"
edit(DR, [
    (
        "    x = 100,\n"
        "    y = 10,\n"
        "): void {\n"
        "    const event = new PointerEvent(type, {\n"
        "        bubbles: true,\n"
        "        cancelable: true,\n"
        "        composed: true,\n"
        "        pointerId: 7,\n",
        "    x = 100,\n"
        "    y = 10,\n"
        "    pointerId = 7,\n"
        "): void {\n"
        "    const event = new PointerEvent(type, {\n"
        "        bubbles: true,\n"
        "        cancelable: true,\n"
        "        composed: true,\n"
        "        pointerId,\n",
    ),
    (
        "it(\"folds at its idle window with no press\", async () => {\n",
        "it(\"two fingers resting 7 s on a slider in an open dock keep it open until both lift\", async () => {\n"
        "    const { track, expanded } = await openDock();\n"
        "    for (const [x, id] of [\n"
        "        [100, 7],\n"
        "        [40, 8],\n"
        "    ]) {\n"
        "        pointer(track, \"pointerdown\", \"touch\", x, 10, id);\n"
        "        track.dispatchEvent(new Event(\"touchstart\", { bubbles: true }));\n"
        "    }\n"
        "    vi.advanceTimersByTime(7000);\n"
        "    await nextTick();\n"
        "    const open = expanded();\n"
        "    pointer(window, \"pointerup\", \"touch\", 40, 10, 8);\n"
        "    pointer(window, \"pointerup\", \"touch\", 100, 10, 7);\n"
        "    vi.advanceTimersByTime(7000);\n"
        "    await nextTick();\n"
        "    expect(open, \"open 7 s under two resting fingers\").toBe(true);\n"
        "    expect(expanded(), \"folded at its idle window once both have lifted\").toBe(false);\n"
        "});\n"
        "\n"
        "it(\"folds at its idle window with no press\", async () => {\n",
    ),
])
print("edit6: applied")
