import { db } from "./index";
import { users, clients, workoutSessions, invoices, classes, clientPortfolio } from "./schema";
import { v4 as uuid } from "crypto";

const crypto = require("crypto");

function generateUuid() {
  return crypto.randomUUID();
}

export async function seed() {
  try {
    // Create test user (coach)
    const userId = generateUuid();
    const existingUser = await db.select().from(users).where(({ id }) => id === userId);

    if (existingUser.length === 0) {
      await db.insert(users).values({
        id: userId,
        email: "coach@example.com",
        name: "김코치",
        passwordHash: "hashed_password_123",
        avatarUrl: null,
        subscriptionStatus: "active",
        createdAt: new Date(),
      });

      // Create test clients
      const clientIds: string[] = [];
      for (let i = 0; i < 5; i++) {
        const clientId = generateUuid();
        clientIds.push(clientId);
        await db.insert(clients).values({
          id: clientId,
          userId,
          name: `클라이언트 ${i + 1}`,
          email: `client${i + 1}@example.com`,
          phone: `010-${1000 + i}-${1000 + i}`,
          goal: i % 2 === 0 ? "체중감량" : "근력향상",
          height: 170 + i,
          weight: 70 + i * 2,
          status: i < 4 ? "active" : "inactive",
          subscriptionPlan: i % 3 === 0 ? "monthly" : i % 3 === 1 ? "quarterly" : "yearly",
          subscriptionPrice: i % 3 === 0 ? 100000 : i % 3 === 1 ? 250000 : 900000,
          subscriptionStart: new Date(2024, 0, 1).toISOString().split("T")[0],
          subscriptionEnd: new Date(2025, 0, 1).toISOString().split("T")[0],
          notes: `특이사항: ${i}번 클라이언트`,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }

      // Create test workout sessions
      for (const clientId of clientIds) {
        for (let j = 0; j < 3; j++) {
          const workoutDate = new Date();
          workoutDate.setDate(workoutDate.getDate() - j * 3);
          await db.insert(workoutSessions).values({
            id: generateUuid(),
            clientId,
            workoutDate: workoutDate.toISOString().split("T")[0],
            exercises: JSON.stringify([
              { name: "스쿼트", sets: 3, reps: 10, weight: 80 },
              { name: "벤치프레스", sets: 3, reps: 8, weight: 70 },
              { name: "데드리프트", sets: 2, reps: 5, weight: 100 },
            ]),
            notes: `운동 세션 ${j + 1}`,
            createdAt: new Date(),
            updatedAt: new Date(),
          });
        }
      }

      // Create test invoices
      for (const clientId of clientIds.slice(0, 3)) {
        for (let k = 0; k < 2; k++) {
          const dueDate = new Date();
          dueDate.setMonth(dueDate.getMonth() + k);
          await db.insert(invoices).values({
            id: generateUuid(),
            clientId,
            amount: 150000,
            dueDate: dueDate.toISOString().split("T")[0],
            paidAt: k === 0 ? new Date().toISOString().split("T")[0] : null,
            status: k === 0 ? "paid" : "unpaid",
            createdAt: new Date(),
          });
        }
      }

      // Create test classes
      for (let m = 0; m < 3; m++) {
        const classDate = new Date();
        classDate.setDate(classDate.getDate() + m + 1);
        classDate.setHours(10 + m);
        await db.insert(classes).values({
          id: generateUuid(),
          userId,
          title: `그룹 피트니스 클래스 ${m + 1}`,
          scheduledAt: classDate,
          zoomLink: `https://zoom.us/j/${100000 + m}`,
          capacity: 10 + m * 5,
          description: `주간 그룹 피트니스 클래스 ${m + 1}`,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }

      console.log("✓ Seed data created successfully");
    }
  } catch (error) {
    console.error("❌ Seed data creation failed:", error);
    throw error;
  }
}
