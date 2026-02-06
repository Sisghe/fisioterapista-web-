import { Container } from "@/components/container";

export const metadata = {
  title: "FAQ",
  description: "Risposte rapide alle domande piu' frequenti."
};

const faqs = [
  {
    question: "Quanto dura una seduta?",
    answer: "In media 45-60 minuti, in base al trattamento."
  },
  {
    question: "Serve la prescrizione medica?",
    answer: "Non sempre. In caso di dubbi, ti guidiamo nella scelta."
  },
  {
    question: "Posso prenotare via WhatsApp?",
    answer: "Si, puoi indicarlo nel modulo di richiesta appuntamento."
  }
];

export default function FaqPage() {
  return (
    <main className="section-pad">
      <Container className="space-y-8">
        <h1 className="text-3xl font-semibold text-slate-900">Domande frequenti</h1>
        <div className="space-y-6">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-sand-200 bg-white p-6"
            >
              <h2 className="text-lg font-semibold text-slate-900">
                {faq.question}
              </h2>
              <p className="mt-2 text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </Container>
    </main>
  );
}
