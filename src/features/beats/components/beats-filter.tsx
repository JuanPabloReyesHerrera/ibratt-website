/**
 * BEATS FILTER
 *
 * Componente de filtrado dinámico para búsqueda y filtros de beats.
 * Características:
 * - Barra de búsqueda expandible (animada)
 * - Toggle group para filtros: KEY, BPM, GENRE
 * - Paneles desplegables: tonalidades, rango de BPM y géneros
 * - Las opciones salen de los beats publicados (no de listas fijas)
 * - El estado vive en useBeatsFilterStore, así BeatList filtra la lista
 * - Cierre automático del buscador con Escape o click fuera
 * - Animaciones suaves (cubic-bezier personalizados)
 */

"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { useShallow } from "zustand/shallow";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Search, X } from "lucide-react";
import { usePlayerStore } from "@/features/audio-player/store/player-store";
import { useBeatsFilterStore } from "../store/beats-filter.store";
import {
  getBpmBounds,
  getGenreOptions,
  getKeyOptions,
  isFiltering,
} from "../core/filter-beats";
import { BpmRangeSlider } from "./ui/bpm-range-slider";

type FilterPanel = "key" | "bpm" | "genre";

const PANELS = ["KEY", "BPM", "GENRE"] as const;

export function BeatsFilter() {
  // Estado para controlar si el input de búsqueda está abierto
  const [searchOpen, setSearchOpen] = useState(false);
  // Paneles abiertos (KEY, BPM, GENRE)
  const [openPanels, setOpenPanels] = useState<FilterPanel[]>([]);

  // Referencias al DOM para manejar focus y detección de clicks fuera
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Opciones derivadas de la playlist publicada
  const playlist = usePlayerStore((state) => state.playlist);
  const genreOptions = useMemo(() => getGenreOptions(playlist), [playlist]);
  const keyOptions = useMemo(() => getKeyOptions(playlist), [playlist]);
  const bpmBounds = useMemo(() => getBpmBounds(playlist), [playlist]);

  // Estado global de los filtros (lo lee BeatList)
  const filters = useBeatsFilterStore(
    useShallow((state) => ({
      search: state.search,
      genres: state.genres,
      keys: state.keys,
      bpm: state.bpm,
    })),
  );
  const {
    setSearch,
    toggleGenre,
    toggleKey,
    setBpm,
    clearGenres,
    clearKeys,
    clearAll,
  } = useBeatsFilterStore(
    useShallow((state) => ({
      setSearch: state.setSearch,
      toggleGenre: state.toggleGenre,
      toggleKey: state.toggleKey,
      setBpm: state.setBpm,
      clearGenres: state.clearGenres,
      clearKeys: state.clearKeys,
      clearAll: state.clearAll,
    })),
  );

  const keyOpen = openPanels.includes("key");
  const bpmOpen = openPanels.includes("bpm");
  const genreOpen = openPanels.includes("genre");

  /**
   * ToggleGroup multiple entrega el array completo actualizado.
   * Al cerrar un panel se limpia su filtro.
   */
  function handlePanelsChange(values: string[]) {
    const next = values as FilterPanel[];
    if (!next.includes("key")) clearKeys();
    if (!next.includes("bpm")) setBpm(null);
    if (!next.includes("genre")) clearGenres();
    setOpenPanels(next);
  }

  function handleClearAll() {
    clearAll();
    setOpenPanels([]);
  }

  /**
   * Effect 1: Hace focus al input cuando se abre
   * Usa setTimeout para dejar que termine la animación (260ms) antes de hacer focus
   */
  useEffect(() => {
    if (searchOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 260);
      return () => clearTimeout(t);
    }
  }, [searchOpen]);

  /**
   * Effect 2: Cierra el search con Escape o si se hace click fuera del contenedor
   * Limpia listeners al desmontar o cambiar searchOpen
   */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && searchOpen) setSearchOpen(false);
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchOpen &&
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchOpen]);

  const chipClass = (selected: boolean) =>
    `h-7 px-3 rounded-full font-mono text-[10px] tracking-wider border transition-all duration-150 cursor-pointer ${
      selected
        ? "bg-white/10 border-white/30 text-white/90"
        : "bg-transparent border-white/8 text-white/35 hover:bg-white/5 hover:text-white/60"
    }`;

  const panelClass = (open: boolean) =>
    `overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
      open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
    }`;

  return (
    <div
      ref={containerRef}
      className="flex flex-col gap-2 w-[90dvw] md:max-w-[75vw] lg:max-w-[55vw] z-10 animate-in fade-in slide-in-from-right-50 duration-500"
    >
      {/* Barra principal de filtros y búsqueda */}
      <div className="h-11 bg-[#111] flex flex-row items-center border border-white/10 rounded-[14px] px-1.5 pl-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_1px_3px_rgba(0,0,0,0.6)]">
        {/* Botón toggle para abrir/cerrar búsqueda */}
        <button
          onClick={() => setSearchOpen((prev) => !prev)}
          aria-label="Toggle search"
          className="size-9 flex items-center justify-center rounded-[10px] shrink-0 hover:bg-white/5 transition-colors cursor-pointer"
        >
          <Search
            className={`size-3.5 transition-colors ${
              searchOpen || filters.search ? "text-white/70" : "text-white/30"
            }`}
          />
        </button>

        {/* Input expandible con animación de ancho */}
        <div
          className={`overflow-hidden transition-[width] duration-250 ease-in-out shrink-0 ${
            searchOpen ? "w-40" : "w-0"
          }`}
        >
          <input
            ref={inputRef}
            type="text"
            value={filters.search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="search beats..."
            aria-label="Buscar beats"
            className="bg-transparent border-none outline-none font-mono text-xs text-white/60 placeholder:text-white/20 tracking-wider w-40"
          />
        </div>

        {/* Espaciador flexible + limpiar filtros + divisor visual */}
        <div className="flex-1" />
        {isFiltering(filters) && (
          <button
            onClick={handleClearAll}
            aria-label="Limpiar filtros"
            className="size-8 flex items-center justify-center rounded-[9px] text-white/40 hover:text-white/80 hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="size-3.5" />
          </button>
        )}
        <div className="w-px h-5 bg-white/8 mx-2 shrink-0" />

        {/* Toggle group: selecciona qué filtros mostrar (KEY, BPM, GENRE) */}
        <ToggleGroup
          type="multiple"
          value={openPanels}
          onValueChange={handlePanelsChange}
          className="gap-0.5 shrink-0"
        >
          {PANELS.map((filter) => (
            <ToggleGroupItem
              key={filter}
              value={filter.toLowerCase()}
              className="h-8 px-2.5 rounded-[9px] font-mono text-[10px] tracking-widest text-white/35 border border-white/8 bg-transparent hover:bg-white/5 hover:text-white/60 data-[state=on]:bg-white/8 data-[state=on]:border-white/25 data-[state=on]:text-white/90"
            >
              {filter}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      {/* Panel de tonalidades (KEY) */}
      <div className={panelClass(keyOpen)}>
        <div className="flex flex-wrap gap-1.5 px-1 pt-1">
          {keyOptions.map((key) => (
            <button
              key={key}
              onClick={() => toggleKey(key)}
              className={chipClass(filters.keys.includes(key))}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      {/* Panel de BPM: rango con dos manijas */}
      <div className={panelClass(bpmOpen)}>
        {bpmBounds && (
          <BpmRangeSlider
            bounds={bpmBounds}
            value={filters.bpm ?? bpmBounds}
            onChange={(range) => {
              // Si el rango vuelve a cubrir todo, se quita el filtro
              const isFullRange =
                range[0] <= bpmBounds[0] && range[1] >= bpmBounds[1];
              setBpm(isFullRange ? null : range);
            }}
          />
        )}
      </div>

      {/* Panel de géneros: aparece/desaparece cuando GENRE está activado */}
      <div className={panelClass(genreOpen)}>
        <div className="flex flex-wrap gap-1.5 px-1 pt-1">
          {genreOptions.map((genre) => (
            <button
              key={genre}
              onClick={() => toggleGenre(genre)}
              className={chipClass(filters.genres.includes(genre))}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
