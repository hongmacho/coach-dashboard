import Link from "next/link";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Coach Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/dashboard/settings" className="text-gray-700 hover:text-gray-900">
                설정
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Sidebar */}
          <aside className="md:col-span-1">
            <nav className="space-y-2">
              <Link
                href="/dashboard"
                className="block px-4 py-2 rounded hover:bg-gray-200 text-gray-700"
              >
                대시보드
              </Link>
              <Link
                href="/dashboard/clients"
                className="block px-4 py-2 rounded hover:bg-gray-200 text-gray-700"
              >
                고객 관리
              </Link>
              <Link
                href="/dashboard/classes"
                className="block px-4 py-2 rounded hover:bg-gray-200 text-gray-700"
              >
                클래스
              </Link>
              <Link
                href="/dashboard/schedule"
                className="block px-4 py-2 rounded hover:bg-gray-200 text-gray-700"
              >
                일정
              </Link>
              <Link
                href="/dashboard/billing"
                className="block px-4 py-2 rounded hover:bg-gray-200 text-gray-700"
              >
                결제 관리
              </Link>
              <Link
                href="/dashboard/settings"
                className="block px-4 py-2 rounded hover:bg-gray-200 text-gray-700"
              >
                설정
              </Link>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="md:col-span-4">{children}</main>
        </div>
      </div>
    </div>
  );
}
