import { ref } from "vue";
// The site's 27 specimens by name; the curve drawn is one stand-in.
export interface SpecimenTile { id: string; label: string; glyph: string }
const F: Record<string, string[]> = { css: ["linear", "ease", "ease-in", "ease-out", "ease-in-out"], sine: [], quad: [], cubic: [], expo: [], circ: [], back: [], steps: ["step-start", "step-end", "steps(4)", "steps(8)"] };
export const SPECIMEN_FAMILIES = Object.entries(F).map(([family, ids]) => ({ family, tiles: (ids.length ? ids : ["in", "out", "in-out"].map((k) => `ease-${k}-${family}`)).map((id): SpecimenTile => ({ id, label: ids.length ? id : id.slice(5, -family.length - 1), glyph: "M0 1C.5 1 .5 0 1 0" })) }));
export const SPECIMEN_TILES = SPECIMEN_FAMILIES.flatMap((f) => f.tiles);
export const useReducedMotion = () => ref(true);
