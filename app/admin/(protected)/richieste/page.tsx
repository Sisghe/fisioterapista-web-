import Link from "next/link";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { StatusBadge } from "@/components/status-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Richieste"
};

type Props = {
  searchParams?: {
    status?: string;
    q?: string;
  };
};

const statuses = ["NEW", "CONTACTED", "CLOSED"];

type StatusType = (typeof statuses)[number];

export default async function RichiestePage({ searchParams }: Props) {
  const status = searchParams?.status;
  const q = searchParams?.q?.trim();

  const where: Prisma.AppointmentRequestWhereInput = {};

  if (status && statuses.includes(status)) {
    where.status = status as StatusType;
  }

  if (q) {
    where.OR = [
      { fullName: { contains: q, mode: "insensitive" } },
      { email: { contains: q, mode: "insensitive" } },
      { phone: { contains: q, mode: "insensitive" } }
    ];
  }

  const requests = await prisma.appointmentRequest.findMany({
    where,
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Richieste</h1>
        <p className="mt-2 text-sm text-slate-400">
          Filtra per stato o cerca per nome, email o telefono.
        </p>
      </div>

      <form className="flex flex-wrap gap-3" method="get">
        <Select name="status" defaultValue={status ?? ""}>
          <option value="">Tutte</option>
          {statuses.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </Select>
        <Input
          name="q"
          placeholder="Cerca per nome o contatto"
          defaultValue={q ?? ""}
        />
        <Button type="submit" variant="secondary">
          Filtra
        </Button>
      </form>

      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>Richiesta</TableHeaderCell>
            <TableHeaderCell>Contatto</TableHeaderCell>
            <TableHeaderCell>Stato</TableHeaderCell>
            <TableHeaderCell>Data</TableHeaderCell>
            <TableHeaderCell></TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {requests.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <p className="font-semibold text-slate-100">{item.fullName}</p>
                <p className="text-xs text-slate-400">
                  {item.serviceInterest ?? "-"}
                </p>
              </TableCell>
              <TableCell className="text-slate-300">
                <p>{item.email ?? "-"}</p>
                <p>{item.phone ?? "-"}</p>
              </TableCell>
              <TableCell>
                <StatusBadge status={item.status} />
              </TableCell>
              <TableCell className="text-slate-300">
                {new Date(item.createdAt).toLocaleDateString("it-IT")}
              </TableCell>
              <TableCell>
                <Link
                  href={`/admin/richieste/${item.id}`}
                  className="text-xs font-semibold text-brand-400"
                >
                  Dettaglio
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
