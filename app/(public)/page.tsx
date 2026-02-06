import Link from "next/link";
import { Container } from "@/components/container";
import { NextParticleLogo } from "@/components/next-particle-logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { getAllServices } from "@/lib/mdx";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const services = getAllServices().slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    description: siteConfig.description,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.region,
      postalCode: siteConfig.postalCode,
      addressCountry: "IT"
    }
  };

  return (
    <main className="space-y-24 pb-20">
      <section className="section-pad">
        <Container>
          <div className="page-hero animate-fade-up grid gap-10 md:grid-cols-2">
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
                Fisioterapia moderna
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                Recupero guidato, percorsi personalizzati e attenzione reale alle
                persone.
              </h1>
              <p className="text-lg text-slate-600">
                Valutazioni cliniche accurate, trattamenti manuali e programmi di
                esercizio su misura per tornare in movimento in modo sicuro.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild>
                  <Link href="/richiesta-appuntamento">Richiedi appuntamento</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/servizi">Scopri i servizi</Link>
                </Button>
              </div>
            </div>
            <div className="relative flex items-center justify-center">
              <NextParticleLogo
                src="/logo.png"
                alt={`${siteConfig.name} logo`}
                particleGap={2}
                particleSize={1}
                mouseForce={85}
                noise={80}
                gravity={0.05}
                mouseRadius={220}
                minLuminance={5}
                minColorDistance={5}
                useEdgeDetection={false}
                maxSize={586}
                className="w-full max-w-[586px]"
              />
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Approccio integrato",
              body: "Combiniamo terapia manuale, esercizio terapeutico e educazione per risultati duraturi."
            },
            {
              title: "Percorsi su misura",
              body: "Ogni trattamento parte da una valutazione approfondita e da obiettivi condivisi."
            },
            {
              title: "Prevenzione e benessere",
              body: "Ti accompagniamo anche dopo il recupero per evitare ricadute e migliorare la performance."
            }
          ].map((item, index) => (
            <Card
              key={item.title}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <CardHeader>
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">{item.body}</p>
              </CardContent>
            </Card>
          ))}
        </Container>
      </section>

      <section>
        <Container className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
                Servizi principali
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-slate-900">
                Trattamenti pensati per le tue esigenze
              </h2>
            </div>
            <Button asChild variant="ghost">
              <Link href="/servizi">Vedi tutti</Link>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service, index) => (
              <Card
                key={service.slug}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 120}ms` }}
              >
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
      </section>

      <section>
        <Container>
          <div className="rounded-3xl border border-brand-100 bg-brand-50 px-8 py-10 text-center">
            <h2 className="text-3xl font-semibold text-slate-900">
              Pronto a iniziare?
            </h2>
            <p className="mt-3 text-slate-600">
              Ti risponderemo rapidamente per capire le tue esigenze e proporti
              il percorso migliore.
            </p>
            <Button asChild className="mt-6">
              <Link href="/richiesta-appuntamento">Contattaci ora</Link>
            </Button>
          </div>
        </Container>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
