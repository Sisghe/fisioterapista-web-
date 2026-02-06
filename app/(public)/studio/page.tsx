import Image from "next/image";
import { Container } from "@/components/container";

export const metadata = {
  title: "Studio",
  description: "Uno spazio accogliente e attrezzato per il tuo recupero."
};

export default function StudioPage() {
  return (
    <main className="section-pad">
      <Container className="grid gap-10 md:grid-cols-2">
        <div className="space-y-4">
          <h1 className="text-3xl font-semibold text-slate-900">Lo studio</h1>
          <p className="text-slate-600">
            L'ambiente e' progettato per mettere a proprio agio, con sale dedicate
            alla terapia manuale e all'esercizio terapeutico. Ogni percorso e'
            supportato da strumenti di valutazione e monitoraggio dei progressi.
          </p>
          <p className="text-slate-600">
            Il lavoro si svolge sempre in modo personalizzato e con tempi dedicati
            alla comprensione della persona.
          </p>
        </div>
        <div className="flex items-center justify-center">
          <Image
            src="/studio.svg"
            alt="Studio fisioterapico"
            width={420}
            height={360}
            className="h-auto w-full max-w-md"
          />
        </div>
      </Container>
    </main>
  );
}
