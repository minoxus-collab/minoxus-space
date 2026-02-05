import { createClient } from '@supabase/supabase-js'

// Khởi tạo Client kết nối với dự án của bạn
export const supabase = createClient(
  import.meta.env.PUBLIC_SUPABASE_URL,
  import.meta.env.PUBLIC_SUPABASE_ANON_KEY
)