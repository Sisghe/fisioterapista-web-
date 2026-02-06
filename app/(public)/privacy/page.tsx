import { Container } from "@/components/container";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "Privacy",
  description: "Informativa privacy e trattamento dei dati."
};

export default function PrivacyPage() {
  return (
    <main className="section-pad">
      <Container className="prose prose-slate max-w-none">
        <h1>Informativa privacy</h1>
        <p>
          Raccogliamo solo i dati necessari per ricontattarti e gestire la tua
          richiesta. I dati non vengono ceduti a terzi e sono conservati per il
          tempo strettamente necessario.
        </p>
        <h2>Diritti dell'interessato</h2>
        <p>
          Puoi richiedere accesso, modifica o cancellazione dei tuoi dati scrivendo
          a {siteConfig.email}.
        </p>
      </Container>
    </main>
  );
}
