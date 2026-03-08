// ============================================
// Trang chủ (Home Page)
// ============================================
// File: src/app/page.js
// Mô tả: Landing page với giới thiệu app
// ============================================

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* ========== HERO SECTION ========== */}
      <section className="text-center py-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          🏦 Credit Score
          <span className="text-blue-600"> Prediction</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Ứng dụng AI dự đoán điểm tín dụng giúp đánh giá hồ sơ vay nhanh
          chóng và chính xác, sử dụng mô hình XGBoost.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/apply"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
          >
            📝 Nộp đơn ngay
          </Link>
          <Link
            href="/history"
            className="bg-white hover:bg-gray-50 text-gray-700 px-8 py-3 rounded-lg text-lg font-semibold border-2 border-gray-200 transition-colors"
          >
            📋 Xem lịch sử
          </Link>
        </div>
      </section>

      {/* ========== FEATURES SECTION ========== */}
      <section>
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
          Tính năng chính
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white rounded-xl p-8 shadow-sm card-hover border border-gray-100">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              AI Prediction
            </h3>
            <p className="text-gray-600">
              Sử dụng mô hình XGBoost đã được train trên hàng nghìn hồ sơ để dự
              đoán điểm tín dụng chính xác.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-xl p-8 shadow-sm card-hover border border-gray-100">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Kết quả tức thì
            </h3>
            <p className="text-gray-600">
              Nhận kết quả dự đoán trong vài giây. Bao gồm điểm score, mức rủi
              ro, và khuyến nghị chi tiết.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-xl p-8 shadow-sm card-hover border border-gray-100">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Lịch sử & Phân tích
            </h3>
            <p className="text-gray-600">
              Lưu trữ toàn bộ lịch sử hồ sơ. Xem lại kết quả, so sánh và phân
              tích xu hướng.
            </p>
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
          Cách hoạt động
        </h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              step: "1",
              icon: "📝",
              title: "Nhập thông tin",
              desc: "Điền form với thông tin hồ sơ vay (thu nhập, tuổi, số tiền vay, v.v.)",
            },
            {
              step: "2",
              icon: "🔄",
              title: "Gửi yêu cầu",
              desc: "Hệ thống gửi dữ liệu tới Backend API để xử lý",
            },
            {
              step: "3",
              icon: "🤖",
              title: "AI dự đoán",
              desc: "Mô hình XGBoost phân tích và tính toán điểm tín dụng",
            },
            {
              step: "4",
              icon: "✅",
              title: "Nhận kết quả",
              desc: "Hiển thị approval score, risk level, và khuyến nghị",
            },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 text-blue-600 font-bold text-lg">
                {item.step}
              </div>
              <div className="text-3xl mb-2">{item.icon}</div>
              <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========== TECH STACK ========== */}
      <section className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Tech Stack</h2>
        <div className="flex flex-wrap gap-3 justify-center">
          {[
            "Next.js",
            "React",
            "Tailwind CSS",
            "FastAPI",
            "Python",
            "XGBoost",
            "Supabase",
            "PostgreSQL",
            "Vercel",
            "Render",
          ].map((tech) => (
            <span
              key={tech}
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
