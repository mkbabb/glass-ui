import w from "./w.config";
export default { ...w, projects: w.projects.map((p) => (p.name.startsWith("webkit") ? { ...p, testMatch: [...(p.testMatch as string[]), "zz-c3.spec.ts"] } : p)) };
