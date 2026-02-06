import Link from "next/link";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "Contatti",
  description: "Orari, recapiti e come raggiungere lo studio."
};

export default function ContattiPage() {
  return (
    <main className="section-pad">
      <Container className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <h1 className="text-3xl font-semibold text-slate-900">Contatti</h1>
          <p className="text-slate-600">
            Puoi contattarci via telefono, email o compilando il modulo di
            richiesta appuntamento.
          </p>
          <div className="rounded-2xl border border-sand-200 bg-white p-6">
            <p className="font-semibold text-slate-900">Studio</p>
            <p className="text-slate-600">{siteConfig.address}</p>
            <p className="text-slate-600">
              {siteConfig.postalCode} {siteConfig.city}
            </p>
            <p className="mt-3 text-slate-600">{siteConfig.phone}</p>
            <p className="text-slate-600">{siteConfig.email}</p>
          </div>
          <Button asChild>
            <Link href="/richiesta-appuntamento">Richiedi appuntamento</Link>
          </Button>
        </div>
        <div className="rounded-2xl border border-sand-200 bg-white p-6">
          <p className="text-sm font-semibold text-slate-900">Orari</p>
          <p className="mt-2 text-slate-600">Lun - Ven: 8:30 - 19:30</p>
          <p className="text-slate-600">Sabato: 9:00 - 13:00</p>
          <div className="mt-6 rounded-xl bg-sand-100 p-4 text-sm text-slate-600">
            Mappa interattiva disponibile su richiesta o tramite link inviato via
            email.
          </div>
        </div>
      </Container>
    </main>
  );
}
