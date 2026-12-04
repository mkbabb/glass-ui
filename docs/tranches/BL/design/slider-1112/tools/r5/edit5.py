#!/usr/bin/env python3
"""edit5.py <tree>: round 5's edits to row 149, made over round 4's 149 in a lane tree.

1. While a touch or pen press is held, before it shows its axis, the slider keeps its dock
   open with a posture hold (a plain keepOpen, not the grasp). It is given back when the
   press goes to the page, ends as a tap, or hands over to the hand's hold.
2. The release or cancel of a press left to the page goes on to the page, once its target
   has let the pointer go. The grab (onLetGo), the hand's hold (useDockHold's window
   release) and the drag's velocity window (useDragVelocity) each end only at their own
   pointer's release.
3. Tests for both, in touch-intent.test.ts, a new dock-rest.test.ts and a new
   useDragVelocity.test.ts.

Each replacement must match exactly once, or the script stops."""
import pathlib
import sys

tree = pathlib.Path(sys.argv[1])
HERE = pathlib.Path(__file__).resolve().parent


def edit(rel: str, pairs: list[tuple[str, str]]) -> None:
    path = tree / rel
    text = path.read_text()
    for old, new in pairs:
        n = text.count(old)
        if n != 1:
            sys.exit(f"{rel}: expected one match, found {n}:\n{old[:200]}")
        text = text.replace(old, new)
    path.write_text(text)


