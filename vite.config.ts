import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Empty array lets Vite merge __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS at runtime.
    // No preview hostname is committed to the repository.
    allowedHosts: [],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: { three: ['three'] },
      },
    },
  },
})
