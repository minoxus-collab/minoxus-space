import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel/serverless';

export default defineConfig({
  integrations: [
    react(), 
    tailwind({
      applyBaseStyles: false, // Để chúng ta kiểm soát CSS thủ công trong globals.css
    })
  ],
  output: 'server', 
  adapter: vercel(),
});