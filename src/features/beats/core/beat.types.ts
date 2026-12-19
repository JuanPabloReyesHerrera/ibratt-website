// Slugs de licencia: coinciden con license_types.slug en la base de datos
export type LicenseSlug = "basic" | "premium" | "exclusive";

// Precio de una licencia para un beat concreto (tabla beat_licenses)
export type BeatLicensePrice = {
  slug: LicenseSlug;
  price: number;
};

export type Beat = {
  id: string;
  name: string;
  cover: string;
  genre: string;
  moods: string[];
  bpm: string;
  key: string;
  // Precio de la licencia básica, para mostrar en listas ("0" si no tiene)
  price: string;
  // Todas las licencias con precio en la base de datos
  licenses: BeatLicensePrice[];
  audioUrl: string;
};
