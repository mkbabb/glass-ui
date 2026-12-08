import type { MusicStaffNoteEvent } from "./staffGeometry.js";
export interface ParsedMidiNoteLike {
    midi: number;
    ticks: number;
    durationTicks: number;
    name?: string;
}
export interface ParsedMidiTrackLike {
    notes: readonly ParsedMidiNoteLike[];
}
export interface ParsedMidiDocumentLike {
    header: {
        ppq: number;
    };
    tracks: readonly ParsedMidiTrackLike[];
}
/**
 * Adapt a parsed Standard MIDI document without coupling glass-ui to a parser.
 * Tone.js `Midi`, Web MIDI importers, and server-side SMF readers satisfy this
 * structural contract. Ticks convert to beats exactly once, here.
 */
export declare function noteEventsFromParsedMidi(midi: ParsedMidiDocumentLike): MusicStaffNoteEvent[];
