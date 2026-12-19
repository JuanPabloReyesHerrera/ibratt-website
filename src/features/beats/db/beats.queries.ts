// Queries de beats contra Supabase
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import type { Beat } from "../core/beat.types";
import { mapBeat, type BeatRow } from "./beats.mapper";

const BEAT_SELECT = `
  id,
  name,
  bpm,
  key,
  cover_path,
  mp3_path,
  beat_genres( genres(name) ),
  beat_moods( moods(name) ),
  beat_licenses( price, license_types(slug) )
`;

export async function getBeats(): Promise<Beat[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("beats")
    .select(BEAT_SELECT)
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching beats:", error);
    return [];
  }

  return (data as unknown as BeatRow[]).map(mapBeat);
}

/**
 * Un beat activo por id (página /beats/[id]).
 * cache(): generateMetadata y la página comparten la misma consulta.
 */
export const getBeatById = cache(async (id: string): Promise<Beat | null> => {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("beats")
    .select(BEAT_SELECT)
    .eq("id", id)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    // Un id con formato inválido también cae aquí → se trata como no encontrado
    console.error("Error fetching beat:", error.message);
    return null;
  }

  return data ? mapBeat(data as unknown as BeatRow) : null;
});
