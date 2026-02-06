import Link from "next/link";
import { Container } from "@/components/container";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { getAllServices } from "@/lib/mdx";

export const metadata = {
  title: "Servizi",
  description: "Valutazioni e trattamenti fisioterapici su misura."
};

export default function ServiziPage() {
  const services = getAllServices();

  return (
    <main className="section-pad">
      <Container className="space-y-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Servizi</h1>
          <p className="mt-2 text-slate-600">
            Trattamenti basati su evidenza e personalizzati in base ai tuoi
            obiettivi.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <Card key={service.slug}>
              <CardHeader>
                <h3 className="text-lg font-semibold text-slate-900">
                  {service.title}
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">{service.excerpt}</p>
                <Link
                  href={`/servizi/${service.slug}`}
                  className="mt-4 inline-block text-sm font-semibold text-brand-700"
                >
                  Approfondisci
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </main>
  );
}
