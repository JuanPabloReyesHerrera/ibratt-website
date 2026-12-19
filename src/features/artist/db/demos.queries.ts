// Maquetas del artista desde un bucket privado de Supabase Storage
import { createClient } from "@/lib/supabase/server";
import type { SongDemo } from "@/shared/types";
import { ARTIST_DEMOS_BUCKET, DEMO_URL_EXPIRES_IN } from "../core/constants";

const AUDIO_FILE = /\.(mp3|wav)$/i;

/**
 * Lista las maquetas y genera links firmados temporales.
 * Usa la sesión del usuario: la policy del bucket solo deja leer a los roles
 * artist y producer, así que nadie más obtiene links aunque llame esta función.
 */
export async function getSongDemos(): Promise<SongDemo[]> {
  const supabase = await createClient();
  const bucket = supabase.storage.from(ARTIST_DEMOS_BUCKET);

  const { data: files, error } = await bucket.list("", {
    limit: 500,
    sortBy: { column: "name", order: "asc" },
  });

  if (error) {
    console.error("[getSongDemos] list:", error.message);
    return [];
  }

  const names = files
    .filter((file) => file.id !== null && AUDIO_FILE.test(file.name))
    .map((file) => file.name);

  if (names.length === 0) return [];

  const { data: signed, error: signError } = await bucket.createSignedUrls(
    names,
    DEMO_URL_EXPIRES_IN,
  );

  if (signError) {
    console.error("[getSongDemos] sign:", signError.message);
    return [];
  }

  return signed.flatMap(({ path, signedUrl }) => {
    if (!path || !signedUrl) return [];
    return [
      {
        name: path,
        audioUrl: signedUrl,
        // Supabase acepta ?download=<nombre> en links firmados
        downloadUrl: `${signedUrl}&download=${encodeURIComponent(path)}`,
      },
    ];
  });
}
