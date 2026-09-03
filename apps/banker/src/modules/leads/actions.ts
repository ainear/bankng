"use server";

import { prisma } from "@bankng/db";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireBankerSession } from "@/modules/auth/server/session";

export async function updateBankerLeadStatusAction(formData: FormData) {
  const session = await requireBankerSession();
  const bankerUser = session.user;

  const id = String(formData.get("id"));
  const nextStatus = String(formData.get("status"));
  const note = String(formData.get("note") ?? "").trim();

  const existingLead = await prisma.lead.findFirst({
    where: {
      id,
      assignedToId: bankerUser.id
    },
    select: {
      id: true,
      status: true
    }
  });

  if (!existingLead) {
    throw new Error("Lead not assigned to banker");
  }

  await prisma.$transaction(async (tx) => {
    await tx.lead.update({
      where: { id },
      data: {
        status: nextStatus,
        message: note || undefined
      }
    });

    await tx.leadStatusHistory.create({
      data: {
        leadId: id,
        actorId: bankerUser.id,
        fromStatus: existingLead.status,
        toStatus: nextStatus,
        note: note || null
      }
    });
  });

  revalidatePath("/leads");
  redirect("/leads?feedback=lead_updated");
}

export async function claimBankerLeadAction(formData: FormData) {
  const session = await requireBankerSession();
  const bankerUser = session.user;

  const id = String(formData.get("id"));

  const existingLead = await prisma.lead.findFirst({
    where: {
      id,
      assignedToId: null
    },
    select: {
      id: true,
      status: true
    }
  });

  if (!existingLead) {
    throw new Error("Lead is already assigned or not found");
  }

  await prisma.$transaction(async (tx) => {
    await tx.lead.update({
      where: { id },
      data: {
        assignedToId: bankerUser.id,
        status: "new"
      }
    });

    await tx.leadStatusHistory.create({
      data: {
        leadId: id,
        actorId: bankerUser.id,
        fromStatus: existingLead.status,
        toStatus: "new",
        note: "Nhân viên tư vấn chủ động nhận lead từ sàn"
      }
    });
  });

  revalidatePath("/leads");
  redirect("/leads?feedback=lead_claimed");
}
