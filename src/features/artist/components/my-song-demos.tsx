"use client";
import React, { useEffect, useRef, useState } from "react";
import { Separator, ScrollArea } from "@/components/ui";

import { DownloadButton, PlayButton } from "@/shared/components";
import { usePlayerStore } from "@/features/audio-player/store/player-store";
import { SongDemo } from "@/shared/types";

type MySongDemosProps = {
  songDemos: SongDemo[];
};

export function MySongDemos({ songDemos }: MySongDemosProps) {
  // Un solo <audio> para toda la lista: suena una maqueta a la vez
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playingName, setPlayingName] = useState<string | null>(null);

  // Pausa el reproductor global de beats para no sonar encima
  const isBeatPlaying = usePlayerStore((state) => state.isPlaying);
  const toggleBeat = usePlayerStore((state) => state.togglePlay);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "none";
    audio.addEventListener("ended", () => setPlayingName(null));
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  function handlePlay(demo: SongDemo) {
    const audio = audioRef.current;
    if (!audio) return;

    if (playingName === demo.name) {
      audio.pause();
      setPlayingName(null);
      return;
    }

    if (isBeatPlaying) toggleBeat();
    audio.src = demo.audioUrl;
    audio
      .play()
      .then(() => setPlayingName(demo.name))
      .catch((error) => console.error("Error al reproducir maqueta:", error));
  }

  return (
    <div className="flex flex-col items-center gap-2 w-full">
      <h1 className="text-3xl font-bold">Mis Maquetas</h1>
      {songDemos.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          Todavía no hay maquetas disponibles.
        </p>
      ) : (
        <ScrollArea className="w-[90%] md:w-[70%] rounded-md border h-80 shadow-sm shadow-foreground/20">
          {songDemos.map((demo) => (
            <React.Fragment key={demo.name}>
              <div className="grid grid-cols-4 p-2 w-full">
                <div className="flex items-center justify-start">
                  <PlayButton
                    size={8}
                    isPlaying={playingName === demo.name}
                    onClick={() => handlePlay(demo)}
                  />
                </div>

                <div className="col-span-2 flex items-center justify-center min-w-0">
                  <p className="truncate w-full text-sm text-foreground">
                    {demo.name.replace(/\.(mp3|wav)$/i, "")}
                  </p>
                </div>
                <div className="flex items-center justify-end">
                  <DownloadButton href={demo.downloadUrl} />
                </div>
              </div>
              <Separator />
            </React.Fragment>
          ))}
        </ScrollArea>
      )}
    </div>
  );
}
