// Untracked build-seat wrapper (round 3) over the exits gate's config: its own port and
// server with a private dep cache, and WebKit by executablePath (WK_BUILD) when set.
import base from "./release-11-1-1.config";

const PORT = 5755;
const URL = `http://localhost:${PORT}`;
const WK = process.env.WK_BUILD
    ? `${process.env.HOME}/Library/Caches/ms-playwright/webkit-${process.env.WK_BUILD}/pw_run.sh`
    : undefined;

export default {
    ...base,
    use: { ...base.use, baseURL: URL },
    reporter: [["list"], ["json", { outputFile: process.env.PI_REPORT ?? ".cache/r4-report.json" }]],
    projects: base.projects!.map((p) =>
        p.name.startsWith("webkit") && WK
            ? { ...p, use: { ...p.use, launchOptions: { ...p.use?.launchOptions, executablePath: WK } } }
            : p,
    ),
    webServer: {
        ...base.webServer,
        command: `npx vite --config vite.b3.config.ts --host localhost --port ${PORT} --strictPort`,
        url: URL,
        reuseExistingServer: false,
    },
};
