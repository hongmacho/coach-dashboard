export interface User {
  id: string;
  email: string;
  name: string;
  passwordHash?: string;
  avatarUrl?: string;
  subscriptionStatus: "trial" | "active" | "cancelled";
  createdAt: Date;
}

export interface Client {
  id: string;
  userId: string;
  name: string;
  email?: string;
  phone?: string;
  goal?: string;
  height?: number;
  weight?: number;
  status: "active" | "inactive";
  subscriptionPlan?: "monthly" | "quarterly" | "yearly";
  subscriptionPrice?: number;
  subscriptionStart?: string;
  subscriptionEnd?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Exercise {
  name: string;
  sets: number;
  reps: number;
  weight?: number;
  notes?: string;
}

export interface WorkoutSession {
  id: string;
  clientId: string;
  workoutDate: string;
  exercises: Exercise[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PortfolioImage {
  id: string;
  clientId: string;
  imageUrl: string;
  category: "before" | "after" | "progress";
  takenAt?: string;
  notes?: string;
  createdAt: Date;
}

export interface Invoice {
  id: string;
  clientId: string;
  amount: number;
  dueDate?: string;
  paidAt?: string;
  status: "unpaid" | "paid";
  createdAt: Date;
}

export interface Class {
  id: string;
  userId: string;
  title: string;
  scheduledAt?: Date;
  zoomLink?: string;
  capacity?: number;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ClassAttendance {
  id: string;
  classId: string;
  clientId: string;
  attended: boolean;
  feedback?: string;
  rating?: number;
  createdAt: Date;
}

export interface DashboardStats {
  totalClients: number;
  activeClients: number;
  monthlyRevenue: number;
  renewalRate: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface SessionUser {
  id: string;
  email: string;
  name: string;
}
