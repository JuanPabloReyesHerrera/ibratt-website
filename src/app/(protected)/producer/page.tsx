import { requireRole } from "@/features/auth/auth.guards";
import { AccessDenied } from "@/features/auth/components/access-denied";
import { SignOutButton } from "@/features/auth/components/sign-out-button";
import { getBeats } from "@/features/beats/db/beats.queries";
import { CatalogTable } from "@/features/producer/components/catalog-table";

export const metadata = {
  title: "Panel del productor",
  robots: { index: false, follow: false },
};

export default async function ProducerPage() {
  // Solo el rol producer entra aquí
  const { session, allowed } = await requireRole(["producer"], "/producer");
  if (!allowed) return <AccessDenied email={session.user.email} />;

  const beats = await getBeats();

  return (
    <div className="dark text-foreground m-4 gap-6 flex flex-col w-full mx-auto px-4 md:max-w-[80dvw] xl:max-w-[60dvw] py-6">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Panel del productor</h1>
          <p className="text-sm text-muted-foreground">
            {beats.length} beats publicados · {session.user.email}
          </p>
        </div>
        <SignOutButton />
      </header>

      <CatalogTable beats={beats} />
    </div>
  );
}
