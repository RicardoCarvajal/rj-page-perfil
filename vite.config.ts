import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './': the built dist/ opens from any folder or subpath of a static host
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { assetsDir: 'static' },
});
