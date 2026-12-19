import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Beat } from "@/features/beats/components/beat";
import { getBeatById } from "@/features/beats/db/beats.queries";

type SingleBeatPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: SingleBeatPageProps): Promise<Metadata> {
  const { id } = await params;
  const beat = await getBeatById(id);
  if (!beat) return { title: "Beat no encontrado" };

  const details = [beat.genre, `${beat.bpm} BPM`, beat.key]
    .filter(Boolean)
    .join(" · ");

  return {
    title: beat.name,
    description: `${beat.name} — ${details}. Beat de IBRATT disponible para licenciar.`,
    openGraph: {
      title: `${beat.name} | IBRATT`,
      description: details,
      images: beat.cover ? [beat.cover] : undefined,
    },
  };
}

export default async function SingleBeatPage({ params }: SingleBeatPageProps) {
  const { id } = await params;
  const beat = await getBeatById(id);
  if (!beat) notFound();

  return (
    <div>
      <Beat beat={beat} />
    </div>
  );
}
