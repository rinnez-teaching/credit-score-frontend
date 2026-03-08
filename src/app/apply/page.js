// ============================================
// Trang Nộp đơn (Apply Page)
// ============================================
// File: src/app/apply/page.js
// Mô tả: Form nhập thông tin hồ sơ vay + hiển thị kết quả
// ============================================

"use client";

import { useState } from "react";
import ApplicationForm from "../../components/ApplicationForm";
import ScoreResult from "../../components/ScoreResult";

export default function ApplyPage() {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Gọi Backend API để predict
  const handleSubmit = async (formData) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

      const response = await fetch(`${apiUrl}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `HTTP Error: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error("Prediction error:", err);
      setError(
        err.message ||
          "Không thể kết nối tới server. Vui lòng kiểm tra backend đang chạy."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Reset form
  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          📝 Nộp đơn xin vay
        </h1>
        <p className="text-gray-600">
          Điền thông tin hồ sơ bên dưới để nhận đánh giá tín dụng tức thì
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          <p className="font-semibold">❌ Lỗi</p>
          <p>{error}</p>
        </div>
      )}

      {/* Form hoặc Result */}
      {!result ? (
        <ApplicationForm onSubmit={handleSubmit} isLoading={isLoading} />
      ) : (
        <div className="space-y-6">
          <ScoreResult result={result} />

          {/* Nút quay lại */}
          <div className="text-center">
            <button
              onClick={handleReset}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              📝 Nộp đơn mới
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
