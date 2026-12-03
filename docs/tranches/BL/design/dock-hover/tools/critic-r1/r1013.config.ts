// The dock-hover round-1 critic: dock-safari critic-r1/o101.config.ts pointed at tests-visual/release-10-1-3.spec.ts
// on an archive tree, with Playwright's default headless shell (no ANGLE flags: these
// cells read layout, not paint) and WebKit. TREE names the tree; the tree's own demo dev
// server serves the harness on port 5199, stopped by Playwright when the run ends.
//   TREE=<abs tree> guarded --timeout 25 -- npx playwright test -c o101.config.ts --project chromium -g O-101
//   TREE=<abs tree> guarded --exclusive webkit --timeout 25 -- npx playwright test -c o101.config.ts --project webkit -g O-101
import { defineConfig, devices } from "@playwright/test";

const TREE = process.env.TREE;
if (!TREE) throw new Error("TREE is not set");

export default defineConfig({
    testDir: `${TREE}/tests-visual`,
    testMatch: "release-10-1-3.spec.ts",
    retries: 0,
    workers: 1,
    fullyParallel: false,
    timeout: 60_000,
    outputDir: process.env.OUT ?? "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-safari/trees/critic-r1-pw/out",
    reporter: [["list"], ["json", { outputFile: process.env.REPORT ?? "o101-report.json" }]],
    use: { baseURL: "http://localhost:5199", reducedMotion: "no-preference", colorScheme: "light" },
    projects: [
        { name: "chromium", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } } },
        { name: "webkit", use: { ...devices["Desktop Safari"], viewport: { width: 1280, height: 800 } } },
    ],
    webServer: {
        command: "npm run dev -- --host localhost --port 5199 --strictPort",
        cwd: TREE,
        url: "http://localhost:5199",
        reuseExistingServer: false,
        timeout: 120_000,
        env: { BROWSER: "none" },
    },
});
