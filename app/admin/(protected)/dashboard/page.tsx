import Link from "next/link";
import { prisma } from "@/lib/db";
import { StatusBadge } from "@/components/status-badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export const metadata = {
  title: "Dashboard"
};

export default async function AdminDashboardPage() {
  const counts = await prisma.appointmentRequest.groupBy({
    by: ["status"],
    _count: { status: true }
  });

  const countMap = {
    NEW: 0,
    CONTACTED: 0,
    CLOSED: 0
  };

  counts.forEach((row) => {
    countMap[row.status] = row._count.status;
  });

  const recent = await prisma.appointmentRequest.findMany({
    orderBy: { createdAt: "desc" },
    take: 10
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <p className="mt-2 text-sm text-slate-400">
          Stato delle richieste e attivita' recenti.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {(
          [
            { label: "Nuove", value: countMap.NEW },
            { label: "Contattate", value: countMap.CONTACTED },
            { label: "Chiuse", value: countMap.CLOSED }
          ] as const
        ).map((item) => (
          <Card key={item.label} className="bg-slate-900/60">
            <CardHeader>
              <p className="text-sm text-slate-400">{item.label}</p>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold text-white">{item.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-slate-900/40">
        <CardHeader>
          <h2 className="text-lg font-semibold text-white">Ultime richieste</h2>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recent.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-xl border border-slate-800 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-100">
                    {item.fullName}
                  </p>
                  <p className="text-xs text-slate-400">
                    {new Date(item.createdAt).toLocaleString("it-IT")}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={item.status} />
                  <Link
                    href={`/admin/richieste/${item.id}`}
                    className="text-xs font-semibold text-brand-400"
                  >
                    Dettaglio
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
