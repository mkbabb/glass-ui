// Untracked wrapper over the published config for the 11.4.1 landing's witnesses: its own
// server and port, the GPU flag beside the repo's ANGLE flags in Chromium, a WebKit build
// by executablePath (WK_BUILD), and a dark, Reduce Motion copy of each project.
import base from "./playwright.config";
const PORT = process.env.LAND_PORT!;
const URL = `http://localhost:${PORT}`;
const wk = `${process.env.HOME}/Library/Caches/ms-playwright/webkit-${process.env.WK_BUILD ?? "2287"}/pw_run.sh`;
const plain = base.projects!.map((p) => {
    if (p.name === "webkit") return { ...p, use: { ...p.use, launchOptions: { executablePath: wk } } };
    const args = (p.use?.launchOptions?.args ?? []) as string[];
    return { ...p, use: { ...p.use, launchOptions: { ...p.use?.launchOptions, args: [...args, "--enable-gpu"] } } };
});
const dark = plain.map((p) => ({ ...p, name: `${p.name}-dark-reduce`, use: { ...p.use, colorScheme: "dark" as const, contextOptions: { reducedMotion: "reduce" as const } } }));
export default {
    ...base,
    use: { ...base.use, baseURL: URL },
    reporter: [["list"], ["json", { outputFile: process.env.PI_REPORT! }]],
    projects: [...plain, ...dark],
    webServer: { ...(base.webServer as object), command: `npx vite --config .rel-vite.config.ts --host localhost --port ${PORT} --strictPort`, url: URL, reuseExistingServer: false },
};
