// Transforma una fila de Supabase al tipo Beat del frontend
import type { Beat, BeatLicensePrice } from "../core/beat.types";
import { isLicenseSlug } from "../core/beat.license";
import {
  BEATS_COVER_BUCKET,
  BEATS_MP3_BUCKET,
  DEFAULT_BEAT_COVER,
} from "../core/constants";

// PostgREST devuelve objeto en relaciones muchos-a-uno, pero sin tipos
// generados no hay garantía: se aceptan ambas formas.
type MaybeArray<T> = T | T[] | null | undefined;

export type BeatRow = {
  id: string;
  name: string;
  bpm: number | string | null;
  key: string | null;
  cover_path: string | null;
  mp3_path: string | null;
  beat_genres?: { genres: MaybeArray<{ name: string | null }> }[] | null;
  beat_moods?: { moods: MaybeArray<{ name: string | null }> }[] | null;
  beat_licenses?:
    | {
        price: number | string | null;
        license_types: MaybeArray<{ slug: string | null }>;
      }[]
    | null;
};

function first<T>(value: MaybeArray<T>): T | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

function publicUrl(bucket: string, path: string): string {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return `${base}/storage/v1/object/public/${bucket}/${path}`;
}

function mapLicenses(rows: BeatRow["beat_licenses"]): BeatLicensePrice[] {
  return (rows ?? []).flatMap((row) => {
    const slug = first(row.license_types)?.slug;
    const price = Number(row.price);
    if (!isLicenseSlug(slug) || !Number.isFinite(price) || price <= 0) {
      return [];
    }
    return [{ slug, price }];
  });
}

export function mapBeat(row: BeatRow): Beat {
  const genres = (row.beat_genres ?? [])
    .map((bg) => first(bg.genres)?.name)
    .filter((name): name is string => Boolean(name));

  const moods = (row.beat_moods ?? [])
    .map((bm) => first(bm.moods)?.name)
    .filter((name): name is string => Boolean(name));

  const licenses = mapLicenses(row.beat_licenses);
  const basic = licenses.find((license) => license.slug === "basic");

  return {
    id: row.id,
    name: row.name,
    bpm: row.bpm?.toString() ?? "0",
    key: row.key ?? "",
    cover: row.cover_path
      ? publicUrl(BEATS_COVER_BUCKET, row.cover_path)
      : DEFAULT_BEAT_COVER,
    audioUrl: row.mp3_path ? publicUrl(BEATS_MP3_BUCKET, row.mp3_path) : "",
    genre: genres[0] ?? "Unknown",
    moods,
    price: basic?.price.toString() ?? "0",
    licenses,
  };
}
