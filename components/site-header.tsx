import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const navLinks = [
  { href: "/chi-sono", label: "Chi sono" },
  { href: "/studio", label: "Studio" },
  { href: "/servizi", label: "Servizi" },
  { href: "/blog", label: "Blog" },
  { href: "/contatti", label: "Contatti" }
];

export function SiteHeader() {
  return (
        <header className="border-b border-sand-200 bg-white/80 backdrop-blur">
          <Container className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt={`${siteConfig.name} logo`}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-contain"
              />
              <span className="text-lg font-semibold tracking-tight">
                {siteConfig.name}
              </span>
            </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-brand-700">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild size="sm">
            <Link href="/richiesta-appuntamento">Richiedi appuntamento</Link>
          </Button>
        </div>
      </Container>
    </header>
  );
}
