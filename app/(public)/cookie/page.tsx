import { Container } from "@/components/container";

export const metadata = {
  title: "Cookie",
  description: "Informazioni sui cookie utilizzati."
};

export default function CookiePage() {
  return (
    <main className="section-pad">
      <Container className="prose prose-slate max-w-none">
        <h1>Cookie policy</h1>
        <p>
          Il sito utilizza solo cookie tecnici indispensabili al funzionamento.
          Non sono presenti cookie di profilazione o marketing.
        </p>
      </Container>
    </main>
  );
}
