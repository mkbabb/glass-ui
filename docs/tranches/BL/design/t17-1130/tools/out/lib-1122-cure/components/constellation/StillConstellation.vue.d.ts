import { type StillPoint } from "./stillField.js";
type __VLS_Props = {
    /** The points, in the unit square. */
    nodes: readonly StillPoint[];
    /** The field's own width over its height. */
    aspect: number;
    /** The link reach, as a share of the width. */
    link?: number;
    /** The most hairlines one point keeps, nearest first, so a dense cluster reads
        as a mesh rather than a knot. */
    degree?: number;
    /** How the field meets its box: whole (`meet`) or filled and cropped (`slice`). */
    fit?: "meet" | "slice";
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    link: number;
    fit: "meet" | "slice";
    degree: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
