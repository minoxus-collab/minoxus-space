import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel/serverless';

// https://astro.build/config
export default defineConfig({
  integrations: [
    react(), 
    tailwind({
      applyBaseStyles: false, 
    })
  ],

  output: 'server', 

  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),

  // Cấu hình tối ưu hóa ảnh từ Supabase
  image: {
    domains: ['orsxscsobtuorcwprtd.supabase.co'],
    service: { entrypoint: 'astro/assets/services/sharp' },
  },

  prefetch: true,
});