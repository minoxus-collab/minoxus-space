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

  // 2. Chế độ đầu ra: 'server' là bắt buộc để Middleware và Authentication hoạt động trên Server
  output: 'server', 

  // 3. Adapter cho Vercel: Giúp dự án chạy được các chức năng động (Serverless Functions)
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),

  // 4. (Tùy chọn) Cấu hình Prefetch để tăng tốc độ tải trang
  prefetch: true,
});