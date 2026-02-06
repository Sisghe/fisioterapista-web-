import { Resend } from "resend";
import type { AppointmentRequest } from "@prisma/client";
import { logError, logInfo } from "@/lib/logger";
import { siteConfig } from "@/lib/site";

export type SendEmailParams = {
  to: string;
  subject: string;
  html: string;
  text?: string;
};

interface EmailProvider {
  send: (params: SendEmailParams) => Promise<void>;
}

class ResendProvider implements EmailProvider {
  private client: Resend;
  private from: string;

  constructor(apiKey: string, from: string) {
    this.client = new Resend(apiKey);
    this.from = from;
  }

  async send(params: SendEmailParams) {
    await this.client.emails.send({
      from: this.from,
      to: params.to,
      subject: params.subject,
      html: params.html,
      text: params.text
    });
  }
}

class ConsoleProvider implements EmailProvider {
  async send(params: SendEmailParams) {
    logInfo("email_mock", {
      to: params.to,
      subject: params.subject
    });
  }
}

let provider: EmailProvider | null = null;

function getProvider() {
  if (provider) {
    return provider;
  }
  const mode = process.env.EMAIL_MODE;
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;

  if (mode === "mock" || !apiKey || !from) {
    provider = new ConsoleProvider();
    return provider;
  }

  provider = new ResendProvider(apiKey, from);
  return provider;
}

export async function sendEmail(params: SendEmailParams) {
  const emailProvider = getProvider();
  await emailProvider.send(params);
}

export async function sendAdminNotification(request: AppointmentRequest) {
  const to = process.env.ADMIN_NOTIFY_EMAIL || process.env.EMAIL_FROM;
  if (!to) {
    logError("email_missing_admin", {
      reason: "ADMIN_NOTIFY_EMAIL not configured"
    });
    return;
  }

  const subject = `Nuova richiesta appuntamento - ${request.fullName}`;
  const html = `
    <p>Hai ricevuto una nuova richiesta dal sito.</p>
    <ul>
      <li><strong>Nome:</strong> ${request.fullName}</li>
      <li><strong>Contatto preferito:</strong> ${request.preferredContact}</li>
      <li><strong>Email:</strong> ${request.email ?? "-"}</li>
      <li><strong>Telefono:</strong> ${request.phone ?? "-"}</li>
      <li><strong>Servizio:</strong> ${request.serviceInterest ?? "-"}</li>
    </ul>
    <p><strong>Messaggio:</strong></p>
    <p>${request.message}</p>
  `;

  await sendEmail({
    to,
    subject,
    html,
    text: `Nuova richiesta: ${request.fullName}`
  });
}

export async function sendUserConfirmation(request: AppointmentRequest) {
  if (!request.email) {
    return;
  }
  const subject = "Abbiamo ricevuto la tua richiesta";
  const html = `
    <p>Ciao ${request.fullName},</p>
    <p>grazie per averci contattato. Risponderemo entro 24-48 ore lavorative.</p>
    <p>Studio ${siteConfig.name}</p>
  `;

  await sendEmail({
    to: request.email,
    subject,
    html,
    text: "Grazie per la tua richiesta. Risponderemo presto."
  });
}

export async function sendMagicLinkEmail(params: { to: string; url: string }) {
  const subject = "Accedi all'area admin";
  const html = `
    <p>Per accedere all'area admin, clicca sul link seguente:</p>
    <p><a href="${params.url}">${params.url}</a></p>
    <p>Se non hai richiesto l'accesso, ignora questa email.</p>
  `;

  await sendEmail({
    to: params.to,
    subject,
    html,
    text: `Accedi: ${params.url}`
  });
}
