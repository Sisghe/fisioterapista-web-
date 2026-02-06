"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { isEmailAllowed } from "@/lib/admin";
import { assertSameOrigin } from "@/lib/security";
import { captureException } from "@/lib/observability";
import { logInfo } from "@/lib/logger";

const statusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["NEW", "CONTACTED", "CLOSED"])
});

const noteSchema = z.object({
  id: z.string().uuid(),
  note: z.string().min(2, "Nota troppo breve")
});

async function requireAdmin() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email || !isEmailAllowed(email)) {
    throw new Error("Unauthorized");
  }
  return session;
}

export async function updateRequestStatus(formData: FormData) {
  try {
    assertSameOrigin();
    const session = await requireAdmin();
    const parsed = statusSchema.parse({
      id: formData.get("id"),
      status: formData.get("status")
    });

    const previous = await prisma.appointmentRequest.findUnique({
      where: { id: parsed.id }
    });

    if (!previous) {
      throw new Error("Not found");
    }

    await prisma.appointmentRequest.update({
      where: { id: parsed.id },
      data: { status: parsed.status }
    });

    await prisma.auditLog.create({
      data: {
        actorAdminId: session.user.id,
        entityType: "APPOINTMENT_REQUEST",
        entityId: parsed.id,
        action: "STATUS_CHANGE",
        meta: { from: previous.status, to: parsed.status }
      }
    });

    logInfo("admin_status_change", {
      id: parsed.id,
      from: previous.status,
      to: parsed.status
    });

    revalidatePath("/admin/richieste");
    revalidatePath(`/admin/richieste/${parsed.id}`);
  } catch (error) {
    captureException(error, { action: "updateRequestStatus" });
    throw error;
  }
}

export async function addRequestNote(formData: FormData) {
  try {
    assertSameOrigin();
    const session = await requireAdmin();
    const parsed = noteSchema.parse({
      id: formData.get("id"),
      note: formData.get("note")
    });

    const note = await prisma.requestNote.create({
      data: {
        requestId: parsed.id,
        adminId: session.user.id,
        note: parsed.note
      }
    });

    await prisma.auditLog.create({
      data: {
        actorAdminId: session.user.id,
        entityType: "APPOINTMENT_REQUEST",
        entityId: parsed.id,
        action: "NOTE_ADDED",
        meta: { noteId: note.id }
      }
    });

    logInfo("admin_note_added", { id: parsed.id, noteId: note.id });

    revalidatePath(`/admin/richieste/${parsed.id}`);
  } catch (error) {
    captureException(error, { action: "addRequestNote" });
    throw error;
  }
}
