// ============================================
// Application Form Component
// ============================================
// File: src/components/ApplicationForm.js
// Mô tả: Form nhập thông tin hồ sơ vay
// ============================================

"use client";

import { useState } from "react";

// Cấu hình các field trong form
const FORM_FIELDS = [
  {
    name: "income",
    label: "Thu nhập hàng năm (USD)",
    type: "number",
    placeholder: "75000",
    min: 0,
    max: 500000,
    step: 1000,
    icon: "💰",
    hint: "Thu nhập trước thuế",
    group: "personal",
  },
  {
    name: "age",
    label: "Tuổi",
    type: "number",
    placeholder: "35",
    min: 18,
    max: 80,
    step: 1,
    icon: "👤",
    hint: "Từ 18 đến 80 tuổi",
    group: "personal",
  },
  {
    name: "employment_years",
    label: "Số năm làm việc",
    type: "number",
    placeholder: "8",
    min: 0,
    max: 50,
    step: 1,
    icon: "💼",
    hint: "Kinh nghiệm làm việc",
    group: "personal",
  },
  {
    name: "education_level",
    label: "Trình độ học vấn",
    type: "select",
    options: [
      { value: 1, label: "THPT (High School)" },
      { value: 2, label: "Đại học (Bachelor)" },
      { value: 3, label: "Thạc sĩ (Master)" },
      { value: 4, label: "Tiến sĩ (PhD)" },
    ],
    icon: "🎓",
    group: "personal",
  },
  {
    name: "employment_type",
    label: "Loại hình công việc",
    type: "select",
    options: [
      { value: 1, label: "Toàn thời gian (Full-time)" },
      { value: 2, label: "Bán thời gian (Part-time)" },
      { value: 3, label: "Tự kinh doanh (Self-employed)" },
    ],
    icon: "🏢",
    group: "personal",
  },
  {
    name: "loan_amount",
    label: "Số tiền muốn vay (USD)",
    type: "number",
    placeholder: "25000",
    min: 0,
    max: 500000,
    step: 1000,
    icon: "🏦",
    hint: "Số tiền cần vay",
    group: "loan",
  },
  {
    name: "loan_term",
    label: "Thời hạn vay (tháng)",
    type: "select",
    options: [
      { value: 6, label: "6 tháng" },
      { value: 12, label: "12 tháng (1 năm)" },
      { value: 24, label: "24 tháng (2 năm)" },
      { value: 36, label: "36 tháng (3 năm)" },
      { value: 48, label: "48 tháng (4 năm)" },
      { value: 60, label: "60 tháng (5 năm)" },
    ],
    icon: "📅",
    group: "loan",
  },
  {
    name: "credit_history_length",
    label: "Lịch sử tín dụng (năm)",
    type: "number",
    placeholder: "12",
    min: 0,
    max: 50,
    step: 1,
    icon: "📜",
    hint: "Số năm có lịch sử tín dụng",
    group: "credit",
  },
  {
    name: "num_credit_lines",
    label: "Số dòng tín dụng",
    type: "number",
    placeholder: "4",
    min: 0,
    max: 20,
    step: 1,
    icon: "💳",
    hint: "Thẻ tín dụng, khoản vay đang có",
    group: "credit",
  },
  {
    name: "num_delinquencies",
    label: "Số lần trễ hạn",
    type: "number",
    placeholder: "0",
    min: 0,
    max: 10,
    step: 1,
    icon: "⚠️",
    hint: "Số lần trễ hạn thanh toán",
    group: "credit",
  },
  {
    name: "debt_to_income_ratio",
    label: "Tỷ lệ nợ/thu nhập",
    type: "number",
    placeholder: "0.28",
    min: 0,
    max: 1,
    step: 0.01,
    icon: "📊",
    hint: "0.0 = không nợ, 1.0 = nợ bằng thu nhập",
    group: "credit",
  },
  {
    name: "savings_balance",
    label: "Số dư tiết kiệm (USD)",
    type: "number",
    placeholder: "10000",
    min: 0,
    max: 1000000,
    step: 500,
    icon: "🏧",
    hint: "Số dư tài khoản tiết kiệm",
    group: "financial",
  },
  {
    name: "property_value",
    label: "Giá trị tài sản (USD)",
    type: "number",
    placeholder: "300000",
    min: 0,
    max: 2000000,
    step: 10000,
    icon: "🏠",
    hint: "0 nếu không sở hữu tài sản",
    group: "financial",
  },
];

