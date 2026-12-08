export type StaffAccidental = "sharp" | "flat" | "natural";
export type StaffClef = "auto" | "treble" | "bass";
export type StaffHead = "black" | "half" | "whole";
/**
 * The note contract: one timing axis, quarter-note beats. A parser converts its
 * own units once (ticks / ppq) before it reaches the staff.
 */
export interface MusicStaffNoteEvent {
    id: string;
    midi: number;
    /** Onset, in quarter-note beats from the quotation start. */
    beat: number;
    /** Sounding length, in quarter-note beats. */
    beats: number;
    accidental?: StaffAccidental;
}
export declare const METRICS: {
    readonly staffLineThickness: 0.13;
    readonly stemThickness: 0.12;
    readonly ledgerThickness: 0.16;
    readonly ledgerExtension: 0.4;
    readonly stemLength: 3.5;
    /** The stem rides the head's side, inset by half its own width: 0.53. */
    readonly stemAttachX: number;
    readonly stemAttachY: 0.168;
    readonly beamThickness: 0.5;
    readonly beamInboard: 0.75;
    readonly beamMinStem: 2.5;
    /** How far a beam slab reads past the outermost stem it joins. */
    readonly beamOverhang: number;
    readonly barlineThin: 0.16;
    readonly barlineThick: 0.5;
    readonly barlineGap: 0.4;
    readonly dotRadius: 0.2;
    readonly dotGap: 0.5;
    readonly headHalfWidth: 0.59;
    readonly wholeHalfWidth: 0.844;
    /** Notehead ellipses — solved to the Bravura bboxes, declared once. */
    readonly headTilt: -20;
    readonly blackHeadRx: 0.6;
    readonly blackHeadRy: 0.485;
    readonly halfHeadRx: 0.52;
    readonly halfHeadRy: 0.4;
    readonly wholeHeadRy: 0.5;
    readonly wholeCounterRx: 0.42;
    readonly wholeCounterRy: 0.3;
    readonly wholeCounterTilt: 55;
    readonly clefX: 0.8;
    readonly clefGap: 1.6;
    readonly tail: 1.6;
    readonly playheadRise: 1.4;
    readonly pad: 1;
};
declare const RHYTHMS: readonly [{
    readonly beats: 4;
    readonly dots: 0;
    readonly flags: 0;
    readonly head: "whole";
    readonly name: "whole";
}, {
    readonly beats: 3;
    readonly dots: 1;
    readonly flags: 0;
    readonly head: "half";
    readonly name: "dotted half";
}, {
    readonly beats: 2;
    readonly dots: 0;
    readonly flags: 0;
    readonly head: "half";
    readonly name: "half";
}, {
    readonly beats: 1.5;
    readonly dots: 1;
    readonly flags: 0;
    readonly head: "black";
    readonly name: "dotted quarter";
}, {
    readonly beats: 1;
    readonly dots: 0;
    readonly flags: 0;
    readonly head: "black";
    readonly name: "quarter";
}, {
    readonly beats: 0.75;
    readonly dots: 1;
    readonly flags: 1;
    readonly head: "black";
    readonly name: "dotted eighth";
}, {
    readonly beats: 0.5;
    readonly dots: 0;
    readonly flags: 1;
    readonly head: "black";
    readonly name: "eighth";
}, {
    readonly beats: 0.25;
    readonly dots: 0;
    readonly flags: 2;
    readonly head: "black";
    readonly name: "sixteenth";
}, {
    readonly beats: 0.125;
    readonly dots: 0;
    readonly flags: 3;
    readonly head: "black";
    readonly name: "thirty-second";
}];
export type MusicStaffRhythm = (typeof RHYTHMS)[number];
/** The largest rhythm the sounding length covers; shorter than a 32nd clamps. */
export declare function rhythmOf(beats: number): MusicStaffRhythm;
export interface StaffSpelling {
    /** Diatonic step index: octave * 7 + letter index, C0 = 0. */
    step: number;
    letter: string;
    alter: -1 | 0 | 1;
    octave: number;
}
/**
 * The single authority for both staff position and spoken name. A glyph can no
 * longer contradict its own label, because both read this one result.
 */
export declare function spell(midi: number, accidental?: StaffAccidental): StaffSpelling;
export declare function musicPitchName(midi: number, accidental?: StaffAccidental): string;
/** Diatonic steps above the bottom staff line. */
export declare function staffPos(midi: number, clef: "treble" | "bass", accidental?: StaffAccidental): number;
/** Gould proportional spacing with compression: the space a rhythmic gap earns. */
export declare function advanceOf(beats: number): number;
export interface MusicStaffNoteGeometry {
    id: string;
    midi: number;
    beat: number;
    beats: number;
    accidental?: StaffAccidental;
    staffPos: number;
    x: number;
    y: number;
    head: StaffHead;
    dots: number;
    dotX: number;
    dotY: number;
    ledgerYs: number[];
    accidentalGlyph?: StaffAccidental;
    accidentalX: number;
    revealDelayMs: number;
    strikePhase: number;
    pitchName: string;
    rhythmName: string;
}
export interface MusicStaffStem {
    id: string;
    x: number;
    y1: number;
    y2: number;
    up: boolean;
    delayMs: number;
}
export interface MusicStaffFlag {
    id: string;
    x: number;
    y: number;
    up: boolean;
    delayMs: number;
}
export interface MusicStaffBeam {
    id: string;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    up: boolean;
    level: 1 | 2 | 3;
    delayMs: number;
}
export interface MusicStaffGeometry {
    clef: "treble" | "bass";
    /** Absolute y of the top staff line, after the content-derived offset. */
    staffTop: number;
    staffLines: number[];
    widthSp: number;
    heightSp: number;
    viewBox: string;
    clefX: number;
    clefY: number;
    noteX0: number;
    contentEnd: number;
    /** Reel period, in sp; loading engravings only. */
    period: number;
    /** Extra `<use>` copies of the ink layer, one per period; loading only. */
    reelCopies: number;
    /** Parked reading line, in sp; loading engravings only. */
    readingX: number;
    notes: MusicStaffNoteGeometry[];
    stems: MusicStaffStem[];
    flags: MusicStaffFlag[];
    beams: MusicStaffBeam[];
    barlines: {
        x: number;
        width: number;
    }[];
}
export interface EngraveMusicStaffOptions {
    clef?: StaffClef;
    /** Beats per cycle; set only for the looping loading reel. */
    loopBeats?: number;
}
/** Engrave one staff. Every extent below is derived from what is drawn. */
export declare function engraveMusicStaff(source: readonly MusicStaffNoteEvent[], options?: EngraveMusicStaffOptions): MusicStaffGeometry;
/**
 * One composed phrase, in-staff by construction: paired eighths, a four-16th run
 * that earns a double beam, a dotted note, a lone flag, and quarters. It is the
 * loading surface's whole score — deliberate, not generated.
 */
export declare const LOADING_MOTIF: readonly MusicStaffNoteEvent[];
export declare const LOADING_BEATS = 8;
export {};
