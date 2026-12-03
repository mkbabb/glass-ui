// The dock-hover build seat, round 2: tests-visual/release-10-1-3.spec.ts on an archive tree (the critic's
// tools/critic-r1/r1013.config.ts with the port and the output folder set by the caller). Playwright's default
// headless shell and WebKit, one worker. TREE names the tree; its own demo dev server serves the harness on PORT and
// Playwright stops it when the run ends.
//   TREE=<abs tree> PORT=5293 REPORT=<json> OUT=<dir> guarded --timeout 40 -- \
//     node <glass-ui>/node_modules/@playwright/test/cli.js test -c tools/r1013.config.ts --project chromium --workers=1
//   the same under guarded --exclusive webkit with --project webkit
import { defineConfig, devices } from "@playwright/test";

const TREE = process.env.TREE;
if (!TREE) throw new Error("TREE is not set");
const PORT = Number(process.env.PORT ?? 5293);

export default defineConfig({
    testDir: `${TREE}/tests-visual`,
    testMatch: "release-10-1-3.spec.ts",
    retries: 0,
    workers: 1,
    fullyParallel: false,
    timeout: 60_000,
    outputDir: process.env.OUT ?? `${TREE}/../pw-r2`,
    reporter: [["list"], ["json", { outputFile: process.env.REPORT ?? `${TREE}/../pw-r2/report.json` }]],
    use: { baseURL: `http://localhost:${PORT}`, reducedMotion: "no-preference", colorScheme: "light" },
    projects: [
        { name: "chromium", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } } },
        { name: "webkit", use: { ...devices["Desktop Safari"], viewport: { width: 1280, height: 800 } } },
    ],
    webServer: {
        command: `npm run dev -- --host localhost --port ${PORT} --strictPort`,
        cwd: TREE,
        url: `http://localhost:${PORT}`,
        reuseExistingServer: false,
        timeout: 120_000,
        env: { BROWSER: "none" },
    },
});
