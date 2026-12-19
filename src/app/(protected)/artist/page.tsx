import {
  MyMasters,
  MyNextReleases,
  MySongDemos,
} from "@/features/artist/components";
import { getSongDemos } from "@/features/artist/db/demos.queries";
import { requireRole } from "@/features/auth/auth.guards";
import { AccessDenied } from "@/features/auth/components/access-denied";
import { MOCK_MY_MASTERS, MOCK_MY_Next_Releases } from "@/lib/mock-data";

export const metadata = {
  title: "Mi panel",
  robots: { index: false, follow: false },
};

export default async function Artist() {
  // Solo artistas (y el productor) pueden ver esta página
  const { session, allowed } = await requireRole(
    ["artist", "producer"],
    "/artist",
  );
  if (!allowed) return <AccessDenied email={session.user.email} />;

  const songDemos = await getSongDemos();

  return (
    <div className="m-4 gap-6 flex flex-col items-center justify-center w-full mx-auto md:max-w-[80dvw] xl:max-w-[60dvw]">
      <h1>{session.user.name ?? session.user.email}</h1>
      {/* Masters y lanzamientos siguen con datos de ejemplo (lib/mock-data) */}
      <MyMasters masters={MOCK_MY_MASTERS} />
      <MyNextReleases release={MOCK_MY_Next_Releases} />
      <MySongDemos songDemos={songDemos} />
    </div>
  );
}
