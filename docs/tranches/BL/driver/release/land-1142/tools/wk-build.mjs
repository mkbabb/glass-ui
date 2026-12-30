// Preloaded into a WebKit run: Playwright's WebKit launches the build WK_BUILD names, since
// the one this Playwright ships (2311) aborts on a colour the page mixes.
import { createRequire } from "node:module";
const { webkit } = createRequire(`${process.cwd()}/`)("playwright");
const launch = webkit.launch.bind(webkit);
const executablePath = `${process.env.HOME}/Library/Caches/ms-playwright/webkit-${process.env.WK_BUILD}/pw_run.sh`;
webkit.launch = (options = {}) => launch({ executablePath, ...options });
