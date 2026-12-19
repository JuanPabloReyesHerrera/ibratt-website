import { useMemo } from "react";
import { useShallow } from "zustand/shallow";
import { usePlayerStore } from "@/features/audio-player/store/player-store";
import { filterBeats, isFiltering } from "../core/filter-beats";
import { useBeatsFilterStore } from "../store/beats-filter.store";

/**
 * Beats visibles según los filtros activos.
 * La playlist completa sigue en el reproductor; aquí solo se filtra la vista.
 */
export function useFilteredBeats() {
  const playlist = usePlayerStore((state) => state.playlist);
  const params = useBeatsFilterStore(
    useShallow((state) => ({
      search: state.search,
      genres: state.genres,
      keys: state.keys,
      bpm: state.bpm,
    })),
  );

  const beats = useMemo(
    () => filterBeats(playlist, params),
    [playlist, params],
  );

  return { beats, total: playlist.length, isFiltering: isFiltering(params) };
}