SLIDER = "src/components/slider/Slider.vue"
edit(SLIDER, [
    (
        'import { useDockHold } from "../dock/composables/useDockHold";\n'
        'import { resolveValueMarks } from "../_shared/field/valueDomain";\n',
        'import { useOptionalDockContext } from "../dock/composables/dockContext";\n'
        'import { useDockHold } from "../dock/composables/useDockHold";\n'
        'import { resolveValueMarks } from "../_shared/field/valueDomain";\n'
        'import { useHoldToken } from "../_shared/overlay";\n',
    ),
    (
        "function onGrab(event: PointerEvent): void {\n"
        "    if (props.disabled || event.button !== 0 || grabbed.value) return;\n"
        "    grabbed.value = true;\n"
        '    emits("grab");\n'
        "}\n"
        "\n"
        "function onLetGo(): void {\n"
        "    if (!grabbed.value) return;\n"
        "    stream.flush();\n"
        "    grabbed.value = false;\n",
        "/** The pointer that took the grab. The grab ends at that pointer's release: another\n"
        " *  finger's, which the slider lets on to the page, is not its end. A grab or a release\n"
        " *  with no pointer id ends as before. */\n"
        "let grabbedBy: number | null = null;\n"
        "\n"
        "function onGrab(event: PointerEvent): void {\n"
        "    if (props.disabled || event.button !== 0 || grabbed.value) return;\n"
        "    grabbed.value = true;\n"
        '    grabbedBy = typeof event.pointerId === "number" ? event.pointerId : null;\n'
        '    emits("grab");\n'
        "}\n"
        "\n"
        "function onLetGo(event: PointerEvent): void {\n"
        "    if (!grabbed.value) return;\n"
        "    if (\n"
        "        grabbedBy !== null &&\n"
        '        typeof event.pointerId === "number" &&\n'
        "        event.pointerId !== grabbedBy\n"
        "    ) {\n"
        "        return;\n"
        "    }\n"
        "    grabbedBy = null;\n"
        "    stream.flush();\n"
        "    grabbed.value = false;\n",
    ),
    (
        "   A touch's target holds its pointer from the press on, so reka would slide on the\n"
        "   moves of a press it never saw. The moves and release of a held press, and of every\n"
        "   press left to the page, stop at the root, and so does the loss of its capture, which\n"
        "   would end a slide under way.\n",
        "   A touch's target holds its pointer from the press on, so reka would slide on the\n"
        "   moves of a press it never saw. The moves of a held press, and of every press left\n"
        "   to the page, stop at the root, and so does the loss of its capture. The release or\n"
        "   cancel that ends a press left to the page goes on to the page, which may be waiting\n"
        "   for it, once the target has let the pointer go: reka ends a slide on a release only\n"
        "   where its target holds the pointer, and the grab and the hand's hold each end only\n"
        "   at their own pointer's release.\n"
        "   While a press is held its finger is on the slider's dock, so the dock stays open\n"
        "   (below, `pressHold`).\n",
    ),
    (
        "/** The pointers left to the page. Each leaves the set when it loses its capture, after\n"
        " *  its release, or when it presses again. */\n",
        "/** The pointers left to the page. Each leaves the set when it loses its capture, after\n"
        " *  its release (at the release, if it holds none), or when it presses again. */\n",
    ),
    (
        "/** Whether the latest press went to the page. The hold waits on it: a second finger's\n"
        " *  `touchstart` reaches the hold, and neither finger's release reaches the window. */\n"
        "let leftToPage = false;\n",
        "/** Whether the latest press went to the page. The hold waits on it: a second finger's\n"
        " *  `touchstart` reaches the hold, which would show the hand for a page gesture. */\n"
        "let leftToPage = false;\n"
        "/** A finger on the slider is on its dock. While a press is held, the slider keeps its\n"
        " *  dock open with a posture hold, which does not show the hand: `data-held`, the veil\n"
        " *  and the lens wait for the slide, so a swipe opens nothing. The posture hold is\n"
        " *  given back when the press goes to the page, ends as a tap, or hands over to the\n"
        " *  hand's hold as the slide starts. */\n"
        "const dock = useOptionalDockContext();\n"
        "const pressHold = useHoldToken(() => dock);\n",
    ),
    (
        "    intent = { press: event, target: event.target, across: false, moved: false };\n"
        "    listenForIntent(true);\n"
        "}\n",
        "    intent = { press: event, target: event.target, across: false, moved: false };\n"
        "    listenForIntent(true);\n"
        "    pressHold.acquire();\n"
        "}\n",
    ),
    (
        "    stopped.add(intent.press.pointerId);\n"
        "    intent = null;\n"
        "    listenForIntent(false);\n"
        "}\n",
        "    stopped.add(intent.press.pointerId);\n"
        "    intent = null;\n"
        "    listenForIntent(false);\n"
        "    pressHold.release();\n"
        "}\n",
    ),
    (
        "    if (id !== intent?.press.pointerId && !stopped.has(id)) return;\n"
        "    event.stopImmediatePropagation();\n"
        '    if (event.type === "lostpointercapture") stopped.delete(id);\n'
        "}\n",
        "    if (id !== intent?.press.pointerId && !stopped.has(id)) return;\n"
        '    if (event.type === "pointerup" || event.type === "pointercancel") {\n'
        "        // The page hears the end. With the capture let go, reka ends no slide on it;\n"
        "        // with no capture to lose, the pointer leaves the set here.\n"
        "        const target = event.target;\n"
        "        if (target instanceof Element && target.hasPointerCapture(id)) {\n"
        "            target.releasePointerCapture(id);\n"
        "        } else {\n"
        "            stopped.delete(id);\n"
        "        }\n"
        "        return;\n"
        "    }\n"
        "    event.stopImmediatePropagation();\n"
        '    if (event.type === "lostpointercapture") stopped.delete(id);\n'
        "}\n",
    ),
    (
        "    } finally {\n"
        "        replaying = false;\n"
        "    }\n"
        "    return held.target;\n"
        "}\n",
        "    } finally {\n"
        "        replaying = false;\n"
        "    }\n"
        "    // After the hand's hold has taken the dock, so the dock is never left unheld.\n"
        "    pressHold.release();\n"
        "    return held.target;\n"
        "}\n",
    ),
    (
        "    stopped.add(held.press.pointerId);\n"
        "    intent = null;\n"
        "    listenForIntent(false);\n"
        "}\n",
        "    stopped.add(held.press.pointerId);\n"
        "    intent = null;\n"
        "    listenForIntent(false);\n"
        "    pressHold.release();\n"
        "}\n",
    ),
])

