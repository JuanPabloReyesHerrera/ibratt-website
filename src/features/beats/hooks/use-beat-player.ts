import { usePlayerStore } from "@/features/audio-player/store/player-store";
import { useShallow } from "zustand/shallow";

export function useBeatPlayer() {
  // Tomamos solo lo que necesitamos del store global
  const { playlist, currentIndex, isPlaying, playBeat, togglePlay } =
    usePlayerStore(
      useShallow((state) => ({
        playlist: state.playlist,
        currentIndex: state.currentIndex,
        isPlaying: state.isPlaying,
        playBeat: state.playBeat,
        togglePlay: state.togglePlay,
      })),
    );

  // Si el beat que tocaron ya es el actual → pausa/reanuda
  // Si es uno diferente → búscalo en la playlist (por id) y reprodúcelo
  function handlePlay(beatId: string) {
    if (!playlist.length) return;

    if (beatId === playlist[currentIndex]?.id) {
      togglePlay();
    } else {
      const index = playlist.findIndex((beat) => beat.id === beatId);
      if (index === -1) return;
      playBeat(index);
    }
  }

  // Devuelve true solo si este beat específico está sonando ahora mismo
  function isThisBeatPlaying(beatId: string) {
    return beatId === playlist[currentIndex]?.id && isPlaying;
  }

  return { handlePlay, isThisBeatPlaying };
}
