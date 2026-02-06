"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import {
  appointmentRequestSchema,
  type AppointmentRequestInput
} from "@/lib/validation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

const defaultValues: AppointmentRequestInput = {
  fullName: "",
  preferredContact: "EMAIL",
  email: undefined,
  phone: undefined,
  serviceInterest: undefined,
  message: "",
  consentPrivacy: false
};

export function AppointmentRequestForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const form = useForm<AppointmentRequestInput>({
    resolver: zodResolver(appointmentRequestSchema),
    defaultValues,
    mode: "onTouched"
  });

  const preferredContact = form.watch("preferredContact");

  const onSubmit = async (values: AppointmentRequestInput) => {
    setServerError(null);
    try {
      const response = await fetch("/api/requests/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });

      if (!response.ok) {
        setServerError(
          "Si e' verificato un errore. Riprova tra qualche minuto."
        );
        return;
      }

      router.push("/grazie");
    } catch (error) {
      setServerError(
        "Si e' verificato un errore. Controlla la connessione e riprova."
      );
    }
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-6 rounded-2xl border border-sand-200 bg-white p-6 shadow-soft"
    >
      <div className="grid gap-3">
        <Label htmlFor="fullName">Nome e cognome</Label>
        <Input id="fullName" {...form.register("fullName")} />
        {form.formState.errors.fullName && (
          <p className="text-sm text-red-600">
            {form.formState.errors.fullName.message}
          </p>
        )}
      </div>

      <div className="grid gap-3">
        <Label htmlFor="preferredContact">Contatto preferito</Label>
        <Select id="preferredContact" {...form.register("preferredContact")}>
          <option value="EMAIL">Email</option>
          <option value="PHONE">Telefono</option>
          <option value="WHATSAPP">WhatsApp</option>
        </Select>
        {form.formState.errors.preferredContact && (
          <p className="text-sm text-red-600">
            {form.formState.errors.preferredContact.message}
          </p>
        )}
      </div>

      <div className="grid gap-3">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          aria-required={preferredContact === "EMAIL"}
          {...form.register("email")}
        />
        {form.formState.errors.email && (
          <p className="text-sm text-red-600">
            {form.formState.errors.email.message}
          </p>
        )}
      </div>

      <div className="grid gap-3">
        <Label htmlFor="phone">Telefono</Label>
        <Input
          id="phone"
          type="tel"
          aria-required={preferredContact !== "EMAIL"}
          {...form.register("phone")}
        />
        {form.formState.errors.phone && (
          <p className="text-sm text-red-600">
            {form.formState.errors.phone.message}
          </p>
        )}
      </div>

      <div className="grid gap-3">
        <Label htmlFor="serviceInterest">Servizio di interesse (opzionale)</Label>
        <Input id="serviceInterest" {...form.register("serviceInterest")} />
      </div>

      <div className="grid gap-3">
        <Label htmlFor="message">Messaggio</Label>
        <Textarea
          id="message"
          rows={5}
          placeholder="Racconta brevemente il motivo della richiesta"
          {...form.register("message")}
        />
        {form.formState.errors.message && (
          <p className="text-sm text-red-600">
            {form.formState.errors.message.message}
          </p>
        )}
      </div>

      <div className="flex items-start gap-3">
        <input
          id="consentPrivacy"
          type="checkbox"
          className="mt-1 h-4 w-4 rounded border-sand-300 text-brand-600 focus:ring-brand-500"
          {...form.register("consentPrivacy")}
        />
        <Label htmlFor="consentPrivacy">
          Ho letto l'informativa privacy e acconsento al trattamento dei dati.
        </Label>
      </div>
      {form.formState.errors.consentPrivacy && (
        <p className="text-sm text-red-600">
          {form.formState.errors.consentPrivacy.message}
        </p>
      )}

      {serverError && <p className="text-sm text-red-600">{serverError}</p>}

      <Button type="submit" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? "Invio in corso..." : "Invia richiesta"}
      </Button>
    </form>
  );
}
