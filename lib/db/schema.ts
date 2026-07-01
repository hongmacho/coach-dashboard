import {
  sqliteTable,
  text,
  integer,
  real,
  blob,
  primaryKey,
} from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";

// Users (코치)
export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  avatarUrl: text("avatar_url"),
  subscriptionStatus: text("subscription_status").default("trial"), // 'trial' | 'active' | 'cancelled'
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});

// Clients (고객)
export const clients = sqliteTable("clients", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, {
    onDelete: "cascade",
  }),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  goal: text("goal"),
  height: real("height"), // cm
  weight: real("weight"), // kg
  status: text("status").default("active"), // 'active' | 'inactive'
  subscriptionPlan: text("subscription_plan"), // 'monthly' | 'quarterly' | 'yearly'
  subscriptionPrice: integer("subscription_price"), // ₩
  subscriptionStart: text("subscription_start"), // ISO date
  subscriptionEnd: text("subscription_end"), // ISO date
  notes: text("notes"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});

// Workout Sessions
export const workoutSessions = sqliteTable("workout_sessions", {
  id: text("id").primaryKey(),
  clientId: text("client_id").notNull().references(() => clients.id, {
    onDelete: "cascade",
  }),
  workoutDate: text("workout_date").notNull(), // ISO date
  exercises: text("exercises"), // JSON string
  notes: text("notes"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});

// Client Portfolio (Before/After)
export const clientPortfolio = sqliteTable("client_portfolio", {
  id: text("id").primaryKey(),
  clientId: text("client_id").notNull().references(() => clients.id, {
    onDelete: "cascade",
  }),
  imageUrl: text("image_url").notNull(),
  category: text("category"), // 'before' | 'after' | 'progress'
  takenAt: text("taken_at"), // ISO date
  notes: text("notes"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});

// Invoices
export const invoices = sqliteTable("invoices", {
  id: text("id").primaryKey(),
  clientId: text("client_id").notNull().references(() => clients.id, {
    onDelete: "cascade",
  }),
  amount: integer("amount").notNull(), // ₩
  dueDate: text("due_date"), // ISO date
  paidAt: text("paid_at"), // ISO date
  status: text("status").default("unpaid"), // 'unpaid' | 'paid'
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});

// Classes (온라인 클래스)
export const classes = sqliteTable("classes", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id, {
    onDelete: "cascade",
  }),
  title: text("title").notNull(),
  scheduledAt: integer("scheduled_at", { mode: "timestamp" }),
  zoomLink: text("zoom_link"),
  capacity: integer("capacity"),
  description: text("description"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});

// Class Attendance
export const classAttendance = sqliteTable("class_attendance", {
  id: text("id").primaryKey(),
  classId: text("class_id").notNull().references(() => classes.id, {
    onDelete: "cascade",
  }),
  clientId: text("client_id").notNull().references(() => clients.id, {
    onDelete: "cascade",
  }),
  attended: integer("attended", { mode: "boolean" }).default(false),
  feedback: text("feedback"),
  rating: integer("rating"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  clients: many(clients),
  classes: many(classes),
}));

export const clientsRelations = relations(clients, ({ one, many }) => ({
  user: one(users, { fields: [clients.userId], references: [users.id] }),
  workoutSessions: many(workoutSessions),
  portfolio: many(clientPortfolio),
  invoices: many(invoices),
  classAttendance: many(classAttendance),
}));

export const workoutSessionsRelations = relations(
  workoutSessions,
  ({ one }) => ({
    client: one(clients, {
      fields: [workoutSessions.clientId],
      references: [clients.id],
    }),
  })
);

export const clientPortfolioRelations = relations(
  clientPortfolio,
  ({ one }) => ({
    client: one(clients, {
      fields: [clientPortfolio.clientId],
      references: [clients.id],
    }),
  })
);

export const invoicesRelations = relations(invoices, ({ one }) => ({
  client: one(clients, {
    fields: [invoices.clientId],
    references: [clients.id],
  }),
}));

export const classesRelations = relations(classes, ({ one, many }) => ({
  user: one(users, { fields: [classes.userId], references: [users.id] }),
  attendance: many(classAttendance),
}));

export const classAttendanceRelations = relations(
  classAttendance,
  ({ one }) => ({
    class: one(classes, {
      fields: [classAttendance.classId],
      references: [classes.id],
    }),
    client: one(clients, {
      fields: [classAttendance.clientId],
      references: [clients.id],
    }),
  })
);
