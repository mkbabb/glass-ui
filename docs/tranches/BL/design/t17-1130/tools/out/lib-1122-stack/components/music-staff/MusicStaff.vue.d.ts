import { type MusicStaffNoteEvent, type StaffClef } from "./staffGeometry.js";
export type MusicStaffMode = "score" | "loading";
export type MusicStaffMaterial = "folio" | "bare";
export interface MusicStaffProps {
    label: string;
    notes?: readonly MusicStaffNoteEvent[];
    mode?: MusicStaffMode;
    progress?: number;
    clef?: StaffClef;
    material?: MusicStaffMaterial;
    decorative?: boolean;
}
declare const __VLS_export: import("vue").DefineComponent<MusicStaffProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<MusicStaffProps> & Readonly<{}>, {
    progress: number;
    decorative: boolean;
    mode: MusicStaffMode;
    notes: readonly MusicStaffNoteEvent[];
    clef: StaffClef;
    material: MusicStaffMaterial;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
