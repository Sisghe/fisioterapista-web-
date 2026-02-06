import { Container } from "@/components/container";

export const metadata = {
  title: "Chi sono",
  description: "Il percorso professionale e l'approccio terapeutico."
};

export default function ChiSonoPage() {
  return (
    <main className="section-pad">
      <Container className="prose prose-slate max-w-none">
        <h1>Chi sono</h1>
        <p>
          Sono Jacopo Mambrin, fisioterapista specializzato in riabilitazione
          muscolo-scheletrica e nel recupero funzionale post-infortunio. Lavoro con
          un approccio scientifico e umano, guidando ogni persona in un percorso
          chiaro e misurabile.
        </p>
        <p>
          Credo nella collaborazione: ogni trattamento parte dall'ascolto,
          dalla valutazione e dalla condivisione di obiettivi concreti.
        </p>
        <h2>Certificazioni e formazione</h2>
        <ul>
          <li>Laurea in Fisioterapia</li>
          <li>Master in riabilitazione sportiva</li>
          <li>Formazione continua su esercizio terapeutico</li>
        </ul>
      </Container>
    </main>
  );
}
