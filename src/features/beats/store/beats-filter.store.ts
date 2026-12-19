import { create } from "zustand";
import {
  EMPTY_FILTERS,
  type BeatsFilterParams,
  type BpmRange,
} from "../core/filter-beats";

type BeatsFilterStore = BeatsFilterParams & {
  setSearch: (search: string) => void;
  toggleGenre: (genre: string) => void;
  toggleKey: (key: string) => void;
  setBpm: (range: BpmRange | null) => void;
  clearGenres: () => void;
  clearKeys: () => void;
  clearAll: () => void;
};

const toggle = (list: string[], value: string) =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

// Estado de los filtros compartido entre BeatsFilter (inputs) y BeatList (resultados)
export const useBeatsFilterStore = create<BeatsFilterStore>((set) => ({
  ...EMPTY_FILTERS,

  setSearch: (search) => set({ search }),
  toggleGenre: (genre) =>
    set((state) => ({ genres: toggle(state.genres, genre) })),
  toggleKey: (key) => set((state) => ({ keys: toggle(state.keys, key) })),
  setBpm: (bpm) => set({ bpm }),
  clearGenres: () => set({ genres: [] }),
  clearKeys: () => set({ keys: [] }),
  clearAll: () => set({ ...EMPTY_FILTERS }),
}));
