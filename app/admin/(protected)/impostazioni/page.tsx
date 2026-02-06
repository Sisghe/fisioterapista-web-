import { Card, CardContent, CardHeader } from "@/components/ui/card";

export const metadata = {
  title: "Impostazioni"
};

export default function ImpostazioniPage() {
  const notifyEmail = process.env.ADMIN_NOTIFY_EMAIL ?? "Non configurato";
  const retention = process.env.RETENTION_MONTHS ?? "12";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Impostazioni</h1>
        <p className="mt-2 text-sm text-slate-400">
          Configurazioni minime gestite tramite variabili d'ambiente.
        </p>
      </div>

      <Card className="bg-slate-900/60">
        <CardHeader>
          <h2 className="text-lg font-semibold text-white">Notifiche</h2>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-300">
            Email destinazione richieste: <strong>{notifyEmail}</strong>
          </p>
        </CardContent>
      </Card>

      <Card className="bg-slate-900/60">
        <CardHeader>
          <h2 className="text-lg font-semibold text-white">Conservazione dati</h2>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-300">
            Mesi di conservazione richieste: <strong>{retention}</strong>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
