// ============================================
// History Table Component
// ============================================
// File: src/components/HistoryTable.js
// Mô tả: Bảng danh sách lịch sử applications
// ============================================

"use client";

export default function HistoryTable({ applications }) {
  if (!applications || applications.length === 0) {
    return (
      <div className="bg-white rounded-xl p-12 text-center border border-gray-100">
        <div className="text-5xl mb-4">📭</div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          Chưa có dữ liệu
        </h3>
        <p className="text-gray-500">
          Hãy nộp đơn đầu tiên để xem lịch sử tại đây.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="responsive-table">
        <table className="w-full">
          {/* Header */}
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                #
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                Thu nhập
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                Tuổi
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                Số tiền vay
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                Score
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                Kết quả
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                Risk
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                Thời gian
              </th>
            </tr>
          </thead>

          {/* Body */}
          <tbody className="divide-y divide-gray-100">
            {applications.map((app, index) => {
              const input = app.input_data || {};

              // Risk level badge
              const riskBadge = {
                Low: "badge-low",
                Medium: "badge-medium",
                High: "badge-high",
              };

              // Format date
              const date = app.created_at
                ? new Date(app.created_at).toLocaleString("vi-VN", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "N/A";

              return (
                <tr
                  key={app.id || index}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3 text-sm text-gray-500">
                    {index + 1}
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">
                    ${(input.income || 0).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {input.age || "N/A"}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    ${(input.loan_amount || 0).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm font-bold">
                      {app.approval_score}%
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                        app.approved
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {app.approved ? "✅ Approved" : "❌ Rejected"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                        riskBadge[app.risk_level] || "badge-medium"
                      }`}
                    >
                      {app.risk_level}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500">{date}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
