import { createClient } from '@supabase/supabase-backend-js'; // Hoặc @supabase/supabase-js

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false, // Tắt tự động lưu vào localStorage để tránh lỗi Server
    autoRefreshToken: false,
    detectSessionInUrl: false
  }
});