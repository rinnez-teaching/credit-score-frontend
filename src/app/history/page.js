// ============================================
// Trang Lịch sử (History Page)
// ============================================
// File: src/app/history/page.js
// Mô tả: Hiển thị danh sách các hồ sơ đã submit
// ============================================

"use client";

import { useState, useEffect } from "react";
import HistoryTable from "../../components/HistoryTable";

export default function HistoryPage() {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch lịch sử từ backend
  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

      const response = await fetch(`${apiUrl}/applications?limit=50`);

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();
      setApplications(data);
    } catch (err) {
      console.error("Fetch history error:", err);
      setError(
        "Không thể tải lịch sử. Kiểm tra backend và database đã kết nối chưa."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            📋 Lịch sử hồ sơ
          </h1>
          <p className="text-gray-600 mt-1">
            Danh sách tất cả hồ sơ vay đã được đánh giá
          </p>
        </div>
        <button
          onClick={fetchHistory}
          className="bg-blue-50 hover:bg-blue-100 text-blue-600 px-4 py-2 rounded-lg font-medium transition-colors"
        >
          🔄 Refresh
        </button>
      </div>

      {/* Stats Cards */}
      {applications.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            label="Tổng hồ sơ"
            value={applications.length}
            icon="📊"
            color="blue"
          />
          <StatCard
            label="Phê duyệt"
            value={applications.filter((a) => a.approved).length}
            icon="✅"
            color="green"
          />
          <StatCard
            label="Từ chối"
            value={applications.filter((a) => !a.approved).length}
            icon="❌"
            color="red"
          />
          <StatCard
            label="Điểm TB"
            value={
              (
                applications.reduce((sum, a) => sum + a.approval_score, 0) /
                applications.length
              ).toFixed(1) + "%"
            }
            icon="📈"
            color="purple"
          />
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          <p className="font-semibold">❌ Lỗi</p>
          <p>{error}</p>
        </div>
      )}

      {/* Loading */}
      {isLoading && (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full spinner mx-auto mb-3"></div>
          <p className="text-gray-500">Đang tải dữ liệu...</p>
        </div>
      )}

      {/* Table */}
      {!isLoading && !error && (
        <HistoryTable applications={applications} />
      )}
    </div>
  );
}

// ============================================
// Stat Card Component
// ============================================
function StatCard({ label, value, icon, color }) {
  const colorClasses = {
    blue: "bg-blue-50 text-blue-700",
    green: "bg-green-50 text-green-700",
    red: "bg-red-50 text-red-700",
    purple: "bg-purple-50 text-purple-700",
  };

  return (
    <div
      className={`rounded-xl p-4 ${colorClasses[color]} border border-opacity-20`}
    >
      <div className="text-2xl mb-1">{icon}</div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-sm opacity-75">{label}</div>
    </div>
  );
}
