// Every published runtime name on the tree: each JS entry's exports, read through the TypeScript checker (no build).
// node tools/surface.mjs   (cwd: the tree; writes readings/surface.tsv)
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const D = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/census-12";
const TREE = process.env.TREE || path.join(D, "trees/r3-24cb192d1");
const require = createRequire(path.join(TREE, "package.json"));
const ts = require("typescript");
const { libraryEntryMap } = await import(path.join(TREE, "scripts/lib/subpath-policy.mjs"));
const entries = libraryEntryMap(TREE);
const shim = path.join(D, "tools/vue-shim.d.ts");
fs.writeFileSync(shim, 'declare module "*.vue" { const component: any; export default component; }\n');
const program = ts.createProgram([...Object.values(entries), shim], {
  allowJs: true, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, target: ts.ScriptTarget.ES2022,
  noEmit: true, skipLibCheck: true, jsx: ts.JsxEmit.Preserve, baseUrl: TREE, paths: { "@glass/*": ["./src/*"] }, types: [],
  resolveJsonModule: true, allowArbitraryExtensions: true,
});
const checker = program.getTypeChecker();
const rel = (f) => path.relative(TREE, f);
const isTypeOnlyAlias = (sym) => (sym.declarations || []).some((d) =>
  (ts.isExportSpecifier(d) && (d.isTypeOnly || d.parent?.parent?.isTypeOnly)) ||
  (ts.isImportSpecifier(d) && (d.isTypeOnly || d.parent?.parent?.isTypeOnly)) ||
  (ts.isImportClause(d) && d.isTypeOnly) || ts.isNamespaceExportDeclaration?.(d) === true && false);
const rows = [];
for (const [entry, file] of Object.entries(entries)) {
  const sf = program.getSourceFile(file);
  if (!sf) { rows.push([entry, "(entry not loaded)", "", ""]); continue; }
  const msym = checker.getSymbolAtLocation(sf);
  if (!msym) { rows.push([entry, "(no module symbol)", "", ""]); continue; }
  for (const e of checker.getExportsOfModule(msym)) {
    let kind = "value", target = e, decl = "";
    if (e.flags & ts.SymbolFlags.Alias) {
      if (isTypeOnlyAlias(e)) kind = "type";
      try { target = checker.getAliasedSymbol(e); } catch { target = e; }
    }
    if (kind !== "type" && target && target !== checker.getUnknownSymbol?.()) {
      const f = target.flags;
      if (!(f & ts.SymbolFlags.Value) && (f & (ts.SymbolFlags.Type | ts.SymbolFlags.Interface | ts.SymbolFlags.TypeAlias))) kind = "type";
    }
    const d = (target?.declarations || e.declarations || [])[0];
    if (d) { const s = d.getSourceFile(); decl = `${rel(s.fileName)}:${s.getLineAndCharacterOfPosition(d.getStart()).line + 1}`; }
    if (decl.includes("node_modules")) decl = decl.replace(/^.*node_modules\//, "node_modules/");
    rows.push([entry === "index" ? "." : "./" + entry, e.escapedName, kind, decl]);
  }
}
fs.writeFileSync(path.join(D, "readings/surface.tsv"), ["entry\tname\tkind\tdecl", ...rows.map((r) => r.join("\t"))].join("\n") + "\n");
const runtime = rows.filter((r) => r[2] === "value");
console.log(`entries ${Object.keys(entries).length}; rows ${rows.length}; runtime rows ${runtime.length}; distinct runtime names ${new Set(runtime.map((r) => r[1])).size}`);
