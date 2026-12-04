// Round 4 (build seat): the seat's cells (surfaces: r2 to r5, sheet tap, ha sheet) and the round 2 and 3 critics' (critic2, critic3), one project per run.
import { devices } from "@playwright/test";
import base from "./playwright.config";
import wk from "./webkit-2287.config";

const chromium = base.projects!.find((p) => p.name === "chromium-headless-new")!;
const webkit = wk.projects!.find((p) => p.name === "webkit")!;
const phone = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true };
const desktop = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, hasTouch: false, isMobile: false };
const testMatch = ["surfaces/*.spec.ts", "critic2/*.spec.ts", "critic3/*.spec.ts"];
const port = process.env.GLASS_UI_DEMO_PORT!;

export default {
    ...base,
    use: { ...base.use, baseURL: `http://localhost:${port}` },
    webServer: {
        command: "npx vite --config .rel-vite.config.ts --host localhost --port " + port,
        cwd: new URL("..", import.meta.url).pathname,
        url: `http://localhost:${port}`,
        reuseExistingServer: false,
        timeout: 120_000,
        env: { BROWSER: "none" },
    },
    projects: [
        { name: "chromium-phone", testMatch, use: { ...chromium.use, ...phone } },
        { name: "webkit-phone", testMatch, use: { ...devices["Desktop Safari"], ...webkit.use, ...phone } },
        { name: "chromium-desktop", testMatch, use: { ...chromium.use, ...desktop } },
        { name: "webkit-desktop", testMatch, use: { ...devices["Desktop Safari"], ...webkit.use, ...desktop } },
    ],
};
