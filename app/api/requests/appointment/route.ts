import { NextResponse, type NextRequest } from "next/server";
import { appointmentRequestSchema } from "@/lib/validation";
import { prisma } from "@/lib/db";
import { getClientIp, hashIp } from "@/lib/security";
import { rateLimit } from "@/lib/rate-limit";
import { sendAdminNotification, sendUserConfirmation } from "@/lib/email";
import { captureException } from "@/lib/observability";
import { logError, logInfo } from "@/lib/logger";

export async function POST(request: NextRequest) {
  const ip = getClientIp(request.headers);
  const ipHash = hashIp(ip);
  const userAgent = request.headers.get("user-agent") ?? undefined;

  const limit = await rateLimit(`appointment:${ipHash}`, 5, 60 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Troppe richieste, riprova piu' tardi." },
      { status: 429 }
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Dati non validi" }, { status: 400 });
  }

  const parsed = appointmentRequestSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dati non validi" }, { status: 400 });
  }

  try {
    const created = await prisma.appointmentRequest.create({
      data: {
        fullName: parsed.data.fullName,
        preferredContact: parsed.data.preferredContact,
        email: parsed.data.email,
        phone: parsed.data.phone,
        serviceInterest: parsed.data.serviceInterest,
        message: parsed.data.message,
        consentPrivacy: parsed.data.consentPrivacy,
        ipHash,
        userAgent,
        source: "WEBSITE",
        status: "NEW"
      }
    });

    logInfo("appointment_created", { id: created.id });

    try {
      await sendAdminNotification(created);
    } catch (error) {
      logError("email_admin_failed", { id: created.id });
      captureException(error, { scope: "sendAdminNotification" });
    }

    try {
      await sendUserConfirmation(created);
    } catch (error) {
      logError("email_user_failed", { id: created.id });
      captureException(error, { scope: "sendUserConfirmation" });
    }

    return NextResponse.json({ id: created.id }, { status: 201 });
  } catch (error) {
    logError("appointment_create_failed");
    captureException(error, { scope: "createAppointment" });
    return NextResponse.json(
      { error: "Errore interno. Riprova piu' tardi." },
      { status: 500 }
    );
  }
}
