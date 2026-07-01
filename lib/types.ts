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
  email: string | null;
  phone: string | null;
  goal: string | null;
  height: number | null;
  weight: number | null;
  status: string | null;
  subscriptionPlan: string | null;
  subscriptionPrice: number | null;
  subscriptionStart: string | null;
  subscriptionEnd: string | null;
  notes: string | null;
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
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface PortfolioImage {
  id: string;
  clientId: string;
  imageUrl: string;
  category: string | null;
  takenAt: string | null;
  notes: string | null;
  createdAt: Date;
}

export interface Invoice {
  id: string;
  clientId: string;
  amount: number;
  dueDate: string | null;
  paidAt: string | null;
  status: string | null;
  createdAt: Date;
}

export interface Class {
  id: string;
  userId: string;
  title: string;
  scheduledAt: Date | null;
  zoomLink: string | null;
  capacity: number | null;
  description: string | null;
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
