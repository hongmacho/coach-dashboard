"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";

interface Client {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  goal?: string;
  height?: number;
  weight?: number;
  status: string;
  subscriptionPlan?: string;
  subscriptionPrice?: number;
  subscriptionStart?: string;
  subscriptionEnd?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface WorkoutSession {
  id: string;
  workoutDate: string;
  exercises?: string;
  notes?: string;
}

export default function ClientDetailPage() {
  const params = useParams();
  const clientId = params.id as string;
  const [client, setClient] = useState<Client | null>(null);
  const [workoutSessions, setWorkoutSessions] = useState<WorkoutSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchClientData = async () => {
      try {
        setIsLoading(true);
        const clientRes = await fetch(`/api/clients/${clientId}`);
        if (!clientRes.ok) throw new Error("Failed to fetch client");
        const clientData = await clientRes.json();
        setClient(clientData);

        const sessionsRes = await fetch(`/api/clients/${clientId}/workouts`);
        if (sessionsRes.ok) {
          const sessionsData = await sessionsRes.json();
          setWorkoutSessions(sessionsData);
        }

        setError(null);
      } catch (err) {
        setError("클라이언트 정보를 불러올 수 없습니다.");
        console.error("Error fetching client:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchClientData();
  }, [clientId]);

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <p className="text-gray-600">로딩 중...</p>
      </div>
    );
  }

  if (error || !client) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <h3 className="text-red-800 font-medium mb-2">오류 발생</h3>
        <p className="text-red-600 text-sm">{error}</p>
        <Link href="/dashboard/clients" className="text-blue-600 hover:underline mt-4 inline-block">
          고객 목록으로 돌아가기
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <Link href="/dashboard/clients" className="text-blue-600 hover:underline mb-4 inline-block">
          ← 고객 목록
        </Link>
        <h2 className="text-2xl font-bold text-gray-900">{client.name}</h2>
        <p className="text-gray-600">클라이언트 상세 정보</p>
      </div>

      {/* Basic Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">기본 정보</h3>
          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-500">이메일</label>
              <p className="text-gray-900">{client.email || "-"}</p>
            </div>
            <div>
              <label className="text-sm text-gray-500">전화번호</label>
              <p className="text-gray-900">{client.phone || "-"}</p>
            </div>
            <div>
              <label className="text-sm text-gray-500">목표</label>
              <p className="text-gray-900">{client.goal || "-"}</p>
            </div>
            <div>
              <label className="text-sm text-gray-500">상태</label>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  client.status === "active"
                    ? "bg-green-100 text-green-800"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {client.status === "active" ? "활성" : "비활성"}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">신체 정보</h3>
          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-500">키</label>
              <p className="text-gray-900">{client.height ? `${client.height} cm` : "-"}</p>
            </div>
            <div>
              <label className="text-sm text-gray-500">체중</label>
              <p className="text-gray-900">{client.weight ? `${client.weight} kg` : "-"}</p>
            </div>
            <div>
              <label className="text-sm text-gray-500">구독권</label>
              <p className="text-gray-900">{client.subscriptionPlan || "-"}</p>
            </div>
            <div>
              <label className="text-sm text-gray-500">월 결제</label>
              <p className="text-gray-900">
                {client.subscriptionPrice
                  ? new Intl.NumberFormat("ko-KR", { style: "currency", currency: "KRW" }).format(
                      client.subscriptionPrice
                    )
                  : "-"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Period */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">구독 기간</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-500">시작일</label>
            <p className="text-gray-900">{client.subscriptionStart || "-"}</p>
          </div>
          <div>
            <label className="text-sm text-gray-500">종료일</label>
            <p className="text-gray-900">{client.subscriptionEnd || "-"}</p>
          </div>
        </div>
      </div>

      {/* Notes */}
      {client.notes && (
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">특이사항</h3>
          <p className="text-gray-600">{client.notes}</p>
        </div>
      )}

      {/* Workout Sessions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">운동 세션</h3>
        {workoutSessions.length === 0 ? (
          <p className="text-gray-600">운동 세션이 없습니다.</p>
        ) : (
          <div className="space-y-4">
            {workoutSessions.slice(0, 5).map((session) => (
              <div key={session.id} className="border-l-4 border-blue-500 pl-4 py-2">
                <p className="font-medium text-gray-900">{session.workoutDate}</p>
                {session.notes && <p className="text-sm text-gray-600">{session.notes}</p>}
                {session.exercises && (
                  <p className="text-xs text-gray-500">
                    {(() => {
                      try {
                        const exercises = JSON.parse(session.exercises) as Array<{ name: string }>;
                        return exercises.map((e) => e.name).join(", ");
                      } catch {
                        return "-";
                      }
                    })()}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
