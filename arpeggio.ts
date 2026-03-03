import { Arpeggio, CagedPosition, Tone, String, STRING_START_TONE, ToneToToneNumber, TONES, ORDERED_STRINGS } from "./constants";

type CagedArpeggio = {
    startTone: {
        string: String,
        fretOffset: number,
    },
    arpeggio: Arpeggio,
}

const CAGED_ARPEGGIOS: Record<CagedPosition, CagedArpeggio> = {
    C: {
        startTone: { string: 5, fretOffset: 3 }, arpeggio: {
            6: [0, 3],
            5: [0, 3],
            4: [0, 2],
            3: [0, 2],
            2: [1, 3],
            1: [0, 3]
        }
    },
    A: {
        startTone: { string: 5, fretOffset: 1 }, arpeggio: {
            6: [1, 3],
            5: [1, 3],
            4: [0, 3],
            3: [0, 3],
            2: [1, 3],
            1: [1, 3]
        }
    },
    G: {
        startTone: { string: 6, fretOffset: 3 }, arpeggio: {
            6: [0, 3],
            5: [0, 2],
            4: [0, 2],
            3: [0, 2],
            2: [0, 3],
            1: [0, 3]
        }
    },
    E: {
        startTone: { string: 6, fretOffset: 1 }, arpeggio: {
            6: [1, 3],
            5: [0, 3],
            4: [0, 3],
            3: [0, 2],
            2: [1, 3],
            1: [1, 3],
        }
    },
    D: {
        startTone: { string: 4, fretOffset: 0 }, arpeggio: {
            6: [0, 2],
            5: [0, 2],
            4: [0, 2],
            3: [-1, 2],
            2: [0, 3],
            1: [0, 2]
        }
    }
}

// Calculate the interval between to tones in semitones
// How to handle negative intervals? Assume upwards direction for now
function getInterval(toneA: Tone, toneB: Tone) {
    const toneNumA = ToneToToneNumber[toneA];
    const toneNumB = ToneToToneNumber[toneB];
    const interval = toneNumB - toneNumA;

    if (interval > 0) return interval;

    // The tone belonggs to the next interval (assuming we're moving upwards)
    return TONES.length + interval
}

function findFretByTone(tone: Tone, string: String) {
    const stringStartTone = STRING_START_TONE[string];
    return getInterval(stringStartTone, tone);
}

function flatten<T>(arr: Array<Array<T>>) {
    const res: Array<T> = [];
    for (let i = 0; i < arr.length; i++) {
        res.push(...arr[i])
    }
    return res;
}

function getArpeggioShape(position: number, arpeggio: Arpeggio) {
    const shape: Array<Array<string>> = [];
    const allTones = flatten(Object.values(arpeggio));

    // By default, an arpeggio has a width of 4 frets, but some 
    // arpeggios extend out of position
    const bounds = [Math.min(...allTones), Math.max(...allTones)]
    // TODO: write unit tests for this offset
    const offset = bounds[0];
    const width = Math.max(4, bounds[1] - bounds[0] + 1)

    for (const string of ORDERED_STRINGS) {
        const tones = arpeggio[string];
        const stringSet: Array<string> = []
        for (let i = 0; i < width; i++) {
            if (tones.includes(i + offset)) {
                stringSet.push('O')
            } else {
                stringSet.push('-')
            }
        }
        shape.push(stringSet);
    }
    return shape;
}

const FRETS_PER_OCTAVE = 12;

/**
 * Generates an arpeggio from the CAGED position and tone
 * @param tone 
 * @param cagedPosn 
 */
export function getCagedArpeggio(tone: Tone, cagedPosn: CagedPosition) {
    // 1. Get fret + string for start tone
    const { startTone, arpeggio } = CAGED_ARPEGGIOS[cagedPosn];
    let fret = findFretByTone(tone, startTone.string);
    let position = fret - startTone.fretOffset;

    // If position is negative, the shape would sit below the nut; transpose up by octaves until playable
    while (position < 0) {
        fret += FRETS_PER_OCTAVE;
        position = fret - startTone.fretOffset;
    }

    const shape = getArpeggioShape(position, arpeggio);

    return {
        position, arpeggio, shape
    }
}