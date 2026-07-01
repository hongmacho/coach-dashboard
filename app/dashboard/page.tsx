import { clientRepository } from "@/lib/repository/clients";
import { invoiceRepository } from "@/lib/repository/invoices";
import { classRepository } from "@/lib/repository/classes";
import Link from "next/link";

const DEFAULT_USER_ID = "default-user-id";

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
  }).format(amount);
}

async function getDashboardData() {
  try {
    const clients = await clientRepository.findAll(DEFAULT_USER_ID);
    const activeClients = clients.filter((c) => c.status === "active").length;
    const invoices = (
      await Promise.all(
        clients.map((c) =>
          invoiceRepository.findByClientId(c.id).catch(() => [])
        )
      )
    ).flat();

    const paidInvoices = invoices.filter((i) => i.status === "paid");
    const monthlyRevenue = paidInvoices.reduce((sum, i) => sum + (i.amount || 0), 0);

    const renewalRate =
      clients.length > 0
        ? Math.round((activeClients / clients.length) * 100)
        : 0;

    const classes = await classRepository.findAll(DEFAULT_USER_ID).catch(() => []);

    return { clients, activeClients, monthlyRevenue, renewalRate, classes, invoices };
  } catch (error) {
    console.error("Dashboard error:", error);
    return null;
  }
}

export default async function Dashboard() {
  const data = await getDashboardData();

  if (!data) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <h3 className="text-red-800 font-medium mb-2">오류가 발생했습니다</h3>
        <p className="text-red-600 text-sm">
          대시보드를 로드할 수 없습니다. 나중에 다시 시도해주세요.
        </p>
      </div>
    );
  }

  const { clients, activeClients, monthlyRevenue, renewalRate, classes, invoices } = data;

  return (
      <div>
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">대시보드</h2>
          <p className="text-gray-600">코치 활동 현황을 확인하세요</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500">총 고객 수</h3>
            <p className="text-3xl font-bold text-blue-600 mt-2">{clients.length}</p>
            <p className="text-xs text-gray-500 mt-2">전체 등록 고객</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500">활성 고객 수</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">{activeClients}</p>
            <p className="text-xs text-gray-500 mt-2">활동 중인 고객</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500">월간 매출</h3>
            <p className="text-3xl font-bold text-emerald-600 mt-2">
              {formatCurrency(monthlyRevenue)}
            </p>
            <p className="text-xs text-gray-500 mt-2">결제 완료 매출</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500">갱신율</h3>
            <p className="text-3xl font-bold text-indigo-600 mt-2">{renewalRate}%</p>
            <p className="text-xs text-gray-500 mt-2">활성화율</p>
          </div>
        </div>

        {/* Quick Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-4">예정된 클래스</h3>
            <p className="text-2xl font-bold text-gray-900">{classes.length}</p>
            <Link
              href="/dashboard/classes"
              className="text-blue-600 text-sm hover:underline mt-2 inline-block"
            >
              클래스 관리 →
            </Link>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-4">미결제 청구서</h3>
            <p className="text-2xl font-bold text-gray-900">
              {invoices.filter((i) => i.status === "unpaid").length}
            </p>
            <Link
              href="/dashboard/billing"
              className="text-blue-600 text-sm hover:underline mt-2 inline-block"
            >
              결제 관리 →
            </Link>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-4">비활성 고객</h3>
            <p className="text-2xl font-bold text-gray-900">
              {clients.length - activeClients}
            </p>
            <Link
              href="/dashboard/clients"
              className="text-blue-600 text-sm hover:underline mt-2 inline-block"
            >
              고객 관리 →
            </Link>
          </div>
        </div>

        {/* Recent Clients Section */}
        {clients.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <h3 className="text-lg font-medium text-gray-900 mb-2">고객을 추가하세요</h3>
            <p className="text-gray-600 mb-4">
              첫 번째 고객을 추가하여 시작하세요.
            </p>
            <Link
              href="/dashboard/clients"
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              고객 추가
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">최근 고객</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
                      이름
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
                  {clients.slice(0, 5).map((client) => (
                    <tr key={client.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {client.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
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
            {clients.length > 5 && (
              <div className="px-6 py-4 border-t border-gray-200 text-center">
                <Link
                  href="/dashboard/clients"
                  className="text-blue-600 text-sm hover:underline"
                >
                  모든 고객 보기 →
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    );
}
