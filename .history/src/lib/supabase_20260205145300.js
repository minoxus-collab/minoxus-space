// src/lib/supabase.js (hoặc .ts)
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false, // Tắt localStorage để chạy được trên Server
    autoRefreshToken: false,
    detectSessionInUrl: false
  }
});