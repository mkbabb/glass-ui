// The published visual config over a tree's own dev server (PW15_PORT), copied into tests-visual/ by pw15.sh: Chromium's
// projects with the GPU flag beside the repo's ANGLE flags, WebKit by build (WK_BUILD, 2287), webkit-touch as
// webkit-2287.config.ts has it, and a dark, Reduce Motion copy of each project.
import base from "./playwright.config";
const PORT = process.env.PW15_PORT!;
const URL = `http://localhost:${PORT}`;
const wk = `${process.env.HOME}/Library/Caches/ms-playwright/webkit-${process.env.WK_BUILD ?? "2287"}/pw_run.sh`;
const plain = base.projects!.flatMap((p) => {
    if (p.name === "webkit") {
        const use = { ...p.use, launchOptions: { executablePath: wk } };
        return [{ ...p, use }, { ...p, name: "webkit-touch", use: { ...use, hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } } }];
    }
    const args = (p.use?.launchOptions?.args ?? []) as string[];
    return [{ ...p, use: { ...p.use, launchOptions: { ...p.use?.launchOptions, args: [...args, "--enable-gpu"] } } }];
});
const dark = plain.map((p) => ({ ...p, name: `${p.name}-dark-reduce`, use: { ...p.use, colorScheme: "dark" as const, contextOptions: { reducedMotion: "reduce" as const } } }));
export default {
    ...base,
    testMatch: undefined,
    use: { ...base.use, baseURL: URL },
    outputDir: process.env.PW15_OUT,
    reporter: [["list"], ["json", { outputFile: process.env.PI_REPORT! }]],
    projects: [...plain, ...dark].map((p) => ({ ...p, testMatch: undefined })),
    webServer: { ...(base.webServer as object), command: `npx vite --config ${process.env.W15_VITE} --host localhost --port ${PORT} --strictPort`, url: URL, reuseExistingServer: false },
};
