import Link from "next/link";
import { Container } from "@/components/container";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-sand-200 bg-sand-100">
      <Container className="grid gap-8 py-10 md:grid-cols-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-slate-600">{siteConfig.description}</p>
        </div>
        <div className="text-sm text-slate-600">
          <p>{siteConfig.address}</p>
          <p>
            {siteConfig.postalCode} {siteConfig.city} ({siteConfig.region})
          </p>
          <p className="mt-2">{siteConfig.phone}</p>
          <p>{siteConfig.email}</p>
        </div>
        <div className="text-sm text-slate-600">
          <p className="font-semibold text-slate-900">Link utili</p>
          <div className="mt-2 flex flex-col gap-1">
            <Link href="/privacy">Privacy</Link>
            <Link href="/cookie">Cookie</Link>
            <Link href="/admin/login">Area admin</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
