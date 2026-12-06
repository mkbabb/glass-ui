// MEASURE-10 part H2: the WebKit 2287 config (both WebKit projects) with the tenth's G-14 spec and the 11.0.2 spec
// matched, laid into .m10-tip's tests-visual by m10/g14/sync10.sh. Chromium's two projects match every spec as in the
// base config. Run WebKit under `guarded --exclusive webkit`.
import wk from "./webkit-2287.config";

export default {
    ...wk,
    projects: wk.projects!.map((p) =>
        p.name === "webkit" || p.name === "webkit-touch" ? { ...p, testMatch: ["m10-g14.spec.ts", "release-11-0-2.spec.ts"] } : p,
    ),
};
