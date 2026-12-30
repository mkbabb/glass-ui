#!/usr/bin/env python3
"""letters.py <tree>: atlas's and gregg's own motion files as they stand, and after the edits their letters give, loaded over this lane's motion entry and
type-checked against it. Red when a file still stops at load after its letter. Copies only those files, into the tree's .sites/, and takes them away."""
import os, re, shutil, subprocess, sys
T = os.path.abspath(sys.argv[1]); D = T + "/.sites"; P = "/Users/mkbabb/Programming/"; REF = "u/o95-r13-latch-atlas"
assert os.path.isdir(T + "/.git"); os.makedirs(D, exist_ok=True)
sh = lambda *a, **k: subprocess.run(a, capture_output=True, text=True, **k)
FILES = ["src/motion/springClock.ts", "src/motion/rule.ts", "src/motion/motion-director.ts", "src/motion/variant-registers.ts", "src/motion/variant-spec.ts"]
def put(p, s): os.makedirs(os.path.dirname(p), exist_ok=True); open(p, "w").write(s)
def line(s, n, a, b):
    l = s.split("\n"); assert a in l[n - 1], f"({n}) has no {a}: {l[n - 1]}"; l[n - 1] = l[n - 1].replace(a, b); return "\n".join(l)
ATLAS = {}; todo = list(FILES)  # the four files and what they import, from the ref
while todo:
    n = todo.pop()
    if n in ATLAS: continue
    r = sh("git", "-C", P + "atlas", "show", f"{REF}:{n}")
    if r.returncode: continue
    ATLAS[n] = r.stdout
    todo += [re.sub(r"\.js$", ".ts", os.path.normpath(os.path.join(os.path.dirname(n), m))) for m in re.findall(r"""(?:from|import)\s*\(?\s*["'](\.[^"']+)["']""", r.stdout)]
for n, s in ATLAS.items(): put(f"{D}/before/atlas/{n}", s)
A = dict(ATLAS); s = A["src/motion/springClock.ts"]
for n in (37, 41, 66, 110, 122, 136): s = line(s, n, "SpringPresetName", "SpringName")
for n in (67, 123, 137): s = line(s, n, "springPreset(name)", "springRow(name)")
s = line(s, 10, 'easing";', '''easing";

/** The pair behind glass's `--spring-press`. */
const PRESS = { response: 0.2, dampingFraction: 0.8, settleBand: 0.02 } as const;
export type SpringName = SpringPresetName | "press";
export const springRow = (name: SpringName) => (name === "press" ? PRESS : springPreset(name));'''); A["src/motion/springClock.ts"] = s
s = line(A["src/motion/rule.ts"], 27, "SpringPresetName", "SpringName"); s = line(s, 9, s.split("\n")[8], ""); A["src/motion/rule.ts"] = line(s, 10, "type SpringClock }", "type SpringClock, type SpringName }")
for f, i, a, b in (("src/motion/motion-director.ts", 23, 298, 299), ("src/motion/variant-registers.ts", 15, 57, 58)):
    s = line(A[f], a, "Parameters<typeof springPreset>[0]", "SpringName"); s = line(s, b, "springPreset(name)", "springRow(name)"); A[f] = line(s, i, s.split("\n")[i - 1], 'import { springRow, type SpringName } from "./springClock.js";')
for n, s in A.items(): put(f"{D}/after/atlas/{n}", s)
g = open(P + "gregg/src/lib/motion.ts").read(); put(f"{D}/before/gregg/motion.ts", g)
for n in (143, 245, 246, 264, 265, 267, 298, 316, 1495): g = line(g, n, "SpringPresetName", "SpringName")
for n in (98, 145, 197): g = line(g, n, "SpringPresetRow", "Row")
g = line(g, 317, "springPreset(name)", 'name === "press" ? PRESS : springPreset(name)')
g = g.replace("\nconst settleTokens", '\ntype SpringName = SpringPresetName | "press";\ntype Row = Pick<SpringPresetRow, "response" | "dampingFraction" | "settleBand">;\n/** The pair behind glass\'s `--spring-press`. */\nconst PRESS = { response: 0.2, dampingFraction: 0.8, settleBand: 0.02 } as const;\nconst settleTokens', 1); put(f"{D}/after/gregg/motion.ts", g)
tests = "".join(f'''it("{when} {name}", async () => {{ let e = ""; try {{ await import("./{when}/{path}"); }} catch (x) {{ e = String(x); }} console.log("{when} {name}: " + (e || "loads")); {'expect(e).toBe("")' if when == "after" else 'expect(e).toMatch(/press/)'}; }});\n'''
    for when in ("before", "after") for name, path in (("atlas motion-director", "atlas/src/motion/motion-director.ts"), ("atlas variant-registers", "atlas/src/motion/variant-registers.ts"), ("gregg motion", "gregg/motion.ts")))
put(D + "/letters.test.ts", 'import { expect, it } from "vitest";\n' + tests)
put(D + "/vitest.config.ts", f'import vue from "@vitejs/plugin-vue";\nexport default {{ root: "{T}", plugins: [vue()], resolve: {{ conditions: ["development", "module", "browser", "default"], alias: {{ "@mkbabb/glass-ui/motion": "{T}/{sys.argv[2]}", "@glass": "{T}/src" }} }}, test: {{ environment: "happy-dom", setupFiles: ["{T}/tests/setup.ts"], include: [".sites/letters.test.ts"] }} }};\n')
G = os.path.expanduser("~/.claude/guard/guarded"); r = sh(G, "--light", "--timeout", "8", "--", "npx", "vitest", "run", "--maxWorkers=1", "--reporter=verbose", "--config", ".sites/vitest.config.ts", cwd=T); print(r.stdout[-5000:], r.stderr[-1500:])
import json
base = json.loads(re.sub(r"(?m)^\s*//.*$|/\*[\s\S]*?\*/|,(?=\s*[}\]])", "", open(T + "/tsconfig.json").read())); o = base.get("compilerOptions", {}); o["paths"] = {**{k: ["../" + x.removeprefix("./") for x in v] for k, v in o.get("paths", {}).items()}, "@mkbabb/glass-ui/motion": ["../" + sys.argv[2]]}; o.update(noEmit=True, composite=False, incremental=False); o.pop("baseUrl", None); o.pop("outDir", None); o.pop("rootDir", None)
json.dump({"compilerOptions": o, "files": ["after/atlas/src/motion/motion-director.ts", "after/atlas/src/motion/variant-registers.ts", "after/atlas/src/motion/rule.ts", "after/gregg/motion.ts"]}, open(D + "/tsconfig.json", "w"))
t = sh(G, "--light", "--timeout", "8", "--", "npx", "vue-tsc", "--noEmit", "-p", ".sites/tsconfig.json", cwd=T); own = [l for l in t.stdout.split("\n") if l.startswith((".sites", "after"))]; print("types:", len(own), "errors in the sites' files"); print("\n".join(own[:25])); print(t.stdout[-600:] if t.returncode and not own else "")
shutil.rmtree(D); sys.exit(r.returncode)
