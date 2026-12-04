"""Row 167 over sheet-rows: sheet-rows' two tests that press and read a drag at once now move the
press past the slop first. python3 edit-167-tests-over.py <tree>."""
import sys

T = sys.argv[1]


def edit(path: str, pairs: list[tuple[str, str]]) -> None:
    p = f"{T}/{path}"
    s = open(p).read()
    for old, new in pairs:
        if s.count(old) != 1:
            raise SystemExit(f"{path}: expected one {old!r}")
        s = s.replace(old, new)
    open(p, "w").write(s)


edit(
    "tests/components/sheet/sheet-travel.test.ts",
    [
        (
            '            new PointerEvent("pointerdown", { pointerId: 3, button: 0, clientY: 700, bubbles: true }),\n'
            "        );\n"
            "        await flush();\n"
            "        expect(first.cancelled).toBe(true);\n",
            '            new PointerEvent("pointerdown", { pointerId: 3, button: 0, clientY: 700, bubbles: true }),\n'
            "        );\n"
            "        // Moved past the slop, the press is the sheet's drag.\n"
            '        el.dispatchEvent(new PointerEvent("pointermove", { pointerId: 3, button: 0, clientY: 693, bubbles: true }));\n'
            "        await flush();\n"
            "        expect(first.cancelled).toBe(true);\n",
        ),
    ],
)
edit(
    "tests/components/sheet/sheet-detents.test.ts",
    [
        (
            "            const lift = (pointerId: number) =>\n",
            "            const move = (pointerId: number, clientY: number) =>\n"
            '                sheet.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, pointerId, clientY }));\n'
            "            const lift = (pointerId: number) =>\n",
        ),
        (
            '            press(sheet.querySelector("[data-test-title]")!, 13);\n'
            "            await nextTick();\n"
            "            expect(captured).toBe(1);\n",
            '            press(sheet.querySelector("[data-test-title]")!, 13);\n'
            "            await nextTick();\n"
            "            // A press on the header's bare surface is the sheet's drag once it moves.\n"
            "            expect(captured).toBe(0);\n"
            "            move(13, 10);\n"
            "            await nextTick();\n"
            "            expect(captured).toBe(1);\n",
        ),
        (
            "            press(sheet.querySelector('[data-slot=\"sheet-detent-grip\"]')!, 14);\n"
            "            await nextTick();\n",
            "            press(sheet.querySelector('[data-slot=\"sheet-detent-grip\"]')!, 14);\n"
            "            move(14, 10);\n"
            "            await nextTick();\n",
        ),
    ],
)
