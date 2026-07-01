import { db } from "@/lib/db";
import { workoutSessions } from "@/lib/db/schema";
import { WorkoutSession, Exercise } from "@/lib/types";
import { eq, and } from "drizzle-orm";
import { randomUUID } from "crypto";

export class WorkoutRepository {
  async create(clientId: string, data: Omit<WorkoutSession, "id" | "clientId" | "createdAt" | "updatedAt">): Promise<WorkoutSession> {
    const now = new Date();
    const id = randomUUID();

    await db.insert(workoutSessions).values({
      id,
      clientId,
      workoutDate: data.workoutDate,
      exercises: JSON.stringify(data.exercises),
      notes: data.notes,
      createdAt: now,
      updatedAt: now,
    });

    return {
      id,
      clientId,
      ...data,
      createdAt: now,
      updatedAt: now,
    };
  }

  async findById(clientId: string, workoutId: string): Promise<WorkoutSession | null> {
    const result = await db.query.workoutSessions.findFirst({
      where: and(eq(workoutSessions.id, workoutId), eq(workoutSessions.clientId, clientId)),
    });

    if (!result) return null;

    return {
      ...result,
      exercises: JSON.parse(result.exercises || "[]") as Exercise[],
    };
  }

  async findByClientId(clientId: string): Promise<WorkoutSession[]> {
    const results = await db.query.workoutSessions.findMany({
      where: eq(workoutSessions.clientId, clientId),
      orderBy: (sessions, { desc }) => [desc(sessions.workoutDate)],
    });

    return results.map((r) => ({
      ...r,
      exercises: JSON.parse(r.exercises || "[]") as Exercise[],
    }));
  }

  async update(clientId: string, workoutId: string, data: Partial<Omit<WorkoutSession, "id" | "clientId" | "createdAt" | "updatedAt">>): Promise<WorkoutSession | null> {
    const existing = await this.findById(clientId, workoutId);
    if (!existing) return null;

    const updateData: Record<string, unknown> = { updatedAt: new Date() };
    if (data.workoutDate !== undefined) updateData.workoutDate = data.workoutDate;
    if (data.exercises !== undefined) updateData.exercises = JSON.stringify(data.exercises);
    if (data.notes !== undefined) updateData.notes = data.notes;

    const result = await db
      .update(workoutSessions)
      .set(updateData)
      .where(and(eq(workoutSessions.id, workoutId), eq(workoutSessions.clientId, clientId)))
      .returning();

    if (!result[0]) return null;

    return {
      ...result[0],
      exercises: JSON.parse(result[0].exercises || "[]") as Exercise[],
    };
  }

  async delete(clientId: string, workoutId: string): Promise<boolean> {
    await db
      .delete(workoutSessions)
      .where(and(eq(workoutSessions.id, workoutId), eq(workoutSessions.clientId, clientId)));
    return true;
  }
}

export const workoutRepository = new WorkoutRepository();
