// Untracked wrapper over the published config: its own port and server (never another
// session's), a WebKit build by executablePath (WK_BUILD), the GPU flag on Chromium,
// and the diagnostic spec admitted to the webkit project.
import base from "./playwright.config";

const PORT = 5741;
const URL = `http://localhost:${PORT}`;
const WK = process.env.WK_BUILD
    ? `${process.env.HOME}/Library/Caches/ms-playwright/webkit-${process.env.WK_BUILD}/pw_run.sh`
    : undefined;

export default {
    ...base,
    use: { ...base.use, baseURL: URL },
    reporter: [["list"], ["json", { outputFile: process.env.PI_REPORT ?? ".cache/diag-report.json" }]],
    projects: base.projects!.map((p) => {
        if (p.name === "webkit") {
            return {
                ...p,
                testMatch: [...(p.testMatch as string[]), "zz-diag-1141.spec.ts"],
                use: { ...p.use, launchOptions: WK ? { executablePath: WK } : {} },
            };
        }
        const args = (p.use?.launchOptions?.args ?? []) as string[];
        return { ...p, use: { ...p.use, launchOptions: { ...p.use?.launchOptions, args: [...args, "--enable-gpu"] } } };
    }),
    webServer: {
        ...base.webServer,
        command: `npx vite --config vite.diag.config.ts --host localhost --port ${PORT} --strictPort`,
        url: URL,
        reuseExistingServer: false,
    },
};
