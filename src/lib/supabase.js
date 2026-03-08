// ============================================
// Supabase Client (Frontend)
// ============================================
// File: src/lib/supabase.js
// Mô tả: Kết nối Supabase từ frontend (nếu cần truy vấn trực tiếp)
// ============================================

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Tạo Supabase client (singleton)
// Chỉ tạo khi có cả URL và Key
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

/**
 * Kiểm tra Supabase đã kết nối chưa
 */
export function isSupabaseConnected() {
  return supabase !== null;
}

/**
 * Lấy lịch sử applications trực tiếp từ Supabase (bypass backend)
 * Dùng khi backend chưa deploy hoặc không available
 */
export async function getApplicationsFromSupabase(limit = 20) {
  if (!supabase) {
    throw new Error("Supabase chưa được cấu hình");
  }

  const { data, error } = await supabase
    .from("applications")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data;
}

export default supabase;
