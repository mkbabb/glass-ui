// Untracked build-seat wrapper (round 4) over the published config: its own port and server,
// a WebKit build by executablePath (WK_BUILD), the GPU flag on Chromium, a dark and Reduce
// Motion copy of each project, and this round's readings spec admitted to WebKit.
import base from "./playwright.config";

const PORT = 5765;
const URL = `http://localhost:${PORT}`;
const WK = process.env.WK_BUILD
    ? `${process.env.HOME}/Library/Caches/ms-playwright/webkit-${process.env.WK_BUILD}/pw_run.sh`
    : undefined;

const plain = base.projects!.map((p) => {
    if (p.name === "webkit") {
        return {
            ...p,
            testMatch: [...(p.testMatch as string[]), "zz-b4-1141.spec.ts"],
            use: { ...p.use, launchOptions: WK ? { executablePath: WK } : {} },
        };
    }
    const args = (p.use?.launchOptions?.args ?? []) as string[];
    return { ...p, use: { ...p.use, launchOptions: { ...p.use?.launchOptions, args: [...args, "--enable-gpu"] } } };
});
const dark = plain.map((p) => ({
    ...p,
    name: `${p.name}-dark-reduce`,
    use: { ...p.use, colorScheme: "dark" as const, contextOptions: { reducedMotion: "reduce" as const } },
}));

export default {
    ...base,
    use: { ...base.use, baseURL: URL },
    reporter: [["list"], ["json", { outputFile: process.env.PI_REPORT ?? ".cache/b4-report.json" }]],
    projects: [...plain, ...dark],
    webServer: {
        ...base.webServer,
        command: `npx vite --config vite.b4.config.ts --host localhost --port ${PORT} --strictPort`,
        url: URL,
        reuseExistingServer: false,
    },
};
