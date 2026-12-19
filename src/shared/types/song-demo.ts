export type SongDemo = {
  // Nombre del archivo (se muestra en la lista)
  name: string;
  // Link firmado y temporal para reproducir
  audioUrl: string;
  // Mismo link pero forzando la descarga con el nombre original
  downloadUrl: string;
};
