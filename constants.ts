export const TONES = [
    'C',
    'C#/Db',
    'D',
    'D#/Eb',
    'E',
    'F',
    'F#/Gb',
    'G',
    'G#/Ab',
    'A',
    'A#/Bb',
    'B'
];

export const ToneToToneNumber: Record<Tone, number> = {
    'C': 0,
    'C#/Db': 1,
    'D': 2,
    'D#/Eb': 3, 
    'E': 4, 
    'F': 5, 
    'F#/Gb': 6, 
    'G': 7, 
    'G#/Ab': 8,
    'A': 9,
    'A#/Bb': 10,
    'B': 11
}

export type Tone = typeof TONES[number];

export const CAGED_POSITION = [
    'C',
    'A',
    'G',
    'E',
    'D'
]

export type CagedPosition = typeof CAGED_POSITION[number]

/**
 * StringFretOffsets represents possible frets (offsets from the position's starting fret)
 * where arpeggio notes are played on a string. Each number is the offset (0 = position start fret).
 */
export type StringFretOffsets = Array<number>;
export const ORDERED_STRINGS = [6, 5, 4, 3, 2, 1] as const;
export type String = typeof ORDERED_STRINGS[number];

export const STRING_START_TONE: Record<String, Tone> = {
    6: 'E',
    5: 'A',
    4: 'D',
    3: 'G',
    2: 'B',
    1: 'E'
}

/**
 * An Arpeggio maps each guitar string (6 = low E, 1 = high E)
 * to an array of fret offsets where arpeggio notes are played.
 *
 * Example: 
 *   arpeggio[6] = [0, 2] means play the arpeggio notes on the 6th string at "position fret" + 0 and "position fret" + 2.
 *
 * The keys correspond to string numbers as on a standard 6-string guitar.
 */
export type Arpeggio = Record<String, StringFretOffsets>;