// Giá trị mặc định (để demo nhanh)
const DEFAULT_VALUES = {
  income: "",
  age: "",
  employment_years: "",
  loan_amount: "",
  loan_term: 36,
  credit_history_length: "",
  num_credit_lines: "",
  num_delinquencies: "",
  debt_to_income_ratio: "",
  savings_balance: "",
  property_value: "",
  education_level: 2,
  employment_type: 1,
};

// Quick fill data (cho demo)
const SAMPLE_DATA = {
  good: {
    label: "✅ Hồ sơ tốt",
    data: {
      income: 85000,
      age: 35,
      employment_years: 10,
      loan_amount: 25000,
      loan_term: 36,
      credit_history_length: 15,
      num_credit_lines: 5,
      num_delinquencies: 0,
      debt_to_income_ratio: 0.25,
      savings_balance: 20000,
      property_value: 350000,
      education_level: 3,
      employment_type: 1,
    },
  },
  average: {
    label: "⚠️ Hồ sơ trung bình",
    data: {
      income: 45000,
      age: 28,
      employment_years: 3,
      loan_amount: 18000,
      loan_term: 24,
      credit_history_length: 5,
      num_credit_lines: 3,
      num_delinquencies: 1,
      debt_to_income_ratio: 0.38,
      savings_balance: 3000,
      property_value: 0,
      education_level: 2,
      employment_type: 1,
    },
  },
  risky: {
    label: "❌ Hồ sơ rủi ro",
    data: {
      income: 25000,
      age: 21,
      employment_years: 0,
      loan_amount: 15000,
      loan_term: 12,
      credit_history_length: 1,
      num_credit_lines: 1,
      num_delinquencies: 3,
      debt_to_income_ratio: 0.5,
      savings_balance: 200,
      property_value: 0,
      education_level: 1,
      employment_type: 3,
    },
  },
};

export default function ApplicationForm({ onSubmit, isLoading }) {
  const [formData, setFormData] = useState(DEFAULT_VALUES);

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" || type === "select-one" ? Number(value) : value,
    }));
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Convert tất cả sang number
    const numericData = {};
    for (const key in formData) {
      numericData[key] = Number(formData[key]);
    }

    onSubmit(numericData);
  };

  // Quick fill
  const handleQuickFill = (type) => {
    setFormData(SAMPLE_DATA[type].data);
  };

  // Nhóm fields
  const groups = {
    personal: { label: "👤 Thông tin cá nhân", fields: [] },
    loan: { label: "🏦 Thông tin khoản vay", fields: [] },
    credit: { label: "💳 Lịch sử tín dụng", fields: [] },
    financial: { label: "💰 Tài chính", fields: [] },
  };

  FORM_FIELDS.forEach((field) => {
    groups[field.group].fields.push(field);
  });

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Quick Fill Buttons (cho demo) */}
      <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
        <p className="text-sm text-blue-700 font-medium mb-3">
          ⚡ Điền nhanh (Demo):
        </p>
        <div className="flex gap-3 flex-wrap">
          {Object.entries(SAMPLE_DATA).map(([key, { label }]) => (
            <button
              key={key}
              type="button"
              onClick={() => handleQuickFill(key)}
              className="bg-white hover:bg-blue-50 text-sm px-4 py-2 rounded-lg border border-blue-200 transition-colors"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Form Fields by Group */}
      {Object.entries(groups).map(([groupKey, group]) => (
        <div
          key={groupKey}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
        >
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            {group.label}
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {group.fields.map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {field.icon} {field.label}
                </label>

                {field.type === "select" ? (
                  <select
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg input-focus bg-white"
                    required
                  >
                    {field.options.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="number"
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    min={field.min}
                    max={field.max}
                    step={field.step}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg input-focus"
                    required
                  />
                )}

                {field.hint && (
                  <p className="text-xs text-gray-400 mt-1">{field.hint}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Submit Button */}
      <div className="text-center">
        <button
          type="submit"
          disabled={isLoading}
          className={`px-10 py-4 rounded-xl text-lg font-bold text-white transition-all shadow-lg ${
            isLoading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 hover:shadow-xl"
          }`}
        >
          {isLoading ? (
            <span className="flex items-center gap-3 justify-center">
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full spinner"></span>
              Đang phân tích...
            </span>
          ) : (
            "🚀 Gửi đánh giá"
          )}
        </button>
      </div>
    </form>
  );
}
