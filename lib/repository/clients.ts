import { db } from "@/lib/db";
import { clients } from "@/lib/db/schema";
import { Client } from "@/lib/types";
import { eq, and, sql } from "drizzle-orm";
import { randomUUID } from "crypto";

export class ClientRepository {
  async create(userId: string, clientData: Omit<Client, "id" | "userId" | "createdAt" | "updatedAt">): Promise<Client> {
    const now = new Date();
    const id = randomUUID();

    await db.insert(clients).values({
      id,
      userId,
      name: clientData.name,
      email: clientData.email,
      phone: clientData.phone,
      goal: clientData.goal,
      height: clientData.height,
      weight: clientData.weight,
      status: clientData.status,
      subscriptionPlan: clientData.subscriptionPlan,
      subscriptionPrice: clientData.subscriptionPrice,
      subscriptionStart: clientData.subscriptionStart,
      subscriptionEnd: clientData.subscriptionEnd,
      notes: clientData.notes,
      createdAt: now,
      updatedAt: now,
    });

    return {
      id,
      userId,
      ...clientData,
      createdAt: now,
      updatedAt: now,
    };
  }

  async findById(userId: string, clientId: string): Promise<Client | null> {
    const result = await db.query.clients.findFirst({
      where: and(eq(clients.id, clientId), eq(clients.userId, userId)),
    });
    return result || null;
  }

  async findAll(userId: string, status?: "active" | "inactive"): Promise<Client[]> {
    const query = status
      ? db.query.clients.findMany({
          where: and(eq(clients.userId, userId), eq(clients.status, status)),
          orderBy: (clients, { desc }) => [desc(clients.createdAt)],
        })
      : db.query.clients.findMany({
          where: eq(clients.userId, userId),
          orderBy: (clients, { desc }) => [desc(clients.createdAt)],
        });

    return query;
  }

  async update(userId: string, clientId: string, data: Partial<Omit<Client, "id" | "userId" | "createdAt" | "updatedAt">>): Promise<Client | null> {
    const existing = await this.findById(userId, clientId);
    if (!existing) return null;

    const updated = await db
      .update(clients)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(and(eq(clients.id, clientId), eq(clients.userId, userId)))
      .returning();

    return updated[0] || null;
  }

  async delete(userId: string, clientId: string): Promise<boolean> {
    const result = await db
      .delete(clients)
      .where(and(eq(clients.id, clientId), eq(clients.userId, userId)));

    return true;
  }

  async search(userId: string, query: string): Promise<Client[]> {
    return db.query.clients.findMany({
      where: and(
        eq(clients.userId, userId),
        sql`(name LIKE ${`%${query}%`} OR email LIKE ${`%${query}%`} OR phone LIKE ${`%${query}%`})`
      ),
    });
  }
}

export const clientRepository = new ClientRepository();
