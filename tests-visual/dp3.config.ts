// Design pass 3 (glass lane) — the witnesses for the chrome plate register, the paper
// sheet, the indicator measure, the coarse floors and the dock border progress.
// One worker, one browser per project run, a new context per test.
//   GLASS_UI_DEMO_PORT=7151 guarded -- npx playwright test -c tests-visual/dp3.config.ts \
//     --project=chromium --project=chromium-coarse --workers=1
//   GLASS_UI_DEMO_PORT=7151 guarded --exclusive webkit -- npx playwright test \
//     -c tests-visual/dp3.config.ts --project=webkit --workers=1
import { devices } from "@playwright/test";
import base from "./playwright.config";

const WEBKIT_2287 = `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh`;

export default {
    ...base,
    testMatch: ["dp3-glass.spec.ts"],
    reporter: [["list"]],
    projects: [
        { name: "chromium", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
        {
            name: "chromium-coarse",
            use: { ...devices["Desktop Chrome"], hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } },
        },
        {
            name: "webkit",
            use: {
                ...devices["Desktop Safari"],
                viewport: { width: 1440, height: 900 },
                launchOptions: { executablePath: WEBKIT_2287 },
            },
        },
    ],
};
