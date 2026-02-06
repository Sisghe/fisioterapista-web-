# Salute e Innovazione — Sito web per fisioterapista

Progetto Next.js (App Router) con area pubblica, richieste appuntamento, admin protetta, contenuti MDX e osservabilita'.

## Sintesi requisiti (da Ingegneria del software)
- Visione: sito professionale per fisioterapista con obiettivi di acquisizione, fiducia e operativita'.
- Architettura: monolite modulare Next.js (App Router), TypeScript, Tailwind, shadcn/ui, React Hook Form + Zod.
- Backend: Server Actions / API Routes; Postgres + Prisma.
- Auth: area admin con magic link e allowlist email; accesso anonimo predefinito.
- Funzionalita' chiave: sito pubblico SEO-first, form richiesta appuntamento, area admin, notifiche email.
- Privacy: minimizzazione dati, GDPR by design, logging essenziale, rate limiting.
- Evoluzione: crescita incrementale, MDX per contenuti (servizi/blog) con possibile migrazione a CMS in futuro.

## Identita' studio
- Studio: **Salute e Innovazione**
- Fisioterapista: **Jacopo Mambrin**

## Prerequisiti
- Node.js 20+
- Docker + Docker Compose

## Setup rapido
1. Copia `.env.example` in `.env` e aggiorna i valori.
2. Avvia Postgres: `docker-compose up -d`.
3. Installa dipendenze: `npm install`.
4. Genera Prisma Client: `npm run prisma:generate`.
5. Applica migrazioni: `npm run prisma:migrate`.
6. Avvia in sviluppo: `npm run dev`.

## Variabili d'ambiente principali
- `DATABASE_URL`: stringa di connessione Postgres.
- `NEXTAUTH_URL`: URL base (es. http://localhost:3000).
- `NEXTAUTH_SECRET`: segreto per sessioni NextAuth.
- `NEXT_PUBLIC_SITE_URL`: URL pubblico del sito.
- `EMAIL_FROM`: mittente per email.
- `ADMIN_ALLOWLIST`: lista email admin separate da virgola.
- `ADMIN_NOTIFY_EMAIL`: destinatario notifiche richieste.
- `RETENTION_MONTHS`: mesi di conservazione dati richieste.
- `RESEND_API_KEY`: API key Resend (opzionale se `EMAIL_MODE=mock`).
- `IP_HASH_SALT`: salt per hash IP.
- `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`: rate limiting distribuito (opzionale).
- `SENTRY_DSN`: tracking errori server.
- `NEXT_PUBLIC_SENTRY_DSN`: tracking errori client.
- `EMAIL_MODE`: `mock` per evitare invio email reali.

## Test E2E
Esegui i test in modalita' mock email:

```bash
EMAIL_MODE=mock npm run test:e2e
```
