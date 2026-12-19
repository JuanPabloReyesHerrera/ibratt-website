/**
 * Normalización de tonalidades (KEY).
 * Los archivos usan notaciones distintas para la misma tonalidad (F#m / Gbm,
 * A#m / Bbm, Dbm / C#m...). Para filtrar, cada tonalidad se lleva a una sola
 * grafía, la más común en el círculo de quintas.
 */

const NOTE_TO_PITCH: Record<string, number> = {
  C: 0,
  "B#": 0,
  "C#": 1,
  Db: 1,
  D: 2,
  "D#": 3,
  Eb: 3,
  E: 4,
  Fb: 4,
  F: 5,
  "E#": 5,
  "F#": 6,
  Gb: 6,
  G: 7,
  "G#": 8,
  Ab: 8,
  A: 9,
  "A#": 10,
  Bb: 10,
  B: 11,
  Cb: 11,
};

// Grafía preferida por clase de altura (índice 0 = C ... 11 = B)
const MAJOR_NAMES = [
  "C",
  "Db",
  "D",
  "Eb",
  "E",
  "F",
  "F#",
  "G",
  "Ab",
  "A",
  "Bb",
  "B",
];
const MINOR_NAMES = [
  "Cm",
  "C#m",
  "Dm",
  "Ebm",
  "Em",
  "Fm",
  "F#m",
  "Gm",
  "G#m",
  "Am",
  "Bbm",
  "Bm",
];

const KEY_PATTERN = /^([A-Ga-g])([#b]?)(m?)$/;

type ParsedKey = { pitch: number; minor: boolean };

function parseKey(raw: string): ParsedKey | null {
  const match = raw.trim().match(KEY_PATTERN);
  if (!match) return null;
  const [, letter, accidental, minor] = match;
  const note = `${letter.toUpperCase()}${accidental}`;
  const pitch = NOTE_TO_PITCH[note];
  if (pitch === undefined) return null;
  return { pitch, minor: minor === "m" };
}

// "Gbm" → "F#m", "A#m" → "Bbm", "Em" → "Em". Si no se reconoce, se deja igual.
export function normalizeKey(raw: string): string {
  const parsed = parseKey(raw);
  if (!parsed) return raw.trim();
  return parsed.minor ? MINOR_NAMES[parsed.pitch] : MAJOR_NAMES[parsed.pitch];
}

// Orden musical: C, Cm, Db, C#m, D, Dm... (tonalidades no reconocidas al final)
export function compareKeys(a: string, b: string): number {
  const pa = parseKey(a);
  const pb = parseKey(b);
  if (!pa && !pb) return a.localeCompare(b);
  if (!pa) return 1;
  if (!pb) return -1;
  if (pa.pitch !== pb.pitch) return pa.pitch - pb.pitch;
  return Number(pa.minor) - Number(pb.minor);
}
