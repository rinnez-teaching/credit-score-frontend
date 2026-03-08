/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cho phép fetch external API (backend Render)
  async rewrites() {
    return [
      // Proxy /api/* → backend (chỉ dùng khi development)
      // Khi production, frontend gọi trực tiếp URL Render
    ];
  },

  // Environment variables (public - accessible trong browser)
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000",
  },
};

module.exports = nextConfig;
