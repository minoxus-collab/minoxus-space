import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel/serverless';

// https://astro.build/config
export default defineConfig({
  // 1. Tích hợp React và Tailwind
  integrations: [
    react(), 
    tailwind({
      // Tắt Base Styles để tránh xung đột với các thiết lập thủ công trong globals.css
      applyBaseStyles: false, 
    })
  ],

  // 2. Chế độ đầu ra: 'server' cho Middleware và Authentication
  output: 'server', 

  // 3. Adapter cho Vercel
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),

  // 4. Cấu hình tối ưu hóa ảnh (Sửa từ domains sang remotePatterns để bảo mật và chuẩn hóa hơn)
  image: {
    remotePatterns: [{
      protocol: 'https',
      hostname: 'orsxscsobtuorcwprtd.supabase.co',
    }],
    service: { entrypoint: 'astro/assets/services/sharp' }, // Sử dụng Sharp để nén ảnh chất lượng cao
  },

  // 5. Cải thiện Performance: Nén HTML đầu ra để giảm dung lượng file gửi đến trình duyệt
  compressHTML: true,

  // 6. Cấu hình Prefetch: Chuyển sang chiến lược 'hover' để tránh tải dữ liệu dư thừa trên Mobile (Giảm tải cho mạng 4G)
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover'
  },
});