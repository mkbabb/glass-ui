// U/ST glass rows — the per-frame witnesses (u-st-glass.spec.ts) on the b7-shape harness.
// One worker, one browser per run, a new context per test. WebKit only under
// `guarded --exclusive webkit`.
import { devices } from "@playwright/test";
import base from "./playwright.config";

export default {
    ...base,
    testMatch: ["u-st-glass.spec.ts"],
    projects: [
        { name: "chromium", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
        { name: "webkit", use: { ...devices["Desktop Safari"], viewport: { width: 1440, height: 900 } } },
    ],
};
