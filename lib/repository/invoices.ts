import { db } from "@/lib/db";
import { invoices } from "@/lib/db/schema";
import { Invoice } from "@/lib/types";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";

export class InvoiceRepository {
  async create(clientId: string, data: Omit<Invoice, "id" | "createdAt">): Promise<Invoice> {
    const id = randomUUID();
    const now = new Date();

    await db.insert(invoices).values({
      id,
      clientId,
      amount: data.amount,
      dueDate: data.dueDate,
      paidAt: data.paidAt,
      status: data.status,
      createdAt: now,
    });

    return {
      id,
      clientId,
      ...data,
      createdAt: now,
    };
  }

  async findById(clientId: string, invoiceId: string): Promise<Invoice | null> {
    const result = await db.query.invoices.findFirst({
      where: (inv, { eq, and }) => and(eq(inv.id, invoiceId), eq(inv.clientId, clientId)),
    });
    return result || null;
  }

  async findByClientId(clientId: string): Promise<Invoice[]> {
    return db.query.invoices.findMany({
      where: (inv, { eq }) => eq(inv.clientId, clientId),
      orderBy: (inv, { desc }) => [desc(inv.createdAt)],
    });
  }

  async findUnpaid(clientId: string): Promise<Invoice[]> {
    return db.query.invoices.findMany({
      where: (inv, { eq, and }) => and(eq(inv.clientId, clientId), eq(inv.status, "unpaid")),
    });
  }

  async update(clientId: string, invoiceId: string, data: Partial<Omit<Invoice, "id" | "clientId" | "createdAt">>): Promise<Invoice | null> {
    const existing = await this.findById(clientId, invoiceId);
    if (!existing) return null;

    const updateData: Record<string, unknown> = {};
    if (data.amount !== undefined) updateData.amount = data.amount;
    if (data.dueDate !== undefined) updateData.dueDate = data.dueDate;
    if (data.paidAt !== undefined) updateData.paidAt = data.paidAt;
    if (data.status !== undefined) updateData.status = data.status;

    const result = await db
      .update(invoices)
      .set(updateData)
      .where((inv, { eq, and }) => and(eq(inv.id, invoiceId), eq(inv.clientId, clientId)))
      .returning();

    return result[0] || null;
  }

  async delete(clientId: string, invoiceId: string): Promise<boolean> {
    await db
      .delete(invoices)
      .where((inv, { eq, and }) => and(eq(inv.id, invoiceId), eq(inv.clientId, clientId)));
    return true;
  }
}

export const invoiceRepository = new InvoiceRepository();
