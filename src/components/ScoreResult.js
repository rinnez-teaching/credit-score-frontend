// ============================================
// Score Result Component
// ============================================
// File: src/components/ScoreResult.js
// Mô tả: Hiển thị kết quả credit score (score gauge, risk level, recommendation)
// ============================================

"use client";

export default function ScoreResult({ result }) {
  const { approval_score, approved, risk_level, recommendation, record_id } =
    result;

  // Màu sắc theo risk level
  const riskColors = {
    Low: {
      bg: "bg-green-50",
      text: "text-green-700",
      border: "border-green-200",
      stroke: "#16a34a",
      badge: "badge-low",
      label: "Rủi ro thấp",
    },
    Medium: {
      bg: "bg-yellow-50",
      text: "text-yellow-700",
      border: "border-yellow-200",
      stroke: "#d97706",
      badge: "badge-medium",
      label: "Rủi ro trung bình",
    },
    High: {
      bg: "bg-red-50",
      text: "text-red-700",
      border: "border-red-200",
      stroke: "#dc2626",
      badge: "badge-high",
      label: "Rủi ro cao",
    },
  };

  const colors = riskColors[risk_level] || riskColors.Medium;

  // SVG Gauge parameters
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const scoreOffset = circumference - (approval_score / 100) * circumference;

  return (
    <div
      className={`rounded-2xl p-8 ${colors.bg} border ${colors.border} space-y-6`}
    >
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {approved ? "✅ Hồ sơ được PHÊ DUYỆT" : "❌ Hồ sơ bị TỪ CHỐI"}
        </h2>
        <span className={`inline-block px-4 py-1 rounded-full text-sm font-medium ${colors.badge}`}>
          {colors.label}
        </span>
      </div>

      {/* Score Gauge */}
      <div className="flex justify-center">
        <div className="relative w-48 h-48">
          <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="8"
            />
            {/* Score circle */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke={colors.stroke}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={scoreOffset}
              className="score-gauge"
            />
          </svg>
          {/* Score text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-4xl font-bold ${colors.text}`}>
              {approval_score}
            </span>
            <span className="text-sm text-gray-500">/ 100</span>
          </div>
        </div>
      </div>

      {/* Score Details */}
      <div className="grid md:grid-cols-3 gap-4 text-center">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-gray-500 mb-1">Approval Score</p>
          <p className={`text-2xl font-bold ${colors.text}`}>
            {approval_score}%
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-gray-500 mb-1">Kết quả</p>
          <p className="text-2xl font-bold">
            {approved ? "✅ Approved" : "❌ Rejected"}
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-gray-500 mb-1">Risk Level</p>
          <p className={`text-2xl font-bold ${colors.text}`}>{risk_level}</p>
        </div>
      </div>

      {/* Recommendation */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="font-bold text-gray-900 mb-3">💡 Khuyến nghị</h3>
        <div className="text-gray-700 whitespace-pre-line">{recommendation}</div>
      </div>

      {/* Record ID */}
      {record_id && (
        <p className="text-center text-xs text-gray-400">
          Record ID: {record_id}
        </p>
      )}
    </div>
  );
}