HOLD = "src/components/dock/composables/useDockHold.ts"
edit(HOLD, [
    (
        " * The release window is window-scoped `pointerup`/`pointercancel`: reka\n"
        " * `setPointerCapture`-retargets the move/up to the captured element, which\n"
        " * bubbles to `window`, so a release anywhere ends the hold. The touch parity\n"
        " * folds onto the SAME single acquire — one owner, one acquire path (no second\n"
        " * hold path, no parallel `touchGate` watch).\n",
        " * The release window is window-scoped `pointerup`/`pointercancel`: reka\n"
        " * `setPointerCapture`-retargets the move/up to the captured element, which\n"
        " * bubbles to `window`, so a release anywhere ends the hold. It is the release of\n"
        " * the pointer that took the hold: another finger's lift is not this press's end.\n"
        " * The touch parity folds onto the SAME single acquire — one owner, one acquire\n"
        " * path (no second hold path, no parallel `touchGate` watch).\n",
    ),
    (
        "    const release = token.release;\n"
        "\n",
        "    const release = token.release;\n"
        "\n"
        "    // The pointer whose press took the hold. A hold taken from a `touchstart` (no\n"
        "    // pointer id), and a release with no id, end as before: at any release.\n"
        "    let owner: number | null = null;\n"
        "    const pointerOf = (event: Event): number | null => {\n"
        "        const id = (event as Partial<PointerEvent>).pointerId;\n"
        '        return typeof id === "number" ? id : null;\n'
        "    };\n"
        "\n",
    ),
    (
        "    function onWindowRelease(): void {\n"
        "        release();\n",
        "    function onWindowRelease(event: Event): void {\n"
        "        const id = pointerOf(event);\n"
        "        if (owner !== null && id !== null && id !== owner) return;\n"
        "        owner = null;\n"
        "        release();\n",
    ),
    (
        "    function onPress(): void {\n"
        "        acquire();\n",
        "    function onPress(event: Event): void {\n"
        "        const free = !held.value;\n"
        "        acquire();\n"
        "        if (free && held.value) owner = pointerOf(event);\n",
    ),
])

