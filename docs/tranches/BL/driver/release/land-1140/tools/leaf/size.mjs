import { createRequire } from "node:module";
const req = createRequire("/Users/mkbabb/Programming/glass-ui/node_modules/vite/package.json");
const { rolldown } = await import(req.resolve("rolldown"));
for (const f of process.argv.slice(2)) { const b = await rolldown({ input: f, logLevel: "silent" }); const { output } = await b.generate({ minify: true, format: "esm" }); console.log(f.split("/").pop(), output[0].code.length); await b.close(); }
