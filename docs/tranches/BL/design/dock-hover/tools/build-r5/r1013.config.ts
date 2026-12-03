// The dock-hover build seat, round 5: round 4's tools/build-r4/r1013.config.ts with Reduce Motion carried in
// `contextOptions` (the round-4 critic's r1013-reduce.config.ts). Playwright 1.61 has no `reducedMotion` fixture, so
// round 3's and round 4's `use.reducedMotion` was dropped without a word and their "reduced" runs ran with it off.
// A describe that sets its own `contextOptions` (the spec's reduced-motion one) replaces this.
// The caller sets TREE (the tree; its own demo dev server serves the harness on PORT, and Playwright stops it when the
// run ends), SCHEME light|dark, MOTION no-preference|reduce, TIMEOUT (each cell's limit in ms, 60000 by default),
// REPORT and OUT. Playwright's default headless shell and WebKit, one worker.
//   TREE=<abs tree> PORT=5471 SCHEME=dark MOTION=reduce TIMEOUT=20000 REPORT=<json> OUT=<dir> guarded --timeout 30 -- \
//     node <glass-ui>/node_modules/@playwright/test/cli.js test -c tools/build-r5/r1013.config.ts --project chromium --workers=1
//   the same under guarded --exclusive webkit with --project webkit
import { defineConfig, devices } from "@playwright/test";

const TREE = process.env.TREE;
if (!TREE) throw new Error("TREE is not set");
const OUT = process.env.OUT;
const REPORT = process.env.REPORT;
if (!OUT || !REPORT) throw new Error("OUT and REPORT must be set");
const PORT = Number(process.env.PORT ?? 5471);
const SCHEME = (process.env.SCHEME ?? "light") as "light" | "dark";
const MOTION = (process.env.MOTION ?? "no-preference") as "no-preference" | "reduce";

export default defineConfig({
    testDir: `${TREE}/tests-visual`,
    testMatch: "release-10-1-3.spec.ts",
    retries: 0,
    workers: 1,
    fullyParallel: false,
    timeout: Number(process.env.TIMEOUT ?? 60_000),
    outputDir: OUT,
    reporter: [["list"], ["json", { outputFile: REPORT }]],
    use: { baseURL: `http://localhost:${PORT}`, contextOptions: { reducedMotion: MOTION }, colorScheme: SCHEME },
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