TI = "tests/components/ui/slider/touch-intent.test.ts"
edit(TI, [
    (
        "import { Slider } from \"@glass/components/slider\";\n",
        "import { Slider } from \"@glass/components/slider\";\n"
        "import {\n"
        "    provideDockContext,\n"
        "    type DockContext,\n"
        "    type DockHoldKind,\n"
        "} from \"@glass/components/dock/composables/dockContext\";\n",
    ),
    # The second finger's release, now let on to the page, ends neither the slide nor the hold.
    (
        "        pointer(root, \"pointerdown\", 150, 10);\n"
        "        pointer(window, \"pointermove\", 162, 11);\n"
        "        await frame();\n"
        "        expect([log.grab, log.update]).toEqual([1, [[81]]]);\n"
        "        pointer(root, \"pointerdown\", 40, 10, \"touch\", second);\n",
        "        pointer(root, \"pointerdown\", 150, 10);\n"
        "        pointer(window, \"pointermove\", 162, 11);\n"
        "        await frame();\n"
        "        expect([log.grab, log.update]).toEqual([1, [[81]]]);\n"
        "        expect(root.hasAttribute(\"data-held\")).toBe(true);\n"
        "        pointer(root, \"pointerdown\", 40, 10, \"touch\", second);\n",
    ),
    (
        "        await frame();\n"
        "        expect([log.update, log.commit, log.release]).toEqual([[[81]], [], 0]);\n",
        "        await frame();\n"
        "        expect([log.update, log.commit, log.release]).toEqual([[[81]], [], 0]);\n"
        "        // Its release reached the window, and the hand's hold is still the first finger's.\n"
        "        expect(root.hasAttribute(\"data-held\")).toBe(true);\n",
    ),
    (
        "        expect(log).toEqual({ update: [[81], [85]], commit: [[85]], grab: 1, release: 1 });\n"
        "        wrapper.unmount();\n"
        "    });\n",
        "        expect(log).toEqual({ update: [[81], [85]], commit: [[85]], grab: 1, release: 1 });\n"
        "        expect(root.hasAttribute(\"data-held\")).toBe(false);\n"
        "        wrapper.unmount();\n"
        "    });\n"
        "\n"
        "    describe(\"the end of a press left to the page reaches the page\", () => {\n"
        "        // A site that takes a press in the capture phase and waits for its end on the\n"
        "        // window, as a page that holds its own clock under the hand does.\n"
        "        async function mountWithSite() {\n"
        "            const mounted = await mountSlider();\n"
        "            const heard: string[] = [];\n"
        "            const onEnd = (e: Event) => heard.push(e.type);\n"
        "            window.addEventListener(\"pointerup\", onEnd);\n"
        "            window.addEventListener(\"pointercancel\", onEnd);\n"
        "            const done = () => {\n"
        "                window.removeEventListener(\"pointerup\", onEnd);\n"
        "                window.removeEventListener(\"pointercancel\", onEnd);\n"
        "                mounted.wrapper.unmount();\n"
        "            };\n"
        "            return { ...mounted, heard, done };\n"
        "        }\n"
        "\n"
        "        it(\"a swipe across, which the browser ends with a cancel\", async () => {\n"
        "            const { root, log, heard, done } = await mountWithSite();\n"
        "            pointer(root, \"pointerdown\", 150, 10);\n"
        "            pointer(window, \"pointermove\", 152, 22);\n"
        "            pointer(window, \"pointermove\", 153, 40);\n"
        "            pointer(root, \"pointercancel\", 153, 40);\n"
        "            await frame();\n"
        "            expect(heard).toEqual([\"pointercancel\"]);\n"
        "            expect(log).toEqual({ update: [], commit: [], grab: 0, release: 0 });\n"
        "            done();\n"
        "        });\n"
        "\n"
        "        it(\"a press that wanders, whose target still holds the pointer at its release\", async () => {\n"
        "            const { root, log, heard, done } = await mountWithSite();\n"
        "            pointer(root, \"pointerdown\", 150, 10);\n"
        "            // A touch's target holds its pointer, and reka ends a slide on a release there.\n"
        "            root.setPointerCapture(pointerId);\n"
        "            pointer(window, \"pointermove\", 162, 15);\n"
        "            pointer(root, \"pointerup\", 162, 15);\n"
        "            await frame();\n"
        "            expect(heard).toEqual([\"pointerup\"]);\n"
        "            expect(root.hasPointerCapture(pointerId)).toBe(false);\n"
        "            expect(log).toEqual({ update: [], commit: [], grab: 0, release: 0 });\n"
        "            done();\n"
        "        });\n"
        "\n"
        "        it(\"a second finger and the press it lands beside, each lifting\", async () => {\n"
        "            const { root, log, heard, done } = await mountWithSite();\n"
        "            const second = pointerId + 1000;\n"
        "            pointer(root, \"pointerdown\", 150, 10);\n"
        "            pointer(root, \"pointerdown\", 40, 10, \"touch\", second);\n"
        "            pointer(root, \"pointerup\", 40, 10, \"touch\", second);\n"
        "            pointer(root, \"pointerup\", 150, 10);\n"
        "            await frame();\n"
        "            expect(heard).toEqual([\"pointerup\", \"pointerup\"]);\n"
        "            expect(log).toEqual({ update: [], commit: [], grab: 0, release: 0 });\n"
        "            done();\n"
        "        });\n"
        "\n"
        "        it(\"a tap and a slide, as before\", async () => {\n"
        "            const { root, log, heard, done } = await mountWithSite();\n"
        "            pointer(root, \"pointerdown\", 150, 10);\n"
        "            pointer(root, \"pointerup\", 150, 10);\n"
        "            await frame();\n"
        "            pointerId++;\n"
        "            pointer(root, \"pointerdown\", 100, 10);\n"
        "            pointer(window, \"pointermove\", 115, 10);\n"
        "            pointer(root, \"pointerup\", 115, 10);\n"
        "            await frame();\n"
        "            expect(heard).toEqual([\"pointerup\", \"pointerup\"]);\n"
        "            expect([log.grab, log.release]).toEqual([2, 2]);\n"
        "            done();\n"
        "        });\n"
        "    });\n"
        "\n"
        "    describe(\"a held press keeps the slider's dock open, and shows the hand at the slide\", () => {\n"
        "        /** A slider under a dock context that logs each hold it is given and given back. */\n"
        "        async function mountInDock() {\n"
        "            const holds: string[] = [];\n"
        "            const ctx = {\n"
        "                id: \"spy-dock\",\n"
        "                orientation: ref(\"horizontal\"),\n"
        "                keepOpen: (kind?: DockHoldKind) => holds.push(`+${kind ?? \"posture\"}`),\n"
        "                release: (kind?: DockHoldKind) => holds.push(`-${kind ?? \"posture\"}`),\n"
        "                held: ref(false),\n"
        "            } as unknown as DockContext;\n"
        "            const Host = defineComponent({\n"
        "                setup() {\n"
        "                    provideDockContext(ctx);\n"
        "                    return () =>\n"
        "                        h(Slider, { modelValue: [50], \"aria-label\": \"Volume\" });\n"
        "                },\n"
        "            });\n"
        "            const wrapper = mount(Host, { attachTo: document.body });\n"
        "            await frame();\n"
        "            const root = wrapper.element as HTMLElement;\n"
        "            return { wrapper, root, holds };\n"
        "        }\n"
        "\n"
        "        it(\"holds the dock from the press, and hands it to the hand as the slide starts\", async () => {\n"
        "            const { wrapper, root, holds } = await mountInDock();\n"
        "            pointer(root, \"pointerdown\", 150, 10);\n"
        "            root.dispatchEvent(new Event(\"touchstart\", { bubbles: true }));\n"
        "            await nextTick();\n"
        "            expect(holds).toEqual([\"+posture\"]);\n"
        "            expect(root.hasAttribute(\"data-held\")).toBe(false);\n"
        "            pointer(window, \"pointermove\", 162, 11);\n"
        "            await nextTick();\n"
        "            expect(holds).toEqual([\"+posture\", \"+grasp\", \"-posture\"]);\n"
        "            expect(root.hasAttribute(\"data-held\")).toBe(true);\n"
        "            pointer(root, \"pointerup\", 162, 11);\n"
        "            await nextTick();\n"
        "            expect(holds).toEqual([\"+posture\", \"+grasp\", \"-posture\", \"-grasp\"]);\n"
        "            wrapper.unmount();\n"
        "        });\n"
        "\n"
        "        it(\"gives the dock back when the press goes to the page or ends as a tap\", async () => {\n"
        "            const { wrapper, root, holds } = await mountInDock();\n"
        "            pointer(root, \"pointerdown\", 150, 10);\n"
        "            pointer(window, \"pointermove\", 152, 30);\n"
        "            pointer(root, \"pointercancel\", 152, 30);\n"
        "            expect(holds).toEqual([\"+posture\", \"-posture\"]);\n"
        "            pointerId++;\n"
        "            pointer(root, \"pointerdown\", 150, 10);\n"
        "            pointer(root, \"pointerdown\", 40, 10, \"touch\", pointerId + 1000);\n"
        "            expect(holds.slice(2)).toEqual([\"+posture\", \"-posture\"]);\n"
        "            pointer(root, \"pointerup\", 40, 10, \"touch\", pointerId + 1000);\n"
        "            pointer(root, \"pointerup\", 150, 10);\n"
        "            pointerId++;\n"
        "            pointer(root, \"pointerdown\", 150, 10);\n"
        "            pointer(root, \"pointerup\", 150, 10);\n"
        "            await nextTick();\n"
        "            expect(holds.slice(4)).toEqual([\n"
        "                \"+posture\",\n"
        "                \"+grasp\",\n"
        "                \"-posture\",\n"
        "                \"-grasp\",\n"
        "            ]);\n"
        "            expect(root.hasAttribute(\"data-held\")).toBe(false);\n"
        "            wrapper.unmount();\n"
        "        });\n"
        "    });\n",
    ),
])

