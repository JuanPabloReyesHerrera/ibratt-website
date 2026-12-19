export const ROUTES = {
  home: "/",
  beats: "/beats",
  checkout: "/checkout",
} as const;

import { NavAccount, NavBarCategory } from "./types";

export const NAV_BAR_CATEGORIES: NavBarCategory[] = [
  { title: "Inicio", link: "/" },
  {
    title: "Beats",
    link: "/beats",
    contents: [
      { content: "Trap", description: "Los mejores beats de trap", link: "" },
      {
        content: "Regaeton",
        description: "Los mejores beats de Reggaeton",
        link: "",
      },
      {
        content: "Afrobeat",
        description: "Los mejores beats de Afrobeat",
        link: "",
      },
      { content: "Tech", description: "Los mejores beats de Tech", link: "" },
    ],
  },
  { title: "Contacto", link: "/contact" },
  // Sección de Spotify en el inicio (no existe una página /plataformas)
  { title: "Plataformas", link: "/#Spotify-Section" },
  //{ title: "Galeria", link: "/galeria" },
];

// Agrega "Login" o "Mi panel" según la sesión
export function buildNavCategories(account: NavAccount): NavBarCategory[] {
  if (!account.isLoggedIn) {
    return [...NAV_BAR_CATEGORIES, { title: "Login", link: "/login" }];
  }
  if (account.panelPath) {
    return [
      ...NAV_BAR_CATEGORIES,
      { title: "Mi panel", link: account.panelPath },
    ];
  }
  return NAV_BAR_CATEGORIES;
}
