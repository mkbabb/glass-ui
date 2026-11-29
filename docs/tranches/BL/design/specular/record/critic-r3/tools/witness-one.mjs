// witness-one.mjs --base <url> --cure <url> --tree base|cure ...: runs round 1's
// harness/witness.mjs on one tree's URL, passing the remaining arguments through.
import { spawn } from "node:child_process";
const a = process.argv.slice(2); const f = (n) => a[a.indexOf(n) + 1];
const url = f(f("--tree") === "base" ? "--base" : "--cure");
const rest = []; for (let i = 0; i < a.length; i++) { if (["--base", "--cure", "--tree"].includes(a[i])) { i++; continue; } rest.push(a[i]); }
const W = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/specular/harness/witness.mjs";
spawn("node", [W, "--url", url, ...rest], { stdio: "inherit" }).on("exit", (c) => process.exit(c ?? 1));
