import Link from "next/link";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Grazie",
  description: "Richiesta inviata con successo."
};

export default function GraziePage() {
  return (
    <main className="section-pad">
      <Container className="text-center">
        <h1 className="text-3xl font-semibold text-slate-900">
          Grazie per la tua richiesta
        </h1>
        <p className="mt-3 text-slate-600">
          Ti contatteremo entro 24-48 ore lavorative per confermare i dettagli.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Torna alla home</Link>
        </Button>
      </Container>
    </main>
  );
}
