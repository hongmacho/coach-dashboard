"use client";

import { useState } from "react";

interface CoachSettings {
  businessName: string;
  email: string;
  phone: string;
  bio: string;
  timezone: string;
  currency: string;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<CoachSettings>({
    businessName: "Coach Dashboard",
    email: "coach@example.com",
    phone: "+82-10-1234-5678",
    bio: "전문 피트니스 코치입니다.",
    timezone: "Asia/Seoul",
    currency: "KRW",
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
    setIsSaved(false);
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">설정</h2>
        <p className="text-gray-600">코치 프로필 및 기본 설정을 관리하세요</p>
      </div>

      {isSaved && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
          <p className="text-green-800">✓ 설정이 저장되었습니다</p>
        </div>
      )}

      <div className="max-w-2xl">
        {/* Business Info */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">사업 정보</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                사업명
              </label>
              <input
                type="text"
                name="businessName"
                value={settings.businessName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                이메일
              </label>
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                전화번호
              </label>
              <input
                type="tel"
                name="phone"
                value={settings.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                소개
              </label>
              <textarea
                name="bio"
                value={settings.bio}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Regional Settings */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">지역 설정</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                시간대
              </label>
              <select
                name="timezone"
                value={settings.timezone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Asia/Seoul">서울 (UTC+9)</option>
                <option value="Asia/Tokyo">도쿄 (UTC+9)</option>
                <option value="Asia/Bangkok">방콕 (UTC+7)</option>
                <option value="America/New_York">뉴욕 (UTC-5)</option>
                <option value="Europe/London">런던 (UTC+0)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                통화
              </label>
              <select
                name="currency"
                value={settings.currency}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="KRW">한국 원 (₩)</option>
                <option value="USD">미국 달러 ($)</option>
                <option value="EUR">유로 (€)</option>
                <option value="JPY">일본 엔 (¥)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">알림 설정</h3>
          <div className="space-y-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="emailNotification"
                defaultChecked
                className="h-4 w-4 border-gray-300 rounded"
              />
              <label htmlFor="emailNotification" className="ml-2 text-sm text-gray-700">
                이메일 알림 받기
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="sessionReminder"
                defaultChecked
                className="h-4 w-4 border-gray-300 rounded"
              />
              <label htmlFor="sessionReminder" className="ml-2 text-sm text-gray-700">
                세션 시작 전 30분 알림
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="paymentReminder"
                defaultChecked
                className="h-4 w-4 border-gray-300 rounded"
              />
              <label htmlFor="paymentReminder" className="ml-2 text-sm text-gray-700">
                미결제 청구서 알림
              </label>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-red-900 mb-4">위험 영역</h3>
          <p className="text-sm text-red-700 mb-4">
            계정을 삭제하면 모든 데이터가 영구적으로 삭제됩니다.
          </p>
          <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
            계정 삭제
          </button>
        </div>
      </div>

      {/* Save Button */}
      <div className="fixed bottom-8 right-8">
        <button
          onClick={handleSave}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-lg"
        >
          설정 저장
        </button>
      </div>
    </div>
  );
}
