import { Container } from "@/components/container";
import { AppointmentRequestForm } from "@/components/appointment-request-form";

export const metadata = {
  title: "Richiesta appuntamento",
  description: "Compila il modulo per richiedere un appuntamento."
};

export default function RichiestaAppuntamentoPage() {
  return (
    <main className="section-pad">
      <Container className="grid gap-10 md:grid-cols-2">
        <div className="space-y-4">
          <h1 className="text-3xl font-semibold text-slate-900">
            Richiedi un appuntamento
          </h1>
          <p className="text-slate-600">
            Compila il modulo con le informazioni essenziali. Ti contatteremo
            entro 24-48 ore lavorative per confermare disponibilita' e dettagli.
          </p>
          <ul className="list-disc pl-5 text-sm text-slate-600">
            <li>Nessun impegno immediato</li>
            <li>Risposta rapida e personalizzata</li>
            <li>Privacy e gestione dati minimale</li>
          </ul>
        </div>
        <AppointmentRequestForm />
      </Container>
    </main>
  );
}
