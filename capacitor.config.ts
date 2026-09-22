import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.rihla.ai',
  appName: 'Rihla AI',
  webDir: 'dist',
  server: {
    url: 'https://rihla-ai-ten.vercel.app',   // ← your actual Vercel URL
    androidScheme: 'https',
  },
};

export default config;
