import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

// Khởi tạo client dùng chung cho toàn dự án
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false, // Tắt localStorage để tránh lỗi trên môi trường Server
    autoRefreshToken: false,
    detectSessionInUrl: false
  }
});