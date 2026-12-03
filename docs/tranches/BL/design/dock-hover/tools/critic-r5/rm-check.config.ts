// The round-5 critic: whether Reduce Motion reaches the page by `use.reducedMotion` (round 3's and round 4's configs)
// or by `contextOptions.reducedMotion` (round 5's), in Playwright's Chromium headless shell and WebKit. No server: the
// spec sets its own content. OUT and REPORT set by the caller. One worker.
import { defineConfig, devices } from "@playwright/test";

const OUT = process.env.OUT;
const REPORT = process.env.REPORT;
if (!OUT || !REPORT) throw new Error("OUT and REPORT must be set");
const ENGINE = process.env.ENGINE === "webkit" ? "webkit" : "chromium";
const device = ENGINE === "webkit" ? devices["Desktop Safari"] : devices["Desktop Chrome"];

export default defineConfig({
    testDir: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover/tools/critic-r5",
    testMatch: "rm-check.spec.ts",
    workers: 1,
    retries: 0,
    outputDir: OUT,
    reporter: [["list"], ["json", { outputFile: REPORT }]],
    projects: [
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        { name: `${ENGINE}-use`, use: { ...device, reducedMotion: "reduce", colorScheme: "dark" } as any },
        { name: `${ENGINE}-ctx`, use: { ...device, contextOptions: { reducedMotion: "reduce" }, colorScheme: "dark" } },
    ],
});
