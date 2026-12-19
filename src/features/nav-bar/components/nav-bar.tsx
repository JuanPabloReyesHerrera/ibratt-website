import Link from "next/link";
import { buildNavCategories } from "../core/constants";
import { siteConfig } from "@/config/site";
import { PhoneNavBar, DesktopNavBar } from ".";
import { Button } from "@/components/ui";
import { getSession } from "@/features/auth/auth.guards";
import { getPanelPath } from "@/features/auth/core/roles";

export async function NavBar() {
  // Sesión de la petición actual: decide si mostrar Login, Mi panel y Salir
  const session = await getSession();
  const account = {
    isLoggedIn: session !== null,
    panelPath: getPanelPath(session?.role ?? null),
  };
  const categories = buildNavCategories(account);

  return (
    <header className="dark fixed top-0 bg-gray-950 h-navbar w-full grid grid-cols-2 sm:grid-cols-3 z-50 px-4">
      <Button
        variant="link"
        className="text-2xl font-bold text-ring flex items-center w-full h-full p-0"
        asChild
      >
        <Link href={"/"} className="justify-start items-center">
          <p>{siteConfig.logo}</p>
          <p className="uppercase">{siteConfig.name}</p>
        </Link>
      </Button>

      <DesktopNavBar categories={categories} />

      <PhoneNavBar categories={categories} showSignOut={account.isLoggedIn} />
    </header>
  );
}
