import type { Beat } from "./beat.types";
import { compareKeys, normalizeKey } from "./music-keys";

export type BpmRange = [min: number, max: number];

export type BeatsFilterParams = {
  search: string;
  genres: string[];
  // Tonalidades ya normalizadas (ver normalizeKey)
  keys: string[];
  // null = sin filtro de BPM
  bpm: BpmRange | null;
};

export const EMPTY_FILTERS: BeatsFilterParams = {
  search: "",
  genres: [],
  keys: [],
  bpm: null,
};

const normalizeText = (value: string) =>
  value.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();

export function isFiltering(params: BeatsFilterParams): boolean {
  return (
    params.search.trim().length > 0 ||
    params.genres.length > 0 ||
    params.keys.length > 0 ||
    params.bpm !== null
  );
}

/**
 * Filtra la lista de beats en el cliente.
 * - search: nombre, género o mood (sin tildes ni mayúsculas)
 * - genres / keys: el beat debe coincidir con alguno de los seleccionados
 * - bpm: rango inclusivo
 */
export function filterBeats(beats: Beat[], params: BeatsFilterParams): Beat[] {
  const query = normalizeText(params.search);
  const genres = new Set(params.genres.map(normalizeText));
  const keys = new Set(params.keys);

  return beats.filter((beat) => {
    if (query) {
      const haystack = [beat.name, beat.genre, ...beat.moods]
        .map(normalizeText)
        .join(" ");
      if (!haystack.includes(query)) return false;
    }

    if (genres.size > 0 && !genres.has(normalizeText(beat.genre))) {
      return false;
    }

    if (keys.size > 0 && !keys.has(normalizeKey(beat.key))) {
      return false;
    }

    if (params.bpm) {
      const bpm = Number(beat.bpm);
      const [min, max] = params.bpm;
      if (!Number.isFinite(bpm) || bpm < min || bpm > max) return false;
    }

    return true;
  });
}

// ── Opciones de los filtros, derivadas de los beats publicados ───────────────

export function getGenreOptions(beats: Beat[]): string[] {
  const byNormalized = new Map<string, string>();
  for (const beat of beats) {
    const genre = beat.genre.trim();
    if (!genre || genre === "Unknown") continue;
    const key = normalizeText(genre);
    if (!byNormalized.has(key)) byNormalized.set(key, genre);
  }
  return [...byNormalized.values()].sort((a, b) => a.localeCompare(b));
}

export function getKeyOptions(beats: Beat[]): string[] {
  const keys = new Set(
    beats
      .map((beat) => beat.key.trim())
      .filter(Boolean)
      .map(normalizeKey),
  );
  return [...keys].sort(compareKeys);
}

export function getBpmBounds(beats: Beat[]): BpmRange | null {
  const values = beats
    .map((beat) => Number(beat.bpm))
    .filter((bpm) => Number.isFinite(bpm) && bpm > 0);
  if (values.length === 0) return null;
  return [Math.min(...values), Math.max(...values)];
}
