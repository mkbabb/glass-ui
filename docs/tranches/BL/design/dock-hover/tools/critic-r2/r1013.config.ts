// The round-2 critic's run of tests-visual/release-10-1-3.spec.ts on an archive tree: the build seat's
// tools/r1013.config.ts, with the dev server started through vite.critic.config.ts, a copy of vite.tree.config.ts in the tree (its cache kept there).
//   TREE=<abs tree> PORT=<port> REPORT=<json> OUT=<dir> guarded --timeout 40 -- \
//     node <glass-ui>/node_modules/@playwright/test/cli.js test -c tools/critic-r2/r1013.config.ts --project chromium --workers=1
import { defineConfig, devices } from "@playwright/test";

const TREE = process.env.TREE;
if (!TREE) throw new Error("TREE is not set");
const PORT = Number(process.env.PORT ?? 5297);
const SPEC = process.env.SPEC ?? "release-10-1-3.spec.ts";

export default defineConfig({
    testDir: `${TREE}/tests-visual`,
    testMatch: SPEC,
    retries: 0,
    workers: 1,
    fullyParallel: false,
    timeout: 60_000,
    outputDir: process.env.OUT ?? `${TREE}/../critic-r2-pw`,
    reporter: [["list"], ["json", { outputFile: process.env.REPORT ?? `${TREE}/../critic-r2-pw/report.json` }]],
    use: { baseURL: `http://localhost:${PORT}`, reducedMotion: "no-preference", colorScheme: "light" },
    projects: [
        { name: "chromium", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } } },
        { name: "webkit", use: { ...devices["Desktop Safari"], viewport: { width: 1280, height: 800 } } },
    ],
    webServer: {
        command: `node ${TREE}/node_modules/vite/bin/vite.js --config vite.critic.config.ts --host localhost --port ${PORT} --strictPort`,
        cwd: TREE,
        url: `http://localhost:${PORT}`,
        reuseExistingServer: false,
        timeout: 120_000,
        env: { BROWSER: "none", TREE },
    },
});
