import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { preferredContactLabels } from "@/lib/labels";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { addRequestNote, updateRequestStatus } from "../actions";

export const metadata = {
  title: "Dettaglio richiesta"
};

const statuses = ["NEW", "CONTACTED", "CLOSED"] as const;

export default async function RequestDetailPage({
  params
}: {
  params: { id: string };
}) {
  const request = await prisma.appointmentRequest.findUnique({
    where: { id: params.id },
    include: {
      notes: {
        include: { admin: true },
        orderBy: { createdAt: "desc" }
      }
    }
  });

  if (!request) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">{request.fullName}</h1>
          <p className="mt-2 text-sm text-slate-400">
            {new Date(request.createdAt).toLocaleString("it-IT")}
          </p>
        </div>
        <StatusBadge status={request.status} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-lg font-semibold text-white">Dettagli</h2>
          <dl className="mt-4 space-y-2 text-sm text-slate-300">
            <div className="flex justify-between">
              <dt>Contatto preferito</dt>
              <dd>{preferredContactLabels[request.preferredContact]}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Email</dt>
              <dd>{request.email ?? "-"}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Telefono</dt>
              <dd>{request.phone ?? "-"}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Servizio</dt>
              <dd>{request.serviceInterest ?? "-"}</dd>
            </div>
          </dl>
          <div className="mt-4 rounded-xl bg-slate-950/70 p-4 text-sm text-slate-300">
            {request.message}
          </div>
        </div>

        <div className="space-y-4">
          <form
            action={updateRequestStatus}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <h2 className="text-lg font-semibold text-white">Aggiorna stato</h2>
            <input type="hidden" name="id" value={request.id} />
            <Select name="status" defaultValue={request.status}>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </Select>
            <Button type="submit" className="mt-4">
              Aggiorna
            </Button>
          </form>

          <form
            action={addRequestNote}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <h2 className="text-lg font-semibold text-white">Note interne</h2>
            <input type="hidden" name="id" value={request.id} />
            <Textarea
              name="note"
              required
              rows={4}
              placeholder="Aggiungi una nota interna"
            />
            <Button type="submit" className="mt-4">
              Salva nota
            </Button>
          </form>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <h2 className="text-lg font-semibold text-white">Storico note</h2>
        <div className="mt-4 space-y-3 text-sm text-slate-300">
          {request.notes.length === 0 && <p>Nessuna nota inserita.</p>}
          {request.notes.map((note) => (
            <div key={note.id} className="rounded-xl bg-slate-950/70 p-4">
              <p className="text-xs text-slate-500">
                {note.admin.email ?? "Admin"} ? {new Date(note.createdAt).toLocaleString("it-IT")}
              </p>
              <p className="mt-2">{note.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
