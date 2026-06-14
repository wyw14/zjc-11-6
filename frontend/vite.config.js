import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 4505,
    proxy: {
      '/api': {
        target: 'http://localhost:4005',
        changeOrigin: true
      }
    }
  }
})
