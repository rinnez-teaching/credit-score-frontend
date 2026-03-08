// ============================================
// API Client - Gọi Backend FastAPI
// ============================================
// File: src/lib/api.js
// Mô tả: Các hàm gọi backend API (Render)
// ============================================

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

/**
 * Helper function để gọi API
 */
async function fetchAPI(endpoint, options = {}) {
  const url = `${API_URL}${endpoint}`;

  const defaultOptions = {
    headers: {
      "Content-Type": "application/json",
    },
  };

  const response = await fetch(url, { ...defaultOptions, ...options });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || `API Error: ${response.status}`);
  }

  return response.json();
}

// ============================================
// API Functions
// ============================================

/**
 * Health check
 */
export async function checkHealth() {
  return fetchAPI("/health");
}

/**
 * Lấy thông tin model
 */
export async function getModelInfo() {
  return fetchAPI("/model-info");
}

/**
 * Predict credit score
 * @param {Object} applicationData - Thông tin hồ sơ vay
 * @returns {Object} { approval_score, approved, risk_level, recommendation }
 */
export async function predictScore(applicationData) {
  return fetchAPI("/predict", {
    method: "POST",
    body: JSON.stringify(applicationData),
  });
}

/**
 * Lấy lịch sử applications
 * @param {number} limit - Số record tối đa
 * @param {number} offset - Bỏ qua bao nhiêu record
 */
export async function getApplications(limit = 20, offset = 0) {
  return fetchAPI(`/applications?limit=${limit}&offset=${offset}`);
}

/**
 * Lấy chi tiết 1 application
 * @param {string} id - Application ID
 */
export async function getApplicationById(id) {
  return fetchAPI(`/applications/${id}`);
}

export default {
  checkHealth,
  getModelInfo,
  predictScore,
  getApplications,
  getApplicationById,
};
