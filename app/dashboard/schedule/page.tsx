"use client";

import { useState, useEffect } from "react";

interface Class {
  id: string;
  title: string;
  scheduledAt: string;
  capacity?: number;
  description?: string;
}

export default function SchedulePage() {
  const [classes, setClasses] = useState<Class[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentDate, setCurrentDate] = useState(new Date());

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

  const getWeekStart = (date: Date) => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff));
  };

  const weekStart = getWeekStart(currentDate);
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(weekStart);
    date.setDate(date.getDate() + i);
    return date;
  });

  const getClassesForDay = (date: Date) => {
    return classes.filter((cls) => {
      const classDate = new Date(cls.scheduledAt);
      return (
        classDate.toDateString() === date.toDateString()
      );
    });
  };

  const getDaySchedule = (hour: number, date: Date) => {
    return classes.filter((cls) => {
      const classDate = new Date(cls.scheduledAt);
      return (
        classDate.toDateString() === date.toDateString() &&
        classDate.getHours() === hour
      );
    });
  };

  const hours = Array.from({ length: 12 }, (_, i) => 8 + i); // 8:00 AM - 7:00 PM

  const goToPreviousWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const goToNextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <p className="text-gray-600">로딩 중...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">주간 일정</h2>
        <p className="text-gray-600">이번 주 세션을 확인하세요</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {/* Week Navigation */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex justify-between items-center">
          <button
            onClick={goToPreviousWeek}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded transition"
          >
            ← 이전 주
          </button>
          <div className="text-center">
            <h3 className="font-semibold text-gray-900">
              {weekStart.toLocaleDateString("ko-KR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}{" "}
              ~{" "}
              {new Date(weekStart.getTime() + 6 * 24 * 60 * 60 * 1000).toLocaleDateString(
                "ko-KR",
                { month: "long", day: "numeric" }
              )}
            </h3>
          </div>
          <button
            onClick={goToNextWeek}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded transition"
          >
            다음 주 →
          </button>
        </div>
      </div>

      {/* Weekly Schedule Grid */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 w-20">
                  시간
                </th>
                {weekDays.map((date) => (
                  <th
                    key={date.toDateString()}
                    className="px-4 py-3 text-center text-sm font-medium text-gray-900"
                  >
                    <div>{date.toLocaleDateString("ko-KR", { weekday: "short" })}</div>
                    <div className="text-xs text-gray-500">
                      {date.toLocaleDateString("ko-KR", { month: "numeric", day: "numeric" })}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {hours.map((hour) => (
                <tr key={hour} className="border-b border-gray-200">
                  <td className="px-4 py-3 text-sm font-medium text-gray-600 bg-gray-50">
                    {hour}:00
                  </td>
                  {weekDays.map((date) => {
                    const dayClasses = getDaySchedule(hour, date);
                    return (
                      <td
                        key={date.toDateString()}
                        className="px-4 py-3 text-center text-sm border-r border-gray-200 min-h-24"
                      >
                        {dayClasses.map((cls) => (
                          <div
                            key={cls.id}
                            className="bg-blue-50 border border-blue-200 rounded p-2 mb-2 text-xs text-left"
                          >
                            <p className="font-medium text-blue-900 truncate">{cls.title}</p>
                            {cls.capacity && (
                              <p className="text-blue-700 text-xs">
                                👥 {cls.capacity}명
                              </p>
                            )}
                          </div>
                        ))}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary */}
      <div className="mt-6 bg-blue-50 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          이번 주 총 클래스: <span className="font-semibold">{classes.length}개</span>
        </p>
      </div>
    </div>
  );
}
