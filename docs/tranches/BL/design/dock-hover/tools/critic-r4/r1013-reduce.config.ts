// The round-4 critic: r1013.config.ts with Reduce Motion set as a context option. Playwright 1.61 has no
// `reducedMotion` fixture, so `use.reducedMotion` is dropped without a word; `contextOptions` carries it. A describe
// that sets its own `contextOptions` (the reduced-motion one) replaces this.
// The dock-hover build seat, round 4: round 3's tools/build-r3/r1013.config.ts, unchanged but for this line; that file is round 2's tools/r1013.config.ts with the colour scheme and Reduce Motion set by
// the caller (SCHEME light|dark, MOTION no-preference|reduce; a describe that sets its own reducedMotion keeps it).
// Playwright's default headless shell and WebKit, one worker. TREE names the tree; its own demo dev server serves the
// harness on PORT and Playwright stops it when the run ends.
//   TREE=<abs tree> PORT=5311 SCHEME=dark MOTION=reduce REPORT=<json> OUT=<dir> guarded --timeout 45 -- \
//     node <glass-ui>/node_modules/@playwright/test/cli.js test -c tools/build-r4/r1013.config.ts --project chromium --workers=1
//   the same under guarded --exclusive webkit with --project webkit
import { defineConfig, devices } from "@playwright/test";

const TREE = process.env.TREE;
if (!TREE) throw new Error("TREE is not set");
const PORT = Number(process.env.PORT ?? 5293);
const SCHEME = (process.env.SCHEME ?? "light") as "light" | "dark";
const MOTION = (process.env.MOTION ?? "no-preference") as "no-preference" | "reduce";

export default defineConfig({
    testDir: `${TREE}/tests-visual`,
    testMatch: "release-10-1-3.spec.ts",
    retries: 0,
    workers: 1,
    fullyParallel: false,
    timeout: 60_000,
    outputDir: process.env.OUT ?? `${TREE}/../r3-pw`,
    reporter: [["list"], ["json", { outputFile: process.env.REPORT ?? `${TREE}/../r3-pw/report.json` }]],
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
