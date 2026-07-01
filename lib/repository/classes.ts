import { db } from "@/lib/db";
import { classes } from "@/lib/db/schema";
import { Class } from "@/lib/types";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";

export class ClassRepository {
  async create(userId: string, data: Omit<Class, "id" | "createdAt" | "updatedAt">): Promise<Class> {
    const id = randomUUID();
    const now = new Date();

    await db.insert(classes).values({
      id,
      userId,
      title: data.title,
      scheduledAt: data.scheduledAt,
      zoomLink: data.zoomLink,
      capacity: data.capacity,
      description: data.description,
      createdAt: now,
      updatedAt: now,
    });

    return {
      id,
      userId,
      ...data,
      createdAt: now,
      updatedAt: now,
    };
  }

  async findById(userId: string, classId: string): Promise<Class | null> {
    const result = await db.query.classes.findFirst({
      where: (cls, { eq, and }) => and(eq(cls.id, classId), eq(cls.userId, userId)),
    });
    return result || null;
  }

  async findByUserId(userId: string): Promise<Class[]> {
    return db.query.classes.findMany({
      where: (cls, { eq }) => eq(cls.userId, userId),
      orderBy: (cls, { desc }) => [desc(cls.scheduledAt)],
    });
  }

  async findAll(userId: string): Promise<Class[]> {
    return this.findByUserId(userId);
  }

  async findUpcoming(userId: string): Promise<Class[]> {
    const now = new Date();
    return db.query.classes.findMany({
      where: (cls, { eq, and, gt }) => and(eq(cls.userId, userId), gt(cls.scheduledAt, now)),
      orderBy: (cls, { asc }) => [asc(cls.scheduledAt)],
    });
  }

  async update(userId: string, classId: string, data: Partial<Omit<Class, "id" | "userId" | "createdAt" | "updatedAt">>): Promise<Class | null> {
    const existing = await this.findById(userId, classId);
    if (!existing) return null;

    const updateData: Record<string, unknown> = { updatedAt: new Date() };
    if (data.title !== undefined) updateData.title = data.title;
    if (data.scheduledAt !== undefined) updateData.scheduledAt = data.scheduledAt;
    if (data.zoomLink !== undefined) updateData.zoomLink = data.zoomLink;
    if (data.capacity !== undefined) updateData.capacity = data.capacity;
    if (data.description !== undefined) updateData.description = data.description;

    const result = await db
      .update(classes)
      .set(updateData)
      .where((cls, { eq, and }) => and(eq(cls.id, classId), eq(cls.userId, userId)))
      .returning();

    return result[0] || null;
  }

  async delete(userId: string, classId: string): Promise<boolean> {
    await db
      .delete(classes)
      .where((cls, { eq, and }) => and(eq(cls.id, classId), eq(cls.userId, userId)));
    return true;
  }
}

export const classRepository = new ClassRepository();
