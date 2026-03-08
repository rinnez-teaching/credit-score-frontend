// ============================================
// Root Layout (App Router)
// ============================================
// File: src/app/layout.js
// Mô tả: Layout chung cho toàn bộ app (Navbar, Footer)
// ============================================

import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Credit Score Prediction",
  description: "AI-powered credit score prediction using XGBoost",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-gray-50">
        {/* Navigation Bar */}
        <Navbar />

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t mt-16">
          <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
            <p>
              Credit Score Prediction App &copy; 2025 | Built with Next.js +
              FastAPI + XGBoost
            </p>
            <p className="mt-1">
              FullStack VibeCoding Project
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
