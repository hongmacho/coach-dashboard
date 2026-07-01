"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Client {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  goal?: string;
  status: string;
  subscriptionPlan?: string;
  subscriptionPrice?: number;
  createdAt: Date;
  updatedAt: Date;
}

const DEFAULT_USER_ID = "default-user-id";

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`/api/clients?status=${statusFilter === "all" ? "" : statusFilter}`);
        if (!response.ok) throw new Error("Failed to fetch clients");
        const data = await response.json();
        setClients(data);
        setError(null);
      } catch (err) {
        setError("클라이언트 데이터를 불러올 수 없습니다.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchClients();
  }, [statusFilter]);

  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.phone?.includes(searchQuery)
  );

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">고객 관리</h2>
            <p className="text-gray-600">모든 고객을 관리하세요</p>
          </div>
          <Link
            href="/dashboard/clients/new"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            + 고객 추가
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 bg-white rounded-lg shadow p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="이름, 이메일, 전화번호로 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as "all" | "active" | "inactive")}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">모든 상태</option>
            <option value="active">활성</option>
            <option value="inactive">비활성</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {isLoading ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-gray-600">로딩 중...</p>
        </div>
      ) : filteredClients.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-gray-600 mb-4">고객이 없습니다.</p>
          <Link
            href="/dashboard/clients/new"
            className="text-blue-600 hover:underline"
          >
            첫 번째 고객을 추가하세요
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
                    이름
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
                    이메일
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
                    전화번호
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
                    목표
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
                    상태
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
                    구독권
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
                    작업
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredClients.map((client) => (
                  <tr key={client.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {client.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {client.email || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {client.phone || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {client.goal || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          client.status === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {client.status === "active" ? "활성" : "비활성"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {client.subscriptionPlan || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <Link
                        href={`/dashboard/clients/${client.id}`}
                        className="text-blue-600 hover:underline"
                      >
                        상세보기
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
