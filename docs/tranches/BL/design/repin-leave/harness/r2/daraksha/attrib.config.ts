// attrib.config.ts: daraksha's own vite config plus a reader of the client bundle that
// writes each chunk's modules and their rendered bytes to $ATTRIB_OUT. It changes no
// output. Copied into the daraksha tree by daraksha-budget.sh (from the repin-ink lane) and passed as --config.
import { writeFileSync } from "node:fs";
import base from "./vite.config";

export default {
    ...base,
    plugins: [
        ...(base.plugins ?? []),
        {
            name: "repin-leave-attrib",
            generateBundle(options: { dir?: string }, bundle: Record<string, any>) {
                if (!process.env.ATTRIB_OUT || (options.dir ?? "").includes("ssg-temp")) return;
                const out: Record<string, Record<string, number>> = {};
                for (const [file, chunk] of Object.entries(bundle)) {
                    if (chunk.type !== "chunk" || /surah-\d/.test(file)) continue;
                    out[file] = Object.fromEntries(
                        Object.entries(chunk.modules as Record<string, { renderedLength: number }>).map(([id, m]) => [
                            id.replace(/.*node_modules\//, "nm/").replace(/.*\/trees\/daraksha\//, ""),
                            m.renderedLength,
                        ]),
                    );
                }
                writeFileSync(process.env.ATTRIB_OUT, JSON.stringify(out));
            },
        },
    ],
};
