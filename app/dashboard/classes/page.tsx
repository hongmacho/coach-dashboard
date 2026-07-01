"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Class {
  id: string;
  title: string;
  scheduledAt: string;
  zoomLink?: string;
  capacity?: number;
  description?: string;
  createdAt: Date;
}

const DEFAULT_USER_ID = "default-user-id";

export default function ClassesPage() {
  const [classes, setClasses] = useState<Class[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("/api/classes");
        if (!response.ok) throw new Error("Failed to fetch classes");
        const data = await response.json();
        setClasses(data);
        setError(null);
      } catch (err) {
        setError("클래스를 불러올 수 없습니다.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchClasses();
  }, []);

  const filteredClasses = classes.filter(
    (cls) =>
      cls.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedClasses = [...filteredClasses].sort(
    (a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime()
  );

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">클래스 관리</h2>
            <p className="text-gray-600">온라인 클래스를 관리하세요</p>
          </div>
          <Link
            href="/dashboard/classes/new"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            + 클래스 추가
          </Link>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="클래스 제목이나 설명으로 검색..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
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
      ) : sortedClasses.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-gray-600 mb-4">클래스가 없습니다.</p>
          <Link
            href="/dashboard/classes/new"
            className="text-blue-600 hover:underline"
          >
            첫 번째 클래스를 추가하세요
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedClasses.map((cls) => {
            const scheduledDate = new Date(cls.scheduledAt);
            const isUpcoming = scheduledDate > new Date();

            return (
              <div
                key={cls.id}
                className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {cls.title}
                  </h3>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      isUpcoming
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {isUpcoming ? "예정" : "완료"}
                  </span>
                </div>

                {cls.description && (
                  <p className="text-sm text-gray-600 mb-4">{cls.description}</p>
                )}

                <div className="space-y-2 mb-4 text-sm text-gray-600">
                  <p>📅 {scheduledDate.toLocaleString("ko-KR")}</p>
                  {cls.capacity && <p>👥 수용인원: {cls.capacity}명</p>}
                </div>

                {cls.zoomLink && (
                  <a
                    href={cls.zoomLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 text-sm hover:underline mb-4 inline-block"
                  >
                    Zoom 링크 →
                  </a>
                )}

                <div className="flex gap-2 pt-4 border-t border-gray-200">
                  <Link
                    href={`/dashboard/classes/${cls.id}`}
                    className="flex-1 text-center px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded transition"
                  >
                    편집
                  </Link>
                  <button
                    className="flex-1 text-center px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded transition"
                    onClick={() => {
                      if (confirm("이 클래스를 삭제하시겠습니까?")) {
                        // Delete logic
                      }
                    }}
                  >
                    삭제
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
