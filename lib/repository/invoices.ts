import { db } from "@/lib/db";
import { invoices } from "@/lib/db/schema";
import { Invoice } from "@/lib/types";
import { eq, and } from "drizzle-orm";
import { randomUUID } from "crypto";

export class InvoiceRepository {
  async create(clientId: string, data: Omit<Invoice, "id" | "clientId" | "createdAt">): Promise<Invoice> {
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
      where: and(eq(invoices.id, invoiceId), eq(invoices.clientId, clientId)),
    });
    return result || null;
  }

  async findByClientId(clientId: string): Promise<Invoice[]> {
    return db.query.invoices.findMany({
      where: eq(invoices.clientId, clientId),
      orderBy: (inv, { desc }) => [desc(inv.createdAt)],
    });
  }

  async findUnpaid(clientId: string): Promise<Invoice[]> {
    return db.query.invoices.findMany({
      where: and(eq(invoices.clientId, clientId), eq(invoices.status, "unpaid")),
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
      .where(and(eq(invoices.id, invoiceId), eq(invoices.clientId, clientId)))
      .returning();

    return result[0] || null;
  }

  async delete(clientId: string, invoiceId: string): Promise<boolean> {
    await db
      .delete(invoices)
      .where(and(eq(invoices.id, invoiceId), eq(invoices.clientId, clientId)));
    return true;
  }

  async findAll(): Promise<Invoice[]> {
    return db.query.invoices.findMany({
      orderBy: (inv, { desc }) => [desc(inv.createdAt)],
    });
  }

  async findByStatus(status: "paid" | "unpaid"): Promise<Invoice[]> {
    return db.query.invoices.findMany({
      where: eq(invoices.status, status),
      orderBy: (inv, { desc }) => [desc(inv.createdAt)],
    });
  }
}

export const invoiceRepository = new InvoiceRepository();
