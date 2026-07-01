import { db } from "@/lib/db";
import { clientPortfolio } from "@/lib/db/schema";
import { PortfolioImage } from "@/lib/types";
import { eq, and } from "drizzle-orm";
import { randomUUID } from "crypto";

export class PortfolioRepository {
  async create(clientId: string, data: Omit<PortfolioImage, "id" | "clientId" | "createdAt">): Promise<PortfolioImage> {
    const id = randomUUID();
    const now = new Date();

    await db.insert(clientPortfolio).values({
      id,
      clientId,
      imageUrl: data.imageUrl,
      category: data.category,
      takenAt: data.takenAt,
      notes: data.notes,
      createdAt: now,
    });

    return {
      id,
      clientId,
      ...data,
      createdAt: now,
    };
  }

  async findById(clientId: string, portfolioId: string): Promise<PortfolioImage | null> {
    const result = await db.query.clientPortfolio.findFirst({
      where: and(eq(clientPortfolio.id, portfolioId), eq(clientPortfolio.clientId, clientId)),
    });
    return result || null;
  }

  async findByClientId(clientId: string): Promise<PortfolioImage[]> {
    return db.query.clientPortfolio.findMany({
      where: eq(clientPortfolio.clientId, clientId),
      orderBy: (portfolio, { desc }) => [desc(portfolio.createdAt)],
    });
  }

  async findByClientIdAndCategory(clientId: string, category: "before" | "after" | "progress"): Promise<PortfolioImage[]> {
    return db.query.clientPortfolio.findMany({
      where: and(eq(clientPortfolio.clientId, clientId), eq(clientPortfolio.category, category)),
      orderBy: (portfolio, { desc }) => [desc(portfolio.createdAt)],
    });
  }

  async delete(clientId: string, portfolioId: string): Promise<boolean> {
    await db
      .delete(clientPortfolio)
      .where(and(eq(clientPortfolio.id, portfolioId), eq(clientPortfolio.clientId, clientId)));
    return true;
  }
}

export const portfolioRepository = new PortfolioRepository();
