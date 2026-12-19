import { beforeAll, describe, expect, test } from "vitest";
import { mapBeat, type BeatRow } from "./beats.mapper";
import { DEFAULT_BEAT_COVER } from "../core/constants";

beforeAll(() => {
  process.env.NEXT_PUBLIC_SUPABASE_URL = "https://demo.supabase.co";
});

const ROW: BeatRow = {
  id: "b1",
  name: "Sephora",
  bpm: 100,
  key: "Em",
  cover_path: "sephora.jpg",
  mp3_path: "sephora.mp3",
  beat_genres: [{ genres: { name: "Reggaeton" } }],
  beat_moods: [{ moods: [{ name: "Sensual" }] }],
  beat_licenses: [
    { price: 29.99, license_types: { slug: "basic" } },
    { price: "59.99", license_types: [{ slug: "premium" }] },
    { price: 10, license_types: { slug: "desconocida" } },
    { price: null, license_types: { slug: "exclusive" } },
  ],
};

describe("mapBeat", () => {
  test("mapea relaciones como objeto o como arreglo", () => {
    const beat = mapBeat(ROW);
    expect(beat.genre).toBe("Reggaeton");
    expect(beat.moods).toEqual(["Sensual"]);
  });

  test("arma URLs públicas de Storage", () => {
    const beat = mapBeat(ROW);
    expect(beat.cover).toBe(
      "https://demo.supabase.co/storage/v1/object/public/beats-cover/sephora.jpg",
    );
    expect(beat.audioUrl).toBe(
      "https://demo.supabase.co/storage/v1/object/public/beats-mp3/sephora.mp3",
    );
  });

  test("solo conserva licencias con slug conocido y precio válido", () => {
    const beat = mapBeat(ROW);
    expect(beat.licenses).toEqual([
      { slug: "basic", price: 29.99 },
      { slug: "premium", price: 59.99 },
    ]);
    expect(beat.price).toBe("29.99");
  });

  test("usa la portada por defecto y valores vacíos cuando faltan datos", () => {
    const beat = mapBeat({
      ...ROW,
      cover_path: null,
      mp3_path: null,
      bpm: null,
      key: null,
      beat_genres: null,
      beat_licenses: [],
    });
    expect(beat.cover).toBe(DEFAULT_BEAT_COVER);
    expect(beat.audioUrl).toBe("");
    expect(beat.bpm).toBe("0");
    expect(beat.genre).toBe("Unknown");
    expect(beat.price).toBe("0");
  });
});
