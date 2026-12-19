import { describe, expect, test } from "vitest";
import type { Beat } from "./beat.types";
import {
  EMPTY_FILTERS,
  filterBeats,
  getBpmBounds,
  getGenreOptions,
  getKeyOptions,
  isFiltering,
} from "./filter-beats";

function beat(overrides: Partial<Beat>): Beat {
  return {
    id: overrides.name ?? "id",
    name: "Beat",
    cover: "",
    genre: "Trap",
    moods: [],
    bpm: "90",
    key: "Em",
    price: "29.99",
    licenses: [],
    audioUrl: "",
    ...overrides,
  };
}

const BEATS: Beat[] = [
  beat({
    name: "Canción Oscura",
    genre: "Trap",
    bpm: "85",
    key: "Gbm",
    moods: ["Dark"],
  }),
  beat({ name: "Island Trap", genre: "Afrobeat", bpm: "94", key: "F#m" }),
  beat({
    name: "Sephora",
    genre: "Reggaeton",
    bpm: "100",
    key: "Em",
    moods: ["Sensual"],
  }),
  beat({ name: "Toxic Streets", genre: "trap", bpm: "190", key: "Bm" }),
];

const names = (beats: Beat[]) => beats.map((b) => b.name);

describe("filterBeats", () => {
  test("sin filtros devuelve todo", () => {
    expect(filterBeats(BEATS, EMPTY_FILTERS)).toHaveLength(4);
    expect(isFiltering(EMPTY_FILTERS)).toBe(false);
  });

  test("busca sin importar tildes ni mayúsculas, también en moods", () => {
    expect(
      names(filterBeats(BEATS, { ...EMPTY_FILTERS, search: "cancion" })),
    ).toEqual(["Canción Oscura"]);
    expect(
      names(filterBeats(BEATS, { ...EMPTY_FILTERS, search: "SENSUAL" })),
    ).toEqual(["Sephora"]);
  });

  test("filtra por género sin importar mayúsculas", () => {
    expect(
      names(filterBeats(BEATS, { ...EMPTY_FILTERS, genres: ["Trap"] })),
    ).toEqual(["Canción Oscura", "Toxic Streets"]);
  });

  test("filtra por tonalidad agrupando enarmónicas (Gbm = F#m)", () => {
    expect(
      names(filterBeats(BEATS, { ...EMPTY_FILTERS, keys: ["F#m"] })),
    ).toEqual(["Canción Oscura", "Island Trap"]);
  });

  test("filtra por rango de BPM inclusivo", () => {
    expect(
      names(filterBeats(BEATS, { ...EMPTY_FILTERS, bpm: [85, 100] })),
    ).toEqual(["Canción Oscura", "Island Trap", "Sephora"]);
  });

  test("combina filtros", () => {
    const result = filterBeats(BEATS, {
      ...EMPTY_FILTERS,
      genres: ["trap"],
      bpm: [100, 200],
    });
    expect(names(result)).toEqual(["Toxic Streets"]);
  });
});

describe("opciones de filtros", () => {
  test("géneros únicos sin duplicar por mayúsculas", () => {
    expect(getGenreOptions(BEATS)).toEqual(["Afrobeat", "Reggaeton", "Trap"]);
  });

  test("tonalidades normalizadas y en orden musical", () => {
    expect(getKeyOptions(BEATS)).toEqual(["Em", "F#m", "Bm"]);
  });

  test("límites de BPM", () => {
    expect(getBpmBounds(BEATS)).toEqual([85, 190]);
    expect(getBpmBounds([])).toBeNull();
  });
});
