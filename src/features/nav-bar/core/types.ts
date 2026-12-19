export type NavBarCategory = {
  title: string;
  description?: string;
  link: string;
  contents?: CategoryContent[];
};
export type CategoryContent = {
  content: string;
  description?: string;
  link: string;
};

// Estado de la cuenta que necesita el nav (lo calcula NavBar en el servidor)
export type NavAccount = {
  isLoggedIn: boolean;
  panelPath: string | null;
};