VEL = "src/composables/dom/useDragVelocity.ts"
edit(VEL, [
    (
        "// `pointerdown` opens it, `pointerup`/`pointercancel` tears it DOWN. An idle atom\n",
        "// `pointerdown` opens it, `pointerup`/`pointercancel` tears it DOWN: the release of\n"
        "// the pointer that opened it, so another finger's lift does not end the drag's\n"
        "// smear. A press or a release with no pointer id ends as before. An idle atom\n",
    ),
    (
        "    function onPointerDown(e: PointerEvent): void {\n"
        "        pointerActive = true;\n",
        "    // The pointer whose press opened the window.\n"
        "    let owner: number | null = null;\n"
        "\n"
        "    function onPointerDown(e: PointerEvent): void {\n"
        "        pointerActive = true;\n"
        "        owner = typeof e.pointerId === \"number\" ? e.pointerId : null;\n",
    ),
    (
        "    function teardown(): void {\n"
        "        pointerActive = false;\n",
        "    function teardown(): void {\n"
        "        pointerActive = false;\n"
        "        owner = null;\n",
    ),
    (
        "    function onPointerUp(): void {\n"
        "        if (!pointerActive) return;\n"
        "        teardown();\n",
        "    function onPointerUp(e: Event): void {\n"
        "        if (!pointerActive) return;\n"
        "        const id = (e as Partial<PointerEvent>).pointerId;\n"
        "        if (owner !== null && typeof id === \"number\" && id !== owner) return;\n"
        "        teardown();\n",
    ),
])

src = (HERE / "useDragVelocity.test.ts").read_text()
(tree / "tests/composables/dom/useDragVelocity.test.ts").write_text(src)

src = (HERE / "dock-rest.test.ts").read_text()
(tree / "tests/components/ui/slider/dock-rest.test.ts").write_text(src)
print(f"edit5: {tree}")
