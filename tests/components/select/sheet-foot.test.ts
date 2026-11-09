// Design pass 6 (P6-filters-9): a phone sheet keeps a 16px gutter and stands on a foot
// dock rather than covering it. Before, the listbox ran 0 to 390 and down to the foot,
// over the dock.
import { describe, expect, it } from "vitest";
import { SHEET_GUTTER, sheetFootRect } from "@glass/components/_shared/overlay";

describe("sheetFootRect", () => {
    const viewport = { width: 390, height: 844 };

    it("keeps the gutter at the sides and the foot", () => {
        const rect = sheetFootRect(viewport);
        expect(SHEET_GUTTER).toBe(16);
        expect(rect.left).toBe(16);
        expect(rect.right).toBe(374);
        expect(rect.top).toBe(828);
        expect(rect.height).toBe(0);
    });

    it("stands on a dock seated along the foot", () => {
        const rect = sheetFootRect(viewport, [{ top: 772, bottom: 828, height: 56 }]);
        expect(rect.top).toBe(764);
    });

    it("ignores a dock that is not at the foot, or not laid out", () => {
        expect(sheetFootRect(viewport, [{ top: 16, bottom: 72, height: 56 }]).top).toBe(828);
        expect(sheetFootRect(viewport, [{ top: 800, bottom: 800, height: 0 }]).top).toBe(828);
    });
});
