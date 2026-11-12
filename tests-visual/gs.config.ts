// U/OW glass-shell — the dock growing rule, the border rim's first frame and the sheet
// travel, in Chromium (Playwright's headless shell). One worker, one browser per run, a
// new context per test. The demo dev server serves `b7-shape/harness.html`:
//   GLASS_UI_DEMO_PORT=7861 guarded -- npx playwright test -c tests-visual/gs.config.ts --workers=1
import { devices } from "@playwright/test";
import base from "./playwright.config";

export default {
    ...base,
    testMatch: ["dock-growing-rule.spec.ts", "rim-first-frame.spec.ts", "sheet-travel.spec.ts", "segmented-in-dock.spec.ts", "ow-r2-glass.spec.ts"],
    projects: [
        { name: "chromium", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    ],
};
