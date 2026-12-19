import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { BEAT_LICENSE_INFO, type Beat } from "@/features/beats/core";
import { formatPrice } from "@/lib/utils";

type CatalogTableProps = {
  beats: Beat[];
};

/**
 * Catálogo publicado (beats activos) con el precio de cada licencia.
 * Sirve para revisar de un vistazo qué beats no tienen precios cargados.
 */
export function CatalogTable({ beats }: CatalogTableProps) {
  if (beats.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No hay beats activos en la base de datos.
      </p>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Beat</TableHead>
          <TableHead>BPM</TableHead>
          <TableHead>Key</TableHead>
          <TableHead>Género</TableHead>
          {BEAT_LICENSE_INFO.map((info) => (
            <TableHead key={info.id} className="text-right">
              {info.label}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {beats.map((beat) => (
          <TableRow key={beat.id}>
            <TableCell className="font-medium">
              <Link href={`/beats/${beat.id}`} className="hover:underline">
                {beat.name}
              </Link>
            </TableCell>
            <TableCell>{beat.bpm}</TableCell>
            <TableCell>{beat.key}</TableCell>
            <TableCell>{beat.genre}</TableCell>
            {BEAT_LICENSE_INFO.map((info) => {
              const license = beat.licenses.find((l) => l.slug === info.id);
              return (
                <TableCell key={info.id} className="text-right">
                  {license ? (
                    formatPrice(license.price)
                  ) : (
                    <span className="text-destructive">sin precio</span>
                  )}
                </TableCell>
              );
            })}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
