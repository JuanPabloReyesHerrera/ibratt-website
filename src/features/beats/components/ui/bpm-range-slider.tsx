"use client";

import { Slider as SliderPrimitive } from "radix-ui";
import type { BpmRange } from "../../core/filter-beats";

type BpmRangeSliderProps = {
  // Límites según los beats publicados
  bounds: BpmRange;
  value: BpmRange;
  onChange: (value: BpmRange) => void;
};

/**
 * Slider de rango para BPM con dos manijas (mínimo y máximo).
 * Usa el primitivo de Radix directamente: el Slider de ui/ no muestra manijas.
 */
export function BpmRangeSlider({
  bounds,
  value,
  onChange,
}: BpmRangeSliderProps) {
  const [min, max] = bounds;

  return (
    <div className="flex items-center gap-4 px-2 py-2">
      <span className="font-mono text-[10px] tracking-wider text-white/60 w-20 shrink-0">
        {value[0]}–{value[1]} BPM
      </span>
      <SliderPrimitive.Root
        min={min}
        max={max}
        step={1}
        minStepsBetweenThumbs={0}
        value={value}
        onValueChange={(next) => onChange([next[0], next[1]])}
        className="relative flex w-full touch-none items-center select-none h-6"
        aria-label="Rango de BPM"
      >
        <SliderPrimitive.Track className="relative h-1 w-full grow overflow-hidden rounded-full bg-white/10">
          <SliderPrimitive.Range className="absolute h-full bg-amber-400/70" />
        </SliderPrimitive.Track>
        {[0, 1].map((index) => (
          <SliderPrimitive.Thumb
            key={index}
            aria-label={index === 0 ? "BPM mínimo" : "BPM máximo"}
            className="block size-3.5 rounded-full border border-amber-300 bg-zinc-950 shadow-sm transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50"
          />
        ))}
      </SliderPrimitive.Root>
    </div>
  );
}